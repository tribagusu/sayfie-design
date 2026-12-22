Design spec for Listen's voice setup (ONB-5, LIS-1, LIS-5): the voice notice line, the Voice picker sheet and the voice guide sheet, built from system SwiftUI components only.

# Listen voice setup - spec for engineers

Related: [[SAYFIE]] (ONB-5, LIS-1, LIS-5), [[brand]], `sayfie-app/Sayfie/Listen/ListenView.swift`, `SpeechPrimerView.swift`, `RecordingSettingsSheet.swift`.

## Files

| What | Path |
|---|---|
| Design file | `design/listen-voice/listen-voice.pen` |
| Listen with the notice line | `exports/listen-notice.png` |
| Picker, both voices basic, Female chosen | `exports/voice-picker-basic.png` |
| Picker, Ava downloaded, Tom not yet | `exports/voice-picker-ava-ready.png` |
| Picker, dark mode of the first state | `exports/voice-picker-basic-dark.png` |
| Guide, both voices missing (what fits on screen) | `exports/voice-guide-missing.png` |
| Guide, both voices missing (the whole scroll length) | `exports/voice-guide-missing-full.png` |
| Guide, only Tom missing (extra, not in the brief) | `exports/voice-guide-tom-missing.png` |
| Guide, both voices ready | `exports/voice-guide-ready.png` |

### How to read the mockups

- They are drawn at 393 x 852 pt (iPhone 15/16) in **iOS 18 chrome**, because the deployment target is iOS 18.0 and the XR is the walk device. On iOS 26 and later the same code gets Liquid Glass (toolbar buttons in glass, inset sheets with larger corners). That restyling is free and must not be fought with custom chrome.
- pen.dev has no SF Pro and no SF Symbols. **Inter stands in for SF Pro**, and lucide or Material icons stand in for SF Symbols. Build with the system font and the SF Symbol names given below, not with what the PNG shows. Line breaks in the PNGs are Inter's, so SF will break lines in slightly different places.
- Nothing here uses the Warm brand theme (saffron, Bricolage, Jakarta). Production Listen is system-styled, and these screens follow it: system text styles, semantic colors, the default accent (system blue, since `AccentColor` has no components).

---

## Tokens

All tokens are system semantics. The hex values are only what the mockup uses to imitate them.

### Colors

| Role | SwiftUI | Light (mock) | Dark (mock) |
|---|---|---|---|
| Screen background | default (`systemBackground`) | #FFFFFF | #000000 |
| Sheet background, grouped | `Form` default (`systemGroupedBackground`, elevated in a sheet) | #F2F2F7 | #1C1C1E |
| Form cell | `Form` default (`secondarySystemGroupedBackground`) | #FFFFFF | #2C2C2E |
| Primary text | `.primary` | #000000 | #FFFFFF |
| Secondary text | `.secondary` | #3C3C43 at 60% | #EBEBF5 at 60% |
| Chevron, grabber | system | #3C3C43 at 30% | #EBEBF5 at 30% |
| Separator | `Divider()` | #3C3C43 at 29% | #545458 at 60% |
| Accent, links, buttons | `.tint` (system blue) | #007AFF | #0A84FF |
| Downloaded | `Color.green` | #34C759 | #30D158 |
| Enhanced badge fill | `Color.green.opacity(0.18)` | #34C759 at 18% | #30D158 at 28% (`0.28` in dark) |
| Basic badge fill | `.fill.tertiary` | #767680 at 12% | #767680 at 24% |
| Voice status card | `Color(.secondarySystemBackground)` | #F2F2F7 | #1C1C1E (elevated: #2C2C2E) |
| Dock | `.bar` (as built) | about #F7F7F7 | about #161616 |
| Notice line | `.thinMaterial` | about #EEEEF1 over white | about #232325 over black |

### Text styles (default Dynamic Type size)

