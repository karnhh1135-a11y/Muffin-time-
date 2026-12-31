// กติกาและการ์ดทั้งหมด ใช้ร่วมกันทั้งหน้าเว็บและเซิร์ฟเวอร์ แก้การ์ดที่ไฟล์นี้
// k: a=แอ็กชัน t=กับดัก c=แก้เกม | q=จำนวนใบในกอง | tg=ต้องเลือกเป้าหมาย
const C={
 // พื้นฐาน
 d2:{k:'a',q:8,n:'เคสยกเลิก',d:'จั่ว 2 ใบ'},
 d3:{k:'a',q:9,n:'ได้พักเต็มชั่วโมง',d:'จั่ว 3 ใบ'},
 steal:{k:'a',q:5,tg:1,n:'ขอแบ่งเคสหน่อย',d:'หยิบ 2 ใบ จากมือใครก็ได้'},
 steal3:{k:'a',q:3,tg:1,n:'ยกไปทั้งแฟ้ม',d:'หยิบ 3 ใบ จากมือ 1 คน'},
 stealAll:{k:'a',q:3,n:'เก็บค่าขนมรายวัน',d:'หยิบ 1 ใบ จากทุกคน'},
 stealTop:{k:'a',q:3,n:'คนรวยต้องแบ่ง',d:'หยิบ 3 ใบ จากคนที่การ์ดเยอะที่สุด'},
 even:{k:'a',q:2,tg:1,n:'หารเท่านะเพื่อน',d:'เอาการ์ดในมือรวมกับ 1 คน แล้วแบ่งครึ่ง เศษเป็นของคุณ'},
 stealTrap:{k:'a',q:2,tg:1,n:'แอบเปิดลิ้นชัก',d:'ขโมยกับดักที่หมอบไว้ทั้งหมดของ 1 คนเข้ามือคุณ'},
 dump:{k:'a',q:5,tg:1,n:'เคสแทรก',d:'เลือก 1 คน ทิ้ง 2 ใบ'},
 swap:{k:'a',q:3,tg:1,n:'สลับเวรกะทันหัน',d:'สลับการ์ดทั้งมือกับ 1 คน'},
 sweep:{k:'a',q:2,tg:1,n:'หัวหน้าเดินตรวจ',d:'รื้อกับดักทั้งหมดของ 1 คน แล้วคุณจั่ว 1 ใบ'},
 rain:{k:'a',q:2,n:'ระบบล่มทั้งโรงบาล',d:'คนอื่นทุกคน ทิ้ง 1 ใบ'},
 party:{k:'a',q:2,n:'ขนมฝากจากญี่ปุ่น',d:'ทุกคน จั่ว 2 ใบ'},
 pass:{k:'a',q:2,n:'ส่งเวร',d:'ทุกคนส่งการ์ดทั้งมือให้คนถัดไป'},
 dice:{k:'a',q:3,n:'ดวงคิวหมอวันนี้',d:'ทอยเต๋า 1–2 ทิ้ง 2 ใบ, 3–4 จั่ว 2 ใบ, 5–6 จั่ว 4 ใบ'},
 seven:{k:'a',q:2,n:'เคลียร์โต๊ะ',d:'ปรับมือคุณให้เหลือ 7 ใบ ขาดจั่ว เกินทิ้ง'},
 extra:{k:'a',q:2,n:'กาแฟแก้วที่ห้า',d:'เล่นแอ็กชันเพิ่มได้อีก 2 ใบ ในตานี้'},
 bin:{k:'a',q:2,n:'กู้ไฟล์จากถังขยะ',d:'หยิบ 2 ใบ ล่าสุดที่เพิ่งถูกทิ้ง (ยกเว้นกาแฟ)'},
 rps:{k:'a',q:4,tg:1,n:'จังเก้นหาคนรับเคส',d:'เป่ายิ้งฉุบกับ 1 คน ผู้แพ้ให้ผู้ชนะ 3 ใบ'},
 vote:{k:'a',q:3,vq:'ใครควรรับเคสห้าโมงเย็น?',vr:'รับเคสไป',n:'ใครรับเคสห้าโมงเย็น',d:'ทุกคนโหวต คนโดนมากสุด ทิ้ง 2 ใบ'},
 stare:{k:'a',q:2,tg:1,duel:'กะพริบก่อน',how:'มองหน้ากัน นับ 3 แล้วเริ่มจ้อง',n:'จ้องตากันหน่อย',d:'แข่งจ้องตากับ 1 คน ใครกะพริบก่อนให้อีกฝ่าย 3 ใบ'},
 // เปลี่ยนกฎ
 rev:{k:'a',q:2,n:'ตารางเปลี่ยนอีกแล้ว',d:'กลับทิศการเล่น แล้วคุณจั่ว 1 ใบ'},
 jail:{k:'a',q:3,tg:1,n:'ติดเคสยาว',d:'เลือก 1 คน ข้ามตาถัดไปของเขา'},
 lock:{k:'a',q:2,n:'ยังไม่ได้ตอกบัตรออก',d:'ห้ามใครชนะ จนกว่าจะวนมาถึงตาคุณ'},
 mute:{k:'a',q:2,n:'หมอพูดไม่เว้นวรรค',d:'ห้ามทุกคนแก้เกม จนกว่าจะวนมาถึงตาคุณ'},
 noCtr:{k:'a',q:2,tg:1,n:'ลืมดิกไว้ที่บ้าน',d:'เลือก 1 คน ทิ้งการ์ดแก้เกมทุกใบในมือ'},
 noTrap:{k:'a',q:2,n:'วันนี้มีอบรม',d:'ทุกคนทิ้งกับดักทุกใบในมือ'},
 echo:{k:'a',q:3,n:'รบกวนแปลซ้ำอีกรอบ',d:'ทำซ้ำแอ็กชันใบล่าสุด เป้าหมายสุ่ม'},
 // กฎใหม่: ru=ช่องของกฎ กฎช่องเดียวกันใบใหม่ทับใบเก่า มีผลกับทุกคนจนกว่าจะโดนทับหรือล้าง
 ruWin8:{k:'a',q:2,ru:'win',rt:'ชนะที่ 8 ใบ',n:'วันนี้เลิกเร็ว',d:'กฎใหม่: ชนะที่ 8 ใบพอดี แทน 10 ใบ'},
 ruWin12:{k:'a',q:2,ru:'win',rt:'ชนะที่ 12 ใบ',n:'โอทีทั้งทีม',d:'กฎใหม่: ชนะที่ 12 ใบพอดี แทน 10 ใบ'},
 ruDraw:{k:'a',q:2,ru:'draw',rt:'จั่วเพิ่มอีก 1 ใบ',n:'บริษัทขึ้นเงินเดือน',d:'กฎใหม่: ทุกครั้งที่เลือกจั่ว ได้เพิ่มอีก 1 ใบ'},
 ruMust:{k:'a',q:2,ru:'draw',rt:'มีแอ็กชันต้องเล่น ห้ามจั่ว',n:'ห้ามอู้งาน',d:'กฎใหม่: ถ้ามีแอ็กชันในมือต้องเล่น ห้ามเลือกจั่ว'},
 ruTwo:{k:'a',q:2,ru:'play',rt:'เล่นแอ็กชันได้ตาละ 2 ใบ',n:'คนน้อยงานสองเท่า',d:'กฎใหม่: ทุกคนเล่นแอ็กชันได้ตาละ 2 ใบ'},
 ruShow:{k:'a',q:2,ru:'trap',rt:'กับดักทุกใบต้องหงาย',n:'องค์กรโปร่งใส',d:'กฎใหม่: กับดักที่หมอบไว้ ทุกคนมองเห็นหมด'},
 ruHelp:{k:'a',q:2,ru:'turn',rt:'เริ่มตาด้วย 0–3 ใบ จั่วฟรี 2',n:'สวัสดิการพนักงาน',d:'กฎใหม่: ใครเริ่มตาด้วย 0–3 ใบ จั่ว 2 ใบ ฟรี'},
 ruTax:{k:'a',q:2,ru:'turn',rt:'เริ่มตาด้วย 7 ใบขึ้นไป เสียภาษี 1',n:'หักภาษี ณ ที่จ่าย',d:'กฎใหม่: ใครเริ่มตาด้วย 7 ใบขึ้นไปแต่ยังไม่ชนะ ทิ้ง 1 ใบ'},
 ruOwn:{k:'a',q:4,ru:'own',n:'หัวหน้าออกกฎเอง',d:'พิมพ์กฎของคุณเองให้ทั้งวงทำตาม ใครฝ่าฝืน ทิ้ง 2 ใบ'},
 ruClear:{k:'a',q:2,n:'กลับไปใช้คู่มือเดิม',d:'ล้างกฎใหม่ กฎพิเศษ และคำสาปทั้งหมด แล้วคุณจั่ว 2 ใบ'},
 // ถามทั้งวง: ask=คำถาม y=จำนวนใบสำหรับคนตอบใช่ (+จั่ว -ทิ้ง)
 rShirt:{k:'a',q:3,ask:'มีของสี#ติดตัวอยู่ไหม (เสื้อ ปากกา สายคล้องบัตร ก็ได้)',y:2,n:'สีมงคลประจำเวร',d:'สุ่มสี ใครมีของสีนั้นติดตัว จั่ว 2 ใบ'},
 rBad:{k:'a',q:2,ask:'มีของสี#ติดตัวอยู่ไหม (เสื้อ ปากกา สายคล้องบัตร ก็ได้)',y:-2,n:'สีกาลกิณีประจำเวร',d:'สุ่มสี ใครมีของสีนั้นติดตัว ทิ้ง 2 ใบ'},
 rCase:{k:'a',q:3,ask:'วันนี้ล่ามไปแล้วอย่างน้อย 1 เคสไหม',y:2,n:'เปิดเคสแล้ววันนี้',d:'คนที่วันนี้ล่ามไปแล้วอย่างน้อย 1 เคส จั่ว 2 ใบ'},
 rPen:{k:'a',q:2,ask:'ตอนนี้ไม่มีปากกาติดตัวใช่ไหม',y:-2,n:'ปากกาหายอีกแล้ว',d:'คนที่ไม่มีปากกาติดตัว ทิ้ง 2 ใบ'},
 rBadge:{k:'a',q:2,ask:'มีบัตรพนักงานอยู่กับตัวไหม',y:2,n:'ห้อยบัตรด้วยครับ',d:'คนที่มีบัตรพนักงานอยู่กับตัว จั่ว 2 ใบ'},
 rLine:{k:'a',q:3,ask:'มีแชตงานที่ยังไม่ได้อ่านไหม',y:-2,n:'ไลน์งาน 99+',d:'คนที่มีแชตงานยังไม่ได้อ่าน ทิ้ง 2 ใบ'},
 rJlpt:{k:'a',q:2,ask:'เคยสอบ JLPT ไหม',y:2,n:'ใบผ่านสงคราม JLPT',d:'คนที่เคยสอบ JLPT จั่ว 2 ใบ'},
 rDict:{k:'a',q:3,ask:'วันนี้เปิดดิกหรือค้นศัพท์ไปแล้วไหม',y:2,n:'ศัพท์นี้ไม่มีในตำรา',d:'คนที่วันนี้เปิดดิกหรือค้นศัพท์ จั่ว 2 ใบ'},
 rSlip:{k:'a',q:2,ask:'สัปดาห์นี้เผลอพูดญี่ปุ่นใส่คนไทยไหม',y:-2,n:'สมองสลับภาษาไม่ทัน',d:'คนที่สัปดาห์นี้เผลอพูดญี่ปุ่นใส่คนไทย ทิ้ง 2 ใบ'},
 rBatt:{k:'a',q:2,ask:'แบตมือถือต่ำกว่า 50% ไหม',y:-2,n:'โทรตามไม่ติด',d:'คนที่แบตมือถือต่ำกว่า 50% ทิ้ง 2 ใบ'},
 rCup:{k:'a',q:2,ask:'มีเครื่องดื่มวางอยู่ใกล้มือไหม',y:2,n:'ชาเย็นใกล้มือ',d:'คนที่มีเครื่องดื่มใกล้มือ จั่ว 2 ใบ'},
 rGrab:{k:'a',q:2,ask:'วันนี้นั่งแกร็บมาทำงานไหม',y:-2,n:'ค่าแกร็บกินเงินเดือน',d:'คนที่วันนี้นั่งแกร็บมาทำงาน ทิ้ง 2 ใบ'},
 rBts:{k:'a',q:2,ask:'วันนี้นั่ง BTS มาทำงานไหม',y:2,n:'ยืนมาตั้งแต่ต้นสาย',d:'คนที่วันนี้นั่ง BTS มาทำงาน จั่ว 2 ใบ'},
 rCar:{k:'a',q:2,ask:'วันนี้ขับรถส่วนตัวมาทำงานไหม',y:-1,n:'วนหาที่จอดสามรอบ',d:'คนที่วันนี้ขับรถส่วนตัวมา ทิ้ง 1 ใบ'},
 rMask:{k:'a',q:3,ask:'ตอนนี้ใส่แมสก์อยู่ไหม',y:-2,n:'ใต้แมสก์ยิ้มอยู่ใช่ไหม',d:'คนที่ใส่แมสก์อยู่ ทิ้ง 2 ใบ'},
 rSnack:{k:'a',q:2,give:1,ask:'มีขนมหรือลูกอมอยู่กับตัวไหม',y:-1,n:'ขอขนมกินหน่อย',d:'คนที่มีขนมหรือลูกอมอยู่กับตัว ให้การ์ดคุณคนละ 1 ใบ'},
 rOlder:{k:'a',q:2,give:1,ask:'ทำงานที่นี่มานานกว่าคนเล่นไหม',y:-1,n:'รุ่นพี่เลี้ยงน้อง',d:'คนที่ทำงานมานานกว่าคุณ ให้การ์ดคุณคนละ 1 ใบ'},
 rIsan:{k:'a',q:2,ask:'เป็นคนอีสานไหม ถ้าใช่ อธิบายที: #',y:-2,lb:'อธิบายที: ',n:'คนอีสาน อธิบายที',d:'คนอีสานทุกคน ทิ้ง 2 ใบ แล้วอธิบายเรื่องที่สุ่มได้ให้วงฟัง'},
 rSouth:{k:'a',q:2,ask:'เป็นคนใต้ไหม ถ้าใช่ อธิบายที: #',y:-2,lb:'อธิบายที: ',n:'คนใต้ อธิบายที',d:'คนใต้ทุกคน ทิ้ง 2 ใบ แล้วอธิบายเรื่องที่สุ่มได้ให้วงฟัง'},
 rBkk:{k:'a',q:2,ask:'เป็นคนกรุงเทพไหม ถ้าใช่ อธิบายที: #',y:-2,lb:'อธิบายที: ',n:'คนกรุงเทพ อธิบายที',d:'คนกรุงเทพทุกคน ทิ้ง 2 ใบ แล้วอธิบายเรื่องที่สุ่มได้ให้วงฟัง'},
 rNorth:{k:'a',q:2,ask:'เป็นคนเหนือไหม ถ้าใช่ อธิบายที: #',y:-2,lb:'อธิบายที: ',n:'คนเหนือ อธิบายที',d:'คนเหนือทุกคน ทิ้ง 2 ใบ แล้วอธิบายเรื่องที่สุ่มได้ให้วงฟัง'},
 rLateIn:{k:'a',q:2,ask:'วันนี้เข้างานสายไหม',y:-2,n:'รถติดครับหัวหน้า',d:'คนที่วันนี้เข้างานสาย ทิ้ง 2 ใบ'},
 // ชี้ตัวแบบสุ่มโจทย์: pk=คำถาม สุ่มก่อนแล้วคนเล่นค่อยชี้
 pMost:{k:'a',q:3,any:1,pk:'ใครเข้าสาขา # บ่อยที่สุด',y:2,n:'เจ้าถิ่นประจำสาขา',d:'สุ่มสาขา ชี้คนที่เข้าบ่อยที่สุด เขาจั่ว 2 ใบ'},
 pLeast:{k:'a',q:3,any:1,pk:'ใครเข้าสาขา # น้อยที่สุด',y:-2,n:'หลงทางในสาขา',d:'สุ่มสาขา ชี้คนที่เข้าน้อยที่สุด เขาทิ้ง 2 ใบ'},
 pFar:{k:'a',q:3,vq:'ใครบ้านไกลที่สุด?',vr:'บ้านไกลสุด',n:'บ้านไกลเหมือนอยู่คนละจังหวัด',d:'ทุกคนโหวตว่าใครบ้านไกลที่สุด คนโดนมากสุด ทิ้ง 2 ใบ'},
 pNear:{k:'a',q:2,tg:1,any:1,give:1,y:-2,n:'บ้านใกล้มาสายทำไม',d:'ชี้คนที่บ้านใกล้ที่สุด คุณหยิบ 2 ใบ จากเขา'},
 pOt:{k:'a',q:2,tg:1,any:1,y:3,n:'โอทีจนยามจำหน้าได้',d:'ชี้คนที่ OT บ่อยสุดเดือนนี้ เขาจั่ว 3 ใบ'},
 pAl:{k:'a',q:2,tg:1,any:1,y:-2,n:'ลาไปเที่ยวอีกแล้ว',d:'ชี้คนที่ใช้ AL เยอะสุดเดือนนี้ เขาทิ้ง 2 ใบ'},
 pMl:{k:'a',q:2,tg:1,any:1,y:2,n:'พักผ่อนเยอะ ๆ นะ',d:'ชี้คนที่ใช้ ML เยอะสุดเดือนนี้ เขาจั่ว 2 ใบ'},
 // ชี้ตัว: เลือกคนที่ตรงที่สุดในวง รวมตัวเองได้
 pBusy:{k:'a',q:2,tg:1,any:1,y:3,n:'ราชาคิวแน่น',d:'ชี้คนที่เคสเยอะสุดวันนี้ เขาจั่ว 3 ใบ'},
 pSenior:{k:'a',q:2,tg:1,any:1,y:2,n:'เซมไปผู้รู้ทุกตึก',d:'ชี้คนที่ทำงานที่นี่นานที่สุด เขาจั่ว 2 ใบ'},
 pHand:{k:'a',q:2,tg:1,any:1,y:-2,n:'ลายมือหมอเรียกพ่อ',d:'ชี้คนที่ลายมืออ่านยากที่สุด เขาทิ้ง 2 ใบ'},
 pLoud:{k:'a',q:2,tg:1,any:1,y:-3,n:'เบาเสียงในวอร์ดค่ะ',d:'ชี้คนที่เสียงดังที่สุดในวง เขาทิ้ง 3 ใบ'},
 pSlow:{k:'a',q:2,tg:1,any:1,y:-2,n:'คนไข้รอนานแล้วนะ',d:'ชี้คนที่เล่นช้าที่สุดในวง เขาทิ้ง 2 ใบ'},
 // ร้องเพลง: # = คำที่สุ่มจาก POOL (show=ร้องแล้วให้วงตัดสิน ใส่ tg=ท้าคนอื่นร้อง, duel=ผลัดกันร้องจนมีคนนึกไม่ออก)
 sSing:{k:'a',q:4,s:1,show:'ร้องท่อนเพลงที่มีคำว่า “#”',n:'ขอเพลงนึงค่ะ',d:'สุ่มคำ ร้องเพลงที่มีคำนั้น วงให้ผ่าน จั่ว 4 ใบ ไม่ผ่าน ทิ้ง 2 ใบ'},
 sDare:{k:'a',q:3,s:1,tg:1,show:'ร้องท่อนเพลงที่มีคำว่า “#”',n:'เชิญบนเวทีค่ะ',d:'ท้า 1 คนร้องเพลงที่มีคำสุ่ม ผ่านเขาจั่ว 2 ใบ ไม่ผ่านคุณหยิบ 3 ใบ'},
 sDuel:{k:'a',q:3,s:1,tg:1,duel:'นึกเพลงไม่ออก',how:'ผลัดกันร้องเพลงที่มีคำนี้ ห้ามซ้ำเพลง',n:'ศึกชิงไมค์ในห้องพัก',d:'ผลัดกันร้องเพลงที่มีคำสุ่มกับ 1 คน ใครนึกไม่ออกก่อน ให้อีกฝ่าย 3 ใบ'},
 sAll:{k:'a',q:3,s:1,ask:'วนกันร้องเพลงที่มีคำว่า “#”',yn:['ร้องไม่ออก','ร้องได้'],y:-2,n:'ไมค์วนรอบวง',d:'สุ่มคำ ทุกคนวนกันร้อง ใครร้องไม่ออก ทิ้ง 2 ใบ'},
 // คำสาป: z=สิ่งที่ต้องทำจนกว่าจะวนมาถึงตาคนเล่น พลาดแล้วคนเล่นกดหยิบ 3 ใบ (มี tg=สาป 1 คน ไม่มี=ทุกคนยกเว้นคนเล่น)
 zMeow:{k:'a',q:3,tg:1,z:'ลงท้ายทุกประโยคด้วย “เมี้ยว”',n:'ทาสแมวเต็มตัว',d:'เลือก 1 คน ลงท้ายทุกประโยคด้วย “เมี้ยว” จนถึงตาคุณ พลาดเสีย 3 ใบ'},
 zEng:{k:'a',q:3,tg:1,z:'ห้ามพูดคำภาษาอังกฤษ',n:'งดคำอังกฤษ',d:'เลือก 1 คน ห้ามพูดคำภาษาอังกฤษ จนถึงตาคุณ พลาดเสีย 3 ใบ'},
 zName:{k:'a',q:3,tg:1,z:'พูด “ข้าพเจ้า” แทนตัวเอง เรียกคนอื่นว่า “ท่าน”',n:'ข้าพเจ้าขอเรียนท่าน',d:'เลือก 1 คน พูด “ข้าพเจ้า” แทนตัวเอง เรียกคนอื่นว่า “ท่าน” จนถึงตาคุณ พลาดเสีย 3 ใบ'},
 zNo:{k:'a',q:3,tg:1,z:'ห้ามพูดคำว่า “ไม่”',n:'บริการด้วยใจ',d:'เลือก 1 คน ห้ามพูดคำว่า “ไม่” จนถึงตาคุณ พลาดเสีย 3 ใบ'},
 zAllYes:{k:'a',q:3,z:'ห้ามพูด “ค่ะ” “ครับ”',n:'งดหางเสียงชั่วคราว',d:'ทุกคนยกเว้นคุณ ห้ามพูด “ค่ะ” “ครับ” จนถึงตาคุณ พลาดเสีย 3 ใบ'},
 // กับดักอัตโนมัติ
 tTen:{k:'t',q:3,n:'โดนเรียกก่อนเลิกงาน',d:'เมื่อมีคนถือการ์ดครบจำนวนที่ชนะ เขาทิ้ง 2 ใบ'},
 tNear:{k:'t',q:2,n:'ตารางแน่นเกินไป',d:'เมื่อมีคนเริ่มตาด้วย 7–9 ใบ เขาทิ้ง 2 ใบ'},
 tThief:{k:'t',q:2,n:'ยืมแล้วเซ็นชื่อด้วย',d:'เมื่อมีคนหยิบการ์ดจากคุณ คุณหยิบคืน 3 ใบ'},
 tHit:{k:'t',q:2,n:'หัวหน้ายืนข้างหลัง',d:'เมื่อมีคนเล่นการ์ดใส่คุณสำเร็จ เขาทิ้ง 2 ใบ'},
 tDraw:{k:'t',q:2,n:'ใครหยิบปากกาไป',d:'เมื่อคนที่มี 6 ใบขึ้นไปเลือกจั่ว คุณหยิบ 2 ใบ จากเขา'},
 tBig:{k:'t',q:2,n:'รับเคสเกินตัว',d:'เมื่อมีคนได้จั่ว 3 ใบขึ้นไปจากแอ็กชันของตัวเอง เขาทิ้ง 3 ใบ'},
 tCtr:{k:'t',q:1,n:'ข้ออ้างฟังไม่ขึ้น',d:'เมื่อมีคนใช้การ์ดแก้เกม เขาทิ้ง 2 ใบ'},
 tLow:{k:'t',q:1,n:'รับเคสแทนให้ก็ได้',d:'เมื่อมีคนเหลือ 0–1 ใบ คุณจั่ว 3 ใบ'},
 tLucky:{k:'t',q:2,n:'เลี้ยงข้าวหน่อยสิ',d:'เมื่อมีคนถูกชี้ตัวแล้วได้จั่ว คุณหยิบ 2 ใบ จากเขา'},
 tNosy:{k:'t',q:2,n:'ถามเรื่องส่วนตัวทำไม',d:'เมื่อมีคนเล่นการ์ดถามทั้งวง เขาทิ้ง 2 ใบ'},
 tPlace:{k:'t',q:2,n:'หมอบอะไรไว้เหรอ',d:'เมื่อมีคนวางกับดัก เขาทิ้ง 2 ใบ'},
 // กับดักชีวิตจริง: m=เจ้าของกด “จับได้!” เอง give=เขาให้คุณ y=เขาทิ้ง me=คุณจั่ว
 mJp:{k:'t',q:2,m:1,y:2,n:'หลุดญี่ปุ่น',d:'เมื่อมีคนพูดภาษาญี่ปุ่น เขาทิ้ง 2 ใบ'},
 mWork:{k:'t',q:2,m:1,me:2,n:'พักแล้วยังคุยงาน',d:'เมื่อมีคนพูดเรื่องงาน คุณจั่ว 2 ใบ'},
 mSorry:{k:'t',q:2,m:1,me:3,n:'ซุมิมาเซ็นอีกแล้ว',d:'เมื่อมีคนพูดขอโทษ (ภาษาไหนก็ได้) คุณจั่ว 3 ใบ'},
 mAgain:{k:'t',q:2,m:1,me:3,n:'ขออีกรอบได้ไหมคะ',d:'เมื่อมีคนพูดว่า “อะไรนะ” หรือขอให้พูดซ้ำ คุณจั่ว 3 ใบ'},
 mTired:{k:'t',q:2,m:1,me:2,n:'บ่นแล้วเคสมา',d:'เมื่อมีคนบ่นว่าเหนื่อยหรือง่วง คุณจั่ว 2 ใบ'},
 mPing:{k:'t',q:2,m:1,give:2,n:'สายเข้าพอดี',d:'เมื่อมือถือของใครดังหรือสั่น เขาให้คุณ 2 ใบ'},
 mName:{k:'t',q:2,m:1,give:2,n:'เรียกหาล่ามเหรอ',d:'เมื่อมีคนพูดชื่อคุณ เขาให้คุณ 2 ใบ'},
 mLaugh:{k:'t',q:2,m:1,give:2,n:'กลั้นขำในห้องตรวจ',d:'เมื่อมีคนหัวเราะ เขาให้คุณ 2 ใบ'},
 mStand:{k:'t',q:2,m:1,y:2,n:'ลุกไปรับเคสเหรอ',d:'เมื่อมีคนลุกจากที่นั่ง เขาทิ้ง 2 ใบ'},
 mSite:{k:'t',q:2,m:1,y:2,n:'หลุดชื่อสาขา',d:'เมื่อมีคนพูดชื่อสาขา (SKV, SMH, MPH, BGH, DYM, BMH) เขาทิ้ง 2 ใบ'},
 mRoad:{k:'t',q:2,m:1,give:2,n:'บ่นรถติดเหรอ',d:'เมื่อมีคนพูดเรื่องรถติดหรือการเดินทาง เขาให้คุณ 2 ใบ'},
 mLeave:{k:'t',q:2,m:1,me:2,n:'ใบลายังไม่อนุมัติ',d:'เมื่อมีคนพูดเรื่องวันหยุดหรือวันลา คุณจั่ว 2 ใบ'},
 // จับท่าทาง
 mHum:{k:'t',q:2,m:1,me:2,n:'ฮัมเพลงทำไมคะ',d:'เมื่อมีคนฮัมหรือร้องเพลงนอกโจทย์ คุณจั่ว 2 ใบ'},
 mYawn:{k:'t',q:2,m:1,me:2,n:'หาวแล้วติดกัน',d:'เมื่อมีคนหาว คุณจั่ว 2 ใบ'},
 mFace:{k:'t',q:2,m:1,y:2,n:'มือไปไหนเอ่ย',d:'เมื่อมีคนจับหน้าหรือจับผมตัวเอง เขาทิ้ง 2 ใบ'},
 mSip:{k:'t',q:2,m:1,give:2,n:'จิบแล้วไม่แบ่ง',d:'เมื่อมีคนดื่มน้ำหรือกินขนม เขาให้คุณ 2 ใบ'},
 mChin:{k:'t',q:2,m:1,y:2,n:'คิดหนักเลยนะ',d:'เมื่อมีคนกอดอกหรือเท้าคาง เขาทิ้ง 2 ใบ'},
 mNeck:{k:'t',q:2,m:1,me:2,n:'ออฟฟิศซินโดรม',d:'เมื่อมีคนบิดขี้เกียจหรือนวดคอ คุณจั่ว 2 ใบ'},
 mNod:{k:'t',q:2,m:1,give:2,n:'พยักหน้าแบบญี่ปุ่น',d:'เมื่อมีคนพยักหน้า เขาให้คุณ 2 ใบ'},
 mClock:{k:'t',q:2,m:1,me:2,n:'รอเลิกงานอยู่ล่ะสิ',d:'เมื่อมีคนมองนาฬิกา คุณจั่ว 2 ใบ'},
 mTug:{k:'t',q:2,m:1,y:2,n:'แมสก์หลุดจมูก',d:'เมื่อมีคนจับหรือดึงแมสก์ เขาทิ้ง 2 ใบ'},
 mSlap:{k:'t',q:2,m:1,y:2,n:'โต๊ะไม่ผิดนะ',d:'เมื่อมีคนตบโต๊ะหรือปรบมือ เขาทิ้ง 2 ใบ'},
 // แก้เกม
 leave:{k:'c',q:3,n:'วันนั้นใช้ AL ค่ะ',d:'ไม่ต้องทิ้งจากการ์ดถามทั้งวงหรือชี้ตัว แล้วจั่ว 1 ใบ'},
 mine:{k:'c',q:3,n:'คนนั้นน่ะฉันเอง',d:'เมื่อคนอื่นถูกชี้ให้จั่ว คุณได้จั่วแทนเขา'},
 block:{k:'c',q:6,n:'ติดเคสอยู่',d:'ยกเลิกการ์ดที่เล่นใส่คุณ'},
 dodge:{k:'c',q:5,n:'แกล้งไม่ได้ยิน',d:'คุณไม่โดนผลการ์ดนี้ แล้วจั่ว 1 ใบ'},
 toss:{k:'c',q:3,n:'ฝากเวรถัดไปนะ',d:'ส่งผลการ์ดไปให้คนถัดไปแทน'},
 mirror:{k:'c',q:4,n:'แปลกลับให้เลย',d:'สะท้อนการหยิบ สั่งทิ้ง หรือข้ามตา กลับไปที่คนเล่น'}};
