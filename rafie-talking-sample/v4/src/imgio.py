"""Minimal PNG IO through ffmpeg (no PIL in this environment)."""
import subprocess, json, numpy as np
def size(path):
    out = subprocess.run(["ffprobe","-v","error","-select_streams","v:0","-show_entries","stream=width,height","-of","json",path],capture_output=True,text=True,check=True).stdout
    s = json.loads(out)["streams"][0]; return s["width"], s["height"]
def read(path, alpha=False):
    w,h = size(path); fmt = "rgba" if alpha else "rgb24"; c = 4 if alpha else 3
    raw = subprocess.run(["ffmpeg","-v","error","-i",path,"-f","rawvideo","-pix_fmt",fmt,"-"],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.uint8).reshape(h,w,c).copy()
def write(path, arr):
    arr = np.ascontiguousarray(np.clip(arr,0,255).astype(np.uint8)); h,w,c = arr.shape
    fmt = {3:"rgb24",4:"rgba"}[c]
    subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt",fmt,"-s",f"{w}x{h}","-i","-","-frames:v","1",
                    "-pix_fmt","rgba" if c==4 else "rgb24",path],input=arr.tobytes(),check=True)
