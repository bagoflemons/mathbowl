// ===== helpers: random numbers, question builders, pictures =====
let RN=Math.random;
// run a question maker with a fixed seed, so a recorded question always comes out the same
const seeded=(n,f)=>{let a=n*2654435761>>>0;RN=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return f()}finally{RN=Math.random}};
const R=(a,b)=>Math.floor(RN()*(b-a+1))+a;
const P=a=>a[Math.floor(RN()*a.length)];
const SH=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(RN()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a.map(String))];
const BL='<span class="bl" role="img" aria-label="blank"></span>';
const EQ=s=>`<span class="eq">${s}</span>`;
const FR=(n,d)=>`<span class="fr"><b>${n}</b><i>${d}</i></span>`;
const n_=(n,w,p)=>`${n} ${n===1?w:(p||w+'s')}`; // "1 football", "3 footballs"
const NM=['Maya','Leo','Ava','Eli','Zoe','Sam','Nia','Max','Rosa','Kai','Jaden','Ivy'];
const two=()=>SH(NM).slice(0,2);
const tm=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;
const LT='&lt;',GT='&gt;';
// multiple choice (o.keep keeps the order given), typed number, yes/no, tap-the-field
const mc=(q,a,ds,ex,o={})=>{const A=String(a);const pool=SH(uniq(ds).filter(x=>x!==A));return {t:'mc',q,a:A,ch:o.keep?uniq(ds.map(String).includes(A)?ds:[A,...ds]):SH([A,...pool.slice(0,(o.n||4)-1)]),ex,fig:o.fig||'',pic:!!o.pic,keep:!!o.keep}};
const num=(q,a,ex,o={})=>({t:'num',q,a,ex,fig:o.fig||'',pre:o.pre||'',post:o.post||''});
const yn=(q,yes,ex,o={})=>({t:'mc',q,a:yes?'Yes':'No',ch:['Yes','No'],ex,fig:o.fig||''});
const near=(a,k=3,min=0,off=[-1,1,-2,2,3,-3])=>SH(off.map(d=>a+d).filter(v=>v>=min)).slice(0,k);
const nmc=(q,a,ex,o={})=>mc(q,a,o.ds||near(a,3,o.min||0),ex,o);
const cmp=(a,b)=>a>b?GT:a<b?LT:'=';
const wcmp=(a,b)=>a>b?'is greater than':a<b?'is less than':'is equal to';
const tap=(q,a,ex,line)=>{const vs=[];for(let v=line.a;v<=line.b;v+=line.step)vs.push(String(v));return {t:'mc',tap:true,q,a:String(a),ch:vs,ex,fig:fl({...line,tap:1})}};

// ---------- pictures ----------
const SV=(w,h,b,label,mx)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" style="max-width:${mx||Math.round(w*1.25)}px" role="img" aria-label="${label}">${b}</svg>`;
const ball=(x,y,s=1,c='',x_=0)=>`<g class="ball ${c}" transform="translate(${x} ${y}) scale(${s})"><path d="M-18 0C-11-13 11-13 18 0 11 13-11 13-18 0z" class="bb"/><path d="M-11.5-6.6Q-8.5 0-11.5 6.6M11.5-6.6Q8.5 0 11.5 6.6" class="bs"/><path d="M-6 0H6M-4-2.6V2.6M0-2.6V2.6M4-2.6V2.6" class="bl_"/><text y="6" class="bn"></text>${x_?'<path d="M-13-13 13 13M13-13-13 13" class="xx"/>':''}</g>`;
// a+b footballs in rows; second group is a different color; last `cross` are crossed out
const balls=(a,b=0,cross=0,per=5)=>{const n=a+b;let s='';for(let i=0;i<n;i++)s+=ball(26+(i%per)*46,22+Math.floor(i/per)*36,1,i>=a?'b2':'',i>=n-cross);return SV(per*46+6,Math.ceil(n/per)*36+8,s,'footballs to count',per*56)};
const ten=(a,b=0,cross=0)=>{const n=a+b,f=Math.max(1,Math.ceil(n/10));let s='';for(let k=0;k<f;k++){const X=4+k*236;for(let i=0;i<10;i++){const x=X+(i%5)*44,y=4+Math.floor(i/5)*38,j=k*10+i;s+=`<rect x="${x}" y="${y}" width="44" height="38" class="cell"/>`;if(j<n)s+=ball(x+22,y+19,.98,j>=a?'b2':'',j>=n-cross)}}return SV(f*236-8,84,s,'ten frame',f*290)};
const arr=(r,c)=>{let s='';for(let i=0;i<r;i++)for(let j=0;j<c;j++)s+=ball(26+j*42,20+i*32);return SV(c*42+10,r*32+8,s,'footballs in rows',c*48+10)};
const groups=(g,n)=>{const pr=Math.min(g,3),w=118,rows=Math.ceil(n/3),h=rows*27+22;let s='';for(let k=0;k<g;k++){const X=6+(k%pr)*w,Y=6+Math.floor(k/pr)*(h+8);s+=`<rect x="${X}" y="${Y}" width="${w-10}" height="${h}" rx="18" class="bag"/>`;for(let i=0;i<n;i++)s+=ball(X+22+(i%3)*32,Y+24+Math.floor(i/3)*27,.82)}return SV(pr*w+4,Math.ceil(g/pr)*(h+8)+6,s,'equal groups of footballs',pr*140)};
const blocks=(h,t,o)=>{let s='',x=6;for(let k=0;k<h;k++){s+=`<rect x="${x}" y="8" width="100" height="100" class="b100"/>`;for(let i=1;i<10;i++)s+=`<path d="M${x+i*10} 8v100M${x} ${8+i*10}h100" class="bg"/>`;x+=108}if(h)x+=6;
 for(let k=0;k<t;k++){s+=`<rect x="${x}" y="8" width="11" height="100" class="b10"/>`;for(let i=1;i<10;i++)s+=`<path d="M${x} ${8+i*10}h11" class="bg"/>`;x+=17}x+=6;
 for(let i=0;i<o;i++)s+=`<rect x="${x+Math.floor(i/5)*17}" y="${95-(i%5)*19}" width="13" height="13" rx="2" class="b1"/>`;x+=Math.ceil(o/5)*17+4;return SV(Math.max(x,120),116,s,'place value blocks',Math.max(x,120)*1.25)};
