# records every sentence in voice_text.json with the Kokoro voice (af_heart); usage: record.py <worker> <workers>
import json,re,sys,os,subprocess,time
import numpy as np, onnxruntime as ort
from num2words import num2words
from kokoro_onnx import Kokoro
T='/home/claude/tts/';W,N=int(sys.argv[1]),int(sys.argv[2])
w=lambda n:num2words(int(n)).replace(' and ',' ')
def spoken(t):
    def clock(m):
        h,mi=m.group(1),m.group(2);return w(h)+(" o'clock" if mi=='00' else ' oh '+w(mi) if mi[0]=='0' else ' '+w(mi))
    t=re.sub(r'\b(\d+):(\d\d)\b',clock,t);t=re.sub(r'\bAM\b','A M',t);t=re.sub(r'\bPM\b','P M',t)
    t=re.sub(r'\b(\d+)s\b',lambda m:(lambda x:x[:-1]+'ies' if x[-1]=='y' else x+('es' if x[-1] in 'x' else 's'))(w(m.group(1))),t)
    t=re.sub(r'\d+',lambda m:w(m.group()),t)
    return t
if __name__=='__main__':
    so=ort.SessionOptions();so.intra_op_num_threads=1;so.inter_op_num_threads=1
    k=Kokoro.from_session(ort.InferenceSession(T+'kokoro-v1.0.onnx',so,providers=['CPUExecutionProvider']),T+'voices-v1.0.bin')
    os.makedirs(T+'clips',exist_ok=True);h=json.load(open('test/voice_text.json'))['h'];ks=sorted(h,key=lambda z:(len(h[z]),z))[W::N];t0=time.time();sec=0
    for i,z in enumerate(ks):
        f=T+'clips/'+z+'.npy'
        if os.path.exists(f):continue
        a,r=k.create(spoken(h[z]),voice='af_heart',speed=.92,lang='en-us');a=np.asarray(a).reshape(-1);np.save(f+'.tmp.npy',(np.clip(a,-1,1)*32767).astype('int16'));os.rename(f+'.tmp.npy',f);sec+=len(a)/r
        if i%50==0:print(i,len(ks),'audio',round(sec),'took',round(time.time()-t0),flush=True)
    print('DONE',round(sec),flush=True)
