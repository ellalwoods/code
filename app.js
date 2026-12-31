{
/* ---------- the code itself ---------- */
const MORSE={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.',0:'-----','.':'.-.-.-',',':'--..--','?':'..--..','/':'-..-.'};
const BACK=Object.fromEntries(Object.entries(MORSE).map(([k,v])=>[v,k]));

/* ---------- course content ---------- */
const L='ETANIMSORDUKHGWLPFBCVYXJQZ', N='1234567890.,?/';
const W=s=>s.split(' '), P=s=>s.split('|');
const B={
 pair:W('TH HE IN ER AN RE ON AT EN ND TI ES OR TE OF ED IS IT AL AR ST TO NT NG SE HA AS OU IO LE VE CO ME DE HI RI RO IC NE EA RA CE LI CH LL BE MA SI OM UR'),
 three:W('THE AND ING HER HAT HIS THA ERE FOR ENT ION TER WAS YOU ITH VER ALL WIT THI TIO OUR OUT ARE BUT NOT ONE HAD HAS HIM HOW ITS WHO DID GET LET SAY SHE TOO USE ANY'),
 short:W('TEA TEN NET ANT EAT NEAT MEAT TIME MINT TAME TEAM ITEM MAIN SON MOON SOON NOSE STONE NOTE MOST ROAD RAIN READ STAR DOOR TRAIN DUCK KIND MARK DUSK TRUNK HUG NIGHT EIGHT GOOD HAND WALK WELL LAKE WIND SNOW LION PLAN FISH LEAF PARK SHIP FROG BACK CUBE BIRD COLD CLUB BEACH VERY EVERY LOVE YES DAY CITY RIVER JAM BOX JOB NEXT FOX JUMP TAXI SIX QUIZ ZOO QUICK JAZZ ZERO QUIET MAZE'),
 long:W('SIGNAL MESSAGE STATION ISLAND HARBOUR LETTER RADIO OPERATOR MORNING WINTER SUMMER GARDEN KITCHEN WINDOW JOURNEY TICKET AIRPORT PLATFORM MOUNTAIN CAPTAIN WEATHER THUNDER LANTERN COMPASS NORTHERN SOUTHERN EASTERN WESTERN PICTURE LIBRARY MUSEUM MARKET BICYCLE CARRIAGE DISTANT QUARTER PUZZLE EXPLORE BALLOON BLANKET JACKET CUSHION TELEGRAM ANSWER QUESTION FAMILY FRIEND HOLIDAY EVENING TOMORROW'),
 phrase:P('GOOD MORNING|GOOD NIGHT|SEE YOU SOON|ON MY WAY|COME HOME|HAPPY BIRTHDAY|THANK YOU|WELL DONE|TAKE CARE|CALL ME BACK|ALL IS WELL|NOT TODAY|RUNNING LATE|TRAIN DELAYED|LOTS OF LOVE|SAFE AND SOUND|AT THE STATION|BY THE SEA|CUP OF TEA|TURN THE LIGHT OFF|ONE MORE TIME|OVER THE HILL|HEAVY RAIN|CLEAR SKIES|HEADING NORTH|LAND IN SIGHT'),
 sentence:P('THE TRAIN LEAVES AT NOON|MEET ME BY THE CLOCK|ARE YOU STILL AWAKE?|THE STORM HAS PASSED|WE WILL BE HOME BY SIX|CAN YOU HEAR ME NOW?|BRING A COAT AND A TORCH|THE BOAT IS IN THE HARBOUR|I LEFT THE KEYS WITH YOU|WHAT TIME IS DINNER?|THERE IS SNOW ON THE HILLS|PLEASE SEND MORE TEA|I CAN SEE THE LIGHTHOUSE|THE LAST BUS HAS GONE|WE FOUND THE OLD MAP|WILL YOU WRITE BACK SOON?|THE KETTLE IS ON|TURN LEFT AT THE BRIDGE|I LEARNED THIS ONE DOT AT A TIME|THE QUICK BROWN FOX JUMPS')
};
const LEVELS=[
 {part:'Letters',name:'Single letters',len:52,eg:'E, T, A, N',set:L},
 {part:'Letters',name:'Letter pairs',len:48,eg:'TH, HE, IN',bank:B.pair,n:7},
 {part:'Letters',name:'Three letters',len:50,eg:'THE, AND, ING',bank:B.three,n:6},
 {part:'Words',name:'Short words',len:100,eg:'TEA, RAIN, NIGHT',bank:B.short,n:5},
 {part:'Words',name:'Longer words',len:90,eg:'SIGNAL, WINTER',bank:B.long,n:4},
 {part:'In between',name:'Numbers and punctuation',len:28,eg:'1, 2, 3, full stop',set:N},
 {part:'Sentences',name:'Phrases',len:62,eg:'SEE YOU SOON',bank:B.phrase,n:3},
 {part:'Sentences',name:'Full sentences',len:70,eg:'THE STORM HAS PASSED',bank:B.sentence,n:2}
];
const natoLevels=(...len)=>[['Letters','Meet the words','A is ALFA, B is BRAVO'],['Letters','Letter pairs','QX, BN, TW'],['Words','Short words','CAT, RAIN, QUIZ'],['Words','Longer words','Names and places'],['In between','Numbers','9 is NINER'],['Real life','Over the phone','Booking codes and addresses']].map(([part,name,eg],i)=>({part,name,eg,len:len[i]}));
const SAY=natoLevels(26,8,10,8,6,8), HEAR=natoLevels(6,6,10,10,5,8);HEAR[0].name='Single letters';HEAR[4].eg='Number plates and postcodes';
const brlLevels=()=>[['Letters','A to J','A, B, C, D',10],['Letters','K to T','The same shapes plus dot 3',10],['Letters','U to Z','U, V, W, X, Y, Z',6],['Words','Short words','TEA, RAIN, NIGHT',20],['Words','Longer words','GARDEN, WINTER',14],['In between','Numbers','1, 2, 3, 2026',8],['In between','Capitals and punctuation','Hi, Sam.',8],['Shortcuts','One letter, one word','B is but, C is can',16],['Shortcuts','Little words','the, and, of, with',10],['Shortcuts','Chunks','sh, ch, ing',10],['Shortcuts','Words with chunks','fish, king, star',10],['Sentences','Phrases','fish and chips',12],['Sentences','Full sentences','Can you swim with us?',14]].map(([part,name,eg,len])=>({part,name,eg,len}));
const WRITE=brlLevels(), READ=brlLevels();
for(const s of [...CHAT,...NATO_CHAT,...BRL_CHAT])s.len=s.asks.length/s.per;
/* Auslan: three new signs a class, then a class that mixes them with everything before */
const SIGNS=AUS.map(([part,name,items])=>({part,name,items:items.map(([t,clip,page,also])=>({t,clip,page,also}))}));
const ausLevels=()=>SIGNS.map(({part,name,items})=>({part,name,eg:items.slice(0,3).map(x=>x.t).join(', '),len:Math.ceil(items.length/3)*2}));
const WATCH=ausLevels(),COPY=ausLevels();
for(const track of [LEVELS,CHAT,SAY,HEAR,NATO_CHAT,WRITE,READ,BRL_CHAT,WATCH,COPY]){let at=1;track.forEach((s,i)=>{s.no=i+1;s.from=at;at+=s.len;s.to=at-1})}
/* Send and Listen share a ladder; Chat has its own */
const TRACKS={send:LEVELS,listen:LEVELS,chat:CHAT,say:SAY,hear:HEAR,call:NATO_CHAT,write:WRITE,read:READ,note:BRL_CHAT,watch:WATCH,sign:COPY};
const levels=mode=>TRACKS[mode], total=mode=>levels(mode).at(-1).to;

const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuffle=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const NAMES={'.':'full stop',',':'comma','?':'question mark','/':'slash','!':'exclamation mark','’':'apostrophe','-':'hyphen',num:'the number sign',cap:'the capital sign'};
const nm=c=>NAMES[c]||c;

/* Braille: an item is {t: what it says, w: words of cells}. Wrong answers in Read are the closest-looking cells, mirror images first. */
const mirror=(c,m)=>[...c].map(d=>m[d-1]).sort().join('');
function lookalikes(item,pool){
 const c=item.w[0].at(-1).c,turned=['456123','321654','654321'].map(m=>mirror(c,m)),diff=x=>[...'123456'].filter(d=>x.includes(d)!==c.includes(d)).length;
 return pool.filter(x=>x.t!==item.t&&x.w[0].at(-1).c!==c).sort((a,b)=>{const f=x=>turned.includes(x.w[0].at(-1).c)?0:diff(x.w[0].at(-1).c);return f(a)-f(b)}).slice(0,3);
}
function brlLesson(mode,n){
 const RD=mode==='read',st=levels(mode).find(s=>n<=s.to),i=n-st.from,r=rng(n*4001+(RD?9:0));
 const deal=(pool,per,seed)=>{const o=[];for(let k=0;k<per;k++){const j=i*per+k;o.push(shuffle(pool,rng(seed+Math.floor(j/pool.length)))[j%pool.length])}return o};
 const some=(pool,c)=>{let o=[];while(o.length<c){const x=shuffle(pool,r);if(x.length>1&&x[0]===o.at(-1))x.push(x.shift());o=o.concat(x)}return o.slice(0,c)};
 const meet=x=>({k:'meet',...x}),ask=(x,pool)=>RD?{k:'pick',...x,opts:shuffle([x,...lookalikes(x,pool)].map(y=>y.t),r)}:{k:'do',...x};
 const text=(t,short)=>({k:RD?'type':'do',t,w:BRL.encode(t,short)}),done=(ex,title)=>({n,st,title,ex});
 /* new signs a few at a time, then everything so far */
 const teach=(items,per,before=[])=>{
  const g=(i>>1)*per,fresh=items.slice(g,g+per),old=[...before,...items.slice(0,g)],all=[...old,...fresh],pool=all.length>3?all:[...all,...BRL.letters.filter(l=>!all.some(a=>a.t===l.t))];
  if(!fresh.length)return done(some(items,8).map(x=>ask(x,items)),'All of them together');
  return i%2?done(shuffle([...fresh,...some(old.length?old:fresh,8-fresh.length)],r).map(x=>ask(x,pool)),old.length?`${fresh.at(-1).t} and everything before`:`Practise ${fresh.map(x=>x.t).join(', ')}`)
   :done([...fresh.map(meet),...some(fresh,per*2).map(x=>ask(x,pool)),...some(old,old.length?2:0).map(x=>ask(x,pool))],`Meet ${fresh.map(x=>x.t).join(', ')}`);
 };
 const L26=BRL.letters;let ex;
 switch(st.no){
  case 1:return teach(L26.slice(0,10),2);
  case 2:return teach(L26.slice(10,20),2,L26.slice(0,10));
  case 3:return teach(L26.slice(20),2,L26.slice(0,20));
  case 4:ex=deal(B.short,4,RD?71:19).map(t=>text(t,'plain'));break;
  case 5:ex=deal(B.long,3,RD?73:23).map(t=>text(t,'plain'));break;
  case 6:{
   const d=[BRL.digits.slice(0,3),BRL.digits.slice(3,6),BRL.digits.slice(6)][i];
   if(d){const all=BRL.digits.slice(0,[3,6,10][i]),pool=all.length>3?all:BRL.digits;return done([...(i||RD?[]:[meet(BRL.numSign)]),...d.map(meet),...some(all,6).map(x=>ask(x,pool))],`Meet ${d.map(x=>x.t).join(', ')}`)}
   const f=[2,2,3,3,4],num=k=>String(1+Math.floor(r()*9))+[...Array(k-1)].map(()=>Math.floor(r()*10)).join('');ex=f.map(k=>text(num(k)));break}
  case 7:{
   const m=BRL.marks,caps=['A','M','S','P'].map(t=>({t,w:BRL.encode(t)}));
   if(i<3){const f=m.slice(i*2,i*2+2),known=m.slice(0,i*2+2);return done([...f.map(meet),...some(f,4).map(x=>ask(x,m)),...some(known,3).map(x=>ask(x,m))],`Meet ${f.map(x=>nm(x.t)).join(' and ')}`)}
   if(i===3)ex=[...(RD?[]:[meet(BRL.capSign)]),...caps.map(x=>RD?{k:'type',...x}:{k:'do',...x}),...['Sam','Poppy','Max'].map(t=>text(t))];
   else ex=shuffle(BRL.caps,rng(RD?83:29)).slice((i-4)*4,(i-4)*4+4).map(t=>text(t));break}
  case 8:return teach(BRL.ones,3);
  case 9:return teach(BRL.littles,3);
  case 10:return teach(BRL.chunks,3);
  case 11:ex=deal(BRL.chunkWords,5,RD?89:31).map(t=>text(t,true));break;
  case 12:ex=deal(BRL.phrases,3,RD?97:37).map(t=>text(t,true));break;
  default:ex=deal(BRL.sentences,2,RD?101:41).map(t=>text(t,true));
 }
 return done(ex,st.no===7&&i===3?'Capital letters':ex.slice(0,st.no>11?1:3).map(e=>e.t).join(', '));
}
/* Auslan: a wrong option never shares the clip, or is another meaning of the same sign */
const clash=(a,b)=>a.t===b.t||a.clip===b.clip||a.also.includes(b.t)||b.also.includes(a.t);
function ausLesson(mode,n){
 const st=levels(mode).find(s=>n<=s.to),i=n-st.from,r=rng(n*5003+(mode==='sign'?7:0)),all=SIGNS[st.no-1].items,g=i>>1,fresh=all.slice(g*3,g*3+3),past=all.slice(0,g*3),older=SIGNS.slice(0,st.no-1).flatMap(s=>s.items);
 const ask=x=>{
  if(mode==='sign')return{k:'do',...x};
  const opts=[x];for(const y of [...shuffle(all,r),...shuffle(older,r),...shuffle(SIGNS[(st.no)%SIGNS.length].items,r)]){if(opts.length===4)break;if(!opts.some(o=>clash(o,y)))opts.push(y)}
  return{k:'pick',...x,opts:shuffle(opts.map(o=>o.t),r)};
 };
 const two=(pool,c)=>shuffle(pool,r).slice(0,c),names=fresh.map(x=>x.t);
 if(i%2===0){let a=shuffle(fresh,r),b=shuffle(fresh,r);if(b.length>1&&b[0]===a.at(-1))b.push(b.shift());
  return{n,st,title:`Meet ${names.join(', ')}`,ex:[...fresh.map(x=>({k:'meet',...x})),...[...a,...(mode==='sign'?[]:b),...two(past,1)].map(ask)]}}
 return{n,st,title:`${names.join(', ')} and some from before`,ex:[...shuffle([...fresh,...two(past,3),...two(older,2)],r),...(past.length||older.length?[]:fresh)].map(ask)};
}
/* NATO: learn a word by picking it from four that share its letter, then dial it from memory.
   Hearing CHARLIE gives the C away, so Listen is about holding a whole word in your head. */
function natoLesson(mode,n){
 const H=mode==='hear',st=levels(mode).find(s=>n<=s.to),i=n-st.from,r=rng(n*6007+(H?5:0)),AZ=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],D10=[...'0123456789'];
 const deal=(pool,per,seed)=>{const at=i*per,o=[];for(let k=0;k<per;k++){const j=at+k,round=Math.floor(j/pool.length);o.push(shuffle(pool,rng(seed+round))[j%pool.length])}return o};
 const pick=t=>({k:'pick',t,opts:shuffle([NATO[t],...DECOYS[t]],r)}),meet=t=>({k:'meet',t}),ask=t=>({k:H?'type':'dial',t});
 const some=(pool,c)=>{let o=[];while(o.length<c){const x=shuffle(pool,r);if(x[0]===o.at(-1))x.push(x.shift());o=o.concat(x)}return o.slice(0,c)};
 const BC=[...'BCDFGHJKLMNPQRTVWXYZ'],one=a=>a[Math.floor(r()*a.length)],fill=f=>f.replace(/L/g,()=>one(BC)).replace(/9/g,()=>one(D10));
 let ex,title;
 switch(st.no){
  case 1:
   if(H)ex=deal(AZ,8,31).map(ask),title='Single letters';
   else{
    const g=i>>1,a=AZ[g*2],b=AZ[g*2+1],all=AZ.slice(0,g*2+2),old=all.slice(0,-2);
    if(i%2)ex=[...shuffle([a,b],r),...some(old.length?old:[b,a],6)],ex=shuffle(ex,r).map(pick),title=`Everything up to ${b}`;
    else ex=[meet(a),meet(b),...some([a,b],4).map(pick),...some(old,old.length?2:0).map(pick)],title=`Meet ${a} and ${b}`;
   }break;
  case 2:{const l=deal(AZ,H?12:10,H?77:41);ex=[];for(let k=0;k<l.length;k+=2)ex.push(ask(l[k]===l[k+1]?l[k]+AZ[(AZ.indexOf(l[k])+7)%26]:l[k]+l[k+1]));title=ex.slice(0,3).map(e=>e.t).join(', ');break}
  case 3:ex=deal(NATO_BANK.short,H?5:4,H?91:53).map(ask);break;
  case 4:ex=deal(NATO_BANK.long,H?4:3,H?97:59).map(ask);break;
  case 5:
   if(!H&&i<2){const d=D10.slice(i*5,i*5+5);ex=[...d.map(meet),...shuffle(d,r).map(pick)];title=`Meet ${d[0]} to ${d[4]}`}
   else if(!H&&i===2)ex=shuffle(D10,r).map(pick),title='All ten numbers';
   else ex=['LL99LL','9999','9LL9LL','LLL999',...(H?['99LL']:[])].map(f=>ask(fill(f)));break;
  default:{const p=deal(NATO_BANK.phone,1,H?13:7),w=deal(NATO_BANK.long,1,H?17:29);ex=[fill('LL9L9L'),p[0],w[0]].map(ask)}
 }
 return{n,st,title:title||ex.slice(0,st.no>3?1:3).map(e=>e.t).join(', '),ex};
}
/* a Chat class is a few of Poppy's prompts, in the order they are written */
function chatLesson(mode,n){
 const st=levels(mode).find(s=>n<=s.to),i=(n-st.from)*st.per,ex=st.asks.slice(i,i+st.per);
 return{n,st,title:ex[0].from&&!ex[0].join?ex[0].from+' …':ex[0].q,ex};
}
/* A class is a title and a short list of exercises. mode is 'send' or 'listen'; each has its own track. */
/* a run through one set in order, made by startDrill. slip notes one that needed help. */
let drill=null;const missed=new Set(),slip=t=>{if(drill)missed.add(t)};
function lesson(mode,n){
 if(n==='drill')return drill;
 if(mode==='chat'||mode==='call'||mode==='note')return chatLesson(mode,n);
 if(mode==='write'||mode==='read')return brlLesson(mode,n);
 if(mode==='watch'||mode==='sign')return ausLesson(mode,n);
 if(mode==='say'||mode==='hear')return natoLesson(mode,n);
 const st=LEVELS.find(s=>n<=s.to), i=n-st.from, r=rng(n*7919+(mode==='listen'?13:0));
 const hear=(t,pool)=>{const near=shuffle(pool.filter(x=>x!==t),r).sort((a,b)=>Math.abs(a.length-t.length)-Math.abs(b.length-t.length));return{k:'hear',t,opts:shuffle([t,...near.slice(0,3)],r)}};
 const ask=(t,pool)=>mode==='listen'?hear(t,pool):{k:'send',t};
 if(st.bank){
  const w=shuffle(st.bank,r).slice(0,st.n+(mode==='listen'?1:0));
  return{n,st,title:w.slice(0,st.n>4?3:1).join(', '),ex:w.map(t=>ask(t,st.bank))};
 }
 const g=Math.floor(i/4), s=i%4, a=st.set[g*2], b=st.set[g*2+1], known=[...st.set.slice(0,g*2+2)], old=known.slice(0,-2), ab=`${nm(a)} and ${nm(b)}`;
 const some=(pool,c)=>{let o=[];while(o.length<c){const x=shuffle(pool,r);if(x[0]===o[o.length-1])x.push(x.shift());o=o.concat(x)}return o.slice(0,c)};
 const recent=known.slice(-4);
 if(s===0)return{n,st,title:`Meet ${ab}`,ex:[{k:'meet',t:a},{k:'meet',t:b},...some([a,b],4).map(t=>ask(t,recent))]};
 if(s===1)return{n,st,title:`Practise ${ab}`,ex:some([a,b],7).map(t=>ask(t,recent))};
 if(s===2)return{n,st,title:old.length?`${ab} with earlier ones`:`More ${ab}`,ex:(old.length?shuffle([a,b,a,b,...some(old,4)],r):some([a,b],8)).map(t=>ask(t,known))};
 return{n,st,title:`Everything up to ${nm(b)}`,ex:some(known,8).map(t=>ask(t,known))};
}

/* ---------- saved state ---------- */
const SAVE='learn-codes-v1';
let me={send:[],listen:[],chat:[],say:[],hear:[],call:[],npane:'say',write:[],read:[],note:[],bpane:'write',watch:[],sign:[],apane:'watch',tool:'stylus',draft:null,words:[],pane:'send',speed:0,mute:false};
try{me={...me,...JSON.parse(localStorage.getItem(SAVE)||'{}')}}catch{}
if(!['send','listen','chat'].includes(me.pane))me.pane='chat';
if(!Array.isArray(me.words))me.words=[];
const save=()=>{try{localStorage.setItem(SAVE,JSON.stringify(me))}catch{}};
/* which code a pane belongs to */
const codeOf=mode=>['say','hear','call'].includes(mode)?'nato':['write','read','note'].includes(mode)?'braille':['watch','sign'].includes(mode)?'auslan':'morse';
const SLOT={morse:'pane',nato:'npane',braille:'bpane',auslan:'apane'};
const next=mode=>{const d=new Set(me[mode]);let n=1;while(n<total(mode)&&d.has(n))n++;return n};
const SPEED=[['Slow',120],['Medium',90],['Fast',60]];
const unit=()=>SPEED[me.speed][1];

/* ---------- sound ---------- */
let ac,gain;
function wake(){
 try{
  if(!ac){
   if(navigator.audioSession)navigator.audioSession.type='playback';
   ac=new(window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
   const o=ac.createOscillator();gain=ac.createGain();gain.gain.value=0;o.frequency.value=620;o.connect(gain).connect(ac.destination);o.start();
  }
  if(ac.state!=='running')ac.resume().catch(()=>{});
 }catch{}
}
const tone=on=>{if(ac)gain.gain.setTargetAtTime(on&&!me.mute?.2:0,ac.currentTime,.004)};

/* a small knock for each braille dot, a little higher for each one */
function knock(d){
 if(me.mute||!ac||ac.state!=='running')return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime,f=(me.tool==='machine'?150:210)*(1+d*.07);
 o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.6,t+.07);g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.08);
}
/* the phone's own voice reads NATO words out. With sound off, or no voice, the words are shown instead. */
const synth=window.speechSynthesis;let voiceRun=0,primed=false;try{synth?.getVoices()}catch{}
const mute=()=>{voiceRun++;try{synth?.cancel()}catch{}};
const voiceless=()=>{try{return me.mute||!synth||!synth.getVoices().length}catch{return true}};
const voice=()=>{const v=synth.getVoices(),f=l=>v.find(x=>x.lang.replace('_','-')===l&&x.localService)||v.find(x=>x.lang.replace('_','-')===l);return f('en-AU')||f('en-GB')||v.find(x=>x.lang.startsWith('en'))||null};
/* iPhones only let an app speak if it first spoke during a tap */
const prime=()=>{if(primed||!synth)return;primed=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;synth.speak(u)}catch{}};
async function speak(t,each=()=>{}){
 mute();const id=voiceRun,wait=ms=>new Promise(r=>setTimeout(r,ms)),quiet=voiceless();
 for(let i=0;i<t.length;i++){
  const c=t[i];if(c===' '){await wait(260);if(id!==voiceRun)return false;continue}
  each(c,i);
  if(quiet)await wait([800,600,400][me.speed]);
  else{
   await new Promise(r=>{const u=new SpeechSynthesisUtterance(SOUND[c]||NATO[c].toLowerCase()),v=voice(),T=setTimeout(r,2600);if(v){u.voice=v;u.lang=v.lang}else u.lang='en-AU';u.rate=[.85,1,1.2][me.speed];u.onend=u.onerror=()=>{clearTimeout(T);r()};speak.u=u;synth.speak(u)});
   if(id!==voiceRun)return false;await wait([180,60,0][me.speed]);
  }
  if(id!==voiceRun)return false;
 }
 return true;
}