// number line drawn as a strip of football field
const fl=(o)=>{const {a,b,step}=o,n=Math.round((b-a)/step),W=n<=11?440:540,L=26,w=(W-2*L)/n,X=v=>L+(v-a)/step*w,top=o.hops?62:10,lab=o.lab||1;let s=`<rect x="0" y="${top}" width="${W}" height="58" rx="10" class="turf"/>`;
 for(let i=0;i<=n;i++){const v=a+i*step,m=i%lab===0;s+=`<path d="M${X(v)} ${top+(m?8:20)}V${top+(m?50:38)}" class="yl"/>`;if(m&&!(o.hide||[]).includes(v))s+=`<text x="${X(v)}" y="${top+82}" class="nl">${v}</text>`;if((o.hide||[]).includes(v))s+=`<rect x="${X(v)-15}" y="${top+62}" width="30" height="26" rx="6" class="qb"/><text x="${X(v)}" y="${top+82}" class="nl">?</text>`}
 (o.hops||[]).forEach(([p,q,t])=>{const x1=X(p),x2=X(q),m=(x1+x2)/2,H=Math.min(44,12+Math.abs(x2-x1)*.35);s+=`<path d="M${x1} ${top}Q${m} ${top-H*1.7} ${x2} ${top}" class="hop"/><path d="M${x2-6} ${top-9}L${x2} ${top}L${x2+(x2>x1?2:8)} ${top-10}" class="hop"/>${t?`<text x="${m}" y="${Math.max(13,top-H*.85-5)}" class="nl hp">${t}</text>`:''}`});
 if(o.mark!=null)s+=ball(X(o.mark),top+29,1.1);
 if(o.tap)for(let i=0;i<=n;i++){const v=a+i*step;s+=`<g class="tp" data-act="pick" data-k="${i}" role="button" tabindex="0" aria-label="line ${i+1}"><rect x="${X(v)-w/2}" y="${top-6}" width="${w}" height="94" fill="transparent"/><circle cx="${X(v)}" cy="${top+29}" r="${Math.min(13,w*.36)}" class="tc"/></g>`}
 return SV(W,top+94,s,'number line on a football field',W)};
const clock=(h,m,mx=170)=>{let s='<circle cx="100" cy="100" r="94" class="cf"/>';for(let i=0;i<60;i++){const t=i*6*Math.PI/180,r=i%5?88:84;s+=`<path d="M${100+90*Math.sin(t)} ${100-90*Math.cos(t)}L${100+r*Math.sin(t)} ${100-r*Math.cos(t)}" class="ct"/>`}let N='';for(let i=1;i<=12;i++){const t=i*30*Math.PI/180;N+=`<text x="${100+70*Math.sin(t)}" y="${107-70*Math.cos(t)}" class="cn">${i}</text>`}
 const A=(h%12+m/60)*30,B=m*6;return SV(200,200,s+`<path d="M100 100V58" class="hh" transform="rotate(${A} 100 100)"/><path d="M100 100V14" class="mh" transform="rotate(${B} 100 100)"/><circle cx="100" cy="100" r="6" class="cp"/>`+N,'clock',mx)};
