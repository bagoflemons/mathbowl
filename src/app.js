// ===== Math Bowl app =====
{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ds=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;

// ---------- season ----------
const LV=[null,{n:'Rookie',g:'Grade 1',a:'age 6',bowl:'Rookie Bowl'},{n:'Varsity',g:'Grade 2',a:'age 7',bowl:'Varsity Bowl'},{n:'All-Pro',g:'Grade 3',a:'age 8',bowl:'Math Bowl'}];
UNITS.forEach((u,i)=>{u.i=i;u.id='g'+(i+1);u.n=UNITS.filter((x,j)=>j<=i&&x.lv===u.lv).length;u.L.forEach((l,k)=>{l.id=u.id+'q'+(k+1);l.u=u;l.k=k})});
const LES=UNITS.flatMap(u=>u.L);
const uOf=lv=>UNITS.filter(u=>u.lv===lv);
const QN=['1st quarter','2nd quarter','3rd quarter','4th quarter'];
const COL=['#c62f2f','#1f5fc4','#c2540a','#6b3fa0','#0b7a75','#b5277a','#3c4650'];

// ---------- saved progress ----------
const KEY='math-bowl-v1';
const blank=()=>({v:1,name:'',num:'12',col:COL[0],lv:1,read:true,sound:true,free:false,L:{},G:{},B:{},qa:0,qc:0,td:0,days:{},updated:0});
let S=blank();try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(blank(),JSON.parse(r))}catch(e){}
let sync='local',ref=null,busy=false,again=false,tmr=0;
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function save(){S.updated=Date.now();keep();clearTimeout(tmr);tmr=setTimeout(push,1200)}
async function push(){if(!ref)return;if(busy){again=true;return}busy=true;try{await ref.set({json:JSON.stringify(S),updated:S.updated});sync='cloud'}catch(e){if(e&&e.code==='unavailable')setTimeout(push,3000);else sync='local'}busy=false;if(again){again=false;push()}}
(async()=>{try{if(!window.claude||!claude.use)return;const db=await claude.use('db'),us=await claude.use('user');if(!db||!us)return;const id=await us.id();if(!id)return;const r=db.doc('data/users/'+id+'/progress'),s=await r.get();
 if(s.exists){const o=JSON.parse(s.data().json||'{}');if((o.updated||0)>(S.updated||0)){S=Object.assign(blank(),o);keep();if(!['quiz','lesson'].includes(view.name)){$('#layer').innerHTML='';render()}}ref=r;if((S.updated||0)>(o.updated||0))push()}else if(!(s.metadata&&s.metadata.fromCache)){ref=r;if(S.updated)push()}sync=ref?'cloud':'local'}catch(e){sync='local'}})();

// ---------- progress ----------
const ls=id=>S.L[id]||{};
const won=u=>!!(S.G[u.id]||{}).win;
const uOpen=u=>S.free||u.n===1||won(uOf(u.lv)[u.n-2]);
const lOpen=l=>S.free||(uOpen(l.u)&&(l.k===0||!!ls(l.u.L[l.k-1].id).pass));
const dayOpen=u=>S.free||(uOpen(u)&&u.L.every(l=>ls(l.id).pass));
const bowlOpen=lv=>S.free||uOf(lv).every(won);
const steps=lv=>uOf(lv).reduce((a,u)=>a+u.L.filter(l=>ls(l.id).pass).length+(won(u)?1:0),0); // 20 steps of 5 yards = 100 yards
const yards=lv=>steps(lv)*5;
const PTS=[0,3,6,7];
const points=()=>LES.reduce((a,l)=>a+PTS[ls(l.id).fb||0],0)+Object.values(S.G).reduce((a,g)=>a+(g.best||0),0)+Object.values(S.B).reduce((a,g)=>a+(g.best||0),0);
function next(lv){for(const u of uOf(lv)){for(const l of u.L)if(!ls(l.id).pass)return {t:'L',l,u};if(!won(u))return {t:'G',u}}if(!(S.B[lv]||{}).win)return {t:'B',lv};return null}