/* ---------- drawings ---------- */
const O='#a8134c',G='#ffd94d',G2='#f0b429',R='#f0432a',CR='#fff5f8',BL='#a9d8f7',BD='#7fbce3';
const flower=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><g fill="#f0432a"><circle cx="-27" r="31"/><circle cx="27" r="31"/></g><g fill="#ff6a45"><circle cy="-27" r="31"/><circle cy="27" r="31"/></g><circle r="17" fill="#ffd94d"/><circle r="6" fill="#a8134c"/></g>`;
const DOG=`<g transform="translate(-14 8) scale(.9)"><g class="head"><g class="jaw"><path d="M150 104C170 109 190 111 210 108C210 115 203 117 194 118C176 121 160 122 142 122Z" fill="#fff"/><path d="M152 109L207 109 200 95 160 92z" fill="#c2265c"/><path d="M160 109C170 100 194 99 203 109z" fill="#ff8fb7"/></g><path d="M31 268C38 168 52 128 62 100C66 72 84 52 110 50C128 50 140 60 152 70L212 92C223 96 226 104 220 109C204 111 184 112 164 111C157 114 151 117 146 120C130 124 122 138 120 158C119 184 128 226 138 268Z" fill="#fff"/><path class="ear" d="M96 58C76 50 52 56 38 78C58 74 72 84 92 84C104 80 106 66 96 58Z" fill="#ff8fb7"/><path d="M41 170C70 184 98 184 121 172L124 191C98 203 66 202 38 190Z" fill="#ffd94d"/><circle class="lid" cx="133" cy="80" r="5.500" fill="#a8134c"/><path d="M212 92C224 97 225 104 220 108C212 108 206 100 212 92Z" fill="#a8134c"/><path d="M162 110q24 1 46-3" stroke="#ff8fb7" stroke-width="3.500" fill="none" stroke-linecap="round"/><g class="pop" style="--t:.75s">${flower(88,186,.36)}</g></g></g>`;
const LOGO=`<svg viewBox="14 40 178 170" aria-hidden="true">${DOG}</svg>`;

const KEY=`<svg viewBox="0 0 420 236" aria-hidden="true" stroke="${O}" stroke-width="3" stroke-linejoin="round">
<path d="M384 34L411 204L404 225H30L24 206z" fill="#f57fab" stroke="none"/><path d="M40 28H380L404 198H16z" fill="${BL}"/><path d="M16 198H404L397 217H23z" fill="${BD}"/><path d="M53 38H367L387 188H33z" fill="none" stroke="#fff" stroke-width="2"/>
${[[66,46],[354,46],[350,150]].map(([x,y])=>`<path d="M${x-12} ${y}l2 14q10 8 20 0l2-14z" fill="${G2}"/><ellipse cx="${x}" cy="${y}" rx="12" ry="9" fill="${G}"/>`).join('')}
<g class="ring" fill="none" stroke="#fff" stroke-opacity=".55"><ellipse cx="210" cy="132" rx="76" ry="62"/><ellipse cx="210" cy="132" rx="87" ry="70" stroke-width="1.500" stroke-opacity=".25"/></g>
<ellipse cx="222" cy="158" rx="50" ry="40" fill="#a8134c" opacity=".2" stroke="none"/>
<path d="M166 22h88v7h-88z" fill="${G}"/><path d="M171 28h16v29h-13zM233 28h16l-3 29h-13z" fill="${G2}"/><path d="M172 13h15v15h-16zM233 13h15l1 15h-16z" fill="${G}"/>
<g class="arm"><path d="M200 13h20l1 84h-22z" fill="${G}"/><path d="M162 130v13a48 40 0 0 0 96 0v-13z" fill="#c42f1a"/><ellipse cx="210" cy="130" rx="48" ry="40" fill="${G}"/><ellipse cx="210" cy="130" rx="38.500" ry="31" fill="#ff6a45"/><path d="M185 121q8-14 32-12" fill="none" stroke="#ffc3b3" stroke-linecap="round"/></g></svg>`;
const txt=(x,y,s,c,t)=>`<text x="${x}" y="${y}" style="font-family:var(--fd)" font-weight="700" font-size="${s}" text-anchor="middle" fill="${c}" stroke="none">${t}</text>`;
const card=(x,y,w,f,l)=>`<rect x="${x}" y="${y+4}" width="${w}" height="${w}" rx="6" fill="#a8134c"/><rect x="${x}" y="${y}" width="${w}" height="${w}" rx="6" fill="${f}"/>${txt(x+w/2,y+w*.75,w*.72,'#a8134c',l)}`;
const hand=(x,y,a,flip,c)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${flip} 1)" fill="${c}"><rect x="-23" y="-11" width="10" height="30" rx="5" transform="rotate(-38 -18 14)"/><rect x="-16" y="-34" width="9" height="42" rx="4.500"/><rect x="-7" y="-41" width="9" height="48" rx="4.500"/><rect x="2" y="-37" width="9" height="44" rx="4.500"/><rect x="11" y="-27" width="8" height="36" rx="4"/><path d="M-16 0h35v16q0 17-17 17T-16 17z"/><path d="M-14.800 -3h32.600v9h-32.600z" stroke="none"/></g>`;
const LANGS=[
 ['Morse','#ffd94d','#f0b429',`<rect x="17" y="17" width="84" height="25" rx="4" fill="${CR}"/><g fill="${R}" stroke="none"><circle cx="34" cy="29.500" r="6"/><rect x="46" y="23.500" width="38" height="12" rx="6"/></g><path d="M28 52h62l11 42H17z" fill="${BL}"/><path d="M17 94h84v6H17z" fill="${BD}"/><path d="M54 46h10v22H54z" fill="${G}"/><path d="M42 74v5a17 13 0 0 0 34 0v-5z" fill="#c42f1a"/><ellipse cx="59" cy="74" rx="17" ry="13" fill="${G}"/><ellipse cx="59" cy="74" rx="12" ry="8.500" fill="#ff6a45"/>`],
 ['NATO','#a9d8f7','#7fbce3',card(15,54,36,CR,'A')+card(41,20,36,'#f2b63b','B')+card(67,54,36,CR,'C')],
 ['Braille','#d9ccf7','#b5a1e6',[0,1,2,3,4,5].map(i=>{const x=42+(i%2)*34,y=28+(i>>1)*29,on=[1,0,1,1,1,0][i];return on?`<circle cx="${x}" cy="${y+3}" r="11" fill="#a8134c"/><circle cx="${x}" cy="${y}" r="11" fill="#e8663d"/><path d="M${x-5} ${y-3}q3-4 7-3" fill="none" stroke="#fbc3a8"/>`:`<circle cx="${x}" cy="${y}" r="8" fill="#d8caad" stroke="#a89a7c"/>`}).join('')],
 ['Auslan','#cfe3ae','#a5c47c',hand(39,65,-10,-1,'#b87448')+hand(81,65,10,1,'#ffc09f')]
];
/* old telephone. The body stretches to fit its buttons; the handset sits on top. */
const HANDSET=`<svg viewBox="6 2 342 122" preserveAspectRatio="xMidYMax meet" aria-hidden="true" stroke="${O}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M104 82h30v50h-30zM220 82h30v50h-30z" fill="#c42f1a"/><g class="lift"><path d="M22 72C16 30 50 10 94 14Q177 2 260 14C304 10 338 30 332 72Q330 92 308 92H262Q242 92 240 74Q238 56 222 55Q177 50 132 55Q116 56 114 74Q112 92 92 92H46Q24 92 22 72Z" fill="${R}"/><path d="M23 74Q24 92 46 92H92Q112 92 114 74Q104 82 88 82H48Q32 82 23 74ZM331 74Q330 92 308 92H262Q242 92 240 74Q250 82 266 82H306Q322 82 331 74Z" fill="#c42f1a"/><path d="M52 32Q70 22 96 25" fill="none" stroke="#ff9d86" stroke-width="6"/></g><path d="M96 78h46v14H96zM212 78h46v14h-46z" fill="${G}"/></svg>`;
const SHELL=`<svg class="shell" viewBox="0 0 354 246" preserveAspectRatio="none" aria-hidden="true" stroke="${O}" stroke-width="3" stroke-linejoin="round"><g vector-effect="non-scaling-stroke"><path vector-effect="non-scaling-stroke" d="M34 2C19 2 12 12 11 28L4 220Q2 244 26 244H328Q352 244 350 220L343 28C342 12 335 2 320 2Z" fill="${R}"/><path vector-effect="non-scaling-stroke" d="M5 212L4 220Q2 244 26 244H328Q352 244 350 220L349 212Q347 230 326 230H28Q7 230 5 212Z" fill="#c42f1a"/></g></svg>`;
const ROTARY=`<svg class="rotary" viewBox="0 0 112 112" aria-hidden="true" stroke="${O}" stroke-width="3" stroke-linecap="round"><circle cx="56" cy="58" r="51" fill="${O}" stroke="none"/><circle cx="56" cy="54" r="51" fill="${G}"/><circle cx="56" cy="54" r="45" fill="none" stroke="${G2}" stroke-width="2"/>${[...Array(10)].map((_,i)=>{const a=(-60+i*30)*Math.PI/180;return`<circle cx="${(56+33*Math.cos(a)).toFixed(1)}" cy="${(54+33*Math.sin(a)).toFixed(1)}" r="7" fill="${O}" stroke="none"/>`}).join('')}<circle cx="56" cy="54" r="18" fill="${CR}"/><svg x="46" y="44" width="20" height="20" viewBox="14 40 178 170" stroke="none">${DOG}</svg><path d="M96 80l10 7" stroke-width="6"/></svg>`;
const PADS={2:'ABC',3:'DEF',4:'GHI',5:'JKL',6:'MNO',7:'PQRS',8:'TUV',9:'WXYZ'};
const PAD=`<div class="pad">${[1,2,3,4,5,6,7,8,9].map(d=>`<button data-d="${d}" aria-label="${d}${PADS[d]?', '+[...PADS[d]].join(' '):''}"><b>${PADS[d]||''}</b><small>${d}</small></button>`).join('')}<button data-x aria-label="Rub out"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.500 6H21v12H8.500L3 12zM12 9.500l5 5M17 9.500l-5 5"/></svg></button><button data-d="0" aria-label="0"><b></b><small>0</small></button><button data-num aria-pressed="false">123</button></div>`;
const phone=face=>`<div class="phone"><button class="handset" id="lift" aria-label="Hear it again">${HANDSET}</button><div class="body">${SHELL}<div class="face" id="face">${face}</div></div></div>`;
/* the three keys you dial for each word. No two letters share the same three. */
const digit=c=>Object.keys(PADS).find(d=>PADS[d].includes(c));
const DIAL=Object.fromEntries(Object.entries(NATO).filter(([k])=>/[A-Z]/.test(k)).map(([k,w])=>[k,[...w.replace('-','')].slice(0,3).map(digit).join('')]));
const DIALLED=Object.fromEntries(Object.entries(DIAL).map(([k,d])=>[d,k]));
const I={
 back:'<path d="M20 12H5M11 5.500l-6.500 6.500 6.500 6.500"/>',
 on:'<path d="M4 9v6h4l5 4V5L8 9zM16 9q2 3 0 6M19 6.500q4 5.500 0 11"/>',off:'<path d="M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9.200 9.300q.4-2.500 2.900-2.500t2.800 2.400q0 1.800-2.900 3v1.500M12 17v.1"/>',
 run:'<path d="M4 12a8 8 0 0 1 14-5.300M20 12a8 8 0 0 1-14 5.300M18.500 2.500v4.500H14M5.500 21.500V17H10"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11M4 6v.1M4 12v.1M4 18v.1"/>',
 hand:'<path d="M7 12V6.500a1.500 1.500 0 0 1 3 0V11M10 11V4.500a1.500 1.500 0 0 1 3 0V11M13 11V5.500a1.500 1.500 0 0 1 3 0V12M16 12V8.500a1.500 1.500 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.500L3.500 14a1.500 1.500 0 0 1 2.500-1.500L7 14z"/>',
 pen:'<path d="M4 20l1.500-5L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500"/>',eye:'<path d="M2 12q4.500-7 10-7t10 7q-4.500 7-10 7T2 12z"/><circle cx="12" cy="12" r="3"/>',swap:'<path d="M4 8h15l-4-4M20 16H5l4 4"/>',
 call:'<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 key:'<path d="M3 19h18M6 19v-4h12v4M12 15v-4"/><circle cx="12" cy="7" r="4"/>',ear:'<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4.500-4 8a3 3 0 0 1-5.500 1.500M10 9.500a2 2 0 0 1 4 0c0 1.500-1.500 1.800-1.500 3"/>',chat:'<path d="M4 4.500h16v11.500h-9l-5 4v-4H4zM8.500 10.300v0M12 10.300h4"/>',rub:'<path d="M8.500 6H21v12H8.500L3 12zM12 9.500l5 5M17 9.500l-5 5"/>',space:'<path d="M4 10v5h16v-5"/>',shut:'<path d="M5 5l14 14M19 5L5 19"/>',
 play:'<path d="M7 4.500v15l12-7.500z"/>',skip:'<path d="M5 5v14l9-7zM18 5v14"/>'
};
const rb=(id,i,label)=>`<button class="rb" id="${id}" aria-label="${label}"><svg viewBox="0 0 24 24" aria-hidden="true">${I[i]}</svg></button>`;
const SCALLOP=`<svg viewBox="0 0 56 56" aria-hidden="true"><path d="${[...Array(12)].map((_,i)=>{const p=a=>[28+23*Math.cos(a),28+23*Math.sin(a)].map(v=>v.toFixed(1)).join(' '),s=Math.PI/6;return`${i?'':'M'+p(0)}A6.500 6.500 0 0 1 ${p((i+1)*s)}`}).join('')}z" fill="#ffd94d" stroke="#a8134c" stroke-width="2"/></svg>`;

