# Loops one part of a song: plays from the start, and at the second downbeat goes back to the first one. For songs where only a stretch is wanted.
# python3 sculpt/loop_section.py song.wav assets/quiz.mp3 7.615 46.396   -> prints [loop from, loop to] for LOOPS in src/audio.js
import sys, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfiltfilt
src, dst, A, D = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]); GOAL = -14.6
r, x = wavfile.read(src); x = x.astype(np.float32) / 32768; m = x.mean(1)
e = np.abs(sosfiltfilt(butter(4, [40, 130], 'band', fs=r, output='sos'), m)); e = np.convolve(e, np.ones(int(.006 * r)) / int(.006 * r), 'same')
# settle the length on the kick drums of the two bars either side of the cut
p = e[int((A - .1) * r):int((A + 3.65) * r)]; k = int(.03 * r); b = int(round((A - .1 + D) * r)); q = e[b - k:b + len(p) + k]
c = np.array([np.corrcoef(p[::8], q[i:i + len(p)][::8])[0, 1] for i in range(0, 2 * k, 4)]); D = (b - k + int(np.argmax(c)) * 4) / r - (A - .1)
# the kick itself: where the low end jumps nearest the grid
w = e[int((A - .09) * r):int((A + .09) * r)]; hit = A - .09 + int(np.argmax(np.convolve(np.diff(w), np.ones(200), 'same'))) / r
a, b = int((hit - .012) * r), int(round((hit - .012) * r)) + int(round(D * r)); f, tail, keep = int(.010 * r), int(.09 * r), int(.25 * r)
y = np.concatenate([x[:b], np.zeros((keep + int(.4 * r), 2), np.float32)]); n = len(y) - b; new = x[a:a + n].copy(); new[:f] *= np.sin(np.linspace(0, np.pi / 2, f))[:, None]
old = x[b:b + tail].copy(); old *= np.cos(np.linspace(0, np.pi / 2, tail))[:, None] ** 2; y[b:] += new; y[b:b + tail] += old
wavfile.write('/tmp/ls.wav', r, y); L = float([l for l in subprocess.run(['ffmpeg', '-hide_banner', '-i', '/tmp/ls.wav', '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('\n') if 'I:' in l][-1].split()[1])
y *= 10 ** ((GOAL - L) / 20); y = np.where(np.abs(y) > .85, np.sign(y) * (.85 + .13 * np.tanh((np.abs(y) - .85) / .13)), y); wavfile.write('/tmp/ls.wav', r, (y * 32767).astype(np.int16))
print('kick', round(hit, 4), 'length', round(D, 5), 'match', round(float(c.max()), 3), 'loudness was', L, 'LOOPS', [round((a + keep) / r, 5), round((b + keep) / r, 5)])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/ls.wav', '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', '44100', dst], check=True)
