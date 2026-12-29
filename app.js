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
for(const s of CHAT)s.len=s.asks.length/s.per;
for(const track of [LEVELS,CHAT]){let at=1;track.forEach((s,i)=>{s.no=i+1;s.from=at;at+=s.len;s.to=at-1})}
/* Send and Listen share a ladder; Chat has its own */
const levels=mode=>mode==='chat'?CHAT:LEVELS, total=mode=>levels(mode).at(-1).to;

const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuffle=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const NAMES={'.':'full stop',',':'comma','?':'question mark','/':'slash'};
const nm=c=>NAMES[c]||c;

/* a Chat class is a few of Poppy's prompts, in the order they are written */
function chatLesson(n){
 const st=CHAT.find(s=>n<=s.to),i=(n-st.from)*st.per,ex=st.asks.slice(i,i+st.per);
 return{n,st,title:ex[0].from&&!ex[0].join?ex[0].from+' …':ex[0].q,ex};
}
/* A class is a title and a short list of exercises. mode is 'send' or 'listen'; each has its own track. */
function lesson(mode,n){
 if(mode==='chat')return chatLesson(n);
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
let me={send:[],listen:[],chat:[],draft:null,words:[],pane:'send',speed:0,mute:false};
try{me={...me,...JSON.parse(localStorage.getItem(SAVE)||'{}')}}catch{}
if(!['send','listen','chat'].includes(me.pane))me.pane='chat';
if(!Array.isArray(me.words))me.words=[];
const save=()=>{try{localStorage.setItem(SAVE,JSON.stringify(me))}catch{}};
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
   const o=ac.createOscillator();gain=ac.createGain();gain.gain.value=0;o.frequency.value=850;o.connect(gain).connect(ac.destination);o.start();
  }
  if(ac.state!=='running')ac.resume().catch(()=>{});
 }catch{}
}
const tone=on=>{if(ac)gain.gain.setTargetAtTime(on&&!me.mute?.2:0,ac.currentTime,.004)};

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
const I={
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 on:'<path d="M4 9v6h4l5 4V5L8 9zM16 9q2 3 0 6M19 6.500q4 5.500 0 11"/>',off:'<path d="M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9.200 9.300q.4-2.500 2.900-2.500t2.800 2.400q0 1.800-2.900 3v1.500M12 17v.1"/>',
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
 const done=me.send.length+me.listen.length+me.chat.length,all=total('send')+total('listen')+total('chat');
 app.innerHTML=`<div class="home"><h1><button class="brand" id="again" aria-label="Poppycock. Play the opening again">${LOGO}Poppycock</button></h1><ul class="codes">${LANGS.map(([n,f,e,art],i)=>{const t=i?'div':'button';return`<li><${t} class="code" ${i?'':'id="open"'} style="--f:${f};--e:${e}"><span><h2>${n}</h2><p>${i?'Soon':done?`${done} of ${all} done`:`${all} classes`}</p></span><svg viewBox="12 14 94 92" aria-hidden="true" stroke="#a8134c" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">${art}</svg></${t}></li>`}).join('')}</ul></div>`;
 el('again').onclick=()=>{wake();splash()};
 el('open').onclick=()=>go('morse');
}