/* ---------- screens ---------- */
const app=document.getElementById('app');
let leave=()=>{};
const go=h=>{if(location.hash.slice(1)===h)route();else location.hash=h};
const el=id=>document.getElementById(id);

/* opening animation, then the home screen. A tap skips it. */
let shut=()=>{};
function splash(){
 shut();const d=document.createElement('div'),timers=[],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const beats=[[1.1,.1],[1.3,.3],[1.7,.3],[2.1,.1]];
 const marks=`<g fill="#f0432a" transform="translate(200 88) rotate(-36)">${beats.map(([t,l],i)=>`<rect class="mk" style="--t:${t}s;--d:${l}s" x="${[4,24,58,92][i]}" y="-7" width="${l>.2?28:14}" height="14" rx="7"/>`).join('')}</g>`;
 d.id='splash';d.setAttribute('role','img');d.setAttribute('aria-label','Poppycock');
 d.innerHTML=`<svg class="who" viewBox="0 0 280 198"><g class="in">${DOG}</g>${marks}</svg><div class="floor"><div class="name">${[...'Poppycock'].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('')}</div></div>`;
 document.body.append(d);app.inert=true;
 shut=()=>{timers.forEach(clearTimeout);tone(false);d.remove();app.inert=false;shut=()=>{}};
 d.onclick=()=>shut();
 const start=()=>{
  if(!d.isConnected)return;d.classList.add('play');
  /* browsers only allow sound after a tap, so the first opening is silent and replays beep */
  if(!calm&&ac?.state==='running')for(const [t,l] of beats)timers.push(setTimeout(()=>tone(true),t*1000),setTimeout(()=>tone(false),(t+l)*1000));
  timers.push(setTimeout(()=>shut(),calm?1200:3420));
 };
 Promise.race([document.fonts.load('700 40px DynaPuff'),new Promise(r=>setTimeout(r,800))]).then(start,start);
}
function languages(){
 const tally=PANES_OF=>{const m=PANES_OF.map(p=>p[0]),done=m.reduce((t,k)=>t+me[k].length,0),all=m.reduce((t,k)=>t+total(k),0);return done?`${done} of ${all} done`:`${all} classes`},ready=['morse','nato','braille','auslan'];
 app.innerHTML=`<div class="home"><h1><button class="brand" id="again" aria-label="Poppycock. Play the opening again">${LOGO}Poppycock</button></h1><ul class="codes">${LANGS.map(([n,f,e,art],i)=>{const k=ready[i],t=k?'button':'div';return`<li><${t} class="code" ${k?`data-go="${k}"${i?'':' id="open"'}`:''} style="--f:${f};--e:${e}"><span><h2>${n}</h2><p>${k?tally(PANES[k]):'Soon'}</p></span><svg viewBox="12 14 94 92" aria-hidden="true" stroke="#a8134c" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">${art}</svg></${t}></li>`}).join('')}</ul></div>`;
 el('again').onclick=()=>{wake();splash()};
 for(const b of app.querySelectorAll('[data-go]'))b.onclick=()=>go(b.dataset.go);
}