// โจทย์สุ่ม แทนที่ # ในการ์ด เพิ่มหรือแก้ได้ตามใจ
// กฎตัวอย่างของการ์ด “หัวหน้าออกกฎเอง”
const OWN=['ก่อนเล่นการ์ดต้องพูดว่า “ขออนุญาตค่ะ/ครับ”','ห้ามไขว่ห้าง','เล่นการ์ดแล้วต้องขอบคุณคนข้าง ๆ','ห้ามพูดชื่อสาขา'];
const POOL={
 rIsan:['คำท้องถิ่นที่คนอื่นฟังไม่ออก','ของกินบ้านเราที่ต้องลองสักครั้ง','ที่เที่ยวที่คนนอกไม่ค่อยรู้จัก','เรื่องที่คนที่อื่นเข้าใจบ้านเราผิด','ของฝากที่ควรซื้อกลับ','สิ่งที่คิดถึงที่สุดเวลาไกลบ้าน'],
 sSing:['รัก','คิดถึง','ฝน','ดาว','หัวใจ','ฟ้า','ทะเล','พระจันทร์','เหงา','เพื่อน','กลับบ้าน','น้ำตา','ความฝัน','รอ','คืนนี้','ลืม','เจ็บ','โทร','กาแฟ','รถ','ยิ้ม','ลม','หนาว','แฟน','เวลา','ขอโทษ','ตา','มือ','พรุ่งนี้','แมว'],
 pMost:['SKV','SMH','MPH','BGH','DYM','BMH'],
 rShirt:['ดำ','ขาว','แดง','น้ำเงินหรือฟ้า','เขียว','ชมพู','เทา','เหลืองหรือส้ม']};