// ---------- icons and players ----------
const I={back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',say:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4.300 4.300 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>',gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 5a3.200 3.200 0 0 1 0 6M18 14.500c2 .8 3.200 2.600 3.500 5.500"/></svg>',x:'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'};
const fb1=on=>`<svg viewBox="0 0 44 28" aria-hidden="true"><path d="M1 14C10-4 34-4 43 14 34 32 10 32 1 14z" fill="${on?'#9a5230':'none'}" stroke="${on?'#9a5230':'currentColor'}" stroke-width="2" opacity="${on?1:.35}"/>${on?'<path d="M15 14H29M19 10V18M22 10V18M25 10V18" stroke="#fff" stroke-width="2.200"/>':''}</svg>`;
const fbs=n=>`<span class="fbs" role="img" aria-label="${n} of 3 footballs">${[1,2,3].map(i=>fb1(i<=n)).join('')}</span>`;
const SK=['#f2c9a1','#c98a5b','#8a5634','#e3ab7c','#6f4227'];
// a kid player, facing front. pose: 'ball' or 'up'
function Guy({c,c2='#fff',num='12',sk=0,pose='ball'}){const s=SK[sk%5],up=pose==='up';return `<g>
 <ellipse cx="100" cy="252" rx="58" ry="7" fill="#000" opacity=".22"/>
 <path d="M74 186h24l-2 50H72zM102 186h24l4 50h-24z" fill="${c2}"/><path d="M114 186h12l4 50h-11z" fill="#000" opacity=".12"/><path d="M74 222h23v16H73zM104 222h25v16h-23z" fill="${c}"/>
 <path d="M62 238h35v12H58q-1-9 4-12zM104 238h35q6 3 5 12h-40z" fill="#23272b"/>
 ${up?`<path d="M56 124 34 74l16-8 26 46zM144 124l22-50-16-8-26 46z" fill="${c}"/><path d="M36 78 28 56l17-5 8 20zM164 78l8-22-17-5-8 20z" fill="${s}"/><circle cx="35" cy="50" r="11" fill="${s}"/><circle cx="165" cy="50" r="11" fill="${s}"/><g transform="translate(167 34) rotate(-28)"><path d="M-24 0C-14-17 14-17 24 0 14 17-14 17-24 0z" fill="#9a5230"/><path d="M-9 0H9M-5-4V4M0-4V4M5-4V4" stroke="#fff" stroke-width="2.500"/></g>`:`<path d="M54 120 36 162l16 8 24-34z" fill="${c}"/><circle cx="43" cy="172" r="11" fill="${s}"/>`}
 <path d="M50 122Q56 106 80 106h40q24 0 30 16l-18 20-4 50H72l-4-50z" fill="${c}"/><path d="M122 106q22 1 28 16l-18 20-4 50h-14z" fill="#000" opacity=".14"/>
 <path d="M50 122l18 20 2-7-16-18zM150 122l-18 20-2-7 16-18z" fill="${c2}"/><path d="M71 182h58v10H71z" fill="${c2}"/>
 <text x="${up?100:92}" y="170" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="700" font-size="${up?36:30}" fill="${c2}">${esc(num)}</text>
 ${up?'':`<g transform="translate(146 164) rotate(-52)"><path d="M-26 0C-15-19 15-19 26 0 15 19-15 19-26 0z" fill="#9a5230"/><path d="M-17-10Q-12 0-17 10M17-10Q12 0 17 10" stroke="#fff" stroke-width="2.500" fill="none"/><path d="M-9 0H9M-5-4V4M0-4V4M5-4V4" stroke="#fff" stroke-width="2.500"/></g><path d="M146 120l22 42-14 20-13-8 8-12-13-24z" fill="${c}"/><circle cx="147" cy="180" r="11" fill="${s}"/>`}
 <path d="M50 66a50 50 0 0 1 100 0q0 26-14 38H64Q50 92 50 66z" fill="${c}"/><path d="M122 21a50 50 0 0 1 28 45q0 26-14 38h-14q14-40 0-83z" fill="#000" opacity=".14"/><path d="M92 16.500h16V44H92z" fill="${c2}"/>
 <path d="M66 62q0-16 14-16h40q14 0 14 16v18q0 24-34 24T66 80z" fill="${s}"/><circle cx="86" cy="68" r="5" fill="#1b1f1c"/><circle cx="114" cy="68" r="5" fill="#1b1f1c"/><path d="M78 57h14M108 57h14" stroke="#1b1f1c" stroke-width="3" stroke-linecap="round"/><path d="M88 ${up?80:82}q12 ${up?13:8} 24 0" stroke="#1b1f1c" stroke-width="3" fill="${up?'#fff':'none'}" stroke-linecap="round"/>
 <path d="M60 78h80M64 94h72M100 78v28" stroke="#e8ecee" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M60 80q0 26 40 27 40-1 40-27" stroke="#e8ecee" stroke-width="5" fill="none"/></g>`}
const Helmet=(c,c2,ch)=>`<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M8 56C8 22 34 6 60 6c28 0 46 20 47 42l-31 6-2 24q-30 12-54 2Q8 74 8 56z" fill="${c}"/><path d="M8 56C8 22 34 6 60 6q12 0 22 5C48 12 24 30 20 80 10 74 8 66 8 56z" fill="#000" opacity=".14"/><path d="M40 10q12-5 27-3 20 3 32 18l-9 4Q74 14 40 10z" fill="${c2}"/><circle cx="66" cy="66" r="5" fill="#000" opacity=".35"/><path d="M76 58h36q4 14-2 30H84l-9-12M78 72h35" stroke="#8b979e" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><text x="42" y="62" text-anchor="middle" font-family="Graduate,Rockwell,serif" font-size="36" fill="${c2}">${ch}</text></svg>`;

// ---------- player cards ----------
const PC=[['Bolt Bobcat','Quarterback','The quarterback throws the ball and calls the plays.'],['Cal Comet','Wide receiver','A receiver runs far and catches passes.'],['Rhea Rhino','Center','The center starts each play by snapping the ball.'],['Finn Fox','Running back','A running back carries the ball and dodges tacklers.'],['Shay Shark','Cornerback','A cornerback covers the receivers.'],['Otis Owl','Safety','A safety guards the deep part of the field.'],['Moe Moose','Guard','A guard blocks to protect the quarterback.'],['Roxy Rocket','Kicker','A field goal kick is worth 3 points.'],['Drake Dragon','Linebacker','A linebacker can tackle, rush, or cover a pass.'],['Cora Cobra','Tight end','A tight end can block and catch.'],['Yara Yeti','Tackle','A tackle blocks at the end of the line.'],['Wes Wizard','Punter','A punter kicks the ball far away on fourth down.']];
const BC=[null,['Rookie Champ','#1f8a4c'],['Varsity Champ','#8a6a12'],['Math Bowl MVP','#7a1fa0']];
const cardU=(u,cls='')=>{const [n,pos,f]=PC[u.i];return `<div class="pc ${cls}"><span class="im" style="background:linear-gradient(${u.c2},${u.c1})"><svg viewBox="20 0 160 256" preserveAspectRatio="xMidYMax meet">${Guy({c:u.c1,c2:u.c2,num:String(7*(u.i+1)),sk:u.i+1})}</svg></span><b>${n}</b><small><strong>${pos}.</strong> ${f}</small></div>`};
const cardB=(lv,cls='')=>`<div class="pc ${cls}"><span class="im" style="background:linear-gradient(#ffe07a,${BC[lv][1]})"><svg viewBox="10 0 180 256" preserveAspectRatio="xMidYMax meet">${Guy({c:S.col,num:S.num,pose:'up'})}</svg></span><b>${BC[lv][0]}</b><small><strong>${esc(S.name)||'You'}!</strong> Winner of the ${LV[lv].bowl}.</small></div>`;

// ---------- read aloud, sound, confetti ----------
const DN={2:['half','halves'],3:['third','thirds'],4:['fourth','fourths'],5:['fifth','fifths'],6:['sixth','sixths'],7:['seventh','sevenths'],8:['eighth','eighths'],9:['ninth','ninths']};
function words(h){const el=document.createElement('div');el.innerHTML=String(h).replace(/<\/(p|h\d|div|small)>/g,'. $&');
 el.querySelectorAll('svg').forEach(s=>s.remove());
 el.querySelectorAll('.fr').forEach(f=>{const g=x=>f.querySelector(x),n=g('b').textContent.trim(),d=g('i').textContent.trim(),w=DN[d];f.textContent=' '+(!n?`blank over ${d}`:w?`${n} ${w[n==='1'?0:1]}`:`${n} over ${d}`)+' '});
 el.querySelectorAll('.bl').forEach(b=>b.textContent=' blank ');
 el.querySelectorAll('.eq').forEach(e=>{const t=e.nextSibling&&e.nextSibling.textContent||'';if(e.closest('.facts')||/^\s*[A-Z0-9]/.test(t))e.after('. ')});
 el.querySelectorAll('.shr b,.pv b').forEach(b=>b.after('. '));
 return el.textContent.replace(/\$1(\.00)?(?!\d)/g,'1 dollar').replace(/\$(\d+)/g,'$1 dollars').replace(/\b1¢/g,'1 cent').replace(/(\d)¢/g,'$1 cents').replace(/¢/g,' cents ').replace(/\$/g,' the dollar sign ').replace(/\b(\d+):00/g,"$1 o'clock").replace(/a\.m\./g,'AM').replace(/p\.m\./g,'PM').replace(/(AM|PM) (?=The|That|Is|Breakfast|Dinner)/g,'$1. ').replace(/−/g,' minus ').replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/\+/g,' plus ').replace(/=/g,' equals ').replace(/</g,' is less than ').replace(/>/g,' is greater than ').replace(/[“”]/g,'').replace(/’/g,"'").replace(/…/g,' ').replace(/\b1\/4\b/g,'1 fourth').replace(/equals blank\s*$/,'equals what?').replace(/\s+/g,' ').replace(/ ([.,?!:])/g,'$1').replace(/([.?!:])(\s*\.)+/g,'$1').replace(/^\s*\.\s*/,'').trim()}