| Use | Style | Size / leading |
|---|---|---|
| Sentences (as built) | `.title2`, `lineSpacing(6)` | 22 / 28 |
| Guide title | `.title2.bold()` (same as the primers) | 22 / 28 bold |
| Row labels, step text, guide message, nav title | `.body`, `.headline` for the nav title and voice names | 17 / 22 |
| Picker row subtitle | `.subheadline` | 15 / 20 |
| Notice line, footers, status words, Wi-Fi note, step numbers | `.footnote` | 13 / 18 |
| Quality badge | `.caption.weight(.semibold)` | 12 / 16 |

### SF Symbols

| Where | Symbol |
|---|---|
| Toolbar Voice button | `person.wave.2` |
| Guide header, voices missing | `speaker.wave.2.fill`, 44 pt, `.tint` |
| Guide header, ready | `checkmark.circle.fill`, 44 pt, `.green` |
| Voice status, downloaded | `checkmark.circle.fill`, `.title3`, `.green` |
| Voice status, not yet | `arrow.down.circle`, `.title3`, `.secondary` |
| Picker guide row | `arrow.down.circle` (tint, via `Label`) |
| Chosen voice | `checkmark`, `.tint`, semibold (same as the microphone rows in `RecordingSettingsSheet`) |
| Wi-Fi note | `wifi` |

### Spacing

Standard system spacing everywhere. Values drawn: notice line 16 horizontal / 11 vertical; guide content 20 horizontal, 30 top, 20 between blocks; voice status rows 14 / 10; step rows 12 apart, number circle 24 pt; guide button bar 20 horizontal, 12 top, buttons 4 apart.

---

## 1. Listen: Voice button and notice line (`listen-notice`)

### Voice button

```swift
.toolbar {
    ToolbarItem(placement: .topBarTrailing) {
        Button("Voice", systemImage: "person.wave.2") { ... }
    }
}
```

- Tapping it **pauses** Listen (the picker plays a sample, which would talk over the script), then presents the Voice picker.
- Label "Voice" (icon only on screen, the title is the accessibility label). Hint: "Choose who reads your script."

### Notice line

A quiet one-line reminder **below the dock**, inside the existing `VStack`: `ScrollView`, `notices`, `dock`, then the notice. The paused note and the "Now say it in your own voice." block keep their place above the dock, so the reading area and the transport row never move because of the voice notice.

Layout sketch (structure, not final code):

```swift
HStack(alignment: .firstTextBaseline, spacing: 10) {
    Text("Samantha reads until you download Ava.")
        .foregroundStyle(.secondary)
        .frame(maxWidth: .infinity, alignment: .leading)
    Button("How to get Ava") { isShowingGuide = true }
        .fontWeight(.semibold)
}
.font(.footnote)
.padding(.horizontal, 16)
.padding(.vertical, 11)
.background(.thinMaterial)          // extends into the bottom safe area by default
.overlay(alignment: .top) { Divider() }
```

- No icon, no close button, no card. It must read as a footnote, not a banner.
- The `.bar` dock keeps its own background; a `Divider()` separates dock and notice, since `.bar` and `.thinMaterial` look almost alike over white.

**When it shows.** The notice is about **the voice that is reading now**:

| Chosen voice | Its natural voice | "Keep the basic voice" chosen | Notice |
|---|---|---|---|
| Female | Ava missing | no | "Samantha reads until you download Ava." + "How to get Ava" |
| Male | Tom missing | no | "Aaron reads until you download Tom." + "How to get Tom" |
| either | downloaded | - | hidden, even if the other voice is missing (the picker still offers it) |
| either | missing | yes | hidden |

- Build the strings from `ListenVoice.basic` and `.natural`. If `VoiceChoice.pick` falls back to a voice that is neither (no Samantha or Aaron on the phone), use the picked voice's own `name`: "<name> reads until you download Ava."
- When the natural voice arrives (`AVSpeechSynthesizer.availableVoicesDidChangeNotification`, and a re-check when `scenePhase` returns to `.active`), the notice disappears (opacity transition, none with Reduce Motion) and VoiceOver hears an announcement: "Ava is ready."
- The voice switches for the **next** sentence that is queued, never mid-sentence.

**Dynamic Type.** The text wraps freely. At accessibility sizes (`dynamicTypeSize.isAccessibilitySize`) the button goes under the text, leading-aligned (`AnyLayout` of `HStack` / `VStack`, or `ViewThatFits`).

