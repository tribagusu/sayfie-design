# Sayfie pop: motion spec (round 3c)

For later implementation. No code here, only values. Replaces `round-3b/sayfie-r3b-motion-pop.md`.

## Where it is used
1. In the app, at the moment a user is offered to share a take (the share card or sheet appears).
2. In Sayfie's own marketing videos (ads, social posts, the App Store preview).

**Never on a user's exported video.** Exported user videos never carry the app's name or logo, on any plan (product rule SHR-3).
It plays once per appearance. Never loops, never repeats on scroll, never plays on the app icon.

## Pop (enter)
| | Value |
|---|---|
| Scale | 0% -> 108% -> 100% |
| Phase 1 | 0-280 ms, scale 0 -> 1.08, cubic-bezier(0.22, 1.0, 0.36, 1.0) |
| Phase 2 | 280-480 ms, scale 1.08 -> 1.00, cubic-bezier(0.45, 0.0, 0.55, 1.0) |
| Opacity | 0 -> 1 over the first 120 ms of each layer, linear |
| Origin | the centre of the tile |
| Layer stagger | tile 0 ms, mouth +40 ms, eyes and tongue +80 ms (same curves; they echo the icon's depth order) |
| Total | 560 ms |
| Spring equivalent (in app) | SwiftUI `.spring(response: 0.42, dampingFraction: 0.63)`; Compose `spring(dampingRatio = 0.63f, stiffness = 224f)`. Both overshoot about 8%. |

The symbol is the round-3 contained symbol. The tilt never animates; only scale and opacity change.
In a marketing video at 30 fps the pop is 17 frames (34 at 60 fps).

## Reduced motion (iOS Reduce Motion, Android "Remove animations", prefers-reduced-motion)
No scale, no stagger. Opacity 0 -> 1 over 200 ms, cubic-bezier(0.0, 0.0, 0.58, 1.0).

## Don't
- Put the pop, the symbol, the wordmark or the name on a user's exported video, as an intro, outro, watermark or end card.
- Overshoot past 110%, bounce more than once, loop, or wobble.
- Rotate or re-tilt the face during the motion.
- Scale about any point other than the tile's centre.