const sents=t=>t.split(/(?<=[.?!])\s+/).map(x=>x.trim()).filter(x=>/[a-z0-9]/i.test(x)).map(x=>/[.?!]$/.test(x)?x:x+'.');
const hash=t=>{let a=5381,b=52711;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a,33)^c;b=Math.imul(b,31)^c}return (a>>>0).toString(36)+(b>>>0).toString(36)};
// everything the app can say for a question, as separate sentences
const sQ=q=>[...sents(words(q.q)),...(q.t==='mc'&&!q.tap&&!q.pic&&!q.ch.includes('Yes')?q.ch.flatMap(c=>sents(words(c))):[])];
const sX=q=>sents(words(q.ex));
// recorded voice: one mp3 per lesson, with an index of where each sentence starts. The device's own voice is only a backup.
const hasTTS='speechSynthesis' in window,canSay=true,packs={};let VX=null,saying=0;
const VP=fetch('voice/index.json').then(r=>r.ok?r.json():null).then(j=>VX=j).catch(()=>null);
const pack=id=>packs[id]||(packs[id]=fetch(`voice/${id}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>{delete packs[id];return null}));
const AU=new Audio();let url='';
// phones only allow sound after a tap, so wake the player up on the first one
const SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
addEventListener('pointerdown',()=>{if(!AU.src){AU.src=SIL;AU.play().catch(()=>{})}},{once:true,capture:true});
async function say(list,id){const me=++saying;stopV();await VP;const ids=[id,'team'].filter(Boolean);let parts=null;
 if(VX){const at=list.map(t=>{const h=hash(t),p=ids.find(i=>VX[i]&&VX[i][h]);return p&&[p,...VX[p][h]]});if(at.every(Boolean)){const need=[...new Set(at.map(a=>a[0]))],buf={};for(const n of need)buf[n]=await pack(n);if(need.every(n=>buf[n]))parts=at.map(([n,o,l])=>new Uint8Array(buf[n],o,l))}}
 if(me!==saying)return;
 if(parts){if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(parts,{type:'audio/mpeg'}));AU.src=url;AU.play().catch(()=>{});return}
 if(hasTTS)try{const u=new SpeechSynthesisUtterance(list.join(' ')),v=speechSynthesis.getVoices().filter(x=>/^en[-_]US/i.test(x.lang)),b=v.find(x=>/natural|premium|enhanced|siri/i.test(x.name))||v.find(x=>/google|samantha|ava|aria/i.test(x.name));if(b)u.voice=b;u.lang='en-US';u.rate=.9;speechSynthesis.speak(u)}catch(e){}}
const stopV=()=>{try{AU.pause()}catch(e){}if(hasTTS)try{speechSynthesis.cancel()}catch(e){}};
const hush=()=>{saying++;stopV()};
const sayQ=q=>say(sQ(q),q.lid);
let AC=null;
function beep(k){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();let t=AC.currentTime;({ok:[[523,.09],[784,.16]],no:[[330,.12],[294,.16]],tap:[[500,.04]],win:[[392,.12],[523,.12],[659,.12],[784,.32]]})[k].forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.2,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d*.9});
 if(k==='win'){const n=AC.sampleRate*1.8,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=1100;f.Q.value=.6;g.gain.value=.16;s.connect(f).connect(g).connect(AC.destination);s.start()}}catch(e){}}
let cf=0;
function confetti(){const me=++cf;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=$('#fx'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cs=[S.col,'#ffd24a','#fff','#6fb1ee'],A=Array.from({length:130},()=>({x:Math.random()*c.width,y:-Math.random()*c.height*.6,v:3+Math.random()*4,w:Math.random()*2-1,r:6+Math.random()*7,a:Math.random()*6,c:P(cs)}));let f=0;const go_=()=>{x.clearRect(0,0,c.width,c.height);A.forEach(p=>{p.y+=p.v;p.x+=p.w;p.a+=.12;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});if(++f<190&&me===cf)requestAnimationFrame(go_);else x.clearRect(0,0,c.width,c.height)};go_()}
function toast(m){document.querySelectorAll('.toast').forEach(t=>t.remove());const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2800)}

// ---------- views ----------
let view={name:'home'},Q=null;
function go(v){hush();cf++;view=v;render();scrollTo({top:0,behavior:'instant'})}
let post=[];
function render(){document.documentElement.style.setProperty('--tm',S.col);$('#chips').innerHTML=`<span class="chip">${points()} pts</span>${canSay?`<button class="ib" data-act="read" aria-pressed="${!!S.read}" aria-label="Read aloud">${I.say}</button>`:''}<button class="ib" data-act="coach" aria-label="Grown-ups">${I.gear}</button>`;
 $('#app').innerHTML=({home:Home,unit:Unit,lesson:Lesson,quiz:Quiz,result:Result,coach:Coach}[view.name]||Home)();const f=post;post=[];f.forEach(x=>x())}

// side view of the stadium; the camera follows the player
const FX=y=>160+y*11;
function Stadium(yd){let f='',seats='';for(let i=0;i<10;i++)f+=`<path d="M${FX(i*10)} 250H${FX(i*10+10)}L${FX(i*10+10)+(FX(i*10+10)-710)*.14} 440H${FX(i*10)+(FX(i*10)-710)*.14}z" class="${i%2?'f1':'f2'}"/>`;
 for(let i=0;i<=20;i++){const x=FX(i*5);f+=`<path d="M${x} 250L${x+(x-710)*.14} 440" class="wl" ${i%2?'style="stroke-width:2;opacity:.55"':''}/>`;if(i%2===0&&i>0&&i<20){const n=i*5>50?100-i*5:i*5;f+=`<text x="${x+(x-710)*.1}" y="398" class="fn">${n}</text>`}}
 const px=FX(yd),crowd=['#c62f2f','#f3d24a','#2f6fc4','#fff','#e98a3b','#2f8f57'];
 for(let i=0;i<4;i++)seats+=`<pattern id="cr${i}" width="84" height="31" patternUnits="userSpaceOnUse" x="${i*17}" y="114">${[0,1,2,3,4,5].map(k=>`<circle cx="${7+k*14}" cy="9" r="5.500" fill="${SK[(k+i)%5]}"/><path d="M${k*14} 31V24q0-9 7-9t7 9v7z" fill="${crowd[(k*2+i)%6]}"/>`).join('')}</pattern>`;
 return `<svg id="stad" data-x="${px}" viewBox="0 0 1260 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Your player is ${yd} yards down the field"><defs>${seats}</defs>
 ${[[200,50],[560,32],[930,58],[1250,36]].map(([x,y])=>`<path class="cloud" d="M${x} ${y}q4-18 24-16 12-18 34-6 22-6 26 14 16 2 14 14H${x-10}q-4-8 10-6z"/>`).join('')}
 ${[260,1160].map(x=>`<path d="M${x} 250V40" stroke="#68737b" stroke-width="9"/><ellipse class="glow" cx="${x}" cy="40" rx="190" ry="110"/><rect x="${x-46}" y="14" width="92" height="44" rx="5" fill="#4b555c"/>${[0,1,2,3].map(i=>`<circle class="lamp" cx="${x-33+i*22}" cy="26" r="8"/><circle class="lamp" cx="${x-33+i*22}" cy="46" r="8"/>`).join('')}`).join('')}
 <path class="st-b" d="M-100 108H1520V250H-100z"/><path class="st-a" d="M-100 100H1520v12H-100z"/>${[0,1,2,3].map(i=>`<rect x="-100" y="${114+i*31}" width="1620" height="31" fill="url(#cr${i})"/>`).join('')}<path d="M-100 236H1520v16H-100z" fill="${S.col}"/><path d="M-100 250H1520V440H-100z" class="f1"/>
 <path class="ez" d="M${FX(-10)} 250H${FX(0)}L${FX(0)+(FX(0)-710)*.14} 440H${FX(-10)+(FX(-10)-710)*.14}zM${FX(100)} 250H${FX(110)}L${FX(110)+(FX(110)-710)*.14} 440H${FX(100)+(FX(100)-710)*.14}z"/>${f}
 <g stroke="#ffd633" stroke-width="10" fill="none" stroke-linecap="round"><path d="M1392 330V226M1346 226h92M1346 226V70M1438 226V70"/></g>
 <g transform="translate(${px-80} 166) scale(.86)"><g class="${yd>=100?'hopp':''}">${Guy({c:S.col,num:S.num,pose:yd>=100?'up':'ball'})}</g></g></svg>`}
function camera(){const s=$('#stad');if(!s)return;const r=s.getBoundingClientRect();if(!r.height)return;const W=440*r.width/r.height,x=+s.dataset.x,m=Math.max(-20,Math.min(1480-W,x-W*.4));s.setAttribute('viewBox',`${m} 0 ${W} 440`)}
addEventListener('resize',camera);
// top view field strip; yd can pass 100 into the end zone
function Strip(yd,o={}){const X=y=>60+y*8.8,c=S.col;let s=`<rect width="1000" height="118" class="f1"/>`;for(let i=0;i<10;i+=2)s+=`<rect x="${X(i*10)}" width="88" height="118" class="f2"/>`;s+=`<rect width="60" height="118" class="ez"/><rect x="940" width="60" height="118" class="ez"/>`;for(let i=0;i<=20;i++)s+=`<path d="M${X(i*5)} 0V118" class="wl" style="stroke-width:${i%2?1.500:3.500}"/>`;for(let i=1;i<10;i++)s+=`<text x="${X(i*10)}" y="108" class="fn" style="font-size:26px">${i>5?100-i*10:i*10}</text>`;
 const b=X(Math.min(yd,103.5)),f=X(Math.min(o.from??yd,103.5));post.push(()=>{const g=document.getElementById('sb');if(g&&b!==f)requestAnimationFrame(()=>requestAnimationFrame(()=>g.style.transform=`translate(${b}px,46px)`))});
 return `<svg class="${o.cls||'drive'}" viewBox="0 0 1000 118" role="img" aria-label="Ball is ${Math.min(100,yd)} yards down the field">${s}<g id="sb" class="ballgo" style="transform:translate(${f}px,46px)"><ellipse rx="33" ry="22" cy="6" fill="#000" opacity=".25"/><path d="M-32 0C-19-24 19-24 32 0 19 24-19 24-32 0z" fill="#9a5230" stroke="#fff" stroke-width="3"/><path d="M-11 0H11M-6-5V5M0-5V5M6-5V5" stroke="#fff" stroke-width="3"/></g></svg>`}

function Home(){if(!S.name)post.push(Join);post.push(camera);const lv=S.lv,yd=yards(lv),n=next(lv),L=LV[lv],bw=(S.B[lv]||{}).win;
 const line=bw?`You won the ${L.bowl}! Play any game again, or try the next season.`:yd>=100?`Touchdown! The ${L.bowl} is open.`:yd===0?'It is time for kickoff. Each quarter you pass moves you 5 yards.':`${100-yd} yards to go. Each step is 5 yards.`;
 const bt=!n?(lv<3?`<button class="btn" data-act="lv" data-k="${lv+1}">Go to the ${LV[lv+1].n} season</button>`:''):n.t==='L'?`<button class="btn" data-act="lesson" data-id="${n.l.id}">${ls(n.l.id).tries?'Try again':'Play'}: ${n.l.t}</button>`:n.t==='G'?`<button class="btn" data-act="day" data-id="${n.u.id}">Game day: beat the ${n.u.team}</button>`:`<button class="btn" data-act="bowl" data-k="${lv}">Play the ${L.bowl}</button>`;
 const any=LES.some(l=>ls(l.id).pass);
 return `<div class="stad">${Stadium(yd)}</div><div class="w"><section class="board"><div><h1>${S.name?`Go, ${esc(S.name)}!`:'Math Bowl'}</h1><p>${line}</p></div><div class="yd gr">${yd}<small>yards down the field</small></div><div class="acts">${bt}${any?'<button class="btn sec" data-act="mix">Practice mix</button>':''}</div></section>
 <div class="stats"><span><b>${S.td}</b>touchdowns</span><span><b>${S.qc}</b>right answers</span><span><b>${Object.keys(S.days).length}</b>practice ${Object.keys(S.days).length===1?'day':'days'}</span></div>
 <h2 class="hd">Your season</h2><div class="tabs" role="tablist">${[1,2,3].map(k=>`<button class="tab" role="tab" aria-selected="${k===lv}" data-act="lv" data-k="${k}">${LV[k].n}<small>${LV[k].g}</small></button>`).join('')}</div>
 <div class="card lv" style="border-radius:0 0 20px 20px"><div class="gms">${uOf(lv).map(u=>{const o=uOpen(u),d=u.L.filter(l=>ls(l.id).pass).length,w=won(u),c=n&&n.u===u;return `<button class="gm ${o?'':'off'} ${c?'cur':''}" data-act="unit" data-id="${u.id}">${Helmet(u.c1,u.c2,u.team[0])}<span><h3>${u.t}</h3><p>Game ${u.n} against the ${u.team}</p><span class="qs">${[0,1,2,3].map(i=>`<i class="${ls(u.L[i].id).pass?'on':''}"></i>`).join('')}<span>${w?`Won ${S.G[u.id].best} to 35`:o?`${d} of 4 quarters`:'Locked'}</span></span></span></button>`}).join('')}
 <button class="gm bowl ${bowlOpen(lv)?'':'off'}" data-act="bowl" data-k="${lv}"><svg viewBox="0 0 80 90" aria-hidden="true"><path d="M20 8h40v26q0 22-20 24-20-2-20-24z" fill="#f2c230"/><path d="M48 8h12v26q0 18-14 23 4-20 2-49z" fill="#c8920f"/><path d="M20 14H6q0 24 17 26M60 14h14q0 24-17 26" stroke="#f2c230" stroke-width="6" fill="none"/><path d="M35 56h10v14H35zM22 70h36v12H22z" fill="#f2c230"/></svg><span><h3>${L.bowl}</h3><p>${bw?`You won with ${S.B[lv].best} points!`:bowlOpen(lv)?'12 plays from the whole season. Score more than 56 to win!':'Win all 4 games to play for the trophy.'}</p></span></button></div></div>
 <h2 class="hd">Your player cards</h2><div class="cards">${uOf(lv).map(u=>won(u)?cardU(u):`<div class="pc no"><small>Beat the ${u.team} to get this card</small></div>`).join('')}${bw?cardB(lv):`<div class="pc no"><small>Win the ${L.bowl} to get your own card</small></div>`}</div></div>`}

function Unit(){const u=UNITS.find(x=>x.id===view.id),g=S.G[u.id]||{},d=dayOpen(u);
 return `<div class="w"><button class="back" data-act="home">${I.back}Home</button><section class="uh" style="background:color-mix(in srgb,${u.c1} 78%,#000)"><div><h1>${u.t}</h1><p>${u.blurb}</p></div>${Helmet(u.c1,u.c2,u.team[0]).replace('<svg','<svg style="filter:drop-shadow(0 0 1px #fff)"')}</section>
 <div class="q4">${u.L.map((l,i)=>{const s=ls(l.id),o=lOpen(l);return `<section class="card qt ${o?'':'off'}"><span class="ql">${QN[i]}</span><h3>${l.t}</h3><div>${s.pass?fbs(s.fb):`<span class="mut">${o?(s.tries?'Almost! Try it again.':'3 short lessons, then 6 plays'):'Locked for now'}</span>`}</div>${o?`<div class="acts"><button class="btn sm ${s.pass?'sec':''}" data-act="lesson" data-id="${l.id}">${s.pass?'Lesson':'Start'}</button>${s.tries?`<button class="btn sm ${s.pass?'':'sec'}" data-act="quiz" data-id="${l.id}">Play again</button>`:''}</div>`:''}</section>`}).join('')}
 <section class="card qt day"><span class="ql">Game day</span><h3>You against the ${u.team}</h3><p>${g.win?`You won ${g.best} to 35!`:`8 plays. Each right answer scores 7 points. The ${u.team} have 35. Can you beat that?`}</p><div class="acts">${d?`<button class="btn sm" data-act="day" data-id="${u.id}">${g.win?'Play again':'Kick off!'}</button>`:uOpen(u)?`<button class="btn sm sec" data-act="skip" data-id="${u.id}">I know this! Let me try the game now</button>`:''}</div></section></div></div>`}

const sayB=k=>canSay?`<button class="say" data-act="say" data-k="${k}" aria-label="Read it to me">${I.say}</button>`:'';
function Lesson(){const l=LES.find(x=>x.id===view.id),i=view.card||0,c=l.cards[i],n=l.cards.length;if(S.read)post.push(()=>sayCard());
 return `<div class="w n_"><button class="back" data-act="unit" data-id="${l.u.id}">${I.back}${l.u.t}</button><div class="pips">${l.cards.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div><section class="card lc"><div class="lh"><h2>${c[0]}</h2>${sayB('card')}</div>${c[1]}</section><div class="lnav">${i?`<button class="btn sec" data-act="card" data-k="${i-1}">Back</button>`:'<span></span>'}${i<n-1?`<button class="btn" data-act="card" data-k="${i+1}">Next</button>`:`<button class="btn" data-act="quiz" data-id="${l.id}">Let’s play!</button>`}</div></div>`}
const cardS=(l,i)=>sents(words(l.cards[i][0]+'. '+l.cards[i][1]));
const sayCard=()=>{const l=LES.find(x=>x.id===view.id);say(cardS(l,view.card||0),l.id)};

// ---------- plays ----------
// lesson drive: 6 plays. First-try right = 20 yards, second-try right = 10. 80+ field goal, 100+ touchdown, 120 touchdown and extra point.
const used={};
function ask1(l,g){const b=BANK[l.id][g],u=used[l.id+g]||(used[l.id+g]=[]);if(u.length>=b.length)u.length=0;const n=P(b.filter(x=>!u.includes(x)));u.push(n);const q=seeded(n,l.g[g]);if(q.t==='mc'&&!q.keep&&!q.tap&&q.ch[0]!=='Yes')q.ch=SH(q.ch);q.lid=l.id;q.tip=l.tip;return q}
function build(l,n){const out=[],seen=new Set();let pool=[],g=0;while(out.length<n&&g++<300){if(!pool.length)pool=SH(l.g.map((_,i)=>i));const q=ask1(l,pool.pop()),k=q.q+q.fig;if(seen.has(k))continue;seen.add(k);out.push(q)}return out}
function start(mode,id){let it=[],o={};
 if(mode==='drive'){const l=LES.find(x=>x.id===id);it=build(l,6);o={l,title:l.t}}
 else if(mode==='game'||mode==='skip'){const u=UNITS.find(x=>x.id===id);it=SH(u.L.flatMap(l=>build(l,2)));o={u,title:'Game day',foe:u.team,them:35,need:mode==='skip'?49:42}}
 else if(mode==='bowl'){const lv=+id;it=SH(uOf(lv).flatMap(u=>SH(u.L).slice(0,3).map(l=>build(l,1)[0])));o={lv,title:LV[lv].bowl,foe:'All-Stars',them:56,need:63}}
 else{const ps=SH(LES.filter(l=>ls(l.id).pass)).sort((a,b)=>(ls(a.id).fb||0)-(ls(b.id).fb||0)+(Math.random()*3-1.500));for(let i=0;i<6;i++){it.push(build(ps[i%ps.length],1)[0])}o={title:'Practice mix'}}
 Q={mode,it,i:0,v:'',try:1,miss:[],done:false,ok:[],yd:0,from:0,pts:0,...o};go({name:'quiz'})}
const drive=()=>Q.mode==='drive'||Q.mode==='mix';
const cheerS=t=>sents(words(t.replace('+','').replace('!  ','! ')));
const isR=q=>String(Q.v)===String(q.a);
function Quiz(){const q=Q.it[Q.i],n=Q.it.length,D=Q.done;if(S.read&&!Q.spoke){Q.spoke=true;post.push(()=>{sayQ(q);const x=Q.it[Q.i+1];if(x&&VX)pack(x.lid)})}
 const st=(c)=>D?(c===q.a?'right':'miss'):Q.miss.includes(c)?'miss':String(Q.v)===c?'sel':'';
 if(q.tap)post.push(()=>document.querySelectorAll('.tp').forEach((g,k)=>{g.className.baseVal='tp '+st(q.ch[k])}));
 const long=q.ch&&!q.pic&&q.ch.some(c=>!/[<]/.test(c)&&c.length>14);
 const a=q.tap?'':q.t==='mc'?`<div class="opts">${q.ch.map((c,k)=>`<button class="opt ${long?'long':''} ${st(c)}" data-act="pick" data-k="${k}" ${D||Q.miss.includes(c)?'disabled':''}>${c}</button>`).join('')}</div>`
  :`<div class="ansbox">${q.pre}<output id="out" class="${D?'right':''}" aria-label="Your answer">${D?q.a:esc(Q.v)}</output>${q.post}</div>${D?'':`<div class="pad">${[1,2,3,4,5,6,7,8,9,0].map(d=>`<button data-act="dig" data-k="${d}">${d}</button>`).join('')}<button class="del" data-act="del" aria-label="Erase">Erase</button></div>`}`;
 const r=Q.ok[Q.i],fb=D?`<div class="fb ${r?'ok':'try'}" role="status"><h3>${r?Q.cheer:'Here is how it works'}</h3>${r?'':`<p><b>Answer: ${q.tap||q.pic?'look for the green one':(q.pre||'')+q.a+(q.post?' '+q.post:'')}</b></p>`}<p>${q.ex}</p></div>`:Q.try===2?`<div class="fb try" role="status"><h3>Second down! Try again.</h3><p>${q.tip}</p></div>`:'';
 return `<div class="w n_"><div class="qtop"><button class="ib" data-act="quit" aria-label="Stop playing">${I.x}</button><span>${Q.title}</span><span class="sp"></span><span>Play ${Q.i+1} of ${n}</span></div>
 ${drive()?Strip(Q.yd,{from:Q.from}):`<div class="sb"><span>${esc(S.name)||'You'}<b>${Q.pts}</b></span><span>to</span><span>${Q.foe}<b>${Q.them}</b></span></div>`}
 <section class="card lc"><div class="lh"><div class="qq">${q.q}</div>${sayB('q')}</div>${q.fig||''}${a}${fb}<div class="hike">${D?`<button class="btn" data-act="nextq">${Q.i<n-1?'Next play':'See the score'}</button>`:`<button class="btn" id="hk" data-act="hike" ${Q.v===''?'disabled':''}>Hike!</button>`}</div></section></div>`}
function hike(){const q=Q.it[Q.i];if(Q.v===''||Q.done)return;const ok=isR(q),t=ds(new Date());Q.from=Q.yd;
 if(ok){Q.done=true;Q.ok[Q.i]=true;S.qa++;S.qc++;S.days[t]=(S.days[t]||0)+1;beep('ok');if(drive()){const g=Q.try===1?20:10;Q.yd+=g;Q.cheer=`${P(['Great play!','You got it!','What a catch!','Nice run!'])} ${Q.yd-g>=100?'':`+${g} yards`}`}else{Q.pts+=7;Q.cheer='Touchdown! +7 points'}}
 else{beep('no');Q.miss.push(String(Q.v));const two_=drive()&&Q.try===1&&!(q.t==='mc'&&q.ch.length===2);if(two_){Q.try=2;Q.v=''}else{Q.done=true;Q.ok[Q.i]=false;S.qa++;S.days[t]=(S.days[t]||0)+1}}
 save();render();if(S.read)say(Q.done?[...(ok?cheerS(Q.cheer):['Here is how it works.']),...sX(q)]:['Second down!','Try again.',...sents(words(q.tip))],q.lid);
 const f=$('.fb');if(f){const b=$('.hike').getBoundingClientRect();if(b.bottom>innerHeight)(Q.done?$('.hike'):f).scrollIntoView({block:Q.done?'end':'center',behavior:'smooth'})}Q.from=Q.yd}
function finish(){const r={mode:Q.mode,Q,fresh:false};
 if(Q.mode==='drive'){const k=Q.yd>=120?3:Q.yd>=100?2:Q.yd>=80?1:0,s=S.L[Q.l.id]=S.L[Q.l.id]||{};r.fb=k;r.fresh=!s.pass&&k>0;s.tries=(s.tries||0)+1;s.fb=Math.max(s.fb||0,k);s.best=Math.max(s.best||0,Q.yd);s.last=ds(new Date());if(k){s.pass=true}if(k>1)S.td++;r.ok=k>0}
 else if(Q.mode==='mix')r.ok=Q.yd>=80;
 else{r.ok=Q.pts>=Q.need;S.td+=Q.pts/7;const s=Q.u?(S.G[Q.u.id]=S.G[Q.u.id]||{}):(S.B[Q.lv]=S.B[Q.lv]||{});s.tries=(s.tries||0)+1;if(r.ok){r.fresh=!s.win;s.win=true;s.best=Math.max(s.best||0,Q.pts);if(Q.mode==='skip')Q.u.L.forEach(l=>{const x=S.L[l.id]=S.L[l.id]||{};if(!x.pass){x.pass=true;x.fb=Math.max(x.fb||0,1);x.out=true}})}}
 save();if(r.ok){beep('win');setTimeout(confetti,100)}Q=null;go({name:'result',r});if(S.read)say(sents(words($('.res').dataset.say)))}
function Result(){const r=view.r,q=r.Q;let h,s,act='';
 const lv=q.l?q.l.u.lv:q.u?q.u.lv:q.lv||S.lv,n=next(lv);const nb=n?(n.t==='L'?`<button class="btn" data-act="lesson" data-id="${n.l.id}">Next: ${n.l.t}</button>`:n.t==='G'?`<button class="btn" data-act="day" data-id="${n.u.id}">Game day: beat the ${n.u.team}</button>`:`<button class="btn" data-act="bowl" data-k="${n.lv}">Play the ${LV[n.lv].bowl}</button>`):lv<3?`<button class="btn" data-act="lv" data-k="${lv+1}">Go to the ${LV[lv+1].n} season</button>`:'';
 const home='<button class="btn sec" data-act="home">Home</button>';
 if(q.mode==='drive'){h=['Good try!','Field goal!','Touchdown!','Touchdown and the extra point!'][r.fb];s=r.fb?`You scored ${PTS[r.fb]} points.${r.fb<3?' Play again to score more!':' That is a perfect drive!'}`:`You went ${q.yd} yards. Get to 80 yards for a field goal.`;
  act=r.fb?`${nb}<button class="btn sec" data-act="quiz" data-id="${q.l.id}">Play again</button>${home}`:`<button class="btn" data-act="lesson" data-id="${q.l.id}">See the lesson again</button><button class="btn sec" data-act="quiz" data-id="${q.l.id}">Play again</button>`}
 else if(q.mode==='mix'){h=r.ok?'Great practice!':'Good practice!';s='Practice makes you a stronger player.';act=`<button class="btn" data-act="mix">Practice more</button>${home}`}
 else{h=r.ok?`You beat the ${q.foe}!`:q.pts>q.them?'So close!':`The ${q.foe} held on`;s=r.ok?`Final score: ${q.pts} to ${q.them}.`:q.mode==='skip'?`You scored ${q.pts}. You need ${q.need} to skip ahead. Play the quarters first!`:`Final score: ${q.pts} to ${q.them}. You need ${q.need} points to win.`;
  act=r.ok?`${nb}${home}`:q.mode==='skip'?`<button class="btn" data-act="unit" data-id="${q.u.id}">Go to the quarters</button>${home}`:`<button class="btn" data-act="${q.u?'day':'bowl'}" data-id="${q.u?q.u.id:''}" data-k="${q.lv||''}">Play again</button>${home}`}
 const cd=r.ok&&r.fresh&&(q.u?cardU(q.u,'pop new'):q.lv?cardB(q.lv,'pop new'):'');
 const ms=q.it.filter((_,i)=>!q.ok[i]);
 return `<div class="w n_" style="padding-top:18px"><section class="card res" data-say="${esc(h+' '+s)}"><h1 class="pop">${h}</h1>${cd?`<p><b>You got a new player card!</b></p>${cd}`:`<svg class="pl" viewBox="10 0 180 262"><g class="${r.ok?'hopp':''}">${Guy({c:S.col,num:S.num,pose:r.ok?'up':'ball'})}</g></svg>`}${q.mode==='drive'?`<div>${fbs(r.fb)}</div>`:''}<p>${s}</p><div class="acts">${act}</div></section>
 ${ms.length?`<h2 class="hd">Watch the replay</h2>${ms.map(x=>`<div class="card rv"><div class="qq">${x.q}</div>${x.tap?'':x.fig||''}<p><b>Answer:</b> ${x.tap?(x.show||x.a):x.pic?`<span style="display:block;max-width:150px">${x.a}</span>`:(x.pre||'')+x.a+(x.post?' '+x.post:'')}</p><p>${x.ex}</p></div>`).join('')}`:''}</div>`}

// ---------- grown-ups ----------
function Coach(){const acc=S.qa?Math.round(S.qc/S.qa*100):0;const weak=LES.filter(l=>ls(l.id).tries&&(ls(l.id).best||0)<100);
 return `<div class="w n_"><button class="back" data-act="home">${I.back}Home</button><section class="card lc"><h2>For grown-ups</h2><p>${S.qa} questions answered, ${acc}% right, on ${Object.keys(S.days).length} ${Object.keys(S.days).length===1?'day':'days'}.</p>
 ${weak.length?`<p><b>Worth another look:</b> ${weak.slice(0,6).map(l=>l.t).join(', ')}.</p>`:''}
 <p>Each quarter is three short lesson cards and six questions, about 10 minutes. A first-try answer gains 20 yards and a second try gains 10. Eighty yards passes. Each lesson has about 40 different questions, and repeats wait until the set runs out.</p>
 <label class="ck"><input type="checkbox" id="s-read" data-set="read" ${S.read?'checked':''} >Read everything aloud</label>
 <label class="ck"><input type="checkbox" id="s-sound" data-set="sound" ${S.sound?'checked':''}>Sound effects</label>
 <label class="ck"><input type="checkbox" id="s-free" data-set="free" ${S.free?'checked':''}>Unlock every lesson and game</label>
 <div class="acts"><button class="btn sm sec" data-act="edit">Change name, number, or color</button></div></section>
 ${[1,2,3].map(v=>`<section class="card lc" style="margin-top:14px"><h3 style="font-size:24px">${LV[v].n} season · ${LV[v].g}</h3><table class="rep"><thead><tr><th>Skill</th><th>Best drive</th><th>Tries</th></tr></thead><tbody>${uOf(v).map(u=>`<tr><td colspan="3" style="text-align:left;white-space:normal;padding-top:16px"><b>${u.t}</b>${won(u)?` · game won, ${S.G[u.id].best} points`:''}</td></tr>${u.L.map(l=>{const s=ls(l.id);return `<tr><td>${l.t}</td><td>${s.best!=null?Math.min(120,s.best)+' of 120':s.out?'skipped ahead':'not yet'}</td><td>${s.tries||0}</td></tr>`}).join('')}`).join('')}</tbody></table></section>`).join('')}
 <section class="card lc" style="margin-top:14px"><h3 style="font-size:24px">Move or reset progress</h3><p>${sync==='cloud'?'Progress is saved to this Claude account, so it follows you to other devices.':'Progress is saved in this browser. Use a backup code to move it to another device.'}</p><label class="fld">Backup code<textarea id="bk" readonly>${btoa(unescape(encodeURIComponent(JSON.stringify(S))))}</textarea></label><div class="acts" style="margin-top:10px"><button class="btn sm sec" data-act="copy">Copy code</button><button class="btn sm sec" data-act="paste">Restore from a code</button><button class="btn sm sec" data-act="reset">Start over</button></div><div id="imp"></div></section></div>`}
const modal=h=>{$('#layer').innerHTML=`<div class="modal"><div class="card" role="dialog" aria-modal="true">${h}</div></div>`};
const close=()=>{$('#layer').innerHTML=''};
let J=null;
function Join(){J={col:S.col,lv:S.lv};const first=!S.name;modal(`<h2>${first?'Join the team!':'Your player'}</h2><form id="jf"><div class="two"><label class="fld">Name<input type="text" id="j-name" maxlength="14" autocomplete="off" value="${esc(S.name)}"></label><label class="fld">Number<input type="text" id="j-num" inputmode="numeric" maxlength="2" autocomplete="off" value="${esc(S.num)}"></label></div><div class="fld">Team color<div class="sw">${COL.map((c,i)=>`<button type="button" style="background:${c}" data-act="jcol" data-k="${i}" aria-label="Color ${i+1}" aria-pressed="${c===J.col}"></button>`).join('')}</div></div>
 <div class="fld">Where should we start?<div class="gp">${[1,2,3].map(k=>`<button type="button" data-act="jlv" data-k="${k}" aria-pressed="${k===J.lv}">${LV[k].g}<small>${LV[k].a}</small></button>`).join('')}</div></div>${canSay?`<label class="ck"><input type="checkbox" id="j-read" ${S.read?'checked':''}>Read everything aloud</label>`:''}<button class="btn" style="width:100%;margin-top:10px">${first?'Let’s play!':'Save'}</button></form>`);$('#j-name').focus();
 $('#jf').addEventListener('submit',e=>{e.preventDefault();const v=$('#j-name').value.trim();if(!v){$('#j-name').focus();return}S.name=v;S.num=($('#j-num').value.replace(/\D/g,'')||'12').slice(0,2);S.col=J.col;S.lv=J.lv;if($('#j-read'))S.read=$('#j-read').checked;save();close();render()})}

// ---------- events ----------
function count(g){const svg=g.closest('svg'),c=svg.querySelectorAll('.ball.ct');if(g.classList.contains('ct')){c.forEach(b=>{b.classList.remove('ct');b.querySelector('.bn').textContent=''});return}g.classList.add('ct');g.querySelector('.bn').textContent=c.length+1;beep('tap')}
function pick(k){const q=Q&&Q.it[Q.i];if(!q||Q.done||q.t!=='mc'||k>=q.ch.length||Q.miss.includes(q.ch[k]))return;Q.v=q.ch[k];beep('tap');document.querySelectorAll('[data-act=pick]').forEach((b,i)=>b.classList.toggle('sel',i===k));$('#hk').disabled=false}
function dig(d){if(!Q||Q.done||Q.it[Q.i].t!=='num')return;Q.v=d===null?String(Q.v).slice(0,-1):String(Q.v).length<4?(Q.v==='0'?'':Q.v)+d:Q.v;beep('tap');$('#out').textContent=Q.v;$('#hk').disabled=Q.v===''}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b){const g=e.target.closest('.fig .ball');if(g&&!e.target.closest('.opt'))count(g);return}if(b.disabled)return;const id=b.dataset.id,k=+b.dataset.k;
 switch(b.dataset.act){
 case'home':if(Q&&view.name==='quiz'){ask();break}go({name:'home'});break;
 case'lv':S.lv=k;save();if(view.name==='home'){const y=scrollY;render();scrollTo({top:y,behavior:'instant'})}else go({name:'home'});break;
 case'unit':{const u=UNITS.find(x=>x.id===id);if(uOpen(u))go({name:'unit',id});else toast(`Beat the ${uOf(u.lv)[u.n-2].team} to unlock this game.`);break}
 case'lesson':go({name:'lesson',id,card:0});break;
 case'card':go({name:'lesson',id:view.id,card:k});break;
 case'quiz':start('drive',id);break;case'day':start('game',id);break;case'skip':start('skip',id);break;case'mix':start('mix');break;
 case'bowl':if(bowlOpen(k))start('bowl',k);else toast('Win all 4 games first!');break;
 case'pick':pick(k);break;case'dig':dig(b.dataset.k);break;case'del':dig(null);break;case'hike':hike();break;
 case'nextq':hush();if(Q.i<Q.it.length-1){Q.i++;Q.v='';Q.try=1;Q.miss=[];Q.done=false;Q.spoke=false;render();scrollTo({top:0,behavior:'instant'})}else finish();break;
 case'say':b.dataset.k==='card'?sayCard():sayQ(Q.it[Q.i]);break;
 case'read':S.read=!S.read;save();b.setAttribute('aria-pressed',S.read);if(!S.read)hush();toast(S.read?'Read aloud is on':'Read aloud is off');if(S.read&&Q&&view.name==='quiz')sayQ(Q.it[Q.i]);else if(S.read&&view.name==='lesson')sayCard();break;
 case'coach':if(Q&&view.name==='quiz'){ask();break}go({name:'coach'});break;
 case'quit':ask();break;case'stay':close();break;
 case'leave':{const u=Q.l?Q.l.u:Q.u;Q=null;close();go(u?{name:'unit',id:u.id}:{name:'home'});break}
 case'jcol':J.col=COL[k];document.querySelectorAll('.sw button').forEach((x,i)=>x.setAttribute('aria-pressed',i===k));document.documentElement.style.setProperty('--tm',J.col);break;
 case'jlv':J.lv=k;document.querySelectorAll('.gp button').forEach((x,i)=>x.setAttribute('aria-pressed',i+1===k));break;
 case'edit':Join();break;
 case'copy':{const t=$('#bk');t.select();try{navigator.clipboard.writeText(t.value).then(()=>toast('Code copied'),()=>toast('Press and hold the code to copy it'))}catch(x){toast('Press and hold the code to copy it')}break}
 case'paste':$('#imp').innerHTML='<label class="fld">Paste the code here<textarea id="bkin"></textarea></label><button class="btn sm" data-act="load" style="margin-top:10px">Restore</button>';$('#bkin').focus();break;
 case'load':try{const o=JSON.parse(decodeURIComponent(escape(atob($('#bkin').value.trim()))));if(!o||!o.L||!o.G)throw 0;o.col=COL.includes(o.col)?o.col:COL[0];o.lv=[1,2,3].includes(o.lv)?o.lv:1;S=Object.assign(blank(),o);save();go({name:'home'});toast('Progress restored')}catch(x){toast('That code did not work. Copy the whole code and try again.')}break;
 case'reset':$('#imp').innerHTML='<div class="fb try"><p><b>Erase all scores and cards?</b> You cannot undo this.</p><button class="btn sm" data-act="wipe">Yes, start over</button></div>';break;
 case'wipe':{const {name,num:nn,col,lv,read,sound}=S;S=Object.assign(blank(),{name,num:nn,col,lv,read,sound});save();go({name:'home'});break}
 }});
function ask(){modal('<h2>Stop this drive?</h2><p>You will start it over next time.</p><div class="acts"><button class="btn" data-act="stay">Keep playing</button><button class="btn sec" data-act="leave">Stop</button></div>');$('#layer .btn').focus()}
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.set;if(k){S[k]=e.target.checked;save();if(k==='read'){render();if(!S.read)hush()}}});
document.addEventListener('keydown',e=>{if($('#layer').innerHTML){if(e.key==='Escape'&&S.name)close();return}if(view.name!=='quiz'||!Q||e.ctrlKey||e.metaKey||e.altKey)return;
 const t=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.tp');
 if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(+t.dataset.k);return}
 if(e.key==='Enter'){const a=document.activeElement&&document.activeElement.closest('button');if(a&&a.dataset.act!=='dig'&&a.dataset.act!=='pick'&&a.dataset.act!=='del')return;const b=$('[data-act=nextq]')||$('#hk');if(b&&!b.disabled){e.preventDefault();b.click()}}
 else if(/^\d$/.test(e.key))dig(e.key);else if(e.key==='Backspace')dig(null)});
render();
}
