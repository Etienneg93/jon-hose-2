# Loops a whole song that ends on a last hit: the hit lands on the first beat of the song and rings out over the intro.
# python3 sculpt/loop_end.py song.wav assets/boss2.mp3 0.239 140.967   (first beat, last hit; add two more numbers to fade the last hit out between so many seconds after it) -> prints [loop from, loop to] for LOOPS in src/audio.js
import sys, subprocess, numpy as np
from scipy.io import wavfile
src, dst, A, B = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]); GOAL = -14.6
r, x = wavfile.read(src); x = x.astype(np.float32) / 32768; D = int(round((B - A) * r)); L = int(np.ceil((len(x) / r - (B - A) + .05) * 4) / 4 * r); N = D + L + int(.4 * r)
y = np.zeros((N, 2), np.float32); y[:len(x)] = x
if len(sys.argv) > 6: f0, f1 = [int((B + float(v)) * r) for v in sys.argv[5:7]]; y[f0:f1] *= np.cos(np.linspace(0, np.pi / 2, f1 - f0))[:, None] ** 2; y[f1:] = 0
new = x[:N - D].copy(); s, e = max(0, int((A - .03) * r)), max(1, int((A - .006) * r)); new[:s] = 0; new[s:e] *= np.linspace(0, 1, e - s)[:, None]; y[D:] += new
wavfile.write('/tmp/ls.wav', r, y); U = float([l for l in subprocess.run(['ffmpeg', '-hide_banner', '-i', '/tmp/ls.wav', '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('\n') if 'I:' in l][-1].split()[1])
y *= 10 ** ((GOAL - U) / 20); print('peak', round(float(np.abs(y).max()), 2)); y = np.where(np.abs(y) > .85, np.sign(y) * (.85 + .13 * np.tanh((np.abs(y) - .85) / .13)), y); wavfile.write('/tmp/ls.wav', r, (y * 32767).astype(np.int16))
print('loudness was', U, 'LOOPS', [round(L / r, 5), round((L + D) / r, 5)]); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/ls.wav', '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', '44100', dst], check=True)