POOL.rBad=POOL.rShirt;POOL.pLeast=POOL.pMost;POOL.rSouth=POOL.rBkk=POOL.rNorth=POOL.rIsan;POOL.sDare=POOL.sDuel=POOL.sAll=POOL.sSing;
// คนที่ต้องโชว์
const performer=d=>C[d.c].tg?d.tg:d.by;
const WIN=10,RUSH=8,rule=(g,k)=>(g.rules||[]).find(z=>C[z.c].ru===k)?.c||'',goal=g=>({ruWin8:8,ruWin12:12}[rule(g,'win')]||WIN),ok10=(g,n)=>g.r>=RUSH?n>=goal(g)-1:n===goal(g),has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const R=n=>Math.floor(Math.random()*n);
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const newGame=seats=>{const deck=shuf(Object.keys(C).flatMap(k=>Array(C[k].q).fill(k)));
 return{id:'g'+Date.now().toString(36)+R(1e6),n:0,p:seats.map((s,i)=>({name:s.name,id:s.id||'',c:s.c??i,f:s.f??0,away:false,h:deck.splice(0,5),tr:[],ten:false,low:false})),t:0,who:0,ph:'turn',r:1,left:1,acted:false,placed:false,deck,disc:[],pend:null,show:null,hits:[],seen:[],curses:[],rules:[],dir:1,lock:-1,mute:-1,last:'',k:0,log:[{w:0,tg:-1,v:'ได้เริ่มก่อน',x:[]}],win:-1}};