const COIN={25:[25,'c25'],10:[17,'c10'],5:[21.5,'c5'],1:[19,'c1']};
const coins=l=>{let s='',x=4,y=0,W=0;l.forEach(c=>{if(x>330){x=4;y+=58}const [r,k]=COIN[c];s+=`<g class="${k}"><circle cx="${x+r}" cy="${30+y}" r="${r}" class="co"/><text x="${x+r}" y="${35+y}" class="cv">${c}¢</text></g>`;x+=r*2+8;W=Math.max(W,x)});return SV(W,y+60,s,'coins',W*1.35)};
const bars=(labs,vals,o={})=>{const st=o.step||1,mx=Math.ceil(Math.max(...vals)/st+.01)*st,n=mx/st,H=170,X0=44,bw=64,W=X0+labs.length*bw+8;let s='';for(let i=0;i<=n;i++){const y=12+H-i*H/n;s+=`<path d="M${X0} ${y}H${W}" class="gl"/><text x="${X0-8}" y="${y+5}" class="gx">${i*st}</text>`}labs.forEach((l,i)=>{const h=vals[i]/mx*H;s+=`<rect x="${X0+i*bw+13}" y="${12+H-h}" width="${bw-26}" height="${h}" rx="4" class="gb g${i}"/><text x="${X0+i*bw+bw/2}" y="${H+33}" class="gt">${l}</text>`});return SV(W,H+42,s,'bar graph',W*1.35)};
const pict=(labs,vals,each=1)=>{const mx=Math.max(...vals)/each,W=86+mx*40+6;let s='';labs.forEach((l,i)=>{s+=`<text x="4" y="${30+i*40}" class="gt l">${l}</text>`;for(let k=0;k<vals[i]/each;k++)s+=ball(106+k*40,24+i*40,.95)});return SV(W,labs.length*40+8,s,'picture graph',W*1.3)+`<p class="keyl">Each football = ${each}</p>`};
const SHP={triangle:'<path d="M50 10 92 88H8z"/>',square:'<path d="M14 14H86V86H14z"/>',rectangle:'<path d="M4 26H96V76H4z"/>',circle:'<circle cx="50" cy="50" r="40"/>',trapezoid:'<path d="M28 22H72L96 80H4z"/>',hexagon:'<path d="M28 12H72L96 50 72 88H28L4 50z"/>',pentagon:'<path d="M50 6 94 40 77 92H23L6 40z"/>',
 cube:'<path d="M10 34H66V90H10z"/><path d="M10 34 32 12H88L66 34z" class="lt"/><path d="M66 34 88 12V68L66 90z" class="dk"/>',sphere:'<circle cx="50" cy="50" r="40"/><ellipse cx="50" cy="50" rx="40" ry="12" class="no"/>',cone:'<path d="M50 6 88 78A38 12 0 0 1 12 78z"/><ellipse cx="50" cy="78" rx="38" ry="12" class="no"/>',cylinder:'<path d="M14 22V78A36 12 0 0 0 86 78V22z"/><ellipse cx="50" cy="22" rx="36" ry="12" class="lt"/>'};
