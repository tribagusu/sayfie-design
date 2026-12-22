# WCAG 2.x contrast of slice 12c's pairs, on the composited colours. Tokens from sayfie-app/Sayfie/Assets.xcassets; the method is design/storage-privacy/mockup/contrast.py's.
# Run: python3 -I design/onboarding/mockup/contrast.py        (table)
#      python3 -I design/onboarding/mockup/contrast.py --json (for the board)
import json, sys
def hx(h): h=h.lstrip('#'); return [int(h[i:i+2],16)/255 for i in (0,2,4)]
def over(fg,a,bg): return [f*a+b*(1-a) for f,b in zip(fg,bg)]
def lum(c):
    l=[x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*l[0]+0.7152*l[1]+0.0722*l[2]
def cr(a,b):
    la,lb=sorted([lum(a),lum(b)],reverse=True); return (la+0.05)/(lb+0.05)
W=hx('FFFFFF'); K=hx('000000'); camBg=hx('1A1A1A'); acc=hx('F0B449'); accHC=hx('FFC766'); accD=hx('D0913A'); ink=hx('2E2008')
t2=lambda bg: over(W,0.79,bg); t3=lambda bg: over(W,0.45,bg)
sysGrey=hx('2C2C2E')
rows=[
 ("camText on black","the page titles",W,K,4.5),
 ("camText2 on black","the three lines on every page",t2(K),K,4.5),
 ("accent on black","the line glyphs",acc,K,4.5),
 ("accentInk on accent","Next, Try the sample script",ink,acc,4.5),
 ("accentInk on accentDark","the main button pressed",ink,accD,4.5),
 ("Increase Contrast accent on black","line glyphs, Increase Contrast",accHC,K,4.5),
 ("accentInk on Increase Contrast accent","the main button, Increase Contrast",ink,accHC,4.5),
 ("camText2 on camBg","Day 1 and Day 30 in drawing 3",t2(camBg),camBg,4.5),
 ("accent vs black (non-text)","the current page dot",acc,K,3.0),
 ("camText3 vs black (non-text)","the other two dots; never used for words",t3(K),K,3.0),
 ("accent on the system alert grey #2C2C2E","the alert's OK",acc,sysGrey,4.5),
 ("camText2 on black, AX5","the lines at AX5 (same pair, large text)",t2(K),K,3.0),
]
out=[dict(pair=n,where=w,ratio=round(cr(a,b),2),needs=need,passes=cr(a,b)>=need) for n,w,a,b,need in rows]
if '--json' in sys.argv: print(json.dumps(out))
else:
    for r in out: print(f"{r['ratio']:6.2f}  needs {r['needs']:<4} {'ok  ' if r['passes'] else 'FAIL'} {r['pair']} ({r['where']})")
