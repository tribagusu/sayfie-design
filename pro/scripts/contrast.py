# WCAG 2.x contrast of slice 12a's pairs, on the composited colours (the tokens of sayfie-app/Sayfie/Assets.xcassets).
# Run: python3 -I design/pro/scripts/contrast.py
def hx(h): h=h.lstrip('#'); return [int(h[i:i+2],16)/255 for i in (0,2,4)]
def over(fg,a,bg): return [f*a+b*(1-a) for f,b in zip(fg,bg)]
def lum(c):
    l=[x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*l[0]+0.7152*l[1]+0.0722*l[2]
def cr(a,b):
    la,lb=sorted([lum(a),lum(b)],reverse=True); return (la+0.05)/(lb+0.05)
W=hx('FFFFFF'); K=hx('000000'); camBg=hx('1A1A1A'); acc=hx('F0B449'); accHC=hx('FFC766'); ink=hx('2E2008'); mint=hx('43A213')
ctlOnBg=over(W,0.18,camBg); ctlOnBlack=over(W,0.18,K); t2=lambda bg: over(W,0.79,bg)
sys2C=hx('2C2C2E')
pic=over(K,0.6,W)  # the camera's worst case: a white wall under Darkness 60%
thin=over(hx('2B2B2B'),0.70,pic)
rows=[
 ("camText on camBg (titles, sheet words)",W,camBg,4.5),
 ("camText2 on camBg (bodies, lines)",t2(camBg),camBg,4.5),
 ("camText2 on black (Settings footer, foot)",t2(K),K,4.5),
 ("camText on camControl over camBg (notice titles, tiles)",W,ctlOnBg,4.5),
 ("camText2 on camControl over camBg (notice messages)",t2(ctlOnBg),ctlOnBg,4.5),
 ("camText2 on camControl over black (Settings restore line)",t2(ctlOnBlack),ctlOnBlack,4.5),
 ("accent on camBg (Redeem, Restore, Open, Get Pro text, outlined tag letters)",acc,camBg,4.5),
 ("accent on black (the gear, Back)",acc,K,3.0),
 ("accentInk on accent (primary buttons, filled tag)",ink,acc,4.5),
 ("outlined tag outline vs a camControl tile over camBg (non-text)",acc,ctlOnBg,3.0),
 ("outlined tag, Increase Contrast: accent HC on camBg",accHC,camBg,4.5),
 ("mint disc vs camBg (non-text)",mint,camBg,3.0),
 ("accentInk check on the mint disc (non-text)",ink,mint,3.0),
 ("accent clock on camControl over camBg (non-text)",acc,ctlOnBg,3.0),
 ("Get Pro (accent) on the camera notice, white wall worst case",acc,thin,4.5),
 ("white words on the camera notice, white wall worst case",W,thin,4.5),
 ("accent Get Pro on the system Form row (#2C2C2E)",acc,sys2C,4.5),
]
for n,a,b,need in rows: print(f"{cr(a,b):5.2f}  needs {need}  {n}")
