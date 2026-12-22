# WCAG 2.x contrast of the Pro plans pairs (the built pairs the tile and the new states reuse, and the ones this design adds), composited.
# Tokens from sayfie-app/Sayfie/Assets.xcassets; the method is design/pro/scripts/contrast.py's (via design/storage-privacy/mockup/contrast.py).
# Run: python3 -I design/pro-plans/mockup/contrast.py
import sys
def hx(h): h=h.lstrip('#'); return [int(h[i:i+2],16)/255 for i in (0,2,4)]
def over(fg,a,bg): return [f*a+b*(1-a) for f,b in zip(fg,bg)]
def lum(c):
    l=[x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*l[0]+0.7152*l[1]+0.0722*l[2]
def cr(a,b):
    la,lb=sorted([lum(a),lum(b)],reverse=True); return (la+0.05)/(lb+0.05)
W=hx('FFFFFF'); K=hx('000000'); camBg=hx('1A1A1A'); acc=hx('F0B449'); accHC=hx('FFC766'); ink=hx('2E2008'); mint=hx('43A213')
ctlOnBg=over(W,0.18,camBg); ctlOnBlack=over(W,0.18,K)
t2=lambda bg: over(W,0.79,bg); line=lambda bg: over(W,0.16,bg)
dim=lambda c,bg: over(c,0.45,bg)  # a view at 45% opacity over its background
rows=[
 # the tile (new)
 ("camText on camBg","tile name and price",W,camBg,4.5),
 ("camText2 on camBg","tile line 3, the selection's line, Your plan, About Pro monthly",t2(camBg),camBg,4.5),
 ("accent on camBg (non-text)","selected outline 2 pt and checkmark.circle.fill",acc,camBg,3.0),
 ("Increase Contrast accent on camBg (non-text)","selected outline and glyph, Increase Contrast",accHC,camBg,3.0),
 ("camText2 on camBg (non-text)","the empty circle of a tile not selected",t2(camBg),camBg,3.0),
 ("camLine on camBg (non-text, informative)","the 1 pt outline of a tile not selected; the circle and the words carry it",line(camBg),camBg,0),
 ("white 36% on camBg (non-text)","the 1.5 pt outline not selected, Increase Contrast",over(W,0.36,camBg),camBg,3.0),
 ("camText at 45% on camBg (disabled, informative)","a tile while purchasing or on hold; WCAG exempts disabled controls",dim(W,camBg),camBg,0),
 ("camText2 at 45% on camBg (disabled, informative)","'on hold' on the disabled tile; the notice above says it in full",dim(t2(camBg),camBg),camBg,0),
 ("camText on camControl over camBg","a pressed tile's name and price",W,ctlOnBg,4.5),
 ("camText2 on camControl over camBg","a pressed tile's line 3",t2(ctlOnBg),ctlOnBg,4.5),
 # the sheet and the Plan card (built pairs, new uses)
 ("accent on camBg","Terms of Use, Privacy Policy, Manage subscription, Switch to Pro lifetime, the trailing facts",acc,camBg,4.5),
 ("accentInk on accent","Get Pro lifetime / monthly, Stop Pro monthly, Update payment (primary)",ink,acc,4.5),
 ("camText on camControl over camBg","Later, Update payment (secondary), Stop Pro monthly on a Projects card; notice titles",W,ctlOnBg,4.5),
 ("camText2 on camControl over camBg","notice messages in the pinned area and in the Plan card",t2(ctlOnBg),ctlOnBg,4.5),
 ("accent on camControl over camBg (non-text)","the exclamationmark.circle of the payment notices",acc,ctlOnBg,3.0),
 ("camText2 on camControl over camBg (non-text)","info.circle, wifi.slash, hourglass on notices",t2(ctlOnBg),ctlOnBg,3.0),
 ("mint disc vs camBg (non-text)","Pro is on, Pro lifetime is yours, All set",mint,camBg,3.0),
 ("accentInk check on mint (non-text)","the result disc's check",ink,mint,3.0),
 ("camText2 on black","the Plan footer, the version",t2(K),K,4.5),
]
for n,w,a,b,need in rows:
    r=cr(a,b); status='info' if need==0 else ('ok  ' if r>=need else 'FAIL')
    print(f"{r:6.2f}  needs {need if need else '-':<4} {status} {n} ({w})")