const shp=(k,mx=110,rot=0)=>SV(100,100,`<g class="shp" ${rot?`transform="rotate(${rot} 50 50) scale(.84) translate(9.5 9.5)"`:''}>${SHP[k]}</g>`,'a shape',mx);
const pie=(n,d,mx=130)=>{let s='';for(let i=0;i<d;i++){const a=i/d*2*Math.PI,b=(i+1)/d*2*Math.PI;s+=`<path d="M50 50L${50+44*Math.sin(a)} ${50-44*Math.cos(a)}A44 44 0 ${d<2?1:0} 1 ${50+44*Math.sin(b)} ${50-44*Math.cos(b)}z" class="${i<n?'on':'off'}"/>`}return SV(100,100,`<g class="frac">${s}</g>`,'circle cut into parts',mx)};
const fbar=(n,d,mx=330)=>{let s='';for(let i=0;i<d;i++)s+=`<rect x="${2+i*300/d}" y="2" width="${300/d}" height="46" class="${i<n?'on':'off'}"/>`;return SV(304,50,`<g class="frac">${s}</g>`,'bar cut into parts',mx)};
// cuts that are NOT equal, for "equal parts?" questions
const ubar=()=>SV(304,50,`<g class="frac"><rect x="2" y="2" width="90" height="46" class="on"/><rect x="92" y="2" width="210" height="46" class="off"/></g>`,'bar cut into parts',330);
const fline=(d,mark,o={})=>{const mx=o.max||1,W=440,L=26,w=(W-2*L)/(mx*d);let s=`<rect width="${W}" height="58" rx="10" class="turf"/>`;for(let i=0;i<=mx*d;i++){const x=L+i*w,W_=i%d===0;s+=`<path d="M${x} ${W_?6:16}V${W_?52:42}" class="yl"/>`;if(W_)s+=`<text x="${x}" y="82" class="nl">${i/d}</text>`;else if(o.lab)s+=`<text x="${x}" y="76" class="nl f">${i}</text><path d="M${x-9} 80h18" class="fb_"/><text x="${x}" y="96" class="nl f">${d}</text>`}if(mark!=null)s+=ball(L+mark*w,29,1);
 if(o.tap)for(let i=0;i<=mx*d;i++)s+=`<g class="tp" data-act="pick" data-k="${i}" role="button" tabindex="0" aria-label="line ${i+1}"><rect x="${L+i*w-w/2}" y="0" width="${w}" height="84" fill="transparent"/><circle cx="${L+i*w}" cy="29" r="13" class="tc"/></g>`;return SV(W,100,s,'fraction number line',W)};
const ruler=(len,max,u='in.')=>{const w=44,W=max*w+30;let s=`<rect x="4" y="46" width="${W-8}" height="44" rx="5" class="rul"/>`;for(let i=0;i<=max;i++)s+=`<path d="M${15+i*w} 46v16" class="rt"/><text x="${15+i*w}" y="82" class="gt">${i}</text>`;s+=`<g class="pen"><rect x="15" y="14" width="${len*w}" height="22" rx="4"/><path d="M15 25H${15+len*w}" /></g><text x="${W-6}" y="108" class="gt r">${u}</text>`;return SV(W,112,s,'ruler',W*1.15)};
const grid=(w,h)=>{const c=Math.min(38,330/w);let s='';for(let i=0;i<h;i++)for(let j=0;j<w;j++)s+=`<rect x="${2+j*c}" y="${2+i*c}" width="${c}" height="${c}" class="sq"/>`;return SV(w*c+4,h*c+4,s,'rectangle made of squares',w*c*1.15)};
const rect=(w,h,u='ft',hideW,hideH)=>{const k=Math.min(24,220/w,120/h),W=w*k,H=h*k;return SV(W+130,H+64,`<rect x="65" y="28" width="${W}" height="${H}" class="turf"/><text x="${65+W/2}" y="20" class="gt">${hideW?'?':w} ${u}</text><text x="${65+W/2}" y="${H+50}" class="gt">${w} ${u}</text><text x="58" y="${34+H/2}" class="gt r">${hideH?'?':h} ${u}</text><text x="${72+W}" y="${34+H/2}" class="gt l">${h} ${u}</text>`,'rectangle with side lengths',W*1.3+130)};
// whole on top, two parts below
const bond=(w,a,b)=>{const T=(Number(w)||(Number(a)||5)+(Number(b)||5)),pa=Number(a)?Number(a)/T:1-(Number(b)||T/2)/T,A=Math.max(60,Math.min(240,300*pa));return SV(304,98,`<rect x="2" y="2" width="300" height="44" rx="8" class="p0"/><text x="152" y="32" class="pt">${w}</text><rect x="2" y="50" width="${A-2}" height="44" rx="8" class="p1"/><text x="${1+A/2}" y="80" class="pt">${a}</text><rect x="${A+3}" y="50" width="${299-A}" height="44" rx="8" class="p2"/><text x="${A+3+(299-A)/2}" y="80" class="pt">${b}</text>`,'whole and parts',340)};
const lens=(list)=>{let s='';list.forEach(([l,v],i)=>{s+=`<text x="4" y="${27+i*40}" class="gt l">${l}</text><rect x="72" y="${8+i*40}" width="${v*26}" height="26" rx="6" class="gb g${i}"/>`});return SV(72+Math.max(...list.map(x=>x[1]))*26+6,list.length*40+4,s,'bars of different lengths',420)};

// ---------- course ----------
const UNITS=[];
const U=(lv,t,team,c1,c2,blurb,L)=>UNITS.push({lv,t,team,c1,c2,blurb,L});
const key=t=>`<div class="key">${t}</div>`;
const p=t=>`<p>${t}</p>`;
