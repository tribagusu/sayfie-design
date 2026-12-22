# WCAG 2.x contrast of the confirm panel's pairs, on the composited colours. Tokens from sayfie-app/Sayfie/Assets.xcassets; the method is design/onboarding/mockup/contrast.py's.
# Run: python3 -I design/confirm-panel/mockup/contrast.py        (table)
#      python3 -I design/confirm-panel/mockup/contrast.py --json (for the board)
# needs 0 = information only: WCAG asks nothing of the pair (the words identify the control), measured so nobody has to guess.
import json, sys
def hx(h): h=h.lstrip('#'); return [int(h[i:i+2],16)/255 for i in (0,2,4)]
def over(fg,a,bg): return [f*a+b*(1-a) for f,b in zip(fg,bg)]
def lum(c):
    l=[x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*l[0]+0.7152*l[1]+0.0722*l[2]
def cr(a,b):
    la,lb=sorted([lum(a),lum(b)],reverse=True); return (la+0.05)/(lb+0.05)
W=hx('FFFFFF'); K=hx('000000'); camBg=hx('1A1A1A'); acc=hx('F0B449'); accHC=hx('FFC766'); ink=hx('2E2008'); rec=hx('E1573A')
t2=lambda bg: over(W,0.79,bg)
ctlOnBg=over(W,0.18,camBg)            # camControl face on the panel
scrimK=over(K,0.55,K)                  # the backdrop over the black page
scrimCard=over(K,0.55,camBg)           # the backdrop over a card
rows=[
 ("camText on camBg","the panel title",W,camBg,4.5),
 ("camText2 on camBg","the panel message",t2(camBg),camBg,4.5),
 ("rec on camBg","Delete's words and trash glyph (destructive)",rec,camBg,4.5),
 ("rec outline vs camBg (non-text)","Delete's 1 pt outline, the button's edge",rec,camBg,3.0),
 ("camText on camControl over camBg","Cancel's words (secondary)",W,ctlOnBg,4.5),
 ("camControl face vs camBg (non-text)","Cancel's face; the words identify it",ctlOnBg,camBg,0),
 ("rec at 70% on camBg","Delete pressed (pressedOpacity 0.7), transient",over(rec,0.7,camBg),camBg,0),
 ("white on rec (rejected)","a filled red Delete with white words",W,rec,4.5),
 ("accentInk on rec (rejected)","a filled red Delete with ink words",ink,rec,4.5),
 ("accent on camBg","the Record panel's Cancel (SheetBar)",acc,camBg,4.5),
 ("Increase Contrast accent on camBg","the Record panel's Cancel, Increase Contrast",accHC,camBg,4.5),
 ("camText on camControl over camBg","Record rows' titles",W,ctlOnBg,4.5),
 ("camText2 on camControl over camBg","Record rows' details",t2(ctlOnBg),ctlOnBg,4.5),
 ("accentInk on accent (non-text)","Full take's glyph in its disc",ink,acc,3.0),
 ("camBg panel vs the dimmed page (non-text)","the panel's top edge over the scrim on black",camBg,scrimK,0),
 ("camBg panel vs a dimmed card (non-text)","the panel's top edge over the scrim on a card",camBg,scrimCard,0),
 ("camLine hairline vs a dimmed card (non-text)","the panel's 1 pt top hairline over the scrim on a card",over(W,0.16,camBg),scrimCard,0),
]
out=[dict(pair=n,where=w,ratio=round(cr(a,b),2),needs=need,passes=cr(a,b)>=need) for n,w,a,b,need in rows]
if '--json' in sys.argv: print(json.dumps(out))
else:
    for r in out: print(f"{r['ratio']:6.2f}  needs {r['needs'] or 'info':<4} {'ok  ' if r['passes'] else 'FAIL'} {r['pair']} ({r['where']})")