const T='#8f0f40';
const PAIRS=[['#ffd94d','#ffe88f',T],['#ff8fb7','#ffb3cf',T],['#a9d8f7','#d3ebfb',T],['#ff8a5c','#ffb08f',T],['#cfe3ae','#e4f0cf',T],['#ffe9a0','#fff5cf',T],['#d9ccf7','#ece5fc',T]];
const RARE=[['#3f74e0','#6391ea','#fff'],['#a8134c','#c23a6d','#fff']];
const CORNER=['0 0','100% 0','100% 100%','0 100%'];
/* colours and corners are picked from the class number, so a finished tile never changes */
const dye=m=>{const [a,b,t]=m%14===8?RARE[0]:m%14===1&&m>1?RARE[1]:PAIRS[(m*5+(m/6|0)*4)%7];return`--a:${a};--b:${b};--t:${t};--at:${CORNER[(m*7+(m/4|0))%4]}`};
const PART={'Letters':'#ffe88f','Words':'#d3ebfb','In between':'#ffd0bf','Sentences':'#d9ccf7','Open prompts':'#ffd94d'};
const PANES=[['send','key','Send'],['listen','ear','Listen'],['chat','chat','Chat']];
const svgI=i=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[i]}</svg>`;
function classes(){
 const pane=me.pane;
 app.innerHTML=`<div class="strip">${rb('menu','menu','All codes')}</div><div class="sheet classes"><h2>Morse Code</h2>
 <div class="tabs" role="tablist">${PANES.map(([k,i,t])=>`<button role="tab" data-p="${k}" aria-selected="${k===pane}">${svgI(i)}${t}</button>`).join('')}</div><div id="pane"></div></div>`;
 el('menu').onclick=()=>go('');
 for(const b of app.querySelectorAll('[data-p]'))b.onclick=()=>{me.pane=b.dataset.p;save();classes();app.querySelector('[aria-selected=true]').focus()};
 const box=el('pane');
 const n=next(pane),d=new Set(me[pane]),LV=levels(pane),les=lesson(pane,n);
 box.innerHTML=`<button class="go goon" id="go">${d.size?'Continue':'Start'} class ${n}<small>Level ${les.st.no}: ${les.st.name}</small></button>
 ${LV.map((s,i)=>{let c=0;for(let m=s.from;m<=s.to;m++)c+=d.has(m);return`${i&&LV[i-1].part===s.part?'':`<h3 class="part">${s.part}</h3>`}<details class="lv${c===s.len?' all':''}" data-i="${i}" style="--f:${PART[s.part]}" ${s===les.st?'open':''}><summary><span class="no" aria-label="Level ${s.no}">${s.no}</span><span><h4>${s.name}</h4><p>${s.eg}</p></span><span class="ct">${c===s.len?'Done':`${c} of ${s.len}`}</span><span class="bar"><i style="width:${c/s.len*100}%"></i></span></summary><div class="grid"></div></details>`}).join('')}`;
 const fill=x=>{const s=LV[x.dataset.i],g=x.lastElementChild;if(!x.open||g.childElementCount)return;
  g.innerHTML=Array.from({length:s.len},(_,k)=>{const m=s.from+k,y=d.has(m);return`<button data-n="${m}" class="n${y?' gem':''}${m===n&&!y?' cur':''}"${y?` style="${dye(m)}"`:''} aria-label="Class ${m}: ${lesson(pane,m).title}${y?', finished':''}">${m}</button>`}).join('')};
 for(const x of box.querySelectorAll('details')){fill(x);x.ontoggle=()=>fill(x)}
 box.onclick=e=>{const b=e.target.closest('[data-n]');if(b){wake();go(pane+'-'+b.dataset.n)}};
 el('go').onclick=()=>{wake();go(pane+'-'+n)};
}

/* letters are centred on their own ink, not on the font's box, so every tile lines up */
const pen=document.createElement('canvas').getContext('2d');
const glyph=c=>{
 pen.font='700 58px DynaPuff,Arial,sans-serif';const m=pen.measureText(c),h=pen.measureText('H').actualBoundingBoxAscent;
 return`<svg viewBox="0 0 100 100"><text x="${(50-(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2).toFixed(2)}" y="${(50+h/2).toFixed(2)}" font-size="58" font-weight="700" fill="currentColor" style="font-family:var(--fd)">${c}</text></svg>`;
};

/* the top of every class, and the sound and speed buttons in it */
const header=(n,title,st)=>`<div class="row">${rb('menu','menu','All codes')}<span class="brand">${LOGO}Poppycock</span><i></i><button class="rb" id="snd"></button><button class="badge" id="speed">${SCALLOP}<span></span></button></div>
 <div class="row"><button class="n" id="num" aria-label="Class ${n}. See all classes">${n}</button><h1>${title}<small>Level ${st.no}: ${st.name}</small></h1>${rb('help','help','Show the code')}</div>`;
function knobs(){
 const labels=()=>{const s=SPEED[me.speed][0];el('speed').lastElementChild.textContent=['Slow','Mid','Fast'][me.speed];el('speed').setAttribute('aria-label','Speed: '+s);
  el('snd').innerHTML=svgI(me.mute?'off':'on');el('snd').setAttribute('aria-label',me.mute?'Sound is off':'Sound is on')};
 el('speed').onclick=()=>{me.speed=(me.speed+1)%3;save();labels()};
 el('snd').onclick=()=>{me.mute=!me.mute;save();labels();tone(false)};
 el('num').onclick=()=>go('morse');el('menu').onclick=()=>go('');labels();
}
/* a class is over: save it, then show the finished patch, or the level-up screen after a level's last class */
function finished(mode,les,sent=''){
 const {n,st}=les,up=n===st.to,nx=n<total(mode)?lesson(mode,n+1):null;
 if(!me[mode].includes(n)){me[mode].push(n);save()}
 if(up)app.innerHTML=`<div class="up"><div class="poppy"><svg viewBox="-16 30 250 172" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${DOG}</svg></div>${sent}<h1>${nx?'Level up!':'All done!'}</h1><p>You finished level ${st.no}: ${st.name}.</p><div class="steps" role="img" aria-label="Level ${st.no} of ${levels(mode).length} finished">${levels(mode).map(l=>`<b class="${l.no<=st.no?'y':l.no===st.no+1?'z':''}">${l.no}</b>`).join('')}</div>${nx?`<button class="go" id="nx">Start level ${nx.st.no}: ${nx.st.name}</button>`:''}<button class="link" id="all">All levels</button></div>`;
 else app.innerHTML=`<div class="done">${sent||`<div class="n gem" style="${dye(n)}" aria-hidden="true">${n}</div>`}<h1>Class ${n} finished</h1><p>Next: ${nx.title}</p><button class="go" id="nx">Start class ${n+1}</button><button class="link" id="all">All levels</button></div>`;
 if(nx)el('nx').onclick=()=>{wake();go(mode+'-'+(n+1))};
 el('all').onclick=()=>go('morse');scrollTo(0,0);
}

function klass(mode,n){
 const les=lesson(mode,n),L2=mode==='listen';
 let i=0,pos=0,cur='',shown=false,locked=false,isDown=false,t0=0,tUp=0,run=0,commitT,labelT,moveT;
 app.innerHTML=`<div class="class">${header(n,L2?'Listen':'Send',les.st)}
 <div class="dots" id="dots" role="img"></div><p class="ask" id="ask"></p><div class="rack" id="rack"></div><div class="tape" id="tape" role="img"></div>
 ${L2?`<button class="key poppy" id="key" aria-label="Poppy. Tap to hear it again"><svg viewBox="-16 30 250 172" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${DOG}</svg></button>`:`<button class="key" id="key" aria-label="Morse key. Tap for a dot, hold for a dash. The space bar works too.">${KEY}</button>`}
 <p class="say" id="say" role="status"></p><div class="row foot">${rb('hear','play','Hear it')}<button class="go" id="got" hidden>Got it</button>${rb('skip','skip','Skip')}</div></div>`;
 const key=el('key'),rack=el('rack'),tape=el('tape'),ex=()=>les.ex[i];
 const text=()=>ex().k==='meet'&&!L2?ex().t.repeat(3):ex().t;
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
   if(e.opts.every(o=>o.length===1))shelf(caps,e.opts.length);else rack.innerHTML=`<div class="opts ${t.length>8?'long':''}">${caps}</div>`;
  }else{
   /* the shelf holds one word at a time; a phrase is shown in full above it */
   const from=t.lastIndexOf(' ',Math.min(pos,t.length-1))+1,to=(t+' ').indexOf(' ',from),w=t.slice(from,to);
   if(t.includes(' '))el('ask').innerHTML=`${t.slice(0,from)}<b>${w}</b>${t.slice(to)}`;
   else el('ask').textContent=e.k==='meet'?`Meet ${nm(e.t)}`:t.length>1?'Send each letter':'Send it from memory';
   shelf([...w].map((c,j)=>`<span class="cap ${from+j<pos?'ok':from+j===pos?'on':''}">${glyph(c)}</span>`).join(''),w.length);
  }
  strip();
 }
 function shelf(caps,c){
  const room=Math.min(innerWidth,520)-52,size=Math.min(96,room/(c*1.14+.1),Math.max(64,innerHeight*.125));
  rack.innerHTML=`<div class="caps" style="--c:${size.toFixed(1)}px">${caps}</div><div class="shelf" style="width:${Math.min(room+16,size*(c*1.14+.3)).toFixed(0)}px"></div>`;
 }
 function begin(){pos=0;cur='';shown=false;locked=false;paint();el('got').hidden=!(L2&&ex().k==='meet');say(L2?AGAIN:HOW);if(ex().k!=='send')play(ex().t)}
 function advance(){stopAll();i++;if(i<les.ex.length)begin();else finish()}
 const later=ms=>{locked=true;clearTimeout(moveT);moveT=setTimeout(advance,ms)};

 function commit(){
  clearTimeout(commitT);const code=cur,want=target(),t=text(),ch=t[pos];if(!code||locked)return;
  cur='';
  if(code!==want){
   const got=BACK[code];shown=true;strip();tape.classList.remove('shake');void tape.offsetWidth;tape.classList.add('shake');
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
 el('help').onclick=()=>{if(locked)return;fresh();shown=true;if(ex().k==='hear'){wake();play(ex().t)}else strip()};
 el('hear').onclick=()=>{if(!locked){wake();play(ex().t)}};
 el('skip').onclick=el('got').onclick=()=>advance();
 const size=()=>{if(!isDown&&!locked&&!rack.querySelector('.no'))paint()};
 addEventListener('resize',size);

 const off=()=>{stopAll();removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('blur',hide);removeEventListener('resize',size)};
 leave=off;
 function finish(){off();leave=()=>{};finished(mode,les)}
 knobs();begin();
 document.fonts.ready.then(()=>{if(app.contains(key)&&!isDown&&!locked&&!demo&&!cur)paint()});
}

/* Chat: Poppy asks, you tap whatever you like. The app cannot know what is coming, so your own pause ends each letter. */
const CHART=`<dialog id="chart" aria-label="The whole code"><div class="chart"><div class="row"><h2>The code</h2><i></i>${rb('shut','shut','Close')}</div><ul>${Object.entries(MORSE).sort(([a],[b])=>/[A-Z]/.test(b)-/[A-Z]/.test(a)||/\d/.test(b)-/\d/.test(a)||(a<b?-1:1)).map(([c,m])=>`<li><b>${c}</b><span role="img" aria-label="${[...m].map(x=>x==='.'?'dot':'dash').join(', ')}">${[...m].map(x=>`<i class="${x==='-'?'d':''}"></i>`).join('')}</span></li>`).join('')}</ul></div></dialog>`;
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
function talk(n){
 const les=lesson('chat',n),st=les.st,saved=me.draft?.n===n&&les.ex[me.draft.i]?me.draft:null;
 let i=saved?saved.i:0,text=saved?saved.text:'',cur='',last='',tried=null,doubt='',isDown=false,t0=0,raf=0,run=0,commitT,yapT,U=12,X0=0;
 app.innerHTML=`<div class="class chat">${header(n,'Chat',st)}
 ${st.per>1?'<div class="dots" id="dots" role="img"></div>':''}
 <div class="asks"><div class="poppy" id="dog"><svg viewBox="6 34 192 178" aria-hidden="true">${DOG}</svg></div><p class="bubble" id="ask"></p></div>
 <div class="note${st.free?' card':''}" id="note"></div><div class="tape" id="tape" role="img"></div>
 <button class="key" id="key" aria-label="Morse key. Tap for a dot, hold for a dash, pause to finish a letter. The space bar works too.">${KEY}</button>
 <p class="say" id="say" role="status"></p>
 <div class="row foot">${rb('hear','play','Hear your message')}${rb('rub','rub','Rub out the last letter')}${st.space?rb('gap','space','Add a space'):''}<button class="go" id="send"></button></div>${CHART}</div>`;
 const key=el('key'),tape=el('tape'),note=el('note'),chart=el('chart'),ex=()=>les.ex[i],say=t=>{el('say').textContent=t};
 learnWords();
 const HOW='Tap your answer. Pause to finish a letter.';
 const span=p=>[...p].reduce((w,c)=>w+(c==='-'?3:1)+1,-1);
 const strip=()=>{
  cancelAnimationFrame(raf);const w=tape.clientWidth,p=cur||last;U=Math.min(16,Math.floor((w-62)/21));X0=(w-19*U)/2;tape.style.setProperty('--u',U+'px');
  tape.innerHTML=`<span class="rule" style="left:${X0-U}px;width:${21*U+1.5}px"></span>`+[...p].map((c,j)=>`<i style="left:${X0+(j?span(p.slice(0,j))+1:0)*U}px;width:${(c==='-'?3:1)*U}px"></i>`).join('');
  tape.setAttribute('aria-label',p?[...p].map(c=>c==='.'?'dot':'dash').join(', '):'Blank paper strip');
 };
 /* the mark starts as a dot and stretches at once; let go early and it settles back to a dot */
 const ink=()=>{
  strip();const f=document.createElement('i'),u=unit(),from=performance.now();f.style.left=X0+(cur?span(cur)+1:0)*U+'px';tape.append(f);
  const step=()=>{const k=Math.min(1,(performance.now()-from)/(u*2));f.style.width=U*(1+2*k)+'px';if(k<1)raf=requestAnimationFrame(step)};step();
 };
 const press=on=>{key.classList.toggle('down',on);tone(on)};
 const write=()=>{
  const from=ex().from||'',len=from.length+text.length;note.style.setProperty('--fs',(len<9?42:len<22?30:21)+'px');
  note.innerHTML=(st.free?`<span class="stamp">${LOGO}</span>`:'')+(from?`<span class="given">${from}${ex().join?'':' '}</span>`:'')+(doubt?text.replace(new RegExp('(?<![A-Z0-9])'+doubt+'(?![A-Z0-9])'),'<u>$&</u>'):text)+'<i class="caret"></i>';note.scrollTop=note.scrollHeight;
  el('send').textContent=text.trim()?'Send':'Skip';el('hear').disabled=el('rub').disabled=!text;
 };
 const change=t=>{text=t;tried=null;doubt='';me.draft=t?{n,i,text:t}:null;save();write()};
 const halt=()=>{run++;clearTimeout(commitT);cancelAnimationFrame(raf);isDown=false;press(false)};
 function begin(){
  cur=last='';tried=null;doubt='';el('ask').textContent=ex().q;
  if(st.per>1){el('dots').innerHTML=les.ex.map((_,j)=>`<b class="${j<i?'past':j===i?'on':''}"></b>`).join('');el('dots').setAttribute('aria-label',`Part ${i+1} of ${les.ex.length}`)}
  strip();write();
 }
 function commit(){
  clearTimeout(commitT);const code=cur,got=BACK[code];if(!code)return;cur='';
  if(!got){last='';strip();tape.classList.remove('shake');void tape.offsetWidth;tape.classList.add('shake');say('That isn’t a letter. Try it again.');return}
  last=code;
  if(st.max===1)change(got);
  else if(st.max&&text.length>=st.max){say(`That’s all ${st.max}. Rub one out to change it.`);return}
  else change(text+got);
  say(`That was ${nm(got)}.`);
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
  commit();halt();const id=run,u=unit(),wait=ms=>new Promise(r=>setTimeout(r,ms));cur=last='';strip();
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
   b.onclick=()=>{halt();change(a.join?g.slice(a.from.length):text.replace(new RegExp('(?<![A-Z0-9])'+w+'(?![A-Z0-9])'),g));say(`Changed to ${g}.`)};
  }
  el('say').append(box);
 }
 function send(){
  commit();const a=ex(),s=text.trim().replace(/ +/g,' '),fits=st.fits(s);
  if(s&&tried!==s&&!(fits&&(!a.ok||a.ok(s,MORSE)))){tried=s;say(`${fits?a.miss||'That doesn’t quite fit.':st.miss} Change it, or Send again to move on.`);return}
  if(s){
   /* sent again without a change: it's a name, or meant that way, so she remembers it */
   if(tried===s&&doubt&&!me.words.includes(doubt)){me.words.push(doubt);save()}
   const w=tried===s&&!doubt?'':odd(a,s);
   if(w&&!(tried===s&&a.join)){query(a,s,w);return}
  }
  halt();me.draft=null;save();text='';
  if(++i<les.ex.length){
   begin();say(s?YAY[(n+i)%YAY.length]:HOW);
   if(s){const d=el('dog');clearTimeout(yapT);d.classList.add('down');yapT=setTimeout(()=>d.classList.remove('down'),180)}
  }else{off();leave=()=>{};finished('chat',les,st.free&&s?`<div class="sent"><small>${a.q}</small><p>${s}</p><span class="stamp">${LOGO}</span></div>`:'')}
 }
 key.onpointerdown=e=>{if(e.button)return;e.preventDefault();try{key.setPointerCapture(e.pointerId)}catch{}down()};
 key.onpointerup=key.onpointercancel=key.onlostpointercapture=up;
 key.oncontextmenu=e=>e.preventDefault();
 key.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
 const kd=e=>{if(e.code==='Space'&&!e.metaKey&&!e.ctrlKey&&!chart.open){e.preventDefault();if(!e.repeat)down()}};
 const ku=e=>{if(e.code==='Space'&&!chart.open){e.preventDefault();up()}};
 const hide=()=>up(),size=()=>{if(!isDown)strip()};
 addEventListener('keydown',kd);addEventListener('keyup',ku);addEventListener('blur',hide);addEventListener('resize',size);
 const off=()=>{commit();halt();clearTimeout(yapT);removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('blur',hide);removeEventListener('resize',size)};
 leave=off;
 el('hear').onclick=()=>{wake();play()};
 el('rub').onclick=()=>{halt();cur=last='';strip();change(text.slice(0,-1));say(HOW)};
 if(st.space)el('gap').onclick=()=>{commit();if(text&&!text.endsWith(' '))change(text+' ')};
 el('send').onclick=send;
 el('help').onclick=()=>{halt();cur='';strip();chart.showModal()};
 el('shut').onclick=()=>chart.close();chart.onclick=e=>{if(e.target===chart)chart.close()};
 knobs();begin();say(HOW);
}

function route(){
 leave();leave=()=>{};
 const h=location.hash.slice(1),m=/^(send|listen|chat)-(\d+)$/.exec(h);
 if(m&&+m[2]>=1&&+m[2]<=total(m[1])){if(me.pane!==m[1]){me.pane=m[1];save()}if(m[1]==='chat')talk(+m[2]);else klass(m[1],+m[2])}else if(h==='morse')classes();else languages();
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
