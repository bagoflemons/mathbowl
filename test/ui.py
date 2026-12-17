import asyncio,json,sys
from playwright.async_api import async_playwright
U='file:///home/claude/mathbowl/index.html'
async def play(pg,good=lambda i:True):
    i=0
    while await pg.query_selector('#hk'):
        # peek at the answer through the test hook
        a=await pg.evaluate("window.__a()")
        async def give(v):
            if a['t']=='num':
                for ch in str(v): await pg.click(f'[data-act=dig][data-k="{ch}"]')
            else: await pg.evaluate("k=>document.querySelectorAll('[data-act=pick]')[k].dispatchEvent(new MouseEvent('click',{bubbles:true}))",a['ch'].index(v))
            await pg.click('#hk')
        if good(i): await give(a['a'])
        else:
            for _ in range(2):
                if not await pg.query_selector('#hk'): break
                miss=await pg.evaluate("window.__m()")
                await give(a['a']+1 if a['t']=='num' and a['a']<9000 else [c for c in a['ch'] if c!=a['a'] and c not in miss][0])
        await pg.click('[data-act=nextq]'); i+=1
    return i
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        import functools,http.server,threading
        class H(http.server.SimpleHTTPRequestHandler):
            def log_message(s,*a): pass
        srv=http.server.ThreadingHTTPServer(('127.0.0.1',8765),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
        html=open('index.html').read().replace("render();\n}\n\n</script>","window.__a=()=>{const q=Q.it[Q.i];return {t:q.t,a:q.a,ch:q.ch}};window.__m=()=>Q.miss;window.__S=()=>S;window.__q=(id,g)=>{start('drive',id);Q.it[0]=ask1(LES.find(l=>l.id===id),g);Q.spoke=true;render()};\nrender();\n}\n</script>")
        assert '__a=' in html
        open('t_test.html','w').write(html)
        U='http://127.0.0.1:8765/t_test.html'
        errs=[]
        cx=await b.new_context(viewport={'width':1200,'height':860});pg=await cx.new_page()
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'ERR_' not in m.text else None)
        await pg.goto(U);await pg.wait_for_timeout(600);await pg.screenshot(path='test/s1_join.png')
        await pg.fill('#j-name','Ace');await pg.fill('#j-num','7');await pg.click('[data-act=jcol][data-k="1"]');await pg.click('#jf .btn')
        await pg.screenshot(path='test/s2_home.png',full_page=True)
        await pg.click('.board .btn');await pg.screenshot(path='test/s3_lesson.png')
        await pg.click('[data-act=card]');await pg.click('[data-act=card][data-k="2"]');await pg.click('[data-act=quiz]')
        await pg.screenshot(path='test/s4_quiz.png')
        await play(pg,lambda i:i not in(1,));await pg.wait_for_timeout(700);await pg.screenshot(path='test/s5_result.png')
        # fail then pass
        st=lambda:pg.evaluate("JSON.parse(localStorage.getItem('math-bowl-v1'))")
        s=await st();assert s['L']['g1q1']['fb']==2,s['L']
        for q in (2,3,4):
            await pg.click('[data-act=lesson]');await pg.click('[data-act=card][data-k="1"]');await pg.click('[data-act=card][data-k="2"]');await pg.click('[data-act=quiz]')
            if q==2:
                await play(pg,lambda i:i<3);s=await st();assert not s['L']['g1q2'].get('pass');await pg.screenshot(path='test/s6_fail.png',full_page=True);await pg.click('[data-act=quiz]')
            await play(pg)
        await pg.click('[data-act=day]');await pg.screenshot(path='test/s7_game.png')
        await play(pg,lambda i:i<5);s=await st();assert not s['G']['g1'].get('win')
        await pg.click('[data-act=day]');await play(pg,lambda i:i<6);await pg.wait_for_timeout(600);await pg.screenshot(path='test/s8_win.png')
        s=await st();assert s['G']['g1']=={'tries':2,'win':True,'best':42},s['G']
        # rest of level 1 by skipping ahead, then the bowl
        for g in (2,3,4):
            await pg.click('header [data-act=home]');await pg.click(f'[data-act=unit][data-id=g{g}]');await pg.click('[data-act=skip]');await play(pg,lambda i:i<7)
        await pg.click('header [data-act=home]');await pg.wait_for_timeout(300);await pg.screenshot(path='test/s9_home100.png',full_page=True)
        await pg.click('.board [data-act=bowl]');n=await play(pg,lambda i:i<9);assert n==12;s=await st();assert s['B']['1']['win']
        await pg.wait_for_timeout(400);await pg.screenshot(path='test/s10_bowl.png')
        await pg.click('header [data-act=home]');await pg.click('[data-act=mix]');await play(pg)
        await pg.click('[data-act=coach]');await pg.screenshot(path='test/s11_coach.png')
        code=await pg.input_value('#bk');await pg.click('[data-act=reset]');await pg.click('[data-act=wipe]');s=await st();assert not s['L']
        await pg.click('[data-act=coach]');await pg.click('[data-act=paste]');await pg.fill('#bkin',code);await pg.click('[data-act=load]');s=await st();assert s['B']['1']['win']
        print('flow ok',s['qa'],s['qc'],s['td'],'errors',errs)
        # every card and one sample of every question, on a phone: look for sideways overflow
        cx=await b.new_context(viewport={'width':375,'height':760},color_scheme='dark');pg=await cx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(U);await pg.fill('#j-name','Ace');await pg.click('#jf .btn');await pg.wait_for_timeout(300);await pg.screenshot(path='test/p1_home.png');await pg.evaluate("__q('g1q1',4)");await pg.screenshot(path='test/p2.png');await pg.evaluate("__q('g7q3',2)");await pg.screenshot(path='test/p3.png');await pg.evaluate("__q('g11q2',0)");await pg.screenshot(path='test/p4.png');await pg.evaluate("__q('g3q4',0)");await pg.click('[data-act=dig]');await pg.click('#hk');await pg.wait_for_timeout(800);await pg.screenshot(path='test/p5.png')
        wide=await pg.evaluate("""()=>{const out=[];const chk=n=>{const c=document.querySelector('.lc');const r=c.getBoundingClientRect();if(document.documentElement.scrollWidth>innerWidth+1)out.push('PAGE '+n);c.querySelectorAll('.eq,.opt,.fig,.ansbox,.pad,h2').forEach(e=>{const q=e.getBoundingClientRect();if(q.right>r.right-6||e.scrollWidth>e.clientWidth+2&&e.classList.contains('opt'))out.push(n+' '+(e.className.baseVal||e.className)+' '+e.textContent.slice(0,40))})};
          UNITS.forEach(u=>u.L.forEach(l=>{l.cards.forEach((c,i)=>{document.querySelector('#app').innerHTML='<div class="w n_"><section class="card lc"><h2>'+c[0]+'</h2>'+c[1]+'</section></div>';chk(l.t+' card '+i)});l.g.forEach((_,g)=>{for(let k=0;k<6;k++){__q(l.id,g);chk(l.t+' q'+g)}})}));return [...new Set(out)]}""")
        print('overflow',len(wide));print('\n'.join(wide[:40]));print('errors',errs)
        await b.close()
asyncio.run(main())
