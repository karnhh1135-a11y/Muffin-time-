// กติกาและการ์ดทั้งหมด ใช้ร่วมกันทั้งหน้าเว็บและเซิร์ฟเวอร์ แก้การ์ดที่ไฟล์นี้
// k: a=แอ็กชัน t=กับดัก c=แก้เกม | q=จำนวนใบในกอง | tg=ต้องเลือกเป้าหมาย
const C={
 d2:{k:'a',q:5,n:'ป้าแถมให้',d:'จั่ว 2 ใบ'},
 d3:{k:'a',q:6,n:'ตักไม่อั้น',d:'จั่ว 3 ใบ'},
 steal:{k:'a',q:5,tg:1,n:'จิ้มของเพื่อน',d:'หยิบ 2 ใบจากมือใครก็ได้'},
 dump:{k:'a',q:5,tg:1,n:'ศอกโดนถาด',d:'เลือก 1 คน ทิ้ง 2 ใบ'},
 swap:{k:'a',q:3,tg:1,n:'หยิบผิดถุง',d:'สลับการ์ดทั้งมือกับ 1 คน'},
 sweep:{k:'a',q:2,tg:1,n:'เทศกิจมา!',d:'รื้อกับดักทั้งหมดของ 1 คน แล้วคุณจั่ว 1'},
 rain:{k:'a',q:2,n:'ฝนเทไม่บอก',d:'คนอื่นทุกคนทิ้ง 1 ใบ'},
 party:{k:'a',q:2,n:'เสี่ยเลี้ยงทั้งซอย',d:'ทุกคนจั่ว 2 ใบ'},
 pass:{k:'a',q:2,n:'โต๊ะหมุนเร็วไป',d:'ทุกคนส่งการ์ดทั้งมือให้คนถัดไป'},
 dice:{k:'a',q:3,n:'น้ำจิ้มปริศนา',d:'ทอยเต๋า 1–2 ทิ้ง 2, 3–4 จั่ว 2, 5–6 จั่ว 4'},
 seven:{k:'a',q:2,n:'ลูกชิ้นรีเซ็ต',d:'ปรับมือคุณให้เหลือ 7 ใบ ขาดจั่ว เกินทิ้ง'},
 extra:{k:'a',q:2,n:'กาแฟแก้วที่ห้า',d:'เล่นแอ็กชันเพิ่มได้อีก 2 ใบในตานี้'},
 bin:{k:'a',q:2,n:'กฎห้าวินาที',d:'หยิบ 2 ใบล่าสุดที่เพิ่งถูกทิ้ง ยกเว้นกาแฟแก้วที่ห้า'},
 rps:{k:'a',q:4,tg:1,n:'ดวลเป่ายิ้งฉุบ',d:'มินิเกม! ผู้แพ้ให้ผู้ชนะ 3 ใบ เสมอจั่วคนละ 1'},
 vote:{k:'a',q:3,n:'ใครกินไม่จ่าย',d:'มินิเกม! ทุกคนโหวต คนโดนมากสุดทิ้ง 2'},
 tTen:{k:'t',q:3,n:'หมารู้เวลา',d:'เมื่อมีคนถือการ์ดครบจำนวนที่ชนะ เขาทิ้ง 2 ใบ'},
 tNear:{k:'t',q:2,n:'พริกซ่อนไส้',d:'เมื่อมีคนเริ่มตาด้วย 7–9 ใบ เขาทิ้ง 2 ใบ'},
 tThief:{k:'t',q:2,n:'กล้องปลอมแต่หมาจริง',d:'เมื่อมีคนหยิบการ์ดจากคุณ คุณหยิบคืน 3 ใบ'},
 tHit:{k:'t',q:2,n:'แม่อยู่ข้างหลัง',d:'เมื่อมีคนเล่นการ์ดใส่คุณสำเร็จ เขาทิ้ง 2 ใบ'},
 tDraw:{k:'t',q:2,n:'มือปริศนา',d:'เมื่อคนที่มี 6 ใบขึ้นไปเลือกจั่ว คุณหยิบ 2 ใบจากเขา'},
 tBig:{k:'t',q:2,n:'ท้องแตก',d:'เมื่อมีคนจั่ว 3 ใบขึ้นไปจากแอ็กชัน เขาทิ้ง 3 ใบ'},
 tCtr:{k:'t',q:1,n:'ไม่ให้ก็ไม่ให้สิ',d:'เมื่อมีคนใช้การ์ดแก้เกม เขาทิ้ง 2 ใบ'},
 tLow:{k:'t',q:1,n:'เก็บเศษ',d:'เมื่อมีคนเหลือ 0–1 ใบ คุณจั่ว 3 ใบ'},
 // เปลี่ยนกฎ
 rev:{k:'a',q:2,n:'เตาหมุนกลับ',d:'กลับทิศการเล่น แล้วคุณจั่ว 1 ใบ'},
 jail:{k:'a',q:3,tg:1,n:'ไปล้างจานก่อน',d:'เลือก 1 คน ข้ามตาถัดไปของเขา'},
 lock:{k:'a',q:2,n:'ยังไม่คิดเงิน',d:'ห้ามใครชนะ จนกว่าจะวนมาถึงตาคุณ'},
 mute:{k:'a',q:2,n:'ป้าไม่รับคำเถียง',d:'ห้ามทุกคนแก้เกม จนกว่าจะวนมาถึงตาคุณ'},
 noCtr:{k:'a',q:2,tg:1,n:'ค้นกระเป๋า',d:'เลือก 1 คน ทิ้งการ์ดแก้เกมทุกใบในมือ'},
 noTrap:{k:'a',q:2,n:'แผงนี้ห้ามวางกับดัก',d:'ทุกคนทิ้งกับดักทุกใบในมือ'},
 echo:{k:'a',q:3,n:'จิ้มซ้ำรอบสอง',d:'ทำซ้ำแอ็กชันใบล่าสุด เป้าหมายสุ่ม'},
 stare:{k:'a',q:3,tg:1,n:'จ้องตาลูกชิ้น',d:'มินิเกม! แข่งจ้องตา ใครกะพริบก่อนให้อีกฝ่าย 3 ใบ'},
 // ถามทั้งวง: ask=คำถาม y=จำนวนใบสำหรับคนตอบใช่ (+จั่ว -ทิ้ง)
 rShirt:{k:'a',q:6,ask:'ใส่เสื้อที่มีสี#อยู่ไหม',y:2,n:'สีมงคลประจำตา',d:'สุ่มสีเสื้อ ใครใส่สีนั้นจั่ว 2 ใบ'},
 rBad:{k:'a',q:4,ask:'ใส่เสื้อที่มีสี#อยู่ไหม',y:-2,n:'น้ำจิ้มกระเด็น',d:'สุ่มสีเสื้อ ใครใส่สีนั้นทิ้ง 2 ใบ'},
 rGlass:{k:'a',q:2,ask:'ใส่แว่นอยู่ไหม',y:2,n:'เห็นราคาชัด',d:'คนที่ใส่แว่นจั่ว 2 ใบ'},
 rBatt:{k:'a',q:3,ask:'แบตมือถือต่ำกว่า 50% ไหม',y:-2,n:'ขอยืมปลั๊กหน่อย',d:'คนที่แบตมือถือต่ำกว่า 50% ทิ้ง 2 ใบ'},
 rDish:{k:'a',q:2,ask:'มีจานค้างอยู่ในอ่างไหม',y:-2,n:'จานใครไม่ล้าง',d:'คนที่มีจานค้างในอ่างทิ้ง 2 ใบ'},
 rBed:{k:'a',q:2,ask:'ตอนนี้อยู่บนเตียงหรือที่นอนไหม',y:-1,n:'ลูกชิ้นนอนแผ่',d:'คนที่เล่นอยู่บนเตียงทิ้ง 1 ใบ'},
 rCup:{k:'a',q:3,ask:'มีเครื่องดื่มวางอยู่ใกล้มือไหม',y:2,n:'ชาเย็นใกล้มือ',d:'คนที่มีเครื่องดื่มใกล้มือจั่ว 2 ใบ'},
 rPet:{k:'a',q:2,ask:'เลี้ยงสัตว์อยู่ไหม',y:2,n:'ทาสประจำซอย',d:'คนที่เลี้ยงสัตว์จั่ว 2 ใบ'},
 rBorn:{k:'a',q:2,ask:'เกิดเดือนมกราคมถึงมิถุนายนไหม',y:2,n:'เกิดก่อนได้ก่อน',d:'คนที่เกิด ม.ค.–มิ.ย. จั่ว 2 ใบ'},
 rFeet:{k:'a',q:2,ask:'เท้าเปล่าอยู่ไหม',y:-1,n:'รองเท้าโดนคาบ',d:'คนที่เท้าเปล่าทิ้ง 1 ใบ'},
 rLate:{k:'a',q:2,ask:'เมื่อคืนนอนหลังเที่ยงคืนไหม',y:-2,n:'ตาคล้ำเป็นลูกชิ้นปิ้ง',d:'คนที่เมื่อคืนนอนหลังเที่ยงคืนทิ้ง 2 ใบ'},
 // ชี้ตัว: เลือกคนที่ตรงที่สุดในวง รวมตัวเองได้
 pHair:{k:'a',q:2,tg:1,any:1,y:3,n:'ผมจุ่มซอส',d:'ชี้คนที่ผมยาวที่สุดในวง เขาจั่ว 3 ใบ'},
 pLoud:{k:'a',q:3,tg:1,any:1,y:-3,n:'เสียงดังกว่าเตา',d:'ชี้คนที่เสียงดังที่สุดในวง เขาทิ้ง 3 ใบ'},
 pSlow:{k:'a',q:3,tg:1,any:1,y:-2,n:'เต่ายังแซง',d:'ชี้คนที่เล่นช้าที่สุดในวง เขาทิ้ง 2 ใบ'},
 pQuiet:{k:'a',q:2,tg:1,any:1,y:2,n:'เงียบแต่ฟาดเรียบ',d:'ชี้คนที่พูดน้อยที่สุดในวง เขาจั่ว 2 ใบ'},
 // โชว์สด: คนอื่นตัดสินว่าผ่านไหม
 sAnimal:{k:'a',q:3,show:'ทำเสียง#',n:'สวนสัตว์ข้างเตา',d:'ทำเสียงสัตว์ที่สุ่มได้ ถ้าวงให้ผ่าน จั่ว 4 ไม่ผ่าน ทิ้ง 2'},
 sSell:{k:'a',q:3,show:'โฆษณาขาย#ให้น่าซื้อ',n:'เร่เข้ามาจ้า',d:'พูดขายของที่สุ่มได้ ถ้าวงให้ผ่าน จั่ว 4 ไม่ผ่าน ทิ้ง 2'},
 // กับดักชีวิตจริง: m=เจ้าของกด “จับได้!” เอง give=เขาให้คุณ y=เขาทิ้ง me=คุณจั่ว
 mLaugh:{k:'t',q:2,m:1,give:2,n:'ขำไม่ออกแล้ว',d:'เมื่อมีคนหัวเราะ เขาให้การ์ดคุณ 2 ใบ'},
 mRude:{k:'t',q:2,m:1,y:3,n:'พริกใส่ปาก',d:'เมื่อมีคนพูดคำหยาบ เขาทิ้ง 3 ใบ'},
 mName:{k:'t',q:2,m:1,give:2,n:'เรียกแล้วต้องจ่าย',d:'เมื่อมีคนพูดชื่อคุณ เขาให้การ์ดคุณ 2 ใบ'},
 mPing:{k:'t',q:2,m:1,y:2,n:'ติ๊งเดียวเสียวไส้',d:'เมื่อมือถือของใครดัง เขาทิ้ง 2 ใบ'},
 mRush:{k:'t',q:2,m:1,y:2,n:'ไฟแรงไปไหม้หมด',d:'เมื่อมีคนเร่งให้คนอื่นเล่นเร็ว ๆ เขาทิ้ง 2 ใบ'},
 mHuh:{k:'t',q:2,m:1,me:3,n:'หูอุดด้วยลูกชิ้น',d:'เมื่อมีคนพูดว่า “อะไรนะ” คุณจั่ว 3 ใบ'},
 mEat:{k:'t',q:2,m:1,give:2,n:'เคี้ยวไม่ชวน',d:'เมื่อมีคนกินหรือดื่มระหว่างเล่น เขาให้การ์ดคุณ 2 ใบ'},
 mStand:{k:'t',q:2,m:1,y:3,n:'ลุกปุ๊บเสียที่',d:'เมื่อมีคนลุกจากที่นั่ง เขาทิ้ง 3 ใบ'},
 block:{k:'c',q:6,n:'ไม่เอาถุง',d:'ยกเลิกการ์ดที่เล่นใส่คุณ'},
 dodge:{k:'c',q:5,n:'แกล้งตาย',d:'คุณไม่โดนผลการ์ดนี้ และจั่ว 1 ใบ'},
 toss:{k:'c',q:3,n:'โยนให้โต๊ะโน้น',d:'ส่งผลการ์ดไปให้คนถัดไปแทน'},
 mirror:{k:'c',q:4,n:'เธอนั่นแหละ',d:'สะท้อนการหยิบ สั่งทิ้ง หรือข้ามตากลับไปที่คนเล่น'}};