const T='#8f0f40';
const PAIRS=[['#ffd94d','#ffe88f',T],['#ff8fb7','#ffb3cf',T],['#a9d8f7','#d3ebfb',T],['#ff8a5c','#ffb08f',T],['#cfe3ae','#e4f0cf',T],['#ffe9a0','#fff5cf',T],['#d9ccf7','#ece5fc',T]];
const RARE=[['#3f74e0','#6391ea','#fff'],['#a8134c','#c23a6d','#fff']];
const CORNER=['0 0','100% 0','100% 100%','0 100%'];
/* colours and corners are picked from the class number, so a finished tile never changes */
const dye=m=>{const [a,b,t]=m%14===8?RARE[0]:m%14===1&&m>1?RARE[1]:PAIRS[(m*5+(m/6|0)*4)%7];return`--a:${a};--b:${b};--t:${t};--at:${CORNER[(m*7+(m/4|0))%4]}`};
const PART={'Letters':'#ffe88f','Words':'#d3ebfb','In between':'#ffd0bf','Sentences':'#d9ccf7','Real life':'#cfe3ae','Shortcuts':'#cfe3ae','First signs':'#ffe88f','Numbers':'#d3ebfb','Fingerspelling':'#ffd0bf','Everyday words':'#cfe3ae','Questions':'#d9ccf7','Open prompts':'#ffd94d'};
const PANES={morse:[['send','key','Send'],['listen','ear','Listen'],['chat','chat','Chat']],nato:[['say','call','Say'],['hear','ear','Listen'],['call','chat','Chat']],braille:[['write','pen','Write'],['read','eye','Read'],['note','chat','Chat']],auslan:[['watch','eye','Watch'],['sign','hand','Sign']]};
const TITLE={morse:'Morse Code',nato:'NATO Alphabet',braille:'Braille',auslan:'Auslan'};
const svgI=i=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[i]}</svg>`;
function classes(code){
 const slot=SLOT[code],pane=me[slot];
 app.innerHTML=`<div class="strip">${rb('back','back','Back to all codes')}<i></i><button class="keybtn" id="run">${svgI('run')}Practise</button><button class="keybtn" id="allkey">${svgI('list')}Key</button></div><div class="sheet classes"><h2>${TITLE[code]}</h2>
 <div class="tabs" role="tablist">${PANES[code].map(([k,i,t])=>`<button role="tab" data-p="${k}" aria-selected="${k===pane}">${svgI(i)}${t}</button>`).join('')}</div><div id="pane"></div></div>`;
 el('back').onclick=()=>go('');el('allkey').onclick=()=>openKey(code);el('run').onclick=()=>pickDrill(code);
 for(const b of app.querySelectorAll('[data-p]'))b.onclick=()=>{me[slot]=b.dataset.p;save();classes(code);app.querySelector('[aria-selected=true]').focus()};
 const box=el('pane');
 const n=next(pane),d=new Set(me[pane]),LV=levels(pane),les=lesson(pane,n);
 box.innerHTML=`<button class="go goon" id="go">${d.size?'Continue':'Start'} class ${n}<small>Level ${les.st.no}: ${les.st.name}</small></button>
 ${LV.map((s,i)=>{let c=0;for(let m=s.from;m<=s.to;m++)c+=d.has(m);return`${i&&LV[i-1].part===s.part?'':`<h3 class="part">${s.part}</h3>`}<details class="lv${c===s.len?' all':''}" data-i="${i}" style="--f:${PART[s.part]}" ${s===les.st?'open':''}><summary><span class="no" aria-label="Level ${s.no}">${s.no}</span><span><h4>${s.name}</h4><p>${s.eg}</p></span><span class="ct">${c===s.len?'Done':`${c} of ${s.len}`}</span><span class="bar"><i style="width:${c/s.len*100}%"></i></span></summary><div class="grid"></div></details>`}).join('')}`;
 const fill=x=>{const s=LV[x.dataset.i],g=x.lastElementChild;if(!x.open||g.childElementCount)return;
  g.innerHTML=Array.from({length:s.len},(_,k)=>{const m=s.from+k,y=d.has(m);return`<button data-n="${m}" class="n${y?' gem':''}${m===n&&!y?' cur':''}"${y?` style="${dye(m)}"`:''} aria-label="Class ${m}: ${lesson(pane,m).title}${y?', finished':''}">${m}</button>`}).join('')};
 for(const x of box.querySelectorAll('details')){fill(x);x.ontoggle=()=>fill(x)}
 box.onclick=e=>{const b=e.target.closest('[data-n]');if(b){wake();if(code==='nato')prime();go(pane+'-'+b.dataset.n)}};
 el('go').onclick=()=>{wake();if(code==='nato')prime();go(pane+'-'+n)};
}

/* letters are centred on their own ink, not on the font's box, so every tile lines up */
const pen=document.createElement('canvas').getContext('2d');
const glyph=c=>{
 pen.font='700 58px DynaPuff,Arial,sans-serif';const m=pen.measureText(c),h=pen.measureText('H').actualBoundingBoxAscent;
 return`<svg viewBox="0 0 100 100"><text x="${(50-(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2).toFixed(2)}" y="${(50+h/2).toFixed(2)}" font-size="58" font-weight="700" fill="currentColor" style="font-family:var(--fd)">${c}</text></svg>`;
};

/* the top of every class, and the sound and speed buttons in it */
const header=(n,title,st)=>`<div class="row">${rb('back','back','Back to the classes')}<span class="brand">${LOGO}Poppycock</span><i></i><button class="rb" id="snd"></button><button class="badge" id="speed">${SCALLOP}<span></span></button></div>
 <div class="row"><button class="n" id="num" ${n==='drill'?'hidden':''} aria-label="Class ${n}. See all classes">${n}</button><h1>${n==='drill'?st.title:title}<small>${n==='drill'?st.name:`Level ${st.no}: ${st.name}`}</small></h1>${rb('help','help','Show the code')}</div>`;
function knobs(code='morse'){
 const labels=()=>{const s=SPEED[me.speed][0];el('speed').lastElementChild.textContent=['Slow','Mid','Fast'][me.speed];el('speed').setAttribute('aria-label','Speed: '+s);
  el('snd').innerHTML=svgI(me.mute?'off':'on');el('snd').setAttribute('aria-label',me.mute?'Sound is off':'Sound is on')};
 el('speed').onclick=()=>{me.speed=(me.speed+1)%3;save();labels()};
 el('snd').onclick=()=>{me.mute=!me.mute;save();labels();tone(false);if(me.mute)mute()};
 el('num').onclick=()=>go(code);el('back').onclick=()=>go(code);labels();
}
/* a class is over: save it, then show the finished patch, or the level-up screen after a level's last class */
function finished(mode,les,sent=''){
 if(les===drill&&drill){drillDone();return}
 const {n,st}=les,up=n===st.to,nx=n<total(mode)?lesson(mode,n+1):null;
 if(!me[mode].includes(n)){me[mode].push(n);save()}
 if(up)app.innerHTML=`<div class="up"><div class="poppy"><svg viewBox="-16 30 250 172" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${DOG}</svg></div>${sent}<h1>${nx?'Level up!':'All done!'}</h1><p>You finished level ${st.no}: ${st.name}.</p><div class="steps" role="img" aria-label="Level ${st.no} of ${levels(mode).length} finished">${levels(mode).map(l=>`<b class="${l.no<=st.no?'y':l.no===st.no+1?'z':''}">${l.no}</b>`).join('')}</div>${nx?`<button class="go" id="nx">Start level ${nx.st.no}: ${nx.st.name}</button>`:''}<button class="link" id="all">All levels</button></div>`;
 else app.innerHTML=`<div class="done">${sent||`<div class="n gem" style="${dye(n)}" aria-hidden="true">${n}</div>`}<h1>Class ${n} finished</h1><p>Next: ${nx.title}</p><button class="go" id="nx">Start class ${n+1}</button><button class="link" id="all">All levels</button></div>`;
 if(nx)el('nx').onclick=()=>{wake();go(mode+'-'+(n+1))};
 el('all').onclick=()=>go(codeOf(mode));scrollTo(0,0);
}

/* letter tiles on their shelf, sized to fit */
function shelf(rack,caps,c){
  const room=Math.min(innerWidth,520)-52,size=Math.min(96,room/(c*1.14+.1),Math.max(64,innerHeight*.125));
  rack.innerHTML=`<div class="caps" style="--c:${size.toFixed(1)}px">${caps}</div><div class="shelf" style="width:${Math.min(room+16,size*(c*1.14+.3)).toFixed(0)}px"></div>`;
 }

function klass(mode,n){
 const les=lesson(mode,n),L2=mode==='listen';
 let i=0,pos=0,cur='',shown=false,locked=false,isDown=false,t0=0,tUp=0,run=0,commitT,labelT,moveT;
 app.innerHTML=`<div class="class">${header(n,L2?'Listen':'Send',les.st)}
 <div class="dots" id="dots" role="img"></div><p class="ask" id="ask"></p><div class="rack" id="rack"></div><div class="tape" id="tape" role="img"></div>
 ${L2?`<button class="key poppy" id="key" aria-label="Poppy. Tap to hear it again"><svg viewBox="-16 30 250 172" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${DOG}</svg></button>`:`<button class="key" id="key" aria-label="Morse key. Tap for a dot, hold for a dash. The space bar works too.">${KEY}</button>`}
 <p class="say" id="say" role="status"></p><div class="row foot">${rb('hear','play','Hear it')}<button class="go" id="got" hidden>Got it</button>${rb('skip','skip','Skip')}</div></div>`;
 const key=el('key'),rack=el('rack'),tape=el('tape'),ex=()=>les.ex[i];
 const text=()=>ex().k==='meet'&&!L2&&!drill?ex().t.repeat(3):ex().t;
 const target=()=>MORSE[text()[pos]]||'';
 const words=p=>[...p].map(c=>c==='.'?'dot':'dash').join(', ');
 const say=t=>el('say').textContent=t;
 const HOW='Tap for dot, hold for dash.',AGAIN='Tap Poppy to hear it again.';

 /* Paper strip. One dot is one square, a dash is three and the gap is one, so the longest code is 19 squares.
    Every Morse code is an odd number of squares long, so each one can sit dead centre on the grid. */
 let keep=false,keepT;
 /* a finished letter stays on the paper for a moment, but never holds up the next one */
 const fresh=()=>{clearTimeout(keepT);keep=false};
 let inkAt=0,inkRaf=0,demo=false,col0=0,U=12,X0=0;
 const span=p=>[...p].reduce((w,c)=>w+(c==='-'?3:1)+1,-1);
 const guideNow=()=>ex().k==='hear'?(shown&&ex().t.length===1?MORSE[ex().t]:''):(ex().k==='meet'||shown)&&!locked?target():'';
 const colOf=(p,j)=>col0+(j?span(p.slice(0,j))+1:0);
 const strip=()=>{
  if(keep)return;
  cancelAnimationFrame(inkRaf);inkAt=0;const guide=guideNow(),w=tape.clientWidth;
  U=Math.min(17,Math.floor((w-52-14)/19));X0=(w-19*U)/2;tape.style.setProperty('--u',U+'px');
  if(!locked)col0=guide?(19-span(guide))/2:0;
  const all=cur+guide.slice(cur.length);
  tape.innerHTML=`<span class="rule" style="left:${X0}px;width:${19*U+1.5}px"></span>`+[...all].map((c,j)=>{const box=`style="left:${X0+colOf(all,j)*U}px;width:${(c==='-'?3:1)*U}px"`;return(guide[j]&&guide[j]===c?`<b ${box}></b>`:'')+(j<cur.length?`<i ${box}></i>`:'')}).join('');
  tape.setAttribute('aria-label',guide?words(guide):cur?words(cur):'Blank paper strip');
 };
 const ink=(due=target()[cur.length])=>{
  strip();const j=cur.length,dash=due==='-',u=unit(),f=document.createElement('i');
  f.style.left=X0+colOf(cur+'.',j)*U+'px';tape.append(f);inkAt=performance.now();
  const step=()=>{
   const ms=performance.now()-inkAt;
   /* the mark is there the moment the key goes down. If a dash is due it draws out at once, complete just as it counts as a dash.
      If a dot is due it stays a dot, unless the key is held too long. */
   const from=dash?0:u*1.4,over=dash?u*2:u*.6;
   f.style.width=U*(1+2*Math.min(1,Math.max(0,(ms-from)/over)))+'px';
   if(ms<from+over)inkRaf=requestAnimationFrame(step);
  };step();
 };
 const settle=c=>{cur+=c;strip()};
 const press=on=>{key.classList.toggle('down',on);tone(on)};
 const stopAll=()=>{run++;fresh();clearTimeout(commitT);clearTimeout(labelT);clearTimeout(moveT);isDown=false;demo=false;cancelAnimationFrame(inkRaf);press(false)};

 /* the machine sends a message by itself */
 async function play(t){
  const id=++run,u=unit(),wait=ms=>new Promise(r=>setTimeout(r,ms)),see=ex().k==='meet'||ex().k==='hear'&&(me.mute||shown);
  clearTimeout(commitT);clearTimeout(labelT);fresh();cur='';isDown=false;press(false);strip();await wait(250);if(id!==run)return;demo=see;
  for(const ch of t){
   if(ch===' '){await wait(u*4);if(id!==run)return;continue}
   if(see&&id===run){cur='';strip()}
   for(const c of MORSE[ch]){
    if(id!==run)return;press(true);if(see)ink(c);await wait(c==='.'?u:u*3);
    if(id!==run)return;press(false);if(see)settle(c);await wait(u);
   }
   await wait(u*2);
  }
  if(id===run&&see){demo=false;cur='';strip()}
 }

 function paint(){
  const e=ex(),t=text();
  el('dots').innerHTML=les.ex.map((_,j)=>`<b class="${j<i?'past':j===i?'on':''}"></b>`).join('');el('dots').setAttribute('aria-label',`Part ${i+1} of ${les.ex.length}`);
  if(e.k==='hear'){
   el('ask').textContent='What did you hear?';
   const caps=e.opts.map((o,j)=>`<button class="cap" data-o="${j}" aria-label="${nm(o)}">${o.length===1?glyph(o):o}</button>`).join('');
   if(e.opts.every(o=>o.length===1))shelf(rack,caps,e.opts.length);else rack.innerHTML=`<div class="opts ${t.length>8?'long':''}">${caps}</div>`;
  }else{
   /* the shelf holds one word at a time; a phrase is shown in full above it */
   const from=t.lastIndexOf(' ',Math.min(pos,t.length-1))+1,to=(t+' ').indexOf(' ',from),w=t.slice(from,to);
   if(t.includes(' '))el('ask').innerHTML=`${t.slice(0,from)}<b>${w}</b>${t.slice(to)}`;
   else el('ask').textContent=e.k==='meet'?`Meet ${nm(e.t)}`:t.length>1?'Send each letter':'Send it from memory';
   shelf(rack,[...w].map((c,j)=>`<span class="cap ${from+j<pos?'ok':from+j===pos?'on':''}">${glyph(c)}</span>`).join(''),w.length);
  }
  strip();
 }
 function begin(){pos=0;cur='';shown=false;locked=false;paint();el('got').hidden=!(L2&&ex().k==='meet');say(L2?AGAIN:HOW);if(ex().k!=='send')play(ex().t)}
 function advance(){stopAll();i++;if(i<les.ex.length)begin();else finish()}
 const later=ms=>{locked=true;clearTimeout(moveT);moveT=setTimeout(advance,ms)};

 function commit(){
  clearTimeout(commitT);const code=cur,want=target(),t=text(),ch=t[pos];if(!code||locked)return;
  cur='';
  if(code!==want){
   slip(ex().t);   const got=BACK[code];shown=true;strip();tape.classList.remove('shake');void tape.offsetWidth;tape.classList.add('shake');
   say(got?`That was ${nm(got)}. Try ${nm(ch)} again.`:`Not quite. Try ${nm(ch)} again.`);return;
  }
  pos++;if(t[pos]===' ')pos++;
  shown=false;keep=true;
  if(pos>=t.length){locked=true;cur=code;later(120);paint();say(ex().k==='meet'?`That is ${nm(ch)}.`:'Sent.')}else{paint();say(HOW);keepT=setTimeout(()=>{fresh();strip()},180)}
 }
 function down(){
  if(i>=les.ex.length)return;wake();
  if(L2){if(!locked)play(ex().t);return}
  if(isDown)return;run++;clearTimeout(commitT);if(demo){demo=false;cur=''}
  isDown=true;t0=performance.now();press(true);
  if(!locked){fresh();ink()}
 }
 function up(){
  if(!isDown)return;isDown=false;clearTimeout(labelT);tUp=performance.now();press(false);if(locked)return;
  settle(tUp-t0<unit()*2?'.':'-');const w=target();
  /* right: move on at once. Part way there: give time to think. Wrong: wait just long enough for the last tap. */
  if(cur===w)commit();else commitT=setTimeout(commit,w.startsWith(cur)?1900:unit()*2.5);
 }
 key.onpointerdown=e=>{if(e.button)return;e.preventDefault();try{key.setPointerCapture(e.pointerId)}catch{}down()};
 key.onpointerup=key.onpointercancel=key.onlostpointercapture=up;
 key.oncontextmenu=e=>e.preventDefault();
 key.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
 const kd=e=>{if(e.code==='Space'&&!e.metaKey&&!e.ctrlKey&&(!L2||document.activeElement===key||document.activeElement===document.body)){e.preventDefault();if(!e.repeat)down()}};
 const ku=e=>{if(e.code==='Space'&&(isDown||!L2)){e.preventDefault();up()}};
 const hide=()=>up();
 addEventListener('keydown',kd);addEventListener('keyup',ku);addEventListener('blur',hide);

 rack.onclick=e=>{const b=e.target.closest('[data-o]');if(!b||locked)return;const x=ex(),o=x.opts[b.dataset.o];wake();
  if(o===x.t){run++;press(false);b.classList.add('ok');demo=false;cur='';shown=o.length===1;strip();if(shown)cur=MORSE[o];strip();say(`Yes, ${nm(o)}.`);later(600)}
  else{b.classList.add('no');b.disabled=true;say('Not that one. Listen again.');play(x.t)}};
 el('help').onclick=()=>{if(locked)return;slip(ex().t);fresh();shown=true;if(ex().k==='hear'){wake();play(ex().t)}else strip()};
 el('hear').onclick=()=>{if(!locked){slip(ex().t);wake();play(ex().t)}};
 el('skip').onclick=()=>{slip(ex().t);advance()};el('got').onclick=()=>advance();
 const size=()=>{if(!isDown&&!locked&&!rack.querySelector('.no'))paint()};
 addEventListener('resize',size);

 const off=()=>{stopAll();removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('blur',hide);removeEventListener('resize',size)};
 leave=off;
 function finish(){off();leave=()=>{};finished(mode,les)}
 knobs();begin();
 document.fonts.ready.then(()=>{if(app.contains(key)&&!isDown&&!locked&&!demo&&!cur)paint()});
}

/* Chat: Poppy asks, you tap whatever you like. The app cannot know what is coming, so your own pause ends each letter. */
/* The key: everything in a code, by section. Opened from the class list, and from ? in Chat. */
function keyParts(code){
 if(code==='auslan')return SIGNS.map(l=>[l.name,l.items.map(x=>`<li><button data-clip="${x.clip}" data-page="${x.page}">${x.t}</button></li>`)]);
 if(code==='braille'){
  const row=(l,c,more='')=>`<li><b class="wide">${l}</b>${cellPic(c)}<small>${more}</small></li>`,part=o=>Object.entries(o).map(([l,c])=>row(l,c,BRL.WHOLE_OF[l]));
  return[['Letters',BRL.letters.map(x=>row(x.t,x.w[0][0].c,Object.keys(BRL.ONE).find(w=>BRL.ONE[w]===x.t.toLowerCase())))],['Numbers',[row('123',BRL.NUM,'number sign, goes first'),...[...'1234567890'].map(d=>row(d,BRL.DIGIT[d]))]],['Capitals and punctuation',[row('Aa',BRL.CAP,'capital sign'),...Object.entries(BRL.MARK).map(([l,c])=>row(l,c,nm(l)))]],['Shortcuts',[...part(BRL.STRONG),...part(BRL.CHUNK),...part(BRL.LOW)]]];
 }
 const row=code==='nato'?c=>`<li><b>${c}</b>${NATO[c]}</li>`:c=>`<li><b>${c}</b><span role="img" aria-label="${[...MORSE[c]].map(x=>x==='.'?'dot':'dash').join(', ')}">${[...MORSE[c]].map(x=>`<i class="${x==='-'?'d':''}"></i>`).join('')}</span></li>`;
 const all=Object.keys(code==='nato'?NATO:MORSE),marks=all.filter(c=>/[^A-Z0-9]/.test(c));
 return[['Letters',all.filter(c=>/[A-Z]/.test(c)).sort().map(row)],['Numbers',[...'1234567890'].map(row)],...(marks.length?[['Punctuation',marks.map(row)]]:[])];
}
const CHART=code=>`<dialog id="chart" class="k-${code}" aria-label="${TITLE[code]} key"><div class="chart"><div class="row"><h2>${TITLE[code]}</h2><i></i>${rb('shut','shut','Close')}</div>${code==='auslan'?'<div class="player" id="player"><p>Tap a word to see its sign.</p></div>':''}${keyParts(code).map(([t,li])=>`<h3>${t}</h3><ul>${li.join('')}</ul>`).join('')}</div></dialog>`;
/* fills and opens the key from the class list */
function openKey(code){
 el('chart')?.remove();app.insertAdjacentHTML('beforeend',CHART(code));const d=el('chart'),close=()=>d.close();
 el('shut').insertAdjacentHTML('beforebegin','<button class="keybtn" id="keyrun">Practise</button>');el('keyrun').onclick=()=>{close();d.remove();pickDrill(code)};
 el('shut').onclick=close;d.onclose=()=>d.remove();
 d.onclick=e=>{
  if(e.target===d){close();return}
  const b=e.target.closest('[data-clip]');if(!b)return;
  for(const x of d.querySelectorAll('[aria-pressed]'))x.removeAttribute('aria-pressed');b.setAttribute('aria-pressed','true');
  const box=el('player');let v;v=clipVideo(b.dataset.clip,`The sign for ${b.textContent}`,{lost:()=>{if(box.contains(v))box.innerHTML='<p>This clip won’t load.</p>'}});
  box.innerHTML=`<a class="credit" href="${PAGE+b.dataset.page}" target="_blank" rel="noopener">Clip: Auslan Signbank, CC BY-NC-ND 4.0</a>`;box.prepend(v);
 };
 d.showModal();
}
/* spelling: the dictionary is big, so it only loads when a Chat class opens. Until then nothing is flagged. */
let dict=null,asked=false;
function learnWords(){
 if(asked)return;asked=true;const s=document.createElement('script');s.src='words.js';
 s.onload=()=>{dict=new Map();WORDS.forEach((t,i)=>{for(const w of t.split(' '))dict.set(w,i)})};s.onerror=()=>{asked=false;s.remove()};document.head.append(s);
}
const known=w=>!dict||dict.has(w)||w==='A'||w==='I'||w==='O'||me.words.includes(w);
const RUDE=/FUCK|SHIT|CUNT|NIGG|FAG|WANK|SLUT|WHORE|BITCH|TWAT|PRICK|BOLLOCK|COCK(?!A)|PISS|ARSE|^ASS|RAPE|RAPIST|SPIC|KIKE|CHINK|COON|TITS?$|DICK|CRAP|BASTARD/;
/* The nearest words she knows, best first. Slips of the key come first: a pause in the wrong place, or one mark wrong. Then ordinary typos. */
function guess(w){
 const AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ',near=new Map(),add=(x,c)=>{if(x!==w&&dict.has(x)&&!RUDE.test(x)){const s=c+dict.get(x)*1.2;if(!(near.get(x)<=s))near.set(x,s)}};
 const slip=(a,b)=>{const x=MORSE[a],y=MORSE[b];if(x.length===y.length)return[...x].filter((c,i)=>c!==y[i]).length===1;const [s,l]=x.length<y.length?[x,y]:[y,x];return l.length-s.length===1&&[...l].some((_,i)=>l.slice(0,i)+l.slice(i+1)===s)};
 for(let i=0;i<=w.length;i++){
  const a=w.slice(0,i),b=w.slice(i);
  for(const c of AZ){add(a+c+b,c===a.at(-1)||c==='U'&&/O$/.test(a)&&b[0]==='R'?.4:2.5);if(b){add(a+c+b.slice(1),slip(c,b[0])?1:3);for(const d of AZ)if(MORSE[c]+MORSE[d]===MORSE[b[0]])add(a+c+d+b.slice(1),.5)}}
  if(b)add(a+b.slice(1),b[0]===a.at(-1)?.4:3);
  if(b.length>1){add(a+b[1]+b[0]+b.slice(2),1.5);const m=BACK[MORSE[b[0]]+MORSE[b[1]]];if(m)add(a+m+b.slice(2),.5)}
 }
 return[...near].sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
}
const YAY=['Yes!','Nice.','Good one.','Ha!','Lovely.','Woof.'];
function talk(mode,n){
 const nato=mode==='call',bra=mode==='note',les=lesson(mode,n),st=les.st,saved=me.draft?.n===n&&(me.draft.m||'chat')===mode&&les.ex[me.draft.i]?me.draft:null;
 let i=saved?saved.i:0,text=saved?saved.text:'',cur='',last='',tried=null,doubt='',isDown=false,t0=0,raf=0,run=0,commitT,yapT,U=12,X0=0;
 app.innerHTML=`<div class="class chat${nato?' dialling':bra?' braille':''}">${header(n,'Chat',st)}
 ${st.per>1?'<div class="dots" id="dots" role="img"></div>':''}
 <div class="asks"><div class="poppy" id="dog"><svg viewBox="6 34 192 178" aria-hidden="true">${DOG}</svg></div><p class="bubble" id="ask"></p></div>
 <div class="note${st.free?' card':''}" id="note"></div><div class="tape" id="tape" role="img"></div>
 ${nato?phone(PAD):bra?'<div class="stage" id="stage"></div><button class="next" id="nextc">Space</button>':`<button class="key" id="key" aria-label="Morse key. Tap for a dot, hold for a dash, pause to finish a letter. The space bar works too.">${KEY}</button>`}
 <p class="say" id="say" role="status"></p>
 <div class="row foot">${bra?rb('swap','swap','Swap stylus and machine'):rb('hear','play','Hear your message')}${rb('rub','rub','Rub out the last letter')}${st.space&&!bra?rb('gap','space','Add a space'):''}<button class="go" id="send"></button></div>${CHART(codeOf(mode))}</div>`;
 const key=el('key'),tape=el('tape'),note=el('note'),chart=el('chart'),ex=()=>les.ex[i],say=t=>{el('say').textContent=t};
 learnWords();
 const HOW=bra?`Press the dots, then ${st.max?'Next letter':'the long button'}.`:nato?'Dial the first three letters of each word.':'Tap your answer. Pause to finish a letter.';
 let buf='',digits=false,numeral=false;
 const span=p=>[...p].reduce((w,c)=>w+(c==='-'?3:1)+1,-1);
 const strip=()=>{
  if(bra){el('stage').innerHTML=BRL_TOOL[me.tool](buf,+last);const b=el('nextc');b.textContent=buf?'Next letter':'Space';b.disabled=!buf&&!st.space;return}
  if(nato){printed(tape,[...text].map(c=>NATO[c]||'').filter(Boolean),buf);return}
  cancelAnimationFrame(raf);const w=tape.clientWidth,p=cur||last;U=Math.min(16,Math.floor((w-62)/21));X0=(w-19*U)/2;tape.style.setProperty('--u',U+'px');
  tape.innerHTML=`<span class="rule" style="left:${X0-U}px;width:${21*U+1.5}px"></span>`+[...p].map((c,j)=>`<i style="left:${X0+(j?span(p.slice(0,j))+1:0)*U}px;width:${(c==='-'?3:1)*U}px"></i>`).join('');
  tape.setAttribute('aria-label',p?[...p].map(c=>c==='.'?'dot':'dash').join(', '):'Blank paper strip');
 };
 /* the mark starts as a dot and stretches at once; let go early and it settles back to a dot */
 const ink=()=>{
  strip();const f=document.createElement('i'),u=unit(),from=performance.now();f.style.left=X0+(cur?span(cur)+1:0)*U+'px';tape.append(f);
  const step=()=>{const k=Math.min(1,(performance.now()-from)/(u*2));f.style.width=U*(1+2*k)+'px';if(k<1)raf=requestAnimationFrame(step)};step();
 };
 const press=on=>{key?.classList.toggle('down',on);tone(on)};
 const write=()=>{
  const from=ex().from||'',len=from.length+text.length;note.style.setProperty('--fs',(len<9?42:len<22?30:21)+'px');
  note.innerHTML=(st.free?`<span class="stamp">${LOGO}</span>`:'')+(from?`<span class="given">${from}${ex().join?'':' '}</span>`:'')+(doubt?text.replace(new RegExp('(?<![A-Z0-9])'+doubt+'(?![A-Z0-9])'),'<u>$&</u>'):text)+'<i class="caret"></i>';note.scrollTop=note.scrollHeight;
  el('send').textContent=text.trim()?'Send':'Skip';el('rub').disabled=!text&&!buf;if(!bra)el('hear').disabled=!text;
 };
 const change=t=>{text=t;tried=null;doubt='';me.draft=t?{m:mode,n,i,text:t}:null;save();write();if(nato)strip()};
 const halt=()=>{run++;clearTimeout(commitT);cancelAnimationFrame(raf);isDown=false;press(false);if(nato||bra){mute();buf='';numeral=false}};
 function begin(){
  cur=last='';tried=null;doubt='';el('ask').textContent=ex().q;
  if(st.per>1){el('dots').innerHTML=les.ex.map((_,j)=>`<b class="${j<i?'past':j===i?'on':''}"></b>`).join('');el('dots').setAttribute('aria-label',`Part ${i+1} of ${les.ex.length}`)}
  strip();write();
 }
 /* NATO: three keys make a word, so there is nothing to wait for */
 function dial(d){
  wake();prime();blip();run++;mute();if(digits){buf='';land(d);return}
  if(!PADS[d]){say('For a number, press 123 first.');return}
  buf+=d;if(buf.length<3){strip();return}
  const got=DIALLED[buf];buf='';if(got)land(got);else{strip();nudge(tape);say('No word starts like that. Try it again.')}
 }
 /* Braille: a cell can mean different things, so it is read the way a braille reader would, from what is around it */
 function cell(){
  const c=buf;buf='';last='';if(!c){if(st.space)space();strip();write();return}
  const word=text.slice(text.lastIndexOf(' ')+1),letter=Object.keys(BRL.LETTER).find(k=>BRL.LETTER[k]===c),digit=Object.keys(BRL.DIGIT).find(k=>BRL.DIGIT[k]===c),sign=Object.entries({...BRL.STRONG,...BRL.CHUNK}).find(([,v])=>v===c)?.[0],low=!word&&Object.entries(BRL.LOW).find(([,v])=>v===c)?.[0],mark=word&&Object.entries(BRL.MARK).find(([,v])=>v===c)?.[0];
  strip();
  if(c===BRL.NUM){numeral=true;say('Number sign. Now the digits.');write();return}
  if(c===BRL.CAP){say('Capital sign.');write();return}
  let got=numeral&&digit;if(!got){numeral=false;got=letter?letter.toUpperCase():(low||mark||sign||'').toUpperCase()}
  if(!got||st.max&&got.length>1){nudge(el('stage'));say('That isn’t one I know. Try it again.');write();return}
  if(st.max&&text.length>=st.max){say(`That’s all ${st.max}. Rub one out to change it.`);write();return}
  change(text+got);parts.push(got.length);say(`That was ${nm(got)}.`);
 }
 /* a sign alone between spaces can be a whole word: C is CAN, SH is SHALL */
 const parts=[...text].map(()=>1);
 function whole(){
  const k=text.lastIndexOf(' ')+1,w=text.slice(k).toLowerCase(),of=parts.at(-1)===w.length&&w&&!st.max?(BRL.ONE_OF[w]||BRL.WHOLE_OF[w]):'';
  if(of){parts.pop();parts.push(of.length);change(text.slice(0,k)+of.toUpperCase())}
 }
 function space(){numeral=false;if(text&&!text.endsWith(' ')){whole();change(text+' ');parts.push(1)}}
 const rubOut=()=>{if(buf){buf='';last='';strip();write();return}const k=parts.pop()||1;change(text.slice(0,-k));strip()};
 function commit(){
  if(bra){if(buf)cell();return}
  if(nato){buf='';strip();return}
  clearTimeout(commitT);const code=cur,got=BACK[code];if(!code)return;cur='';
  if(!got){last='';strip();tape.classList.remove('shake');void tape.offsetWidth;tape.classList.add('shake');say('That isn’t a letter. Try it again.');return}
  last=code;land(got);
 }
 function land(got){
  if(st.max===1)change(got);
  else if(st.max&&text.length>=st.max){say(`That’s all ${st.max}. Rub one out to change it.`);return}
  else change(text+got);
  if(nato){say(`${NATO[got]}.`);if(!me.mute&&!voiceless())speak(got)}else say(`That was ${nm(got)}.`);
 }
 function down(){
  if(isDown)return;wake();run++;clearTimeout(commitT);last='';isDown=true;t0=performance.now();press(true);ink();
 }
 function up(){
  if(!isDown)return;isDown=false;press(false);cur+=performance.now()-t0<unit()*2?'.':'-';
  if(span(cur)>19||cur.length>6){commit();return}
  strip();commitT=setTimeout(commit,unit()*3);
 }
 async function play(){
  commit();halt();if(nato){if(!await speak(text.trim(),c=>say(NATO[c])))return;say(HOW);return}
  const id=run,u=unit(),wait=ms=>new Promise(r=>setTimeout(r,ms));cur=last='';strip();
  for(const ch of text.trim()){
   if(ch===' '){await wait(u*4);if(id!==run)return;continue}
   cur='';for(const c of MORSE[ch]){press(true);cur+=c;strip();await wait(c==='.'?u:u*3);if(id!==run)return;press(false);await wait(u);if(id!==run)return}
   await wait(u*2);if(id!==run)return;
  }
  cur='';strip();
 }
 /* the first word in the answer that Poppy doesn't know. Anything with a number in it is left alone. */
 const odd=(a,s)=>{
  if(!(a.spell??st.spell??true))return'';
  if(a.join){const w=a.from+s;return known(w)?'':w}
  return s.split(/[^A-Z0-9]+/).find(w=>w&&!/\d/.test(w)&&!known(w))||'';
 };
 function query(a,s,w){
  tried=s;const fits=g=>(!a.join||g.startsWith(a.from)&&g.length===w.length)&&st.fits(a.join?g.slice(a.from.length):s.replace(w,g)),fixes=guess(w).filter(fits).filter((g,i)=>!i||dict.get(g)<3).slice(0,2);
  doubt=a.join?'':w;write();note.querySelector('u')?.scrollIntoView({block:'nearest'});say(`I don’t know ${w}. ${fixes.length?'Did you mean':'Fix it, or keep it if it’s right.'}`);el('send').textContent='Keep it';
  if(!fixes.length)return;
  const box=document.createElement('span');box.className='fixes';
  for(const g of fixes){
   const b=document.createElement('button');b.className='fix';b.textContent=g+'?';box.append(b);
   b.onclick=()=>{halt();parts.length=0;change(a.join?g.slice(a.from.length):text.replace(new RegExp('(?<![A-Z0-9])'+w+'(?![A-Z0-9])'),g));say(`Changed to ${g}.`)};
  }
  el('say').append(box);
 }
 function send(){
  commit();if(bra)whole();const a=ex(),s=text.trim().replace(/ +/g,' '),fits=st.fits(s);
  if(s&&tried!==s&&!(fits&&(!a.ok||a.ok(s,MORSE)))){tried=s;say(`${fits?a.miss||'That doesn’t quite fit.':st.miss} Change it, or Send again to move on.`);return}
  if(s){
   /* sent again without a change: it's a name, or meant that way, so she remembers it */
   if(tried===s&&doubt&&!me.words.includes(doubt)){me.words.push(doubt);save()}
   const w=tried===s&&!doubt?'':odd(a,s);
   if(w&&!(tried===s&&a.join)){query(a,s,w);return}
  }
  halt();me.draft=null;save();text='';parts.length=0;
  if(++i<les.ex.length){
   begin();say(s?YAY[(n+i)%YAY.length]:HOW);
   if(s){const d=el('dog');clearTimeout(yapT);d.classList.add('down');yapT=setTimeout(()=>d.classList.remove('down'),180)}
  }else{off();leave=()=>{};finished(mode,les,st.free&&s?`<div class="sent"><small>${a.q}</small><p>${s}</p><span class="stamp">${LOGO}</span></div>`:'')}
 }
 const stop=bra?dotPad(el('stage'),{hit:d=>{wake();knock(d);if(buf.includes(d)){buf=buf.replace(d,'');last=''}else{buf=[...buf,d].sort().join('');last=d}strip();write()},chord:()=>{if(buf)cell()}}):()=>{};
 if(bra){el('nextc').onclick=()=>{wake();cell()};el('swap').onclick=()=>{me.tool=me.tool==='stylus'?'machine':'stylus';save();strip()}}
 else if(nato)padKeys(el('face'),{dial,rub:()=>{if(buf){buf='';strip()}else if(text)el('rub').click()},num:on=>{digits=on;buf='';strip();say(on?'Now dial numbers. Press 123 again for words.':HOW)}});
 else{
 key.onpointerdown=e=>{if(e.button)return;e.preventDefault();try{key.setPointerCapture(e.pointerId)}catch{}down()};
 key.onpointerup=key.onpointercancel=key.onlostpointercapture=up;
 key.oncontextmenu=e=>e.preventDefault();
 key.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
 }
 const kd=e=>{if(bra){dotKeys(e,chart.open,el('stage'),cell,()=>el('rub').click());return}
  if(nato){typedKeys(e,chart.open,{dial,rub:()=>el('rub').click()});return}
  if(e.code==='Space'&&!e.metaKey&&!e.ctrlKey&&!chart.open){e.preventDefault();if(!e.repeat)down()}};
 const ku=e=>{if(!nato&&!bra&&e.code==='Space'&&!chart.open){e.preventDefault();up()}};
 const hide=()=>up(),size=()=>{if(!isDown)strip();if(nato)fitPhone()};
 addEventListener('keydown',kd);addEventListener('keyup',ku);addEventListener('blur',hide);addEventListener('resize',size);
 const off=()=>{commit();halt();stop();clearTimeout(yapT);removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('blur',hide);removeEventListener('resize',size)};
 leave=off;
 if(!bra)el('hear').onclick=()=>{wake();prime();play()};if(nato)el('lift').onclick=()=>{if(text)el('hear').click()};
 if(bra)el('rub').onclick=()=>{rubOut();say(HOW)};else el('rub').onclick=()=>{halt();cur=last='';strip();change(text.slice(0,-1));say(HOW)};
 if(st.space&&!bra)el('gap').onclick=()=>{commit();if(text&&!text.endsWith(' '))change(text+' ')};
 el('send').onclick=send;
 el('help').onclick=()=>{halt();cur='';strip();chart.showModal()};
 el('shut').onclick=()=>chart.close();chart.onclick=e=>{if(e.target===chart)chart.close()};
 knobs(codeOf(mode));begin();say(HOW);if(nato)fitPhone();
}

/* things the phone screens share */
const nudge=x=>{x.classList.remove('shake');void x.offsetWidth;x.classList.add('shake')};
let blipT;const blip=()=>{tone(true);clearTimeout(blipT);blipT=setTimeout(()=>tone(false),45)};
/* words print onto the strip, newest always in view; dots count the keys dialled so far */
function printed(tape,words,buf='',hint=''){
 tape.innerHTML=`<span class="words"><span>${words.map((w,i)=>`<b class="${i===words.length-1&&!buf&&!hint?'new':''}">${w}</b>`).join('')}${hint?`<b class="hint">${hint}</b>`:''}${buf?`<em>${'<i></i>'.repeat(buf.length)}</em>`:''}</span></span>`;
 tape.setAttribute('aria-label',words.join(', ')||hint||'Blank paper strip');
}
function padKeys(face,{dial,rub,num}){
 face.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.d)dial(b.dataset.d);else if('x'in b.dataset)rub();else if('num'in b.dataset){const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);face.firstElementChild.classList.toggle('nums',on);num(on)}};
}
const typedKeys=(e,off,{dial,rub})=>{if(off||e.metaKey||e.ctrlKey||e.altKey)return;if(/^\d$/.test(e.key)){e.preventDefault();dial(e.key)}else if(e.key==='Backspace'){e.preventDefault();rub()}};
/* on short screens the handset goes, never the buttons */
const fitPhone=()=>{const h=el('lift');if(!h)return;h.classList.remove('away');h.classList.toggle('away',h.clientHeight<66)};
const QWERTY=nums=>`<div class="abc">${[...(nums?['1234567890']:[]),'QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].map((l,i,all)=>`<div>${[...l].map(c=>`<button data-l="${c}">${c}</button>`).join('')}${i===all.length-1?`<button data-x aria-label="Rub out">${svgI('rub')}</button>`:''}</div>`).join('')}</div>`;

/* NATO classes. Say: pick or dial the word for each letter. Listen: hear the lot, then type it. */
function ring(mode,n){
 const les=lesson(mode,n),st=les.st,H=mode==='hear';
 let i=0,pos=0,buf='',typed='',shown=false,locked=false,misses=0,moveT;
 app.innerHTML=`<div class="class dialling">${header(n,H?'Listen':'Say',st)}
 <div class="dots" id="dots" role="img"></div><p class="ask" id="ask" role="status"></p>${H?'':'<div class="rack" id="rack"></div>'}<div class="tape${H?' big':''}" id="tape" role="img"></div>
 ${phone('')}<div class="row foot">${rb('hear','play','Hear it')}${rb('skip','skip','Skip')}</div></div>`;
 const rack=el('rack'),tape=el('tape'),face=el('face'),ex=()=>les.ex[i],say=t=>{el('ask').textContent=t},solid=()=>ex().t.replace(/ /g,'');
 const how=()=>{const e=ex(),c=e.t[pos];return H?'Listen, then type what it spells.':e.k==='meet'?`${e.t} is ${NATO[e.t]}. Say it out loud.`:e.k==='pick'?`Which word is ${e.t}?`:/\d/.test(c)?`Say ${NATO[c]}, then dial ${c}.`:'Say it, then dial its first three letters.'};
 const strip=()=>{
  if(!H){printed(tape,ex().k==='dial'?[...ex().t.slice(0,pos)].filter(c=>c!==' ').map(c=>NATO[c]):locked?[NATO[ex().t]]:[],buf,!locked&&(shown||ex().k==='meet')?NATO[ex().t[pos]]:'');return}
  let k=0;tape.innerHTML=`<span class="slots" style="--k:${ex().t.length}">${[...ex().t].map(c=>c===' '?'<s></s>':`<b>${typed[k++]||''}</b>`).join('')}</span>`;tape.setAttribute('aria-label',typed?[...typed].join(' '):`${solid().length} blanks`);
 };
 function paint(){
  const e=ex(),t=e.t;
  el('dots').innerHTML=les.ex.map((_,j)=>`<b class="${j<i?'past':j===i?'on':''}"></b>`).join('');el('dots').setAttribute('aria-label',`Part ${i+1} of ${les.ex.length}`);
  if(!H){const from=t.lastIndexOf(' ',Math.min(pos,t.length-1))+1,to=(t+' ').indexOf(' ',from),w=t.slice(from,to);shelf(rack,[...w].map((c,j)=>`<span class="cap ${from+j<pos?'ok':from+j===pos?'on':''}">${glyph(c)}</span>`).join(''),w.length)}
  strip();
 }
 const hear=()=>{lift();return speak(ex().t,c=>{if(shown||voiceless())say(NATO[c])}).then(ok=>{if(ok&&!locked&&(shown||voiceless()))say(how())})};
 const lift=()=>{const h=el('lift');h.classList.remove('rung');void h.offsetWidth;h.classList.add('rung')};
 function begin(){
  pos=0;buf='';typed='';locked=false;misses=0;const e=ex();shown=!!e.show;
  face.innerHTML=e.k==='pick'?`${ROTARY}<div class="picks">${e.opts.map(w=>`<button data-w="${w}">${w}</button>`).join('')}</div>`:e.k==='meet'?`${ROTARY}<div class="picks one"><button data-w="${NATO[e.t]}">${NATO[e.t]}</button></div>`:e.k==='dial'?PAD:QWERTY(st.no>4);
  const num=face.querySelector('[data-num]');if(num){num.disabled=true;num.textContent=''}
  paint();say(how());fitPhone();if(H||e.k==='meet'||e.show)hear();
 }
 function advance(cut=true){clearTimeout(moveT);if(cut||H)mute();if(++i<les.ex.length)begin();else{off(cut);leave=()=>{};finished(mode,les)}}
 const later=ms=>{locked=true;clearTimeout(moveT);moveT=setTimeout(()=>advance(false),ms)};
 /* the word for the current letter is right */
 function right(){
  const t=ex().t,c=t[pos];pos++;if(t[pos]===' ')pos++;buf='';shown=false;if(!voiceless())speak(c);
  if(pos>=t.length){locked=true;later(120);paint();say(`Yes, ${NATO[c]}.`)}else{paint();say(how())}
 }
 function pick(b){
  if(locked)return;const w=b.dataset.w;
  if(ex().k==='meet'){advance();return}
  if(w===NATO[ex().t]){b.classList.add('yes');right()}else{slip(ex().t);b.disabled=true;nudge(b);say(`Not ${w}. Try again.`)}
 }
 function dial(d){
  if(locked||ex().k!=='dial')return;blip();const c=ex().t[pos];
  if(/\d/.test(c)){if(d===c)right();else{nudge(tape);say(`That was ${d}. The tile says ${c}.`)}return}
  if(!PADS[d])return;buf+=d;if(buf.length<3){strip();return}
  const got=DIALLED[buf];if(got===c){right();return}
  slip(ex().t);buf='';shown=true;strip();nudge(tape);say(got?`That was ${NATO[got]}. Try ${c} again.`:`Not quite. ${c} is ${NATO[c]}.`);
 }
 function type(l){
  if(locked||!H)return;blip();mute();typed+=l;strip();const want=solid();if(typed.length<want.length)return;
  if(typed===want){say(`Yes, ${ex().t}.`);later(200);return}
  const was=typed;typed='';misses++;nudge(tape);strip();if(misses>1)shown=true;say(`Not ${was}. Listen again.`);locked=true;moveT=setTimeout(()=>{locked=false;hear()},300);
 }
 const rub=()=>{if(locked)return;if(H)typed=typed.slice(0,-1);else buf=buf.slice(0,-1);strip()};
 face.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;wake();prime();const x=b.dataset;if(x.w)pick(b);else if(x.d)dial(x.d);else if(x.l)type(x.l);else if('x'in x)rub()};
 const kd=e=>{if(H&&/^[a-z0-9]$/i.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();type(e.key.toUpperCase());return}typedKeys(e,false,{dial,rub})};
 const size=()=>{fitPhone();if(!locked)paint()},hide=()=>{if(document.hidden)mute()};
 addEventListener('keydown',kd);addEventListener('resize',size);document.addEventListener('visibilitychange',hide);
 const off=(cut=true)=>{clearTimeout(moveT);if(cut)mute();tone(false);removeEventListener('keydown',kd);removeEventListener('resize',size);document.removeEventListener('visibilitychange',hide)};
 leave=()=>off();
 /* in Say, hearing the answer is the hint */
 const hint=()=>{if(locked)return;slip(ex().t);wake();prime();shown=true;if(!H){if(ex().k!=='pick')strip();else say(`${ex().t} is ${NATO[ex().t]}.`);if(!voiceless())speak(ex().t[pos])}else hear()};
 el('help').onclick=hint;el('hear').onclick=el('lift').onclick=()=>{if(locked)return;wake();prime();if(H||ex().k==='meet')hear();else hint()};
 el('skip').onclick=()=>{slip(ex().t);advance()};
 knobs('nato');begin();
 document.fonts.ready.then(()=>{if(app.contains(tape)&&!locked)size()});
}

/* ---------- braille screens ---------- */
BRL.ONE_OF=Object.fromEntries(Object.entries(BRL.ONE).map(([w,l])=>[l,w]));
BRL.WHOLE_OF={ch:'child',sh:'shall',th:'this',wh:'which',ou:'out',st:'still'};
const dotsOf=c=>{const a=[...c];return a.length<2?`dot ${a[0]}`:`dots ${a.slice(0,-1).join(', ')} and ${a.at(-1)}`};
const cellPic=c=>`<svg class="cell" viewBox="0 0 40 60" role="img" aria-label="${c?dotsOf(c):'empty'}">${[1,2,3,4,5,6].map(d=>{const x=d>3?30:10,y=10+((d-1)%3)*20;return c.includes(d)?`<circle cx="${x}" cy="${y+1.4}" r="8" fill="#a8134c"/><circle cx="${x}" cy="${y}" r="8" fill="#f0432a"/>`:`<circle cx="${x}" cy="${y}" r="3" fill="#f3bfd0"/>`}).join('')}</svg>`;
/* dots can go down one at a time or together. When two or more fingers lift, that was a chord. Returns a clean-up. */
function dotPad(stage,{hit,chord}){
 const down=new Set();let many=false;
 stage.onpointerdown=e=>{const t=e.target.closest('[data-dot]');if(!t||e.button)return;e.preventDefault();down.add(e.pointerId);if(down.size>1)many=true;hit(t.dataset.dot)};
 stage.onkeydown=e=>{const t=e.target.closest?.('[data-dot]');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();const d=t.dataset.dot;hit(d);stage.querySelector(`[data-dot="${d}"]`)?.focus()}};
 stage.oncontextmenu=e=>e.preventDefault();
 const quiet=e=>e.preventDefault(),lift=e=>{if(!down.delete(e.pointerId)||down.size)return;if(many){many=false;chord()}};
 stage.addEventListener('touchstart',quiet,{passive:false});addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
 return()=>{removeEventListener('pointerup',lift);removeEventListener('pointercancel',lift)};
}
/* on a keyboard: 1 to 6 for the dots, space or Enter to finish */
function dotKeys(e,off,stage,next,rub){
 if(off||e.metaKey||e.ctrlKey||e.altKey||e.target.closest?.('button'))return;
 if(/^[1-6]$/.test(e.key)&&!e.repeat){e.preventDefault();stage.querySelector(`[data-dot="${e.key}"]`).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:99}));dispatchEvent(new PointerEvent('pointerup',{pointerId:99}))}
 else if(e.key===' '||e.key==='Enter'){e.preventDefault();next?.()}else if(e.key==='Backspace'){e.preventDefault();rub?.()}
}

