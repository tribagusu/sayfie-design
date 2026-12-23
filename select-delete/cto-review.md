Gilfoyle's review of the select-and-delete design (Projects and Takes, the floating primaries): what I accept, my calls on the designers' open questions, and the one point that goes back to the founder.

# CTO review: select and delete

Approved by the founder on 2026-10-18 ("ok"), with the revision below and the sample made once. Reviewed 2026-10-18. Inputs: [[brief]], [[ux]] (ux-designer), [[spec]] (ui-designer), `select-delete.pen`, `exports/00` to `10b`. Nothing in `repo/` changed; the ui-designer checked the other `.pen` files hash the same before and after.

## Revision of 2026-10-18 (the founder's four changes)

After seeing the first exports the founder asked for four changes, now drawn (`spec.md` and `ux.md` carry revision notes):

1. **Select and Cancel are plain saffron text**, no face. The founder accepts the risk of "Select" under "Script" on Takes; the grey face is the fallback if the walk shows wrong taps.
2. **The count is `camText2`** ("Tap to select", "2 selected").
3. **"+ New script" and Record are the same size:** 52 tall, Jakarta Bold 17, padding 20, radius 8, widths by label (161 and 129); the lists' bottom inset is 72 on both pages.
4. **The sample is made on first launch** as the first project, "My First Video", and "Try the sample script" leaves the app. Projects opens on that one card. The empty page shows only after every project is deleted: "No projects yet" / "Tap New script to write or paste what you want to say." with the floating "+ New script". This settles the 09a question below; 09a-alt is withdrawn.

My calls on what the revision opened:

- **The Select row shows from two cards up** (`ux.md`): with one card there is nothing to choose between, and on the first launch "Select" would sit beside the one saffron action a new user should see.
- **The first launch opens on Projects** with the sample's card, as the founder put it ("the sample as the first project"); slice 12's onboarding (ONB-1) decides where its last button goes, and its label, then.
- **Made once**, a flag set only after the save works; a phone that already has scripts never gets it. Whether a deleted sample comes back is the founder's question, open (my recommendation: never).

## Verdict

**Approve as drawn, with 09a-alt for the empty Projects page** (the founder's call, below). Both designers drew the nine decisions faithfully; every new pair passes AA except a pressed destructive button (3.15, momentary, already built that way) and the system's own red in the dialog (4.20, Apple's).

## What I accept

- **The floating primaries:** "+ New script" 137 x 44 and Record 131 x 52, saffron, radius 8 (not a capsule: record 0063 keeps round shapes for discs and dots), at the right margin 8 above the safe area. The list gets a bottom inset (64 on Projects, 72 on Takes) so the last card scrolls clear. At AX sizes the primary docks full width, as today's Takes dock does.
- **The Select row as the cards' section header** in the plain List, so it pins under the bar with no code of ours; 44 tall, opaque black.
- **Select on the small grey face**, not bare saffron text: on Takes, a saffron "Select" pinned under the bar's saffron "Script" reads as one word twice (ux.md 0.2).
- **Select mode:** the circle takes the "..." slot so nothing moves; a picked card gets the check **and** a 2 pt accent ring (two signals at arm's length, and a shape, not only a colour); the floating primary hides and a full-width Delete docks in its place, red outline and text, disabled at 45 percent with nothing picked; on Takes, Listen and Script dim and stop responding, Back still works.
- **The unfinished take card can be picked**; while its Keep runs it shows a spinner and cannot be.

## My calls on the open questions

| Question | Call | Why |
|---|---|---|
| Record floating or docked (ux.md 0.1) | **Floating, as the founder decided** | The cost ux.md names is real but small: the "..." of the card under the button needs a short scroll, and the bottom inset frees the last card. Projects and Takes then behave alike. The walk on the XR after the build judges it; the docked fallback is one view, the AX layout already has it |
| The Projects message | **Names "their scripts" first** | The script is the one thing the learner wrote and cannot record again; today's single message names it first too. It adds two words to the founder's example, it changes nothing in the rule |
| The mixed Takes dialog | **"Delete 3 items?"** | The number matches "3 selected"; "items" is what Photos says for a mixed pick |
| The favourites sentence | **In** | "1 of the takes is a favorite." is the one warning that stops a slip on a take the learner starred |
| One write, and "Couldn't delete" | **Yes, both, and the single deletes take the same words** | A bulk delete that half succeeds leaves a list nobody can reason about; "Couldn't save" was the wrong word for a delete anyway |
| The hairline when pinned | **Keep the bar's own line, none under the row** | One hairline under the row means turning the bar's shadow off on two pages, a per-page bar appearance; record 0063 deleted exactly that (`DarkNavigationBar`) because iOS 18 lost it after a pop. The row's opaque black separates it enough |
| Ring plus check | **Both** | Above |

## For the founder

- **The empty Projects page: 09a-alt (recommended) or 09a.** Decision 2 put "+ New script" floating at the bottom right. On the empty page there is no list to float over, and the first launch is where "Try the sample script" must be the saffron primary (one saffron primary per screen, record 0063). 09a-alt keeps today's docked pair (the sample saffron, New script grey); 09a floats the pill and drops the sample to a grey button high on the screen. Both designers recommend 09a-alt; so do I.

## Risks

- **The "..." under the floating button** mid-list, above.
- **Tests that move:** `ProjectsFlowTests` and `TakesFlowTests` lose their swipe-to-delete steps; `DeviceChecks` that swipe; the Record button's query on Takes.

## How the build splits (after approval, each concept through Step 1)

1. The floating primaries and the bottom inset (Projects and Takes), the swipe actions removed, `SAYFIE.md` SCR-3 rewritten.
2. The Select row and Select mode as one component, on Projects.
3. The summed confirmation and the one-write delete (the copy rules in `SayfieCore`), on Projects.
4. The same on Takes, with the Split take card and the unfinished card.

One record for the round, tests first, built right after theme round 5 (the founder's decision 9).
