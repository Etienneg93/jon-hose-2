# Cuts Etienne's Suno songs so they go round for ever: whole bars, last note over the first. Prints [loop from, loop to] for LOOPS in src/audio.js.
# <name>.wav next to it is the original, decoded: ffmpeg -i song.mp3 -ar 44100 -ac 2 act3.wav
import numpy as np, subprocess, json
from scipy.io import wavfile
from scipy.signal import resample_poly
U='/mnt/user-data/uploads/'; src=dict(act3='35e2cb3d-Ascension_Stage',act4='c6e40032-Anvil_Stomp',act5='61e9afee-Neon_Circuit_Breaker'); cut=dict(act3=.22); bpm=dict(act3=136.130,act4=99.995,act5=141.230); beats=dict(act3=428,act4=316,act5=420); lufs=dict(act3=-13.7,act4=-14.0,act5=-14.5); out={}
for n in src:
    r,x=wavfile.read(n+'.wav'); x=x.astype(np.float32)/32768; b=bpm[n]; D=int(round(beats[n]*60/b*r)); T=len(x)
    # settle the period to the sample: line up the kick/onset grid at the end with the one at the start
    tail=max(0,T-D) if n not in cut else int(cut[n]*r); L=int(np.ceil((tail/r+1.2)*4)/4*r); N=D+L+int(.4*r); y=np.zeros((N,2),np.float32); k=x[:min(T,N)].copy(); f=int(.25*r)
    if n in cut: k=k[:D+int(cut[n]*r)]; f=int(cut[n]*r)
    k[-f:]*=np.linspace(1,0,f)[:,None]**1.5; y[:len(k)]+=k; y[D:]+=x[:N-D]
    y*=10**((-14.6-lufs[n])/20); pk=np.abs(y).max(); y=np.tanh(y*1.0) if pk>1 else y; y=np.clip(y,-.985,.985); print(n,'period',D/r,'loop',L/r,(L+D)/r,'tail over intro',round(tail/r,2),'peak',round(float(pk),2))
    seam=y[D-int(6*r):D+int(8*r)]; wavfile.write(n+'-seam.wav',r,(seam*32767).astype(np.int16)); wavfile.write(n+'-loop.wav',r,(y*32767).astype(np.int16)); out[n]=[round(L/r,5),round((L+D)/r,5)]
    subprocess.run(['ffmpeg','-v','error','-y','-i',n+'-loop.wav','-map_metadata','-1','-c:a','libmp3lame','-b:a','128k','-ar','44100',f'/home/claude/jh2/assets/{n}.mp3'],check=True)
json.dump(out,open('loops.json','w')); print(out)