const POOL={rShirt:0,rBad:0,sAnimal:['แมวหิว','ไก่ขัน','หมาเห่าไปรษณีย์','ช้างอารมณ์ดี','กบหน้าฝน','แพะงอน'],sSell:['อากาศ','ถุงเท้าข้างเดียว','ลูกชิ้นที่กัดไปแล้ว','ร่มมีรู','ก้อนหินธรรมดา','เงาของตัวเอง']};POOL.rShirt=POOL.rBad=['ดำ','ขาว','แดง','น้ำเงินหรือฟ้า','เขียว','ชมพู','เทา','เหลืองหรือส้ม','ดำ','ขาว'];
const WIN=10,RUSH=8,ok10=(g,n)=>g.r>=RUSH?n>=9:n===WIN,has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const R=n=>Math.floor(Math.random()*n);
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const newGame=seats=>{const deck=shuf(Object.keys(C).flatMap(k=>Array(C[k].q).fill(k)));
 return{id:'g'+Date.now().toString(36)+R(1e6),n:0,p:seats.map(s=>({name:s.name,id:s.id||'',away:false,h:deck.splice(0,3),tr:[],ten:false,low:false})),t:0,who:0,ph:'turn',r:1,left:1,acted:false,placed:false,deck,disc:[],pend:null,show:null,hits:[],seen:[],dir:1,lock:-1,mute:-1,last:'',k:0,log:['แจกการ์ดแล้ว '+seats[0].name+' เริ่มก่อน'],win:-1}};
