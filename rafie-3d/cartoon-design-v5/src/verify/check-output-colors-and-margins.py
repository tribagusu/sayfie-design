import subprocess, sys, colorsys, json, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
def raw(path, w, h, fmt):
    return subprocess.run(['ffmpeg','-loglevel','error','-i',path,'-vf',f'scale={w}:{h}','-f','rawvideo','-pix_fmt',fmt,'-'],capture_output=True).stdout
# purple check on sheet + hero + capoff (hue 255-335 deg, sat>0.2, val>0.15)
for p,(w,h) in {'character-sheet.png':(640,360),'hero.png':(400,500),'optional-cap-off-study.png':(350,350)}.items():
    d=raw(p,w,h,'rgb24'); n=len(d)//3; purple=0
    for i in range(n):
        r,g,b=d[3*i]/255,d[3*i+1]/255,d[3*i+2]/255
        hh,s,v=colorsys.rgb_to_hsv(r,g,b)
        if 255<=hh*360<=335 and s>0.2 and v>0.15: purple+=1
    print(f'{p}: purple-hue pixels {purple}/{n} ({100*purple/n:.3f}%)')
# background samples on sheet
d=raw('character-sheet.png',2560,1440,'rgb24')
for (x,y) in [(20,20),(1280,60),(20,700),(1280,1000),(20,1420),(2540,1420),(2540,20)]:
    i=(y*2560+x)*3; print('sheet bg',(x,y),'#%02X%02X%02X'%tuple(d[i:i+3]))
# hero transparent bbox & edge clearance
w,h=1600,2000
d=raw('hero-transparent.png',w,h,'rgba')
minx,miny,maxx,maxy=w,h,-1,-1
for y in range(0,h):
    row=d[y*w*4:(y+1)*w*4]
    for x in range(0,w):
        if row[4*x+3]>250:
            if x<minx:minx=x
            if x>maxx:maxx=x
            if y<miny:miny=y
            if y>maxy:maxy=y
print('hero opaque-pixel bbox',minx,miny,maxx,maxy,'margins L/T/R/B:',minx,miny,w-1-maxx,h-1-maxy)