/* Write: press the dots for each cell; it lands the moment it is right. Read: the other way round. */
function braille(mode,n){
 const les=lesson(mode,n),st=les.st,RD=mode==='read';
 let i=0,wi=0,pos=0,on='',last='',typed='',shown=false,locked=false,misses=0,moveT;
 const hasNum=les.ex.some(e=>/\d/.test(e.t));
 app.innerHTML=`<div class="class braille">${header(n,RD?'Read':'Write',st)}
 <div class="dots" id="dots" role="img"></div><p class="ask" id="ask" role="status"></p>
 ${RD?'<div class="paper" id="paper"></div><div class="answer" id="answer"></div>':'<div class="rack" id="rack"></div><div class="stage" id="stage"></div>'}
 <div class="row foot">${RD?'<i></i>':`<div class="swap" id="swap" role="group" aria-label="Write with">${[['stylus','Stylus'],['machine','Machine']].map(([k,t])=>`<button data-t="${k}">${t}</button>`).join('')}</div>`}${rb('skip','skip','Skip')}</div></div>`;
 const ex=()=>les.ex[i],say=t=>{el('ask').textContent=t},units=()=>ex().w[wi],unit=()=>units()[pos];
 const is=u=>{const l=nm(u.l);return`${l[0].toUpperCase()+l.slice(1)} is ${dotsOf(u.c)}`};
 const later=(fn,ms)=>{locked=true;clearTimeout(moveT);moveT=setTimeout(()=>{locked=false;fn()},ms)};
 const letters=t=>t.replace(/[^A-Za-z0-9]/g,'').toUpperCase();
 const how=()=>{
  const e=ex();
  if(RD)return e.k==='meet'?`This is ${nm(e.t)}: ${dotsOf(e.w[0].at(-1).c)}`:e.k==='pick'?'What does this say?':'Type what it says.';
  return shown||e.k==='meet'?is(unit()):e.w.length>1?'':me.tool==='stylus'?'Poke the dots with the stylus.':'Press the keys, together or one by one.';
 };
 function paint(){
  const e=ex();
  el('dots').innerHTML=les.ex.map((_,j)=>`<b class="${j<i?'past':j===i?'on':''}"></b>`).join('');el('dots').setAttribute('aria-label',`Part ${i+1} of ${les.ex.length}`);
  if(RD)return;
  const u=units(),c=u.length,room=Math.min(innerWidth,520)-40,w=Math.min(62,(room-(c-1)*6)/c);
  el('rack').innerHTML=(e.w.length>1?`<p class="line">${e.t.split(' ').map((x,j)=>j===wi?`<b>${x}</b>`:x).join(' ')}</p>`:'')+`<div class="tiles" style="--w:${w.toFixed(1)}px">${u.map((x,j)=>`<span class="btile ${j<pos?'ok':j===pos?'on':''}${x.l.length>1?' long':''}"><span>${x.l}</span>${cellPic(j<pos?x.c:j===pos?on:'')}</span>`).join('')}</div><div class="shelf" style="width:${Math.min(room+14,c*(w+6)+20)}px"></div>`;
  tool();
 }
 const tool=()=>{el('stage').innerHTML=BRL_TOOL[me.tool](on,+last,shown||ex().k==='meet'?unit()?.c||'':'');for(const b of el('swap').children)b.setAttribute('aria-pressed',b.dataset.t===me.tool)};
 function begin(){
  wi=pos=0;on=last=typed='';shown=false;misses=0;locked=false;const e=ex();
  if(RD){
   const c=e.w.flat().length,longest=Math.max(...e.w.map(w=>w.length)),room=Math.min(innerWidth,520)-84,size=Math.min(e.k==='type'?46:108,room/(longest*1.28),c>9?26:c>5?34:108)*(innerHeight<720&&e.k==='type'?.76:1);
   el('paper').innerHTML=e.w.map(w=>`<span>${w.map(u=>cellPic(u.c)).join('')}</span>`).join('');el('paper').style.setProperty('--w',size.toFixed(1)+'px');
   el('answer').innerHTML=e.k==='meet'?`<div class="meets">${e.t.length>1&&nm(e.t)!==e.t?nm(e.t):e.t}</div><button class="go" id="got">Got it</button>`:e.k==='pick'?`<div class="four">${e.opts.map(o=>`<button data-o="${o}" aria-label="${nm(o)}">${o}</button>`).join('')}</div>`:`<div class="reply" id="reply"></div>${QWERTY(hasNum)}`;
   if(el('got'))el('got').onclick=()=>advance();if(e.k==='type')reply();
  }
  paint();say(how());
 }
 function advance(){clearTimeout(moveT);locked=false;if(++i<les.ex.length)begin();else{off();leave=()=>{};finished(mode,les)}}

 /* Write */
 function hit(d){
  if(locked)return;wake();knock(+d);if(on.includes(d)){on=on.replace(d,'');last=''}else{on=[...on,d].sort().join('');last=d}
  paint();const u=unit();
  if(on===u.c){later(()=>{on=last='';shown=false;if(++pos>=units().length){pos=0;if(++wi>=ex().w.length){advance();return}}paint();say(how())},110);return}
  if(on.length>=u.c.length){
   const was=on,one=st.no<6&&Object.keys(BRL.LETTER).find(k=>BRL.LETTER[k]===was);shown=true;slip(ex().t);nudge(el('stage'));
   say(one?`That’s ${one.toUpperCase()}. ${is(u)}.`:`Not quite. ${is(u)}.`);later(()=>{on=last='';paint()},260);
  }
 }
 /* Read. Spaces and punctuation are filled in for you, and each word is checked as it is finished. */
 function reply(){
  let k=0;el('reply').innerHTML=ex().t.split(' ').map(w=>`<span>${[...w].map(c=>/[A-Za-z0-9]/.test(c)?`<b>${typed[k++]||''}</b>`:`<s>${c}</s>`).join('')}</span>`).join('');el('reply').classList.toggle('small',ex().t.length>9);
 }
 function type(l){
  if(locked||ex().k!=='type')return;typed+=l;reply();const words=ex().t.split(' ').map(letters);let a=0,w='';for(const x of words){if(typed.length<=a+x.length){w=x;break}a+=x.length}
  if(typed.length<a+w.length)return;
  if(typed.slice(a)!==w){const was=typed.slice(a);nudge(el('reply'));say(++misses>1?`Not ${was}. It says ${w}.`:`Not ${was}. Look again.`);later(()=>{typed=typed.slice(0,a);reply()},420);return}
  misses=0;if(typed.length===letters(ex().t).length){say(`Yes, ${ex().t}`);later(advance,450)}else say(how());
 }
 const rub=()=>{if(!locked&&RD&&ex().k==='type'){typed=typed.slice(0,-1);reply()}};
 let stop=()=>{};
 if(RD)el('answer').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||locked)return;const x=b.dataset;
  if(x.l)type(x.l);else if('x'in x)rub();
  else if(x.o){if(x.o===ex().t){b.classList.add('yes');say(`Yes, ${nm(x.o)}.`);later(advance,420)}else{b.disabled=true;nudge(b);say(`Not ${nm(x.o)}. Look again.`)}}};
 else{
  stop=dotPad(el('stage'),{hit,chord:()=>{if(!locked&&on){on=last='';shown=true;slip(ex().t);nudge(el('stage'));paint();say(`Not quite. ${is(unit())}.`)}}});
  el('swap').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;me.tool=b.dataset.t;save();on=last='';paint();say(how())};
 }
 const kd=e=>{if(RD){if(ex().k==='type'&&/^[a-z0-9]$/i.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();type(e.key.toUpperCase())}else if(e.key==='Backspace'){e.preventDefault();rub()}}else dotKeys(e,false,el('stage'))};
 const size=()=>{if(!locked&&!RD)paint()};
 addEventListener('keydown',kd);addEventListener('resize',size);
 const off=()=>{clearTimeout(moveT);stop();removeEventListener('keydown',kd);removeEventListener('resize',size)};
 leave=off;
 el('help').onclick=()=>{if(locked)return;slip(ex().t);shown=true;if(!RD){paint();say(is(unit()))}else say(`It says ${ex().t.length>1&&nm(ex().t)!==ex().t?nm(ex().t):ex().t}`)};
 el('skip').onclick=()=>{slip(ex().t);advance()};
 knobs('braille');begin();
}