// บันทึก: rec เปิดรายการใหม่ {w:คนทำ c:การ์ด tg:เป้าหมาย o:เจ้าของกับดัก v:ข้อความ} ส่วน say ต่อผลลัพธ์ใต้รายการล่าสุด
const rec=(g,e)=>{g.seq=(g.seq||1)+1;g.log=[{w:-1,tg:-1,...e,q:g.seq,x:[]},...g.log].slice(0,14)};
// ผลของมินิเกมและการ์ดถามทั้งวง: ต่อท้ายรายการของการ์ดใบนั้น r=ข้อมูลไว้วาดผลกลางจอ
const result=(g,s,r)=>{const d=g.pend,e=d&&g.log.find(e=>e.c===d.c&&e.w===d.by&&!(e.o>=0))||g.log[0];e.x.push(s);e.r=r};
const say=(g,s)=>{const e=g.log[0];if(e)e.x.push(s);else rec(g,{v:s})};
const draw=(g,i,k)=>{let c=0;while(k-->0){if(!g.deck.length){g.deck=shuf(g.disc);g.disc=[]}if(!g.deck.length)break;g.p[i].h.push(g.deck.pop());c++}return c};
const lose=(g,i,k)=>{const h=g.p[i].h;let c=0;while(k-->0&&h.length){g.disc.push(h.splice(R(h.length),1)[0]);c++}return c};
const take=(g,a,b,k)=>{const h=g.p[b].h;let c=0;while(k-->0&&h.length){g.p[a].h.push(h.splice(R(h.length),1)[0]);c++}return c};
const TR={ // [ผลต่อคนที่ทำ x และเจ้าของ o]
 tTen:(g,x)=>lose(g,x,2),tNear:(g,x)=>lose(g,x,2),tThief:(g,x,o)=>take(g,o,x,3),tHit:(g,x)=>lose(g,x,2),tDraw:(g,x,o)=>take(g,o,x,2),tBig:(g,x)=>lose(g,x,3),tCtr:(g,x)=>lose(g,x,2),tLow:(g,x,o)=>draw(g,o,3),tLucky:(g,x,o)=>take(g,o,x,2),tNosy:(g,x)=>lose(g,x,2),tPlace:(g,x)=>lose(g,x,2)};
