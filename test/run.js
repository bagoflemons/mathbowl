const fs=require('fs'),vm=require('vm');
const code=['core','c1','c2','c3','bank'].map(f=>fs.readFileSync(__dirname+'/../src/'+f+'.js','utf8')).join('\n')+'\n;globalThis.UU=UNITS;globalThis.BB=BANK;globalThis.SD=seeded;';
const c={console,Math,Set,Array,String,Number,Object};vm.createContext(c);vm.runInContext(code,c);
const strip=h=>String(h).replace(/<svg.*?<\/svg>/gs,' ').replace(/<span class="bl".*?<\/span>/g,'□').replace(/<span class="fr"><b>(.*?)<\/b><i>(.*?)<\/i><\/span>/g,'($1/$2)').replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
const ev=s=>{s=s.replace(/[¢$,]/g,'').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');if(!/^[\d\s+\-*/().]+$/.test(s))return null;try{return Function('return '+s)()}catch(e){return null}};
// every "left = right" sentence must be true arithmetic
const EQN=/((?:\(\d+\/\d+\)|[$]?\d+¢?)(?: [+−×÷] (?:\(\d+\/\d+\)|[$]?\d+¢?))*) (=|<|>) ((?:\(\d+\/\d+\)|[$]?\d+¢?)(?: [+−×÷] (?:\(\d+\/\d+\)|[$]?\d+¢?))*)/g;
const truth=s=>{let n=0;for(const m of s.matchAll(EQN)){const a=ev(m[1]),b=ev(m[3]);if(a==null||b==null)continue;n++;const ok=m[2]==='='?Math.abs(a-b)<1e-9:m[2]==='<'?a<b:a>b;if(!ok)return [n,m[0]]}return [n,null]};
const bad=/NaN|undefined|Infinity|\[object|null|\b1 (tens|ones|hundreds|footballs|yards|helmets|parts|players|jumps)\b|\s-\d|  \./;
const errs={};let nl=0,ng=0,nq=0,ne=0,maxq=0;
c.UU.forEach((u,ui)=>{if(u.L.length!==4)console.log('not 4 quarters',u.t);u.L.forEach((l,li)=>{nl++;
 l.cards.forEach(k=>{const t=strip(k[1]);if(bad.test(t)||/NaN|undefined/.test(k[1]))console.log('CARD',u.t,l.t,k[0],t);const [n,e]=truth(t);ne+=n;if(e)console.log('CARD FALSE',l.t,k[0],e)});
 l.g.forEach((g,gi)=>{ng++;const id=`${u.t} / ${l.t} g${gi}`;const E=m=>{errs[id]=errs[id]||m};
 const bk=c.BB[`g${ui+1}q${li+1}`][gi];for(let t=0;t<1500+bk.length;t++){nq++;let q;try{q=t<1500?g():c.SD(bk[t-1500],g)}catch(e){E('THROW '+e.message);break}
  const qs=strip(q.q),xs=strip(q.ex);maxq=Math.max(maxq,qs.split(' ').length);
  if(/NaN|undefined|Infinity/.test(q.q+q.ex+q.fig+(q.ch||'')))E('BAD '+qs);if(bad.test(qs)||bad.test(xs))E('TEXT '+qs+' || '+xs);
  if(!q.ex)E('no explanation');
  const [n,f]=truth(xs);ne+=n;if(f)E('FALSE EX '+f+' :: '+qs+' :: '+xs);
  if(q.t==='num'){if(!Number.isInteger(q.a)||q.a<0||q.a>9999)E('answer '+q.a+' '+qs);
   if(qs.includes('□')){const f2=qs.replace(/□/g,q.a).replace(/\((\d+)\/ ?(\d+)\)/g,'($1/$2)');const [m,e2]=truth(f2);if(e2)E('ANSWER WRONG '+f2);else ne+=m}
   if(!new RegExp('(^|\\D)'+q.a+'(\\D|$)').test(xs)&&!/All|no /.test(xs))E('ex lacks answer '+q.a+' :: '+xs)}
  else{if(!q.ch.includes(q.a))E('ans missing '+q.a);if(new Set(q.ch).size!==q.ch.length)E('dupes');if(q.ch.length<2||(q.ch.length<3&&!['Yes','No','even','odd','a.m.','p.m.','area','perimeter','inches','yards','on the 6','Sunday','Saturday'].includes(q.a)&&!q.pic&&!/bigger/.test(qs)))E('few: '+q.ch.map(strip)+' '+qs);
   // choices that are themselves equal in value to the answer
   const av=ev(strip(q.a));if(av!=null&&!q.pic&&!/Which one|Which is the same|matches|How do you|family/.test(qs))q.ch.forEach(x=>{if(x!==q.a&&ev(strip(x))===av)E('two right answers '+strip(x)+'='+strip(q.a)+' '+qs)});
   if(/Which is the same as|matches the picture|Which one/.test(qs)){const v=ev(strip(q.a));if(v!=null){const same=q.ch.filter(x=>x!==q.a&&ev(strip(x))===v);if(same.length)E('SAME VALUE '+same+' vs '+q.a+' '+qs)}}
   if(/goes in the blank/.test(qs)){const [m,e2]=truth(qs.replace('□',strip(q.a)));ne+=m;if(e2||!m)E('SIGN '+qs+q.a)}
   if(/^Is this true/.test(qs)){const [m,e2]=truth(qs);if(!m||(e2===null)!==(q.a==='Yes'))E('TF '+qs+q.a)}
  }}})})});
console.log({units:c.UU.length,lessons:nl,gens:ng,questions:nq,equationsChecked:ne,longest:maxq});for(const k in errs)console.log(k,'=>',errs[k]);
if(process.argv[2]){c.UU.slice(+process.argv[2],+process.argv[3]).forEach(u=>u.L.forEach(l=>l.g.forEach((g,i)=>{const q=g();console.log(`[${l.t}] ${strip(q.q)} {${q.fig?'fig':''}} => ${strip(q.a)||'(pic)'}${q.post||''} | ${(q.ch||[]).map(strip).join(' ; ')} | ${strip(q.ex)}`)})))}