const say=(g,s)=>{g.log=[s,...g.log].slice(0,8)};
const draw=(g,i,k)=>{let c=0;while(k-->0){if(!g.deck.length){g.deck=shuf(g.disc);g.disc=[]}if(!g.deck.length)break;g.p[i].h.push(g.deck.pop());c++}return c};
const lose=(g,i,k)=>{const h=g.p[i].h;let c=0;while(k-->0&&h.length){g.disc.push(h.splice(R(h.length),1)[0]);c++}return c};
const take=(g,a,b,k)=>{const h=g.p[b].h;let c=0;while(k-->0&&h.length){g.p[a].h.push(h.splice(R(h.length),1)[0]);c++}return c};
const TR={ // [ผลต่อคนที่ทำ x และเจ้าของ o]
 tTen:(g,x)=>lose(g,x,2),tNear:(g,x)=>lose(g,x,2),tThief:(g,x,o)=>take(g,o,x,3),tHit:(g,x)=>lose(g,x,2),tDraw:(g,x,o)=>take(g,o,x,2),tBig:(g,x)=>lose(g,x,3),tCtr:(g,x)=>lose(g,x,2),tLow:(g,x,o)=>draw(g,o,3)};
const watch=(g,q)=>{for(let z=0;z<40;z++){
  g.p.forEach((p,i)=>{const n=p.h.length;if(ok10(g,n)&&!p.ten){p.ten=true;say(g,p.name+' มี '+n+' ใบ จ่อชนะแล้ว! ใครก็ได้หยุดเขาที');q.push(['tTen',i])}else if(!ok10(g,n))p.ten=false;
   if(n<2&&!p.low){p.low=true;q.push(['tLow',i])}else if(n>1)p.low=false});
  if(!q.length)return;const[t,x,own]=q.shift();
  if(t==='tTen'&&!ok10(g,g.p[x].h.length))continue;
  for(let d=1;d<g.p.length;d++){const o=(x+d)%g.p.length;if(own!==undefined&&o!==own)continue;const j=g.p[o].tr.indexOf(t);if(j<0)continue;
   g.p[o].tr.splice(j,1);g.disc.push(t);TR[t](g,x,o);g.hits.push({c:t,o,x});say(g,g.p[x].name+' โดนกับดัก “'+C[t].n+'” ของ '+g.p[o].name);break}}};