const watch=(g,q)=>{for(let z=0;z<40;z++){
  g.p.forEach((p,i)=>{const n=p.h.length;if(ok10(g,n)&&!p.ten){p.ten=true;rec(g,{w:i,hot:1,v:'มี '+n+' ใบ จ่อชนะแล้ว!'});q.push(['tTen',i])}else if(!ok10(g,n))p.ten=false;
   if(n<2&&!p.low){p.low=true;q.push(['tLow',i])}else if(n>1)p.low=false});
  if(!q.length)return;const[t,x,own]=q.shift();
  if(t==='tTen'&&!ok10(g,g.p[x].h.length))continue;
  for(let d=1;d<g.p.length;d++){const o=(x+d)%g.p.length;if(own!==undefined&&o!==own)continue;const j=g.p[o].tr.indexOf(t);if(j<0)continue;
   g.p[o].tr.splice(j,1);g.disc.push(t);TR[t](g,x,o);g.hits.push({c:t,o,x});rec(g,{w:x,c:t,o});break}}};
const step=(g,i)=>(i+(g.dir||1)+g.p.length)%g.p.length;
const tick=g=>{g.t=step(g,g.t);g.k=(g.k||0)+1;if(g.k%g.p.length===0&&++g.r===RUSH)rec(g,{hot:1,v:'ใกล้เลิกงานแล้ว! จากนี้จั่วทีละ 2 ใบ และมี '+(goal(g)-1)+' ใบขึ้นไปก็ชนะ'});if(g.lock===g.t)g.lock=-1;if(g.mute===g.t)g.mute=-1;
 for(const z of (g.curses||[]).filter(z=>z.by===g.t))if(z.on.length===1&&C[z.c].tg){draw(g,z.on[0],1);rec(g,{w:z.on[0],c:z.c,ok:1})}
 g.curses=(g.curses||[]).filter(z=>z.by!==g.t)};
