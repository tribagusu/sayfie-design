# Runs Stable Audio 3's sa3_mlx.main() but saves the song scaled down to a -1 dBFS peak instead of hard-clipping it at full scale (the clipping is the crackle).
import sys, wave
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path.home() / "biz/sayfie/tools/stable-audio-3/optimized/mlx/scripts"))
import sa3_mlx

def save_wav(path, audio, sample_rate=sa3_mlx.SAMPLE_RATE):
    if not np.isfinite(audio).all():
        raise RuntimeError("audio contains non-finite samples")
    peak = float(np.abs(audio).max())
    audio = audio * (10 ** (-1 / 20) / peak)
    print(f"raw peak {peak:.3f}, scaled by {10 ** (-1 / 20) / peak:.3f}")
    pcm = np.round(audio * 32767.0).astype(np.int16).T
    with wave.open(path, "wb") as w:
        w.setnchannels(audio.shape[0]); w.setsampwidth(2); w.setframerate(sample_rate)
        w.writeframes(pcm.tobytes())

sa3_mlx.save_wav = save_wav
sa3_mlx.main()
