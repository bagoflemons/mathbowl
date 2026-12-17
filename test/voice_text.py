# picks the recorded question set (src/bank.js) and lists every sentence to record (voice_text.json)
import asyncio,json,subprocess
from playwright.async_api import async_playwright
JS=r'''()=>{const all=new Set(),bank={},out={};let seed=1;const rnd=(()=>{let a=77;return()=>{a=a*16807%2147483647;return a/2147483647}})();
LES.forEach(l=>{const me=new Set();const add=L=>L.forEach(t=>{me.add(t);all.add(t)});l.cards.forEach((c,i)=>add(cardS(l,i)));add(sents(words(l.tip)));
 bank[l.id]=l.g.map(g=>{const pick=[],seen=new Set();for(let k=0;k<8;k++){let best=null;for(let t=0;t<60&&!(best&&best.n>=5);t++){const s=seed++,q=seeded(s,g),key=q.q+q.fig+q.a+(q.pic?q.ch.slice().sort().join():'');if(seen.has(key))continue;const L=[...sQ(q),...sX(q)],cost=[...new Set(L)].filter(x=>!all.has(x)).join('').length;if(!best||cost<best.cost)best={s,key,L,cost,n:(best?best.n:0)+1};else best.n++}if(!best)break;seen.add(best.key);pick.push(best.s);add(best.L)}return pick});out[l.id]=[...me]});
 const T=new Set(),t=x=>sents(words(x)).forEach(y=>T.add(y));
 ['Here is how it works.','Second down!','Try again.'].forEach(t);['Great play!','You got it!','What a catch!','Nice run!'].forEach(c=>['',' 10 yards',' 20 yards'].forEach(y=>cheerS(c+y).forEach(z=>T.add(z))));cheerS('Touchdown! +7 points').forEach(z=>T.add(z));
 ['Good try!','Field goal!','Touchdown!','Touchdown and the extra point!','Great practice!','Good practice!','So close!','Practice makes you a stronger player.','Play again to score more!','That is a perfect drive!','Get to 80 yards for a field goal.','Play the quarters first!','You need 42 points to win.','You need 63 points to win.','You scored 3 points.','You scored 6 points.','You scored 7 points.','You need 49 to skip ahead.'].forEach(t);
 for(let y=0;y<80;y+=10)t(`You went ${y} yards.`);[...UNITS.map(u=>u.team),'All-Stars'].forEach(f=>{t(`You beat the ${f}!`);t(`The ${f} held on.`)});
 for(let p=0;p<=8;p++){t(`Final score: ${p*7} to 35.`);t(`You scored ${p*7}.`)}for(let p=0;p<=12;p++)t(`Final score: ${p*7} to 56.`);out.team=[...T];
 const h={};for(const k in out)out[k].forEach(x=>{const z=hash(x);if(h[z]&&h[z]!==x)throw 'hash clash';h[z]=x});
 return {bank,out,chars:Object.values(h).join('').length,n:Object.keys(h).length,h}}'''
async def main():
    subprocess.run(['python3','build.py'],check=True)
    s=open('index.html').read();i=s.rindex('render();\n}')
    open('test/v.html','w').write(s[:i]+'Object.assign(window,{LES,UNITS,sents,words,hash,sQ,sX,cardS,cheerS});\n'+s[i:])
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.goto('file:///home/claude/mathbowl/test/v.html');d=await pg.evaluate(JS);await b.close()
    open('src/bank.js','w').write('// seeds of the questions that have recordings, by lesson and question type (made by test/voice_text.py)\nconst BANK='+json.dumps(d['bank'],separators=(',',':'))+';\n')
    json.dump(d,open('test/voice_text.json','w'));print(d['n'],'sentences',d['chars'],'chars; variants',sum(len(x) for v in d['bank'].values() for x in v),'min per type',min(len(x) for v in d['bank'].values() for x in v));return d
d=asyncio.run(main())
import random;random.seed(4);print('\n'.join(random.sample(list(d['h'].values()),60)));
import re
print('--- odd');print('\n'.join([x for x in d['h'].values() if re.search(r"[^A-Za-z0-9 ,.?!:'()\-]|\.\.|, ,|\b1 (dollars|cents)\b",x)][:40]))
for k in ('g1q1','g3q3','g6q3','g9q1','g11q1'): print(k,d['out'][k][:14])
