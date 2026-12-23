# Sayfie brand files

The final Sayfie logo, app icon and motion spec. Everything here is hand-built vector artwork; the letters in the wordmark are outlined.

## Status

Sayfie is the product name, decided on 2026-10-02 (`docs/SAYFIE.md`, section 5.7). The primary domain is `sayfie.app`.

The trademark check has not been done yet. It starts with IP Australia, then extends through the Madrid Protocol. Nothing is registered.

## Files

| Path | Use it for |
|---|---|
| `icon/sayfie.icon/` | The iOS app icon. An Icon Composer document: a saffron background with Icon Composer's automatic gradient, two groups of layers, default, dark and tinted appearances. Open it in Icon Composer or add it to the Xcode project. |
| `icon/sayfie-icon-default.svg` | The app icon as flat artwork, for Android, the web and print. No effects. |
| `icon/sayfie-icon-dark.svg` | Flat app icon, dark appearance. |
| `icon/sayfie-icon-tinted.svg` | Flat app icon, tinted appearance (white face on black; the system applies the tint). |
| `icon/layers/sayfie-icon-<appearance>-layer-<n>-<name>.svg` | The app icon's layers for each appearance (0 background, 1 eyes, 2 mouth, 3 tongue), for tools that do not read the `.icon` document. |
| `icon/previews/sayfie-icon-preview-<rendition>-512.png` | Previews rendered by Icon Composer: default, dark, tinted light, tinted dark. For review only; never ship a preview as the icon. |
| `favicon/sayfie-favicon-16-default.svg` | Favicon and anything from 16 to 23 px. A small-size master with its own, smaller face. |
| `favicon/sayfie-favicon-16-dark.svg` | Favicon, dark appearance. |
| `favicon/sayfie-favicon-16-tinted.svg` | Favicon, tinted appearance. |
| `symbol/sayfie-symbol.svg` | The symbol: the face on the tilted sticker tile, in colour. |
| `symbol/sayfie-symbol-ink.svg` | The symbol in one colour, ink. |
| `symbol/sayfie-symbol-white.svg` | The symbol in one colour, white. |
| `wordmark/sayfie-wordmark-ink.svg` | The wordmark `sayfie`, ink. |
| `wordmark/sayfie-wordmark-white.svg` | The wordmark, white. |
| `lockup/sayfie-lockup-horizontal-light.svg` | Symbol left, wordmark right. For light backgrounds. Transparent. |
| `lockup/sayfie-lockup-horizontal-saffron.svg` | Horizontal lockup for saffron backgrounds (one colour, ink). Transparent. |
| `lockup/sayfie-lockup-horizontal-dark.svg` | Horizontal lockup for dark backgrounds and over the camera (colour symbol, white wordmark). Transparent. |
| `lockup/sayfie-lockup-horizontal-mono-ink-on-white.svg` | Horizontal lockup, one colour, with its white background. |
| `lockup/sayfie-lockup-horizontal-mono-white-on-ink.svg` | Horizontal lockup, one colour, with its ink background. |
| `lockup/sayfie-lockup-horizontal-mono-ink-on-saffron.svg` | Horizontal lockup, one colour, with its saffron background. |
| `lockup/sayfie-lockup-stacked-light.svg` | Symbol above, wordmark below. For light backgrounds. Transparent. |
| `lockup/sayfie-lockup-stacked-saffron.svg` | Stacked lockup for saffron backgrounds. Transparent. |
| `lockup/sayfie-lockup-stacked-dark.svg` | Stacked lockup for dark backgrounds and over the camera. Transparent. |
| `lockup/sayfie-lockup-stacked-mono-ink-on-white.svg` | Stacked lockup, one colour, with its white background. |
| `lockup/sayfie-lockup-stacked-mono-white-on-ink.svg` | Stacked lockup, one colour, with its ink background. |
| `lockup/sayfie-lockup-stacked-mono-ink-on-saffron.svg` | Stacked lockup, one colour, with its saffron background. |
| `motion/sayfie-motion-pop.md` | The "pop" motion spec. |

## Colours

| Name | Value |
|---|---|
| Saffron | `#f0b449` |
| Ink | `#1a1300` |
| White | `#ffffff` |
| Near-black (dark mode) | `#1d1910` |

Nothing else. No red, anywhere, including the tongue. The tongue is always the background colour of its appearance.

Allowed pairs: ink face on saffron; saffron face on near-black; white face on black (tinted); the colour lockup on light or on paper; the colour symbol with a white wordmark on dark or over the camera; one colour in ink on white, white on ink, or ink on saffron.

## Minimum sizes and clear space

| Asset | Minimum |
|---|---|
| App icon | 29 pt, at the system sizes only |
| Favicon | 16 px, using the 16 px master |
| Symbol | 24 px tile height (7 mm in print) |
| Horizontal lockup | 22 px tall (6 mm) |
| Stacked lockup | 56 px tall (15 mm) |

- **Clear space:** keep a margin of x on every side, where x is a quarter of the tile's height. Measure it from the outermost point of the artwork. In a lockup, x is a quarter of the height of the tile inside the lockup. Nothing enters the margin: no text, no other logo, no frame edge.
- **16 to 23 px:** always use the 16 px master in `favicon/`, never the main icon scaled down. It keeps its own, smaller face so the quote-mark eyes and the tongue still read.

## App icon depth

- The background uses Icon Composer's automatic gradient on the appearance's colour (saffron, near-black, black). iOS shows the gradient in the default appearance only; dark and tinted render as a solid fill. Nothing is baked into the artwork, and no other background shape (spotlight, pattern) is added.
- The mouth is one group up.
- The eyes and the tongue are one group further up, the front-most group. Its shadow falls on the mouth, so the tongue sits up out of the mouth and the eyes float highest.
- The glass, shadow and specular light come from Icon Composer. Never bake shadows, highlights or extrusion into the artwork.
- Nothing crosses the icon's edge; iOS clips it.
- The flat SVGs use the same face with no effects, on a solid fill.

## Don't

- Draw the eyes as dots.
- Draw the eyes as flames or drops. They are always the opening quotation mark.
- Remove the tongue.
- Recolour the face.
- Use red, anywhere.
- Add an outline.
- Put the face on a circle on its own. Platform circle crops of the whole tile are fine; a face drawn on a circle is not.
- Stretch the mark.
- Re-tilt the face. The 12° tilt is fixed.
- Put the icon or symbol on a colour other than the allowed ones.
- Let the face cross the app icon's edge.
- Bake in a shadow, highlight or 3D effect.
- Put the logo, the wordmark or the name on a user's exported video, on any plan (product rule SHR-3).
- The pop-out symbol from round 3b was dropped; do not use it.

## Motion

The pop, for the in-app share offer and Sayfie's own marketing videos: [`motion/sayfie-motion-pop.md`](motion/sayfie-motion-pop.md).

## Fonts

The wordmark is built from Bricolage Grotesque and the brand pages use Plus Jakarta Sans, both under the SIL Open Font License. The letters in the wordmark are outlined, so no font file is needed to use these files, and none is included.
