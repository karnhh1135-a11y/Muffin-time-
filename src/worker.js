// เซิร์ฟเวอร์เกมสิบไม้พอดี: 1 ห้อง = 1 Durable Object
import { DurableObject } from "cloudflare:workers";
import { C, has, newGame, act, waiting, rule } from "../public/game.js";

const COLORS = 10, FACES = 10; // จำนวนสีและตัวละครให้เลือก ต้องตรงกับ COL และ HAT ใน index.html
const MAX = 10, DAY = 864e5, num = v => (Number.isInteger(v) ? v : -1);
const KINDS = ["play", "trap", "draw", "done", "ctr", "no", "rps", "vote", "claim", "write"];

export default {
  async fetch(req, env) {
    const m = /^\/ws\/([A-Z]{4})$/.exec(new URL(req.url).pathname);
    if (!m) return env.ASSETS.fetch(req);
    if (req.headers.get("Upgrade") !== "websocket") return new Response("ต้องต่อด้วย WebSocket", { status: 426 });
    return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(req);
  },
};

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
    ctx.blockConcurrencyWhile(async () => { this.room = (await ctx.storage.get("room")) || null; });
  }

  fetch() {
    if (this.ctx.getWebSockets().length >= 30) return new Response("ห้องเต็ม", { status: 503 });
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }

  id(ws) { return ws.deserializeAttachment()?.id || ""; }
  online(except) { return new Set(this.ctx.getWebSockets().filter(w => w !== except && w.readyState === 1).map(w => this.id(w)).filter(Boolean)); }
  // เจ้าของห้องหลุด ให้คนแรกที่ยังออนไลน์กดเริ่มแทนได้
  host(on) { const { host, seats } = this.room; return on.has(host) ? host : seats.find(s => on.has(s.id))?.id || host; }
  freeColor() { const used = new Set(this.room.seats.map(s => s.c)); for (let c = 0; c < COLORS; c++) if (!used.has(c)) return c; return 0; }
  tell(ws, m) { try { ws.send(JSON.stringify(m)); } catch {} }

  // ส่งให้แต่ละคนเห็นเฉพาะการ์ดของตัวเอง
  mask(id, on) {
    const { seats, g, last } = this.room, host = this.host(on), who = x => (x === id ? "me" : ""), hide = a => a.map(() => "?");
    const out = { host: who(host), seats: seats.map(s => ({ name: s.name, id: who(s.id), on: on.has(s.id), c: s.c, f: s.f, wins: s.wins || 0 })), last: last || null, g: null };
    if (g) out.g = {
      id: g.id, n: g.n, t: g.t, who: g.who, ph: g.ph, r: g.r, left: g.left, acted: g.acted, placed: g.placed, show: g.show, hits: g.hits, log: g.log, win: g.win, dir: g.dir, lock: g.lock, mute: g.mute, curses: g.curses || [], rules: g.rules || [],
      deck: { length: g.deck.length }, pend: g.pend && { c: g.pend.c, by: g.pend.by, tg: g.pend.tg, q: g.pend.q, ask: g.pend.ask },
      p: g.p.map(p => ({ name: p.name, id: who(p.id), c: p.c, f: p.f, on: on.has(p.id), away: p.away, skip: p.skip, h: p.id === id ? p.h : hide(p.h), tr: p.id === id || rule(g, "trap") ? p.tr : hide(p.tr) })),
    };
    return out;
  }
  cast(except) {
    if (!this.room) return;
    const on = this.online(except);
    for (const w of this.ctx.getWebSockets()) if (w !== except && this.id(w)) this.tell(w, { t: "state", room: this.mask(this.id(w), on) });
  }
  async save() {
    await this.ctx.storage.put("room", this.room);
    await this.ctx.storage.setAlarm(Date.now() + DAY);
    this.cast();
  }
  async alarm() { this.room = null; for (const w of this.ctx.getWebSockets()) w.close(1000, "หมดเวลา"); await this.ctx.storage.deleteAll(); }

  async webSocketMessage(ws, raw) {
    if (typeof raw !== "string" || raw.length > 1000) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== "object") return;
    if (m.t === "hello") return this.hello(ws, m);
    const id = this.id(ws), R = this.room;
    if (!id || !R) return;
    const g = R.g, me = g ? g.p.findIndex(p => p.id === id) : -1;

    if (m.t === "go" && !g && this.host(this.online()) === id && R.seats.length > 1) R.g = newGame(R.seats);
    else if (m.t === "look" && !g) { // เลือกสีและตัวละคร สีห้ามซ้ำกัน
      const s = R.seats.find(s => s.id === id), c = num(m.c), f = num(m.f);
      if (!s) return;
      if (c >= 0 && c < COLORS && !R.seats.some(x => x !== s && x.c === c)) s.c = c;
      if (f >= 0 && f < FACES) s.f = f;
    }
    else if (m.t === "kick" && !g && this.host(this.online()) === id) {
      const s = R.seats[num(m.i)];
      if (!s || s.id === id || this.online().has(s.id)) return;
      R.seats = R.seats.filter(x => x !== s);
    }
    else if (m.t === "leave" && !g) {
      R.seats = R.seats.filter(s => s.id !== id);
      if (!R.seats.length) { this.room = null; await this.ctx.storage.deleteAll(); return; }
      if (R.host === id) R.host = R.seats[0].id;
    }
    else if (m.t === "again" && g?.ph === "end" && me >= 0) R.g = null; // กลับห้องรอ
    else if (me < 0 || !g || g.ph === "end") return;
    else if (m.t === "act" && waiting(g).includes(me) && KINDS.includes(m.a?.k)) this.play({ w: me, k: m.a.k, i: num(m.a.i), tg: num(m.a.tg), v: num(m.a.v), ...(m.a.k === "write" && { txt: String(m.a.txt || "").slice(0, 120) }) });
    else if (m.t === "broke" && (g.rules || []).some(z => z.by === me && z.u === m.u)) this.play({ k: "broke", by: me, u: m.u, tg: num(m.tg) });
    else if (m.t === "call" && typeof m.c === "string" && has(C, m.c) && g.p[me].tr.includes(m.c)) this.play({ k: "call", c: m.c, by: id, tg: num(m.tg), x: "" });
    else if (m.t === "fail" && (g.curses || []).some(z => z.by === me && z.u === m.u && z.on.includes(m.tg))) this.play({ k: "fail", by: me, u: m.u, tg: m.tg });
    else if (m.t === "skip" && !waiting(g).includes(me)) {
      const on = this.online(), wait = waiting(g).every(i => g.p[i].away || !on.has(g.p[i].id)) ? 5000 : 38000;
      if (Date.now() - (R.at || 0) < wait) return this.tell(ws, { t: "err", m: "รอเขาอีกนิดนะ" });
      this.play({ k: "skip" });
    } else return;
    if (m.t !== "leave") R.at = Date.now();
    await this.save();
  }

  play(a) {
    const old = this.room.g;
    try {
      const g = this.room.g = act(structuredClone(old), a);
      if (g.ph === "end" && old.ph !== "end") {
        const p = g.p[g.win], s = this.room.seats.find(s => s.id === p.id);
        if (s) s.wins = (s.wins || 0) + 1;
        this.room.last = { name: p.name, c: p.c, f: p.f };
      }
    } catch (e) { console.error(e); this.room.g = old; }
  }

  async hello(ws, m) {
    const id = String(m.id || ""), name = String(m.name || "").trim().slice(0, 14);
    if (!/^[a-f0-9]{32}$/.test(id) || !name) return this.tell(ws, { t: "err", m: "ใส่ชื่อก่อนนะ", fatal: true });
    const R = this.room, fail = t => this.tell(ws, { t: "err", m: t, fatal: true });
    if (m.create) {
      if (R && R.host !== id) return this.tell(ws, { t: "taken" });
      if (!R) this.room = { host: id, seats: [{ id, name, c: 0, f: 0 }], g: null, at: Date.now() };
      ws.serializeAttachment({ id });
      return this.save();
    }
    if (!R) return fail("ไม่พบห้องนี้ อาจหมดอายุแล้ว");
    const list = R.g ? R.g.p : R.seats, on = this.online();
    if (!list.some(p => p.id === id)) {
      const same = list.find(p => p.name === name);
      if (same && on.has(same.id)) return fail("มีคนใช้ชื่อนี้อยู่แล้ว เปลี่ยนชื่อก่อนนะ");
      if (same) { // หลุดแล้วกลับมาด้วยชื่อเดิม
        const old = same.id;
        if (R.host === old) R.host = id;
        for (const p of [...R.seats, ...(R.g?.p || [])]) if (p.id === old) p.id = id;
      }
      else if (!R.g && R.seats.length < MAX) R.seats.push({ id, name, c: this.freeColor(), f: R.seats.length % FACES });
      else this.tell(ws, { t: "err", m: R.g ? "เกมเริ่มแล้ว เข้ามาเป็นผู้ชม" : "ห้องเต็มแล้ว เข้ามาเป็นผู้ชม" });
    }
    const p = R.g?.p.find(p => p.id === id); if (p) p.away = false;
    ws.serializeAttachment({ id });
    await this.save();
  }

  webSocketClose(ws) { this.cast(ws); }
  webSocketError(ws) { this.cast(ws); }
}