**Accessibility.** Text is plain static text. Button label "How to get Ava", hint "Shows how to download Ava in Settings." Order: after the dock controls.

---

## 2. Voice picker sheet (`voice-picker-*`)

### Presentation

```swift
.sheet(isPresented: $isShowingVoices) {
    VoicePickerSheet()
        .presentationDetents([.medium, .large], selection: $detent)
}
```

Two detents give the drag indicator automatically. Start at `.medium`.

### Structure

The same shape as `RecordingSettingsSheet`: `NavigationStack` > `Form`, inline title, system grouped background.

- Navigation title **"Voice"**, `.navigationBarTitleDisplayMode(.inline)`.
- `ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } }`.
- **Section 1**, no header, two rows, footer `Text("Choosing a voice plays a short sample.")`.
- **Section 2**, only while at least one natural voice is missing: a `NavigationLink` with `Label(<title>, systemImage: "arrow.down.circle")`. The system adds the chevron.

### Voice row

Each row is a `Button` (the whole row is the hit area):

```swift
HStack(spacing: 12) {
    VStack(alignment: .leading, spacing: 3) {
        HStack(spacing: 8) {
            Text("Female").foregroundStyle(.primary)
            QualityBadge(quality)               // "Basic" / "Enhanced" / "Premium"
        }
        Text(subtitle).font(.subheadline).foregroundStyle(.secondary)
    }
    Spacer(minLength: 8)
    if isChosen {
        Image(systemName: "checkmark").fontWeight(.semibold).foregroundStyle(.tint)
    }
}
```

**Quality badge.** `Text` in `.caption.weight(.semibold)`, `.padding(.horizontal, 7).padding(.vertical, 2)`, in a `Capsule()`:

| Quality | Text color | Fill |
|---|---|---|
| Basic | `.secondary` | `.fill.tertiary` |
| Enhanced, Premium | `.primary` | `Color.green.opacity(0.18)` (0.28 in dark) |

The text stays `.primary` on the green fill on purpose: green text on a pale green capsule fails contrast at 12 pt. The quality comes from the voice `VoiceChoice.pick` returns, so a Premium download shows "Premium".

**Copy.**

| Row state | Subtitle |
|---|---|
| Natural voice installed | "Ava, American English" / "Tom, American English" |
| Natural voice missing | "Samantha reads until you download Ava." / "Aaron reads until you download Tom." |

| Missing | Section 2 link title |
|---|---|
| Ava and Tom | "How to get Ava and Tom" |
| only Ava | "How to get Ava" |
| only Tom | "How to get Tom" |
| none | section hidden |

### Behaviour

- **Choosing a row:** set `settings.listenVoice`, stop any sample that is playing, and speak one sample sentence in that voice at the current Listen speed: "Hi. I will read your script with you, one sentence at a time." Tapping the chosen row again replays the sample.
- **Done, swipe down, or leaving:** stop the sample at once. Listen stays paused; the user presses Play.
- **The guide link** pushes the guide content (section 3: status, Wi-Fi note, steps, no buttons) inside the picker's `NavigationStack`, inline title "Get the natural voices", and sets `detent = .large` so the steps fit.
- The sheet listens for voice changes too: when Ava arrives while it is open, her row flips to Enhanced with "Ava, American English", and the link title shortens or the section disappears.

### States drawn

- (a) `voice-picker-basic`: both Basic, Female chosen, link "How to get Ava and Tom".
- (b) `voice-picker-ava-ready`: Female Enhanced (Ava), Male Basic, Female chosen, link "How to get Tom".
- (c) `voice-picker-basic-dark`: (a) in dark mode. No custom dark colors except the badge's green opacity; everything else is the system's.

### Accessibility

- Each row: `.accessibilityElement(children: .combine)`, label "Female, Basic. Samantha reads until you download Ava.", trait `.isSelected` on the chosen row, hint "Plays a sample." The checkmark is decorative (`.accessibilityHidden(true)`), since the trait carries it.
- The footer is read after the rows, as the system does.