const step=(g,i)=>(i+(g.dir||1)+g.p.length)%g.p.length;
const tick=g=>{g.t=step(g,g.t);g.k=(g.k||0)+1;if(g.k%g.p.length===0&&++g.r===RUSH)say(g,'ใกล้เก็บร้านแล้ว! จากนี้จั่วทีละ 2 และมี 9 ใบขึ้นไปก็ชนะ');if(g.lock===g.t)g.lock=-1;if(g.mute===g.t)g.mute=-1};
const next=g=>{for(tick(g);g.p[g.t].skip;tick(g)){g.p[g.t].skip=false;say(g,g.p[g.t].name+' ล้างจานอยู่ โดนข้ามตา')}g.who=g.t;g.ph='turn';g.left=1;g.acted=g.placed=false;g.pend=null;const p=g.p[g.t],n=p.h.length;
 if(ok10(g,n)&&(g.lock??-1)>=0)say(g,p.name+' ควรจะชนะ แต่ตอนนี้ห้ามใครชนะ');else if(ok10(g,n)){g.ph='end';g.win=g.t;say(g,p.name+' เริ่มตาด้วย '+n+' ใบ ชนะเลย!');return}
 watch(g,n>=7&&n<WIN?[['tNear',g.t]]:[])};
const after=(g,q)=>{watch(g,q);g.pend=null;if(g.left>0){g.ph='turn';g.who=g.t}else next(g)};
const pay=(g,i,k)=>k>0?draw(g,i,k):lose(g,i,-k);
const aim=(g,c,by,tg)=>C[c].any?(C[c].y<0&&tg!==by?[tg]:[]):({steal:1,dump:1,swap:1,sweep:1,jail:1,noCtr:1}[c]?[tg]:c==='rain'?g.p.map((_,i)=>i).filter(i=>i!==by):[]);
const usable=(c,m)=>C[m].k==='c'&&((m!=='mirror'&&m!=='toss')||['steal','dump','jail'].includes(c)||!!C[c].any);
const resolve=g=>{const{c,by,tg,ex}=g.pend,q=[],P=g.p,me=P[by],on=aim(g,c,by,tg).filter(i=>!ex.includes(i));let k;
 if(C[c].any&&!ex.includes(tg)){if(pay(g,tg,C[c].y)>2&&C[c].y>2&&tg===by)q.push(['tBig',by])}
 if(c==='d2')draw(g,by,2);
 if(c==='d3'&&draw(g,by,3)>2)q.push(['tBig',by]);
 if(c==='steal'&&on.length&&take(g,by,tg,2))q.push(['tThief',by,tg]);
 if(c==='dump'&&on.length)lose(g,tg,2);
 if(c==='swap'&&on.length)[me.h,P[tg].h]=[P[tg].h,me.h];
 if(c==='sweep'){if(on.length)g.disc.push(...P[tg].tr.splice(0));draw(g,by,1)}
 if(c==='rain')on.forEach(i=>lose(g,i,1));
 if(c==='party')P.forEach((_,i)=>draw(g,i,2));
 if(c==='pass'){const h=P.map(p=>p.h);P.forEach((p,i)=>p.h=h[(i-(g.dir||1)+h.length)%h.length])}
 if(c==='dice'){k=1+R(6);if(k<3)lose(g,by,2);else if(draw(g,by,k<5?2:4)>2)q.push(['tBig',by]);say(g,'เต๋าออก '+k+(k<3?' ท้องเสีย ทิ้ง 2':k<5?' อร่อย จั่ว 2':' อร่อยมาก จั่ว 4'))}
 if(c==='seven'){k=7-me.h.length;if(k<0)lose(g,by,-k);else if(draw(g,by,k)>2)q.push(['tBig',by])}
 if(c==='extra')g.left+=2;
 if(c==='rev'){g.dir=-(g.dir||1);draw(g,by,1)}
 if(c==='jail'&&on.length){P[tg].skip=true;say(g,P[tg].name+' ต้องไปล้างจาน ตาหน้าอดเล่น')}
 if(c==='lock')g.lock=by;if(c==='mute')g.mute=by;
 const shed=(i,t)=>{const x=P[i].h.filter(m=>C[m].k===t);P[i].h=P[i].h.filter(m=>C[m].k!==t);g.disc.push(...x);return x.length};
 if(c==='noCtr'&&on.length)say(g,P[tg].name+' ทิ้งการ์ดแก้เกม '+shed(tg,'c')+' ใบ');
 if(c==='noTrap')say(g,'ทุกคนทิ้งกับดักในมือ รวม '+P.reduce((a,_,i)=>a+shed(i,'t'),0)+' ใบ');
 if(c==='bin'){const own=g.disc.pop();for(let j=g.disc.length-1,z=2;j>=0&&z;j--)if(g.disc[j]!=='extra'){me.h.push(...g.disc.splice(j,1));z--}g.disc.push(own)}
 if(c!=='rain')on.forEach(i=>q.push(['tHit',by,i]));else if(on.length)on.forEach(i=>q.push(['tHit',by,i]));
 after(g,q)};