/* ---------- Auslan ---------- */
const MEDIA='https://media.auslan.org.au/',PAGE='https://auslan.org.au/dictionary/words/';
/* unaltered copies kept with the app; every other clip comes from Signbank */
const KEPT=['mp4video/Gloss/42/4250.mp4','mp4video/32/32800_1.mp4'],ARCHIVE='https://web.archive.org/web/2024id_/';
/* A looping clip. Tries the copy in the app, or Signbank and then the Internet Archive's saved copy of the same file.
   A server that never answers gives no error, so each gets a time limit, and one that failed is skipped until the app is reopened. */
let signbankDown=false;
function clipVideo(clip,label,{ok=()=>{},tap=()=>{},lost=()=>{}}={}){
 const v=document.createElement('video'),from=KEPT.includes(clip)?['clips/'+clip.split('/').pop()]:[...(signbankDown?[]:[MEDIA+clip]),ARCHIVE+MEDIA+clip];let k=-1,T,over=false;
 const rate=[.5,.75,1][me.speed],stop=()=>{over=true;clearTimeout(T)};
 Object.assign(v,{muted:true,loop:true,autoplay:true,playsInline:true,preload:'auto'});v.setAttribute('playsinline','');v.setAttribute('muted','');v.setAttribute('aria-label',label);
 const next=()=>{
  clearTimeout(T);if(over)return;if(k>=0&&!v.isConnected){stop();return}
  if(from[k]===MEDIA+clip)signbankDown=true;
  if(++k>=from.length){stop();v.removeAttribute('src');v.load();signbankDown=false;lost();return}
  v.src=from[k];v.defaultPlaybackRate=v.playbackRate=rate;T=setTimeout(next,from[k].startsWith(MEDIA)?4500:15000);
  v.play().catch(x=>{if(x.name==='NotAllowedError'&&!over){stop();tap()}});
 };
 v.onplaying=()=>{stop();ok()};v.onerror=()=>{if(v.getAttribute('src'))next()};
 v.onclick=()=>{if(v.paused)v.play().catch(()=>{});else v.currentTime=0};
 next();return v;
}
/* Watch: see the sign, say what it means. Sign: see the word, sign it to yourself, then check against the clip.
   The camera is only a mirror: nothing is recorded, kept or sent. */
