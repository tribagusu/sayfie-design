# wave.py - the Chillhop block's waveform for the mockups, computed from the real song (design/music/library/01-chill-lofi.wav).
# Peaks: mono, max |sample| per 50 ms window (20 points per second), scaled so the song's loudest point is 1, rounded to 2 decimals.
# Run: python3 design/music-pane/mockup/wave.py   (writes assets/waves/chillhop.json)
import array, json, os, subprocess, sys
here = os.path.dirname(os.path.abspath(__file__))
src = os.path.expanduser('~/biz/sayfie/design/music/library/01-chill-lofi.wav')
RATE, PPS = 44100, 20
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(RATE), '-f', 's16le', '-'], capture_output=True, check=True).stdout
a = array.array('h'); a.frombytes(raw)
if sys.byteorder == 'big': a.byteswap()
win = RATE // PPS
peaks = [max(abs(min(a[i:i + win])), abs(max(a[i:i + win]))) for i in range(0, len(a) - win + 1, win)]
top = max(peaks) or 1
out = {'source': '01-chill-lofi.wav', 'pointsPerSecond': PPS, 'seconds': len(a) / RATE, 'peaks': [round(p / top, 2) for p in peaks]}
json.dump(out, open(os.path.join(here, 'assets/waves/chillhop.json'), 'w'))
print(len(peaks), 'points', round(out['seconds'], 2), 's; mean', round(sum(out['peaks']) / len(peaks), 2), 'min', min(out['peaks']))