const RP=['ค้อน','กระดาษ','กรรไกร'];
const act=(g,a)=>{const w=g.who,p=g.p[w];if(g.ph==='end')return g;
 if(a.k==='skip'){const m=g.ph;say(g,'ข้ามตา '+p.name+' เพราะไม่ตอบ');act(g,m==='turn'?{k:g.acted?'done':'draw'}:m==='react'?{k:'no'}:m==='claim'?{k:'claim',v:0}:m==='rps'?{k:'rps',v:R(3)}:{k:'vote',v:(w+1+R(g.p.length-1))%g.p.length});p.away=true;return g}
 if(a.k!=='call')p.away=false;
 g.n++;if(g.ph==='turn'){g.hits=[]}
 if(a.k==='call'){g.seen=[...(g.seen||[]),a.x].slice(-40);const o=g.p.findIndex(q=>q.id===a.by),v=g.p[a.tg],j=o<0?-1:g.p[o].tr.indexOf(a.c);
  if(j<0||!v||o===a.tg||!C[a.c]?.m)return g;const c=C[a.c];g.p[o].tr.splice(j,1);g.disc.push(a.c);g.hits=[{c:a.c,o,x:a.tg}];
  if(c.give)take(g,o,a.tg,c.give);if(c.y)lose(g,a.tg,c.y);if(c.me)draw(g,o,c.me);say(g,g.p[o].name+' จับได้! '+v.name+' โดน “'+c.n+'”');watch(g,[]);return g}
 let c=p.h[a.i];
 if(g.ph==='turn'){
  if(a.k==='trap'&&!g.placed&&!g.acted&&c&&C[c].k==='t'&&p.tr.length<3){p.h.splice(a.i,1);p.tr.push(c);g.placed=true;g.show=null;say(g,p.name+' วางกับดักคว่ำไว้');watch(g,[])}
  else if(a.k==='draw'&&!g.acted){const n=p.h.length;const k=g.r>=RUSH?2:1;draw(g,w,k);g.left=0;g.show=null;say(g,p.name+' จั่ว '+k+' ใบ');after(g,n>=6?[['tDraw',w]]:[])}
  else if(a.k==='done'&&g.acted){g.left=0;after(g,[])}
  else if(a.k==='play'&&c&&C[c].k==='a'&&(!C[c].tg||(g.p[a.tg]&&(a.tg!==w||C[c].any)))){
   p.h.splice(a.i,1);g.disc.push(c);g.left--;g.acted=true;let tg=C[c].tg?a.tg:-1;g.show={c,by:w,tg};
   say(g,p.name+' เล่น “'+C[c].n+'”'+(tg>=0?' ใส่ '+g.p[tg].name:''));
   if(c==='echo'){if(!g.last||!has(C,g.last)){draw(g,w,1);say(g,'ยังไม่มีอะไรให้ทำซ้ำ จั่ว 1 ใบแทน');after(g,[]);return g}
    c=g.last;tg=C[c].tg?(w+1+R(g.p.length-1))%g.p.length:-1;say(g,'ทำซ้ำ “'+C[c].n+'”'+(tg>=0?' ใส่ '+g.p[tg].name:''))}
   g.last=c;g.pend={c,by:w,tg,ex:[],v:[]};
   if(c==='stare'){g.ph='claim';g.pend.q='คุณกะพริบตาก่อน '+p.name+' ไหม';g.pend.ask=[tg];g.who=tg}
   else if(c==='rps'){g.ph='rps';g.pend.ask=[w,tg];g.who=w}
   else if(C[c].ask||C[c].show){const z=POOL[c]?POOL[c][R(POOL[c].length)]:'';g.ph='claim';g.pend.q=(C[c].ask||C[c].show).replace('#',z);if(z)say(g,C[c].ask?'สีที่สุ่มได้คือ '+z:'โจทย์คือ '+g.pend.q);
    g.pend.ask=g.p.map((_,i)=>(w+i)%g.p.length).slice(C[c].ask?0:1);g.who=g.pend.ask[0]}
   else if(c==='vote'){g.ph='vote';g.pend.ask=g.p.map((_,i)=>(w+i)%g.p.length);g.who=w}
   else{g.pend.ask=aim(g,c,w,tg).filter(i=>(g.mute??-1)<0&&g.p[i].h.some(m=>usable(c,m)));if(g.pend.ask.length){g.ph='react';g.who=g.pend.ask[0]}else resolve(g)}}}
 else if(g.ph==='react'){const d=g.pend;
  const cont=()=>{d.ask.shift();if(d.ask.length)g.who=d.ask[0];else resolve(g)};
  if(a.k==='no')cont();
  else if(a.k==='ctr'&&c&&usable(d.c,c)){p.h.splice(a.i,1);g.disc.push(c);g.show={c,by:w,tg:d.by};say(g,p.name+' สวนด้วย “'+C[c].n+'”');
   const q=[['tCtr',w]];
   if(c==='block'){g.left=Math.max(0,g.left);after(g,q)}
   else if(c==='dodge'){d.ex.push(w);draw(g,w,1);watch(g,q);cont()}
   else if(c==='toss'){watch(g,q);const t=step(g,w);d.tg=t;d.ask=[];g.show.tg=t;say(g,'การ์ดกระเด็นไปหา '+g.p[t].name);
    if(t===d.by&&d.c==='steal'){lose(g,t,2);after(g,[])}else if(t===d.by&&d.c==='jail'){g.p[t].skip=true;after(g,[])}else if(t===d.by&&C[d.c].any){pay(g,t,C[d.c].y);after(g,[])}else if(t===d.by){lose(g,t,2);after(g,[])}
    else if(g.p[t].h.some(m=>usable(d.c,m))){d.ask=[t];g.who=t}else resolve(g)}
   else{watch(g,q);d.tg=d.by;d.by=w;resolve(g)}}}
 else if(g.ph==='claim'&&a.k==='claim'){const d=g.pend,c=C[d.c];if(a.v)d.v.push(w);d.ask.shift();
  if(d.ask.length)g.who=d.ask[0];else if(d.c==='stare'){const[x,y]=a.v?[d.by,d.tg]:[d.tg,d.by];take(g,x,y,3);say(g,g.p[y].name+' กะพริบก่อน เสียการ์ดให้ '+g.p[x].name+' 3 ใบ');after(g,[])}
  else if(c.ask){d.v.forEach(i=>pay(g,i,c.y));say(g,d.v.length?d.v.map(i=>g.p[i].name).join(', ')+(c.y>0?' จั่ว ':' ทิ้ง ')+Math.abs(c.y)+' ใบ':'ไม่มีใครเข้าเงื่อนไขเลย');after(g,[])}
  else{const ok=d.v.length*2>=g.p.length-1,q=[];if(ok){if(draw(g,d.by,4)>2)q.push(['tBig',d.by])}else lose(g,d.by,2);say(g,g.p[d.by].name+(ok?' โชว์ผ่าน! จั่ว 4 ใบ':' โชว์ไม่ผ่าน ทิ้ง 2 ใบ'));after(g,q)}}
 else if(g.ph==='rps'&&a.k==='rps'&&[0,1,2].includes(a.v)){const d=g.pend;d.v.push(a.v);d.ask.shift();
  if(d.ask.length)g.who=d.ask[0];else{const[x,y]=d.v,r=(x-y+3)%3,A=g.p[d.by].name,B=g.p[d.tg].name;say(g,A+' ออก'+RP[x]+' '+B+' ออก'+RP[y]+(r?' '+(r===1?A:B)+' ชนะ':' เสมอ'));
   if(r===1)take(g,d.by,d.tg,3);else if(r===2)take(g,d.tg,d.by,3);else{draw(g,d.by,1);draw(g,d.tg,1)}after(g,[])}}
 else if(g.ph==='vote'&&a.k==='vote'&&g.p[a.v]){const d=g.pend;d.v.push(a.v);d.ask.shift();
  if(d.ask.length)g.who=d.ask[0];else{const n=g.p.map((_,i)=>d.v.filter(v=>v===i).length),m=Math.max(...n),l=n.flatMap((v,i)=>v===m?[i]:[]);l.forEach(i=>lose(g,i,2));say(g,'ผลโหวต: '+l.map(i=>g.p[i].name).join(' และ ')+' กินไม่จ่าย ทิ้ง 2 ใบ');after(g,[])}}
 return g};
export{C,WIN,RUSH,ok10,has,newGame,usable,RP,act};
