# keep at least MIN versions per question type, preferring ones already recorded
import asyncio,json,os,sys
from playwright.async_api import async_playwright
MIN=int(sys.argv[1]);W=len(sys.argv)>2;T='/home/claude/tts/clips/'
d=json.load(open('test/voice_text.json'));inv={v:k for k,v in d['h'].items()}
have={t for t,k in inv.items() if os.path.exists(T+k+'.npy')}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.goto('file:///home/claude/mathbowl/test/v.html')
        r=await pg.evaluate('bk=>({v:Object.fromEntries(LES.map(l=>[l.id,l.g.map((g,i)=>bk[l.id][i].map(s=>{const q=seeded(s,g);return [s,[...sQ(q),...sX(q)]]}))])),c:Object.fromEntries(LES.map(l=>[l.id,[...l.cards.flatMap((_,i)=>cardS(l,i)),...sents(words(l.tip))]]))})',d['bank']);await b.close();return r
r=asyncio.run(main());need=set();out={'team':d['out']['team']};need|={t for t in out['team'] if t not in have};bank={}
for l in r['v']:
    L=list(dict.fromkeys(r['c'][l]));need|={t for t in L if t not in have};bank[l]=[]
    for g in r['v'][l]:
        left=list(g);k=[]
        while left:
            left.sort(key=lambda x:sum(len(t) for t in set(x[1]) if t not in have and t not in need))
            s=left[0];c=sum(len(t) for t in set(s[1]) if t not in have and t not in need)
            if c and len(k)>=MIN:break
            left.pop(0);k.append(s[0]);need|={t for t in s[1] if t not in have};L+=s[1]
        bank[l].append(k)
    out[l]=list(dict.fromkeys(L))
n=sum(len(x) for v in bank.values() for x in v);print('MIN',MIN,'versions',n,'still to record',len(need),'sentences',sum(map(len,need)),'chars')
if W:
    use={t for L in out.values() for t in L};d.update(bank=bank,out=out,h={inv[t]:t for t in use});json.dump(d,open('test/voice_text.json','w'))
    open('src/bank.js','w').write('// seeds of the questions that have recordings, by lesson and question type (made by test/voice_text.py)\nconst BANK='+json.dumps(bank,separators=(',',':'))+';\n')