function auslan(mode,n){
 const les=lesson(mode,n),SG=mode==='sign',queue=les.ex.slice();let i=0,locked=false,moveT,cam=null,gone=false,shown=false;
 app.innerHTML=`<div class="class auslan${SG?' signing':''}">${header(n,SG?'Sign':'Watch',les.st)}
 <div class="dots" id="dots" role="img"></div><p class="ask" id="ask" role="status"></p><p class="big" id="big"></p>
 <div class="screens"><figure class="clip" id="clip"></figure>${SG?'<div class="mirror" id="mirror"></div>':''}</div>
 <div class="answer" id="answer"></div>
 <div class="row foot"><a class="credit" id="credit" target="_blank" rel="noopener">Clip: Auslan Signbank, CC BY-NC-ND 4.0</a>${rb('skip','skip','Skip')}</div></div>`;
 const ex=()=>queue[i],say=t=>{el('ask').textContent=t},rate=()=>[.5,.75,1][me.speed];
 const video=()=>{
  const e=ex(),box=el('clip');box.className='clip wait';let v;const mine=()=>!gone&&box.contains(v);
  v=clipVideo(e.clip,e.k==='pick'?'A sign to name':`The sign for ${e.t}`,{ok:()=>{if(mine())box.className='clip'},tap:()=>{if(mine())box.className='clip tap'},lost:()=>{if(!mine())return;box.className='clip lost';box.innerHTML='<p>This clip won’t load.</p><button class="link" id="retry">Try again</button>';el('retry').onclick=video}});
  box.replaceChildren(v);
 };
 const hide=()=>{el('clip').className='clip hidden';el('clip').innerHTML='<p>Sign it first</p>'};
 /* fetch the next clip early so there is no wait */
 const ahead=()=>{const e=queue[i+1];if(e&&e.clip!==ex().clip&&!signbankDown){const v=document.createElement('video');v.muted=true;v.preload='auto';v.src=KEPT.includes(e.clip)?'clips/'+e.clip.split('/').pop():MEDIA+e.clip}};
 const btn=(id,t,c='go')=>`<button class="${c}" id="${id}">${t}</button>`;
 function draw(){
  const e=ex();shown=false;locked=false;
  el('dots').innerHTML=queue.map((_,j)=>`<b class="${j<i?'past':j===i?'on':''}"></b>`).join('');el('dots').setAttribute('aria-label',`Part ${i+1} of ${queue.length}`);
  el('credit').href=PAGE+e.page;el('big').textContent=e.k==='pick'?'':e.t;
  if(e.k==='meet'){video();say(SG?'Copy this sign':'This is the sign for');el('answer').innerHTML=btn('ok','Got it');el('ok').onclick=go1}
  else if(e.k==='pick'){video();say('What does this mean?');el('answer').innerHTML=`<div class="four">${e.opts.map(o=>`<button data-o="${o}">${o}</button>`).join('')}</div>`}
  else{hide();say('Sign this');el('answer').innerHTML=btn('ok','Show me the sign');el('ok').onclick=reveal}
  ahead();
 }
 function reveal(){
  shown=true;video();say('Did yours match?');el('answer').innerHTML=`<div class="pair">${btn('more','Not yet','next')}${btn('ok','Yes')}</div>`;
  el('ok').onclick=go1;el('more').onclick=()=>{const e=ex();slip(e.t);if(!drill&&queue.filter(x=>x.k==='do'&&x.t===e.t).length<4)queue.push(e);go1()};
 }
 function go1(){clearTimeout(moveT);if(++i<queue.length)draw();else{off();leave=()=>{};finished(mode,les)}}
 el('answer').addEventListener('click',e=>{
  const b=e.target.closest('[data-o]');if(!b||b.disabled||locked)return;
  if(b.dataset.o===ex().t){b.classList.add('yes');say(`Yes, ${ex().t}.`);locked=true;moveT=setTimeout(go1,420)}else{b.disabled=true;nudge(b);say(`Not ${b.dataset.o}. Watch it again.`)}
 });
 /* camera */
 const camOff=()=>{cam?.getTracks().forEach(t=>t.stop());cam=null};
 function mirrorOff(t='Use your camera as a mirror. Nothing is recorded.'){if(!el('mirror'))return;el('mirror').innerHTML=`<p>${t}</p>${btn('cam','Turn on camera','next')}`;el('cam').onclick=mirrorOn}
 async function mirrorOn(){
  try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false});
   if(gone){s.getTracks().forEach(t=>t.stop());return}
   cam=s;const v=document.createElement('video');Object.assign(v,{muted:true,autoplay:true,playsInline:true,srcObject:s});v.setAttribute('playsinline','');v.setAttribute('aria-label','You, in the mirror. Tap to turn the camera off.');v.onclick=()=>{camOff();mirrorOff()};el('mirror').replaceChildren(v);v.play().catch(()=>{});
  }catch{if(!gone)mirrorOff('The camera is off. You can still sign along without it.')}
 }
 if(SG)mirrorOff();
 const kd=e=>{if(/^[1-4]$/.test(e.key)&&ex().k==='pick')app.querySelectorAll('[data-o]')[e.key-1]?.click()};
 const away=()=>{if(document.hidden&&cam){camOff();mirrorOff()}};
 addEventListener('keydown',kd);document.addEventListener('visibilitychange',away);
 const off=()=>{gone=true;clearTimeout(moveT);camOff();removeEventListener('keydown',kd);document.removeEventListener('visibilitychange',away)};leave=off;
 knobs('auslan');const step=el('speed').onclick;el('speed').onclick=()=>{step();const v=el('clip').querySelector('video');if(v)v.playbackRate=v.defaultPlaybackRate=rate()};
 el('snd').hidden=true;
 el('help').setAttribute('aria-label','Show the answer');el('help').onclick=()=>{if(locked)return;if(ex().k==='do'){if(!shown)reveal()}else say(`This is the sign for ${ex().t}.`)};
 el('skip').onclick=()=>{slip(ex().t);go1()};draw();
}

