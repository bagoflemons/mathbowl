# plays every lesson's speech lookup: every sentence the app can say must have a recording
import asyncio,threading,http.server
from playwright.async_api import async_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
threading.Thread(target=http.server.ThreadingHTTPServer(('127.0.0.1',8766),H).serve_forever,daemon=True).start()
async def main():
    s=open('index.html').read();i=s.rindex('render();\n}')
    open('t_test.html','w').write(s[:i]+'Object.assign(window,{LES,UNITS,sents,words,hash,sQ,sX,cardS,ask1,say,AU,getVX:()=>VX,BANK,qq:()=>Q.it[Q.i]});\n'+s[i:])
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--autoplay-policy=user-gesture-required']);pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.goto('http://127.0.0.1:8766/t_test.html');await pg.wait_for_timeout(800)
        print('missing',await pg.evaluate("""()=>{const V=getVX(),m=[];LES.forEach(l=>{const ck=L=>L.forEach(t=>{const h=hash(t);if(!V[l.id][h]&&!V.team[h])m.push(l.id+': '+t)});l.cards.forEach((_,i)=>ck(cardS(l,i)));ck(sents(words(l.tip)));l.g.forEach((_,g)=>{for(let k=0;k<BANK[l.id][g].length*2;k++){const q=ask1(l,g);ck([...sQ(q),...sX(q)])}})});return [...new Set(m)].slice(0,10)}"""))
        await pg.evaluate("window.spoke=0;if('speechSynthesis' in window){speechSynthesis.speak=()=>{window.spoke++}}")
        await pg.fill('#j-name','Ace');await pg.click('#jf .btn')
        st=lambda n:pg.evaluate("n=>n+' src='+AU.src.slice(0,5)+' dur='+AU.duration.toFixed(1)+' t='+AU.currentTime.toFixed(1)+' paused='+AU.paused+' err='+(AU.error&&AU.error.message)+' robot='+window.spoke",n)
        await pg.click('.board .btn');await pg.wait_for_timeout(1500);print(await st('card'))
        await pg.click('[data-act=card]');await pg.click('[data-act=card][data-k="2"]');await pg.click('[data-act=quiz]');await pg.wait_for_timeout(1200);print(await st('question'))
        q=await pg.evaluate("({t:qq().t,a:qq().a,ch:qq().ch})")
        if q['t']=='num':
            for c in str(q['a']): await pg.click(f'[data-act=dig][data-k="{c}"]')
        else: await pg.evaluate("k=>document.querySelectorAll('[data-act=pick]')[k].dispatchEvent(new MouseEvent('click',{bubbles:true}))",q['ch'].index(q['a']))
        await pg.click('#hk');await pg.wait_for_timeout(900);print(await st('answer'));await pg.click('[data-act=read]');await pg.wait_for_timeout(200);print(await st('off'))
        # every pack must decode and its length must match the sum of its clips
        print('decode',await pg.evaluate("""async()=>{const V=getVX(),A=new OfflineAudioContext(1,24000,24000),o=[];for(const k in V){const b=await(await fetch('voice/'+k+'.mp3')).arrayBuffer();const n=Object.values(V[k]).reduce((a,x)=>a+x[1],0);if(n!==b.byteLength)o.push(k+' size');try{const d=await A.decodeAudioData(b);if(d.duration<20)o.push(k+' short '+d.duration)}catch(e){o.push(k+' '+e)}}return o}"""),'errors',errs)
        await b.close()
asyncio.run(main())