### Dynamic Type

Rows grow. At accessibility sizes the badge moves under the label (`ViewThatFits`). At large sizes the medium detent will not hold everything; the `Form` scrolls and the user can drag to `.large`.

---

## 3. Voice guide sheet (`voice-guide-*`)

### Presentation

```swift
.sheet(isPresented: $isShowingGuide) {
    VoiceGuideSheet()
        .presentationDetents([.large])
        .presentationDragIndicator(.visible)
}
```

**Opens:**
- by itself on the first Listen visit when Ava or Tom is missing, once per install (a persisted "guide shown" flag, as the prototype's `voiceGuideShownAt`);
- from the notice line's "How to get Ava" button.

The picker does not present this sheet; it pushes the same content (section 2).

### Structure

The family of `SpeechPrimerView` / `PhotosPrimerView` (leading-aligned `VStack`, `.title2.bold()` title, `.borderedProminent` main button, plain second button), with a `ScrollView` because the steps are long, and the buttons pinned:

```swift
ScrollView {
    VStack(alignment: .leading, spacing: 20) {
        header            // icon, title, message
        voices            // status card, then the Wi-Fi note
        steps             // only while something is missing
    }
    .padding(.horizontal, 20)
    .padding(.top, 30)
    .padding(.bottom, 24)
}
.safeAreaInset(edge: .bottom) {
    VStack(spacing: 4) { buttons }
        .padding(.horizontal, 20)
        .padding(.top, 12)
        .background(.bar)
}
```

- **Header:** `Image(systemName:)` at 44 pt; `Text(title).font(.title2.bold())`; `Text(message)` in `.body`, `.primary`. 8 pt between title and message, 16 pt under the icon.
- **Voice status card:** `VStack(spacing: 0)` on `Color(.secondarySystemBackground)` in a `RoundedRectangle(cornerRadius: 12)`. One row per voice: status symbol, then name (`.headline`) over "Female voice, American English" / "Male voice, American English" (`.footnote`, `.secondary`), then the status word on the trailing side ("Downloaded" or "Not yet", `.footnote`, `.secondary`). `Divider()` between the rows, inset 50 pt from the leading edge. Status is said in words as well as in the symbol's color.
- **Wi-Fi note** (only while something is missing): directly under the card, 10 pt gap, `Label { Text(note) } icon: { Image(systemName: "wifi") }`, `.footnote`, `.secondary`, inset 14 pt to line up with the card's text.
- **Steps** (only while something is missing): `VStack(alignment: .leading, spacing: 12)`. Each step is `HStack(alignment: .firstTextBaseline, spacing: 12)`: the number in `.footnote.bold()`, white, in a 24 pt `Circle()` filled with `.tint`; then the step in `.body`. The names of things on the Settings screens are **bold** (Markdown in the localized string), so the user can match them on the Settings screens.
- **Buttons:** `Button("Got it")` with `.buttonStyle(.borderedProminent)`, `.controlSize(.large)`, label stretched to full width; `Button("Keep the basic voice")` plain (default style), full width. Ready state: only `Button("Start listening")`, prominent. The bar's `.background(.bar)` and top divider show only while the content scrolls under it; with short content (ready state) it sits on the plain background.

### Copy

| State | Icon | Title | Message |
|---|---|---|---|
| Both missing | `speaker.wave.2.fill`, tint | Get two natural voices | The voices on this iPhone sound robotic. Apple has two natural ones, Ava and Tom. They are free, and you download them once. |
| Only Tom missing | `speaker.wave.2.fill`, tint | Get Tom too | Tom is not on this iPhone yet, so the male voice still sounds robotic. |
| Only Ava missing | `speaker.wave.2.fill`, tint | Get Ava too | Ava is not on this iPhone yet, so the female voice still sounds robotic. |
| Both ready | `checkmark.circle.fill`, green | Ava and Tom are ready | Listen now reads with a natural voice. Switch between Ava and Tom with the voice button at the top. |

**Steps, both missing** (bold shown as `**`):

1. Open the **Settings** app.
2. Tap **Accessibility**.
3. Tap **Spoken Content**.
4. Tap **Voices**, then **English**.
5. In the **English (US)** section, find **Ava** and download **Ava (Enhanced)**.
6. Do the same for **Tom**.
7. Come back to Sayfie. It switches to the new voice by itself.

**Steps, one missing:** steps 1 to 4 as above; step 5 names the missing voice ("find **Tom** and download **Tom (Enhanced)**"); no "Do the same" step; the last step is "Come back to Sayfie. It switches to the new voice by itself."

**Wi-Fi note:** both missing: "The voices are free from Apple. They are large downloads, so use Wi-Fi." One missing: "The voice is free from Apple. It is a large download, so use Wi-Fi."

Keep every step string in one place (one type in `SayfieCore`), so the iOS 26 check (open question 2) changes one file.

### Behaviour

- The sheet **follows the downloads live**: it re-reads the installed voices on `availableVoicesDidChangeNotification` and when the app comes back to `.active`. If the user comes back from Settings with both voices, the same sheet turns into the ready state in place (crossfade; none with Reduce Motion) and VoiceOver hears "Ava and Tom are ready."
- **Got it** and a swipe down: dismiss. The notice line stays while the reading voice is basic.
- **Keep the basic voice:** persist the choice, dismiss, hide the notice line. The guide stays reachable from the picker's link row.
- **Start listening:** dismiss and start playing from the current sentence.

### States drawn

- `voice-guide-missing`: both missing, as it fits the screen (step 7 sits under the button bar until the user scrolls).
- `voice-guide-missing-full`: the same content at full scroll length, for review.
- `voice-guide-tom-missing`: only Tom missing (extra).
- `voice-guide-ready`: both downloaded.

### Accessibility

- Header: the icon is decorative (`.accessibilityHidden(true)`); the title has `.accessibilityAddTraits(.isHeader)`.
- Each status row: `.accessibilityElement(children: .combine)`, label "Ava, female voice, American English. Downloaded." (or "Not yet").
- Each step: `.accessibilityElement(children: .combine)`, label "Step 1. Open the Settings app."
- Buttons: "Got it" hint "Closes this guide. Sayfie switches when the voice is downloaded."; "Keep the basic voice" hint "Hides the voice notice on Listen."; "Start listening" hint "Plays your script with the new voice."
- All text uses text styles, so it follows Dynamic Type. At accessibility sizes the content simply scrolls longer; the button bar stays pinned.

---

## Responsive behaviour

- iPhone portrait, like the rest of Listen. On a small phone (iPhone SE, 375 x 667) the notice wraps to two lines, the picker's medium detent may need a short scroll, and the guide scrolls further; no layout changes beyond what Dynamic Type already does.
- Light and dark come from the system colors. The only hand-picked values are the badge's green opacity (0.18 light, 0.28 dark).
- Increase Contrast and Bold Text: nothing custom to adjust; the system colors and text styles handle both.

## Design decisions to review

1. The notice sits **below** the dock, as briefed, so the paused note and the end-of-script block keep the slot above it and nothing near the transport row moves.
2. The **Wi-Fi note is above the steps**, not after them as briefed: after the steps it falls below the fold on a 393 x 852 phone, and it matters before the user starts downloading.
3. Quality badges keep `.primary` text on a green fill instead of green text, for contrast.
4. The picker pushes the guide (and grows to `.large`) instead of stacking a second sheet on top.
5. The notice speaks only about the voice that is reading now; the other voice is offered only in the picker.

## Open questions

1. Does "Keep the basic voice" hide the notice for good, or should it come back (for example on the next script)? The design assumes for good, with the picker's link row as the way back.
2. The Settings path in the steps matches iOS 18. Hole L5 (`docs/reviews/prototype-holes.md`) says it was never checked on a current iOS; I believe iOS 26 may have renamed Spoken Content (low confidence). Check on a phone with iOS 26 before the copy is final.
3. Should "Start listening" start playback, or only close the sheet? The design starts playback.
4. Should the guide open by itself on the first visit when only one voice is missing (for example Ava already on the phone from another app)? The design says yes, once per install.
