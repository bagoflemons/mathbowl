# joins the recordings into one mp3 per lesson (voice/*.mp3) and writes voice/index.json
import json,os,numpy as np,lameenc
T='/home/claude/tts/clips/';d=json.load(open('test/voice_text.json'));inv={v:k for k,v in d['h'].items()}
def enc(a,gap):
    a=a.astype('float32')/32767
    v=np.where(np.abs(a)>.012)[0];a=a[max(0,v[0]-900):v[-1]+1800]           # trim silence
    r=np.sqrt(np.mean(a[np.abs(a)>.02]**2));a=np.clip(a*min(.11/r,.97/np.abs(a).max()),-1,1) # same loudness everywhere
    n=240;a[:n]*=np.linspace(0,1,n);a[-n:]*=np.linspace(1,0,n)
    a=np.concatenate([a,np.zeros(int(24000*gap),'float32')])
    e=lameenc.Encoder();e.set_bit_rate(40);e.set_in_sample_rate(24000);e.set_channels(1);e.set_quality(2)
    try:e.silence()
    except Exception:pass
    b=bytes(e.encode((a*32767).astype('int16').tobytes())+e.flush());return b,len(a)/24000
def noxing(b):  # drop the info frame so joined clips play as one stream
    i=b.find(b'Info',0,200);j=b.find(b'Xing',0,200)
    if max(i,j)<0:return b
    k=b.find(b'\xff\xf3',100);return b[k:] if k>0 else b
if __name__=='__main__':
    os.makedirs('voice',exist_ok=True);C={};S=0;idx={}
    for z,t in d['h'].items():
        b,s=enc(np.load(T+z+'.npy'),.22 if len(t)<12 else .3);C[z]=noxing(b);S+=s
    for p,L in d['out'].items():
        o=0;idx[p]={};f=open(f'voice/{p}.mp3','wb')
        for t in L:z=inv[t];idx[p][z]=[o,len(C[z])];f.write(C[z]);o+=len(C[z])
    json.dump(idx,open('voice/index.json','w'),separators=(',',':'))
    print(round(S/60),'min of audio;',sum(os.path.getsize('voice/'+f) for f in os.listdir('voice'))//1024,'KB in',len(os.listdir('voice')),'files')