const next=g=>{for(tick(g);g.p[g.t].skip;tick(g)){g.p[g.t].skip=false;rec(g,{w:g.t,v:'ติดเคสยาว โดนข้ามตา'})}g.who=g.t;g.ph='turn';g.left=rule(g,'play')?2:1;g.acted=g.placed=false;g.pend=null;const p=g.p[g.t],n=p.h.length;
 if(ok10(g,n)&&(g.lock??-1)>=0)rec(g,{w:g.t,v:'ควรจะชนะ แต่ตอนนี้ห้ามใครชนะ'});else if(ok10(g,n)){g.ph='end';g.win=g.t;rec(g,{w:g.t,hot:1,v:'เริ่มตาด้วย '+n+' ใบ ชนะ!'});return}
 const ru=rule(g,'turn');if(ru==='ruHelp'&&n<4){draw(g,g.t,2);rec(g,{w:g.t,v:'ได้สวัสดิการ จั่วฟรี 2 ใบ'})}
 if(ru==='ruTax'&&n>=7&&!ok10(g,n)){lose(g,g.t,1);rec(g,{w:g.t,v:'โดนหักภาษี ทิ้ง 1 ใบ'})}
 const m=p.h.length;watch(g,m>=7&&m<goal(g)&&m<10?[['tNear',g.t]]:[])};
const after=(g,q)=>{watch(g,q);g.pend=null;if(g.left>0){g.ph='turn';g.who=g.t}else next(g)};
const pay=(g,i,k)=>k>0?draw(g,i,k):lose(g,i,-k);
const aim=(g,c,by,tg)=>C[c].any?(C[c].y<0&&tg!==by?[tg]:[]):C[c].z?(C[c].tg?[tg]:[]):({steal:1,dump:1,swap:1,sweep:1,steal3:1,stealTop:1,even:1,stealTrap:1,jail:1,noCtr:1}[c]?[tg]:c==='rain'||c==='stealAll'?g.p.map((_,i)=>i).filter(i=>i!==by):[]);
const usable=(c,m)=>{const x=C[c];if(C[m].k!=='c')return false;if(x.any&&x.y>0)return m==='mine';if(m==='mine')return false;if(m==='leave')return !!x.any;
 return(m!=='mirror'&&m!=='toss')||['steal','steal3','dump','jail'].includes(c)||!!x.any||!!x.z};
// ใครมีสิทธิ์แก้เกมใบนี้: ปกติคือคนที่โดน ส่วนการ์ดชี้ให้จั่ว คนอื่นแย่งได้
const asks=(g,c,by,tg)=>(g.mute??-1)>=0?[]:(C[c].any&&C[c].y>0?g.p.map((_,i)=>(by+i)%g.p.length).filter(i=>i!==tg):aim(g,c,by,tg)).filter(i=>g.p[i].h.some(m=>usable(c,m)));
const setRule=(g,z)=>{const old=(g.rules||[]).find(x=>C[x.c].ru===C[z.c].ru);g.rules=[...(g.rules||[]).filter(x=>x!==old),{...z,u:g.seq}];if(old&&old.c!==z.c)say(g,'แทนกฎเดิม “'+C[old.c].n+'”')};
const resolve=g=>{const{c,by,tg,ex}=g.pend,q=[],P=g.p,me=P[by],on=aim(g,c,by,tg).filter(i=>!ex.includes(i));let k;
 if(C[c].any&&C[c].give&&!ex.includes(tg)){if(tg!==by&&take(g,by,tg,-C[c].y))q.push(['tThief',by,tg])}
 else if(C[c].any&&!ex.includes(tg)){if(pay(g,tg,C[c].y)>2&&C[c].y>2&&tg===by)q.push(['tBig',by]);if(C[c].y>0)q.push(['tLucky',tg])}
 if(c==='d2')draw(g,by,2);
 if(c==='d3'&&draw(g,by,3)>2)q.push(['tBig',by]);
 if(c==='steal'&&on.length&&take(g,by,tg,2))q.push(['tThief',by,tg]);
 if((c==='steal3'||c==='stealTop')&&on.length&&take(g,by,tg,3))q.push(['tThief',by,tg]);
 if(c==='stealAll')on.forEach(i=>{if(take(g,by,i,1))q.push(['tThief',by,i])});
 if(c==='even'&&on.length){const a=shuf([...me.h,...P[tg].h]),h=Math.ceil(a.length/2);me.h=a.slice(0,h);P[tg].h=a.slice(h);say(g,'แบ่งกันคนละ '+h+' กับ '+(a.length-h)+' ใบ')}
 if(c==='stealTrap'&&on.length){const n=P[tg].tr.length;me.h.push(...P[tg].tr.splice(0));say(g,'ได้กับดักมา '+n+' ใบ')}
 if(c==='dump'&&on.length)lose(g,tg,2);
 if(c==='swap'&&on.length)[me.h,P[tg].h]=[P[tg].h,me.h];
 if(c==='sweep'){if(on.length)g.disc.push(...P[tg].tr.splice(0));draw(g,by,1)}
 if(c==='rain')on.forEach(i=>lose(g,i,1));
 if(c==='party')P.forEach((_,i)=>draw(g,i,2));
 if(c==='pass'){const h=P.map(p=>p.h);P.forEach((p,i)=>p.h=h[(i-(g.dir||1)+h.length)%h.length])}
 if(c==='dice'){k=1+R(6);if(k<3)lose(g,by,2);else if(draw(g,by,k<5?2:4)>2)q.push(['tBig',by]);result(g,'เต๋าออก '+k+(k<3?' คิวล้น ทิ้ง 2 ใบ':k<5?' คิวพอดี จั่ว 2 ใบ':' คิวโล่ง จั่ว 4 ใบ'),{k:'dice',d:k})}
 if(c==='seven'){k=7-me.h.length;if(k<0)lose(g,by,-k);else if(draw(g,by,k)>2)q.push(['tBig',by])}
 if(C[c].z){const who=C[c].tg?on:P.map((_,i)=>i).filter(i=>i!==by);if(who.length)g.curses=[...(g.curses||[]),{c,by,on:who,u:g.seq}]}
 if(c==='extra')g.left+=2;
 if(c==='rev'){g.dir=-(g.dir||1);draw(g,by,1)}
 if(c==='jail'&&on.length){P[tg].skip=true;say(g,P[tg].name+' จะถูกข้ามตาถัดไป')}
 if(C[c].ru&&c!=='ruOwn')setRule(g,{c,by});
 if(c==='ruClear'){g.rules=[];g.curses=[];g.lock=g.mute=-1;g.dir=1;draw(g,by,2);say(g,'กลับไปใช้กติกาปกติทั้งหมด')}
 if(c==='lock')g.lock=by;if(c==='mute')g.mute=by;
 const shed=(i,t)=>{const x=P[i].h.filter(m=>C[m].k===t);P[i].h=P[i].h.filter(m=>C[m].k!==t);g.disc.push(...x);return x.length};
 if(c==='noCtr'&&on.length)say(g,P[tg].name+' ทิ้งการ์ดแก้เกม '+shed(tg,'c')+' ใบ');
 if(c==='noTrap')say(g,'ทุกคนทิ้งกับดักในมือ รวม '+P.reduce((a,_,i)=>a+shed(i,'t'),0)+' ใบ');
 if(c==='bin'){const own=g.disc.pop();for(let j=g.disc.length-1,z=2;j>=0&&z;j--)if(g.disc[j]!=='extra'){me.h.push(...g.disc.splice(j,1));z--}g.disc.push(own)}
 if(c!=='rain')on.forEach(i=>q.push(['tHit',by,i]));else if(on.length)on.forEach(i=>q.push(['tHit',by,i]));
 after(g,q)};