/* ---------- practise in order ---------- */
const RUNMODE={morse:'send',nato:'say',braille:'write',auslan:'sign'};
function drillSets(code){
 const one=t=>({t}),all=a=>a.length>1?[...a,['Everything',a.flatMap(x=>x[1])]]:a;
 if(code==='auslan'){const s=SIGNS.map(l=>[l.name,l.items]),k=s.findIndex(x=>x[0]==='The alphabet');return[s[k],...s.filter((_,i)=>i!==k)]}
 if(code==='braille')return all([['Letters',BRL.letters],['Numbers',[BRL.numSign,...BRL.digits]],['Capitals and punctuation',[BRL.capSign,...BRL.marks]],['Letters as words',BRL.ones],['Little words',BRL.littles],['Chunks',BRL.chunks]]);
 const keys=Object.keys(code==='nato'?NATO:MORSE),marks=keys.filter(c=>/[^A-Z0-9]/.test(c));
 return all([['Letters',keys.filter(c=>/[A-Z]/.test(c)).sort().map(one)],['Numbers',[...'1234567890'].map(one)],...(marks.length?[['Punctuation',marks.map(one)]]:[])]);
}
/* first: each one is shown and you copy it. Otherwise it stays hidden until you ask or slip. */
function drillEx(code,x,first){
 if(code==='morse')return{...x,k:first?'meet':'send'};
 if(code==='nato'){
  if(/[A-Z]/.test(x.t))return{...x,k:'dial',show:first};
  return first?{...x,k:'meet'}:{...x,k:'pick',opts:shuffle([x.t,...shuffle([...'1234567890'].filter(d=>d!==x.t),Math.random).slice(0,3)].map(d=>NATO[d]),Math.random)};
 }
 return{...x,k:first?'meet':'do'};
}
let drillOnly=null;
function startDrill(code,set,first,only=null){drillOnly=only;go(`run-${code}-${set}-${first?'first':'memory'}`)}
function pickDrill(code){
 const sets=drillSets(code);let at=Math.min(me.runs?.[code]||0,sets.length-1);
 app.insertAdjacentHTML('beforeend',`<dialog id="chart" class="runs" aria-label="Practise in order"><div class="chart"><div class="row"><h2>Practise in order</h2><i></i>${rb('shut','shut','Close')}</div><div class="sets" role="group" aria-label="What to practise">${sets.map(([t,x],i)=>`<button data-s="${i}" aria-pressed="${i===at}">${t}<small>${x.length}</small></button>`).join('')}</div><div class="hows"><button class="go" data-f="1">Show me first<small>See each one, then copy it</small></button><button class="go" data-f="">From memory<small>Hidden, unless you need a hint</small></button></div></div></dialog>`);
 const d=el('chart');el('shut').onclick=()=>d.close();d.onclose=()=>d.remove();
 d.onclick=e=>{
  if(e.target===d){d.close();return}
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.s){at=+b.dataset.s;for(const x of d.querySelectorAll('[data-s]'))x.setAttribute('aria-pressed',x===b)}
  else if('f'in b.dataset){me.runs={...me.runs,[code]:at};save();wake();if(code==='nato')prime();startDrill(code,at,!!b.dataset.f)}
 };
 d.showModal();
}
function runDrill(code,set,first){
 const [name,items]=drillSets(code)[set],list=drillOnly?items.filter(x=>drillOnly.includes(x.t)):items;missed.clear();
 drill={n:'drill',code,set,first,total:list.length,part:!!drillOnly,st:{no:1,name:drillOnly?`${name}, the ones you missed`:name,title:first?'Show me first':'From memory'},title:name,ex:list.map(x=>drillEx(code,x,first))};drillOnly=null;
 ({morse:klass,nato:ring,braille,auslan})[code](RUNMODE[code],'drill');app.firstElementChild.classList.add('drill');
}
function drillDone(){
 const {code,set,first,total,part}=drill,m=[...missed],show=t=>t.length>1&&nm(t)!==t?nm(t):t,all=!m.length;
 app.innerHTML=`<div class="done"><h1>${first?'You’ve been through them all':all?'All from memory!':`${total-m.length} of ${total} from memory`}</h1>${m.length?`<p>${first?'Slipped on these:':'Needed help with these:'}</p><div class="slips">${m.map(t=>`<b>${show(t)}</b>`).join('')}</div>`:''}
 ${m.length&&!first?`<button class="go" id="redo">Practise ${m.length===1?'that one':`those ${m.length}`}</button>`:first?'<button class="go" id="mem">Now from memory</button>':''}<button class="link" id="again">${part?'Do the whole set':'Start again'}</button><button class="link" id="all">Back to ${TITLE[code]}</button></div>`;
 const on=(id,f)=>{if(el(id))el(id).onclick=()=>{wake();if(code==='nato')prime();f()}};
 on('redo',()=>startDrill(code,set,false,m));on('mem',()=>startDrill(code,set,false));on('again',()=>startDrill(code,set,first));on('all',()=>go(code));scrollTo(0,0);
}

function route(){
 leave();leave=()=>{};drill=null;
 const h=location.hash.slice(1),run=/^run-(morse|nato|braille|auslan)-(\d+)-(first|memory)$/.exec(h);
 if(run&&drillSets(run[1])[run[2]]){runDrill(run[1],+run[2],run[3]==='first');scrollTo(0,0);return}
 const m=/^(send|listen|chat|say|hear|call|write|read|note|watch|sign)-(\d+)$/.exec(h);
 if(m&&+m[2]>=1&&+m[2]<=total(m[1])){const code=codeOf(m[1]),slot=SLOT[code];if(me[slot]!==m[1]){me[slot]=m[1];save()}(m[1]==='chat'||m[1]==='call'||m[1]==='note'?talk:code==='nato'?ring:code==='braille'?braille:code==='auslan'?auslan:klass)(m[1],+m[2])}else if(PANES[h])classes(h);else languages();
 scrollTo(0,0);
}
addEventListener('hashchange',()=>{shut();route()});
route();
if(!location.hash.slice(1))splash();

/* keep a copy on the phone so the app opens without a connection */
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
/* ask the browser not to clear progress when the phone runs low on space */
navigator.storage?.persist?.().catch(()=>{});
}
