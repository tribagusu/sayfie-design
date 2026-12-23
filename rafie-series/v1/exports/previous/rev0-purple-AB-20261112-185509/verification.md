Verification record for the Rafie series v1 pack: what was actually checked, what failed along the way, and what was not checked.

Related: [[design-notes]]. Date of checks: 2026-11-12. Machine: Apple M1, headless Google Chrome, Apple SceneKit/Metal.

## Real checks performed

| Check | Method | Result |
|---|---|---|
| Frame dimensions | `sips -g pixelWidth -g pixelHeight` after the final clean re-export | `opening-frame.png` 1080 x 1920, `you-decide-frame.png` 1080 x 1920, `components-board.png` 3480 x 3620. Pass |
| Clean rebuild | Deleted scratch, ran `cutout.sh` then `export.sh --scene` from nothing | Compiled, rendered and exported without errors. Pass |
| Fonts loaded | Chrome `document.fonts` in audit mode (`index.html?export=...&audit=1`, read with `--dump-dom`) | Bricolage Grotesque and Plus Jakarta Sans both `loaded`, `fonts.check` true for weights 800 and 700. No remote requests. Pass. Files: `checks/audit-*.json` |
| Safe area | Audit script measures every `data-essential` element in the frames | 0 elements outside x 72 to 920, y 200 to 1600 in both frames. Pass |
| Clipping and overflow | Audit script: element scroll width vs client width, subtitle lines, frame scroll size | No clipped text, no overflow, no frame scroll overflow. Pass |
| Subtitle line limit | Audit counts lines in `[data-lines]` | 2 lines, limit 2. Pass |
| Smallest text | Audit takes the minimum computed font size of story text (board annotations excluded) | Frames: 34 px. Board: 29.92 px (the "THINKS" tag, 30 px x scale .88 rounded by design, board only). Pass for frames |
| Phone scale | Frames downsampled to 360 x 640 (`checks/phone/`) and looked at | Day chip, location chip, subtitle, YOU DECIDE, both A/B cards all readable at 360 px wide. Option sub lines are small but legible. Pass |
| Contrast | WCAG ratios computed in Python, `checks/contrast.txt` | Lowest text pair 5.6:1, subtitle 17.6:1. Pass |
| Dashes | Searched `index.html`, scripts for U+2013 and U+2014 | None. Notes and this file were written without them. Pass |
| Image inspection | Opened every exported PNG and the plates, plus zoomed edge crops of the cutout | See self-audit below |
| Component states | Visual check of the board | Day chip (4), location chip (3), header (open, closed), cards (open, chosen, not chosen), thought, subtitle (1 and 2 lines), answer card (hidden, revealed), result tag, comment card, continuation (2). All present |
| Placeholder rules | Read board text | Comment card shows "Example comment / placeholder", no username, votes or percentages. A/B use Option A and Option B only. No script lines. No airline marks |

## Composition self-audit (issues found and fixed)

1. First composite: a large foreground suitcase covered Fie's cheek. Fixed by moving and shrinking the carousel suitcases to the frame edges.
2. Second camera plate for the choice frame showed a flat teal pillar block behind Fie. Dropped that camera. The choice frame now reuses the main plate, shifted up.
3. Hanging sign sat half behind Fie's hair. Moved and scaled in 3D so it is fully visible, up and right on his gaze line. In the choice frame the plate was shifted so it is mostly visible.
4. Foreground suitcase was a muddy tan with a black handle blob. Recoloured to teal and slimmed the handle.
5. Cutout edge: first matte had stair-step edges and a fuzzy hood. Added matte smoothing. Remaining: hood edge is soft.
6. Components board was cut off (content taller than the board). Re-laid out in 3 columns and sized to content, 3480 x 3620, verified no overflow.
7. Thought bubble tail dots were missing, then rendered as snowflakes with a dotted border. Fixed with solid borders.
8. YOU DECIDE helper line wrapped to two lines. Shortened to one line.
9. Small text on lab-only flags was under 32 px. Raised to 32 px.

## Failures and open problems (not fixed)

- **Fie is a flat generated cutout, not a 3D render.** Structural, see design-notes biggest risk.
- The hood edge on the right is soft and shows a faint pale smear in the opening frame.
- Cutout upscaled about 2.3x from its source, so face detail is soft.
- Depth blur is a uniform post blur, not true depth of field. SceneKit's depth of field was not used.
- The ceiling and upper third of the opening frame are a heavy blue. It reads moody but is the least interesting area.
- The lower part of the opening frame (below the subtitle) is plain dark carousel. It sits in the 320 px reserve and is expected to be covered by platform UI.
- The sign has no words, so the airport reads through pictograms only.
- A scratch file (`portrait-crop.png`) was written to `/tmp` once by mistake early in the job, outside the allowed folder, and was deleted right away. Nothing else was written outside `design/rafie-series/v1`.

## Not checked

- Safari, Firefox or any other browser. Chrome only.
- A real phone or the Instagram and Reels UI overlay. The safe area is the brief's recommendation, not measured against a live app.
- Screen reader or full accessibility audit. Contrast and size only.
- Founder review. Everything here is unapproved.
- `pen` CLI: only its help text was read (needs login, which is not allowed). Not used for any output.

## Commands exercised

```
zsh src/tools/cutout.sh
zsh src/scene/render.sh            (also --draft during iteration)
zsh src/tools/export.sh --scene
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --window-size=W,H --virtual-time-budget=8000 --dump-dom "file://.../index.html?export=<opening|decide|components>&audit=1"
sips -g pixelWidth -g pixelHeight <png>
sips -z 640 360 <png> --out checks/phone/<name>-360x640.png
```