const RP=['ค้อน','กระดาษ','กรรไกร'];
// คนที่เกมกำลังรอคำตอบ: โหวต ถามทั้งวง ตัดสินโชว์ และเป่ายิ้งฉุบ ตอบพร้อมกันได้
const mustPlay=(g,p)=>rule(g,'draw')==='ruMust'&&p.h.some(c=>C[c]?.k==='a');
const waiting=g=>g.ph==='end'?[]:['claim','vote','rps'].includes(g.ph)&&g.pend?.ask?g.pend.ask:[g.who];
const act=(g,a)=>{const w=a.w!==undefined&&waiting(g).includes(a.w)?a.w:g.who,p=g.p[w];if(g.ph==='end')return g;
 if(a.k==='skip'){const m=g.ph;for(const i of [...waiting(g)]){if(g.ph!==m)break;const q=g.p[i];rec(g,{w:i,v:'ไม่ตอบ เลยโดนข้าม'+(m==='turn'?'ตา':'')});
   act(g,{w:i,...(m==='turn'?{k:g.acted?'done':'draw',force:1}:m==='write'?{k:'write',txt:OWN[R(OWN.length)]}:m==='react'?{k:'no'}:m==='claim'?{k:'claim',v:0}:m==='rps'?{k:'rps',v:R(3)}:{k:'vote',v:(i+1+R(g.p.length-1))%g.p.length})});q.away=true;if(m==='react'||m==='pick'||m==='turn'||m==='write')break}return g}
 if(a.k!=='call'&&a.k!=='fail'&&a.k!=='broke')p.away=false;
 g.n++;if(g.ph==='turn'){g.hits=[]}
 if(a.k==='broke'){const z=(g.rules||[]).find(z=>z.u===a.u&&z.txt&&z.by===a.by);if(!z||!g.p[a.tg]||a.tg===a.by)return g;const n=lose(g,a.tg,2);rec(g,{w:a.tg,hot:1,v:'ฝ่าฝืนกฎ “'+z.txt+'” ทิ้ง '+n+' ใบ'});watch(g,[]);return g}
 if(a.k==='fail'){const z=(g.curses||[]).find(z=>z.u===a.u&&z.by===a.by&&z.on.includes(a.tg));if(!z)return g;g.curses=g.curses.filter(x=>x!==z);
  const n=take(g,z.by,a.tg,3);rec(g,{w:a.tg,c:z.c,o:z.by,no:1});say(g,g.p[z.by].name+' หยิบไป '+n+' ใบ');watch(g,n?[['tThief',z.by,a.tg]]:[]);return g}
 if(a.k==='call'){g.seen=[...(g.seen||[]),a.x].slice(-40);const o=g.p.findIndex(q=>q.id===a.by),v=g.p[a.tg],j=o<0?-1:g.p[o].tr.indexOf(a.c);
  if(j<0||!v||o===a.tg||!C[a.c]?.m)return g;const c=C[a.c];g.p[o].tr.splice(j,1);g.disc.push(a.c);g.hits=[{c:a.c,o,x:a.tg}];
  if(c.give)take(g,o,a.tg,c.give);if(c.y)lose(g,a.tg,c.y);if(c.me)draw(g,o,c.me);rec(g,{w:a.tg,c:a.c,o});watch(g,[]);return g}
 let c=p.h[a.i];
 if(g.ph==='turn'){
  if(a.k==='trap'&&!g.placed&&!g.acted&&c&&C[c].k==='t'&&p.tr.length<3){p.h.splice(a.i,1);p.tr.push(c);g.placed=true;g.show=null;rec(g,{w,v:'วางกับดักคว่ำไว้ 1 ใบ'});watch(g,[['tPlace',w]])}
  else if(a.k==='draw'&&!g.acted&&(a.force||!mustPlay(g,p))){const n=p.h.length;const k=(g.r>=RUSH?2:1)+(rule(g,'draw')==='ruDraw'?1:0);draw(g,w,k);g.left=0;g.show=null;rec(g,{w,v:'จั่ว '+k+' ใบ'});after(g,n>=6?[['tDraw',w]]:[])}
  else if(a.k==='done'&&g.acted){g.left=0;after(g,[])}
  else if(a.k==='play'&&c&&C[c].k==='a'&&(!C[c].tg||(g.p[a.tg]&&(a.tg!==w||C[c].any)))){
   p.h.splice(a.i,1);g.disc.push(c);g.left--;g.acted=true;let tg=C[c].tg?a.tg:-1;g.show={c,by:w,tg};
   rec(g,{w,c,tg});
   if(c==='echo'){if(!g.last||!has(C,g.last)){draw(g,w,1);say(g,'ยังไม่มีอะไรให้ทำซ้ำ จั่ว 1 ใบแทน');after(g,[]);return g}
    c=g.last;tg=C[c].tg?(w+1+R(g.p.length-1))%g.p.length:-1;rec(g,{w,c,tg,v:'ทำซ้ำ'})}
   if(c==='stealTop'){tg=g.p.map((_,i)=>i).filter(i=>i!==w).sort((a,b)=>g.p[b].h.length-g.p[a].h.length)[0];g.show.tg=tg;g.log[0].tg=tg}
   g.last=c;g.pend={c,by:w,tg,ex:[],v:[]};
   if(C[c].duel){g.ph='claim';if(POOL[c]){const z=POOL[c][R(POOL[c].length)];g.pend.q='คำว่า “'+z+'”';say(g,'คำที่สุ่มได้: '+z)}else g.pend.q='แข่งกับ '+p.name;g.pend.ask=[tg];g.who=tg}
   else if(c==='rps'){g.ph='rps';g.pend.ask=[w,tg];g.who=w}
   else if(C[c].ask||C[c].show){const z=POOL[c]?POOL[c][R(POOL[c].length)]:'';g.ph='claim';g.pend.q=(C[c].ask||C[c].show).replace('#',z);if(z)say(g,C[c].ask?(C[c].lb||(C[c].s?'คำที่สุ่มได้: ':'สีที่สุ่มได้: '))+z:g.pend.q);
    g.pend.ask=g.p.map((_,i)=>(w+i)%g.p.length).filter(i=>C[c].show?i!==performer(g.pend):!C[c].give||i!==w);g.who=g.pend.ask[0]}
   else if(c==='ruOwn'){g.ph='write';g.who=w}
   else if(C[c].vq){g.ph='vote';g.pend.ask=g.p.map((_,i)=>(w+i)%g.p.length);g.who=w}
   else if(C[c].pk){g.pend.q=C[c].pk.replace('#',POOL[c][R(POOL[c].length)]);say(g,g.pend.q);g.ph='pick';g.who=w}
   else{g.pend.ask=asks(g,c,w,tg);if(g.pend.ask.length){g.ph='react';g.who=g.pend.ask[0]}else resolve(g)}}}
 else if(g.ph==='write'&&a.k==='write'){const txt=String(a.txt||'').replace(/\s+/g,' ').trim().slice(0,60);if(!txt)return g;setRule(g,{c:'ruOwn',by:w,txt});result(g,'กฎใหม่: '+txt,{k:'own',txt,by:w});after(g,[])}
 else if(g.ph==='react'){const d=g.pend;
  const cont=()=>{d.ask.shift();if(d.ask.length)g.who=d.ask[0];else resolve(g)};
  if(a.k==='no')cont();
  else if(a.k==='ctr'&&c&&usable(d.c,c)){p.h.splice(a.i,1);g.disc.push(c);g.show={c,by:w,tg:d.by};rec(g,{w,c,tg:d.by,v:'แก้เกม'});
   const q=[['tCtr',w]];
   if(c==='block'){g.left=Math.max(0,g.left);after(g,q)}
   else if(c==='mine'){watch(g,q);d.tg=w;d.ask=[];resolve(g)}
   else if(c==='dodge'||c==='leave'){d.ex.push(w);draw(g,w,1);watch(g,q);cont()}
   else if(c==='toss'){watch(g,q);const t=step(g,w);d.tg=t;d.ask=[];g.show.tg=t;say(g,'ผลการ์ดย้ายไปที่ '+g.p[t].name);
    if(t===d.by&&C[d.c].z){d.by=w;resolve(g)}else if(t===d.by&&d.c==='steal'){lose(g,t,2);after(g,[])}else if(t===d.by&&d.c==='jail'){g.p[t].skip=true;after(g,[])}else if(t===d.by&&C[d.c].any){pay(g,t,C[d.c].y);after(g,[])}else if(t===d.by){lose(g,t,2);after(g,[])}
    else if(g.p[t].h.some(m=>usable(d.c,m))){d.ask=[t];g.who=t}else resolve(g)}
   else{watch(g,q);d.tg=d.by;d.by=w;resolve(g)}}}
 else if(g.ph==='pick'&&a.k==='vote'&&g.p[a.v]){const d=g.pend,e=g.log.find(e=>e.c===d.c&&e.w===w&&!(e.o>=0));d.tg=a.v;if(g.show)g.show.tg=a.v;if(e)e.tg=a.v;
  d.ask=asks(g,d.c,w,a.v);if(d.ask.length){g.ph='react';g.who=d.ask[0]}else resolve(g)}
 else if(g.ph==='claim'&&a.k==='claim'){const d=g.pend,c=C[d.c],al=p.h.indexOf('leave');
  if(a.v===2&&al>=0&&c.ask&&c.y<0&&(g.mute??-1)<0){p.h.splice(al,1);g.disc.push('leave');draw(g,w,1);rec(g,{w,c:'leave',v:'แก้เกม'});watch(g,[['tCtr',w]])}
  else if(a.v)d.v.push(w);d.ask=d.ask.filter(i=>i!==w);
  if(d.ask.length)g.who=d.ask[0];else if(c.duel){const[x,y]=a.v?[d.by,d.tg]:[d.tg,d.by];take(g,x,y,3);result(g,g.p[y].name+' '+c.duel+' เสียการ์ดให้ '+g.p[x].name+' 3 ใบ',{k:'duel',w:x,l:y,t:c.duel});after(g,[])}
  else if(c.ask){const th=[];d.v.forEach(i=>{if(!c.give)pay(g,i,c.y);else if(take(g,d.by,i,c.give))th.push(['tThief',d.by,i])});result(g,d.v.length?d.v.map(i=>g.p[i].name).join(', ')+(c.y>0?' จั่ว ':c.give?' ให้คนเล่นคนละ ':' ทิ้ง ')+Math.abs(c.y)+' ใบ':'ไม่มีใครเข้าเงื่อนไขเลย',{k:'ask',v:d.v,y:c.y,g:c.give?1:0});after(g,[...th,['tNosy',d.by]])}
  else{const ok=d.v.length*2>=g.p.length-1,q=[],pf=performer(d),duo=pf!==d.by;let n=0;if(ok){if(draw(g,pf,duo?2:4)>2)q.push(['tBig',pf])}else if(duo){n=take(g,d.by,pf,3);if(n)q.push(['tThief',d.by,pf])}else lose(g,pf,2);
   result(g,g.p[pf].name+(ok?' ผ่าน! จั่ว '+(duo?2:4)+' ใบ':duo?' ไม่ผ่าน '+g.p[d.by].name+' หยิบไป '+n+' ใบ':' ไม่ผ่าน ทิ้ง 2 ใบ'),{k:'show',ok,yes:d.v.length,all:g.p.length-1,p:pf});after(g,q)}}
 else if(g.ph==='rps'&&a.k==='rps'&&[0,1,2].includes(a.v)){const d=g.pend;d.r={...d.r,[w]:a.v};d.ask=d.ask.filter(i=>i!==w);
  if(d.ask.length)g.who=d.ask[0];else{const x=d.r[d.by],y=d.r[d.tg],r=(x-y+3)%3,A=g.p[d.by].name,B=g.p[d.tg].name;result(g,A+' ออก'+RP[x]+' '+B+' ออก'+RP[y]+(r?' '+(r===1?A:B)+' ชนะ':' เสมอ'),{k:'rps',a:d.by,b:d.tg,x,y,w:r===1?d.by:r===2?d.tg:-1});
   if(r===1)take(g,d.by,d.tg,3);else if(r===2)take(g,d.tg,d.by,3);else{draw(g,d.by,1);draw(g,d.tg,1)}after(g,[])}}
 else if(g.ph==='vote'&&a.k==='vote'&&g.p[a.v]){const d=g.pend;d.v.push(a.v);d.ask=d.ask.filter(i=>i!==w);
  if(d.ask.length)g.who=d.ask[0];else{const n=g.p.map((_,i)=>d.v.filter(v=>v===i).length),m=Math.max(...n),l=n.flatMap((v,i)=>v===m?[i]:[]);l.forEach(i=>lose(g,i,2));result(g,'ผลโหวต: '+l.map(i=>g.p[i].name).join(' และ ')+' '+C[d.c].vr+' ทิ้ง 2 ใบ',{k:'vote',n,l});after(g,[])}}
 return g};
export{C,WIN,RUSH,ok10,has,newGame,usable,RP,act,waiting,performer,rule,goal,mustPlay,OWN};
