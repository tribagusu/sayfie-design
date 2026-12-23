# WCAG 2.x contrast of slice 12b's pairs (ux.md 11.4 plus the ones this design adds), on the composited colours.
# Tokens from sayfie-app/Sayfie/Assets.xcassets; the method is design/pro/scripts/contrast.py's.
# Run: python3 -I design/storage-privacy/mockup/contrast.py        (table)
#      python3 -I design/storage-privacy/mockup/contrast.py --json (for the board)
import json, sys
def hx(h): h=h.lstrip('#'); return [int(h[i:i+2],16)/255 for i in (0,2,4)]
def over(fg,a,bg): return [f*a+b*(1-a) for f,b in zip(fg,bg)]
def lum(c):
    l=[x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*l[0]+0.7152*l[1]+0.0722*l[2]
def cr(a,b):
    la,lb=sorted([lum(a),lum(b)],reverse=True); return (la+0.05)/(lb+0.05)
W=hx('FFFFFF'); K=hx('000000'); camBg=hx('1A1A1A'); acc=hx('F0B449'); accHC=hx('FFC766'); rec=hx('E1573A'); ink=hx('2E2008')
ctlOnBlack=over(W,0.18,K); ctlOnBg=over(W,0.18,camBg)
t2=lambda bg: over(W,0.79,bg); t3=lambda bg: over(W,0.45,bg); line=lambda bg: over(W,0.16,bg)
sysGrey=hx('2C2C2E')
rows=[
 ("camText on camBg","titles, sizes, the promise, fact titles",W,camBg,4.5),
 ("camText2 on camBg","bodies, values, row lines 2 and 3, the breakdown counts",t2(camBg),camBg,4.5),
 ("camText2 on black","headers and footers on the page, the Select count",t2(K),K,4.5),
 ("camText2 on camControl over black","the backup line",t2(ctlOnBlack),ctlOnBlack,4.5),
 ("camText on camControl over black","the failed notice's title",W,ctlOnBlack,4.5),
 ("accent on camBg","action rows, the policy row, the triangle, the star",acc,camBg,4.5),
 ("accent on camControl over black","the failed notice's glyph and its Retry",acc,ctlOnBlack,4.5),
 ("accent on black","Back, Select, Cancel, the gear",acc,K,4.5),
 ("camText on camControl over camBg","Continue (secondary small) on a session card",W,ctlOnBg,4.5),
 ("rec on camBg","Delete (destructive small) on a session card",rec,camBg,4.5),
 ("rec on black","the Delete dock",rec,K,4.5),
 ("camText2 ring on camBg (non-text)","the empty selection mark",t2(camBg),camBg,3.0),
 ("accent ring vs camBg (non-text)","the picked card's ring and disc",acc,camBg,3.0),
 ("accentInk check on accent (non-text)","the picked mark's check",ink,acc,3.0),
 ("accent on the system dialog grey #2C2C2E","the action sheet's Cancel",acc,sysGrey,4.5),
 ("Increase Contrast accent on camBg","accent's high-contrast value",accHC,camBg,4.5),
 ("Increase Contrast accent on camControl over black","the failed notice's glyph and Retry, Increase Contrast",accHC,ctlOnBlack,4.5),
 ("accent on camControl over camBg","a selected or pressed card's star",acc,ctlOnBg,4.5),
 ("camText3 on camBg","not used for any text here",t3(camBg),camBg,4.5),
 ("camText3 on black","not used for any text here",t3(K),K,4.5),
]
out=[dict(pair=n,where=w,ratio=round(cr(a,b),2),needs=need,passes=cr(a,b)>=need) for n,w,a,b,need in rows]
if '--json' in sys.argv: print(json.dumps(out))
else:
    for r in out: print(f"{r['ratio']:6.2f}  needs {r['needs']:<4} {'ok  ' if r['passes'] else 'FAIL'} {r['pair']} ({r['where']})")
