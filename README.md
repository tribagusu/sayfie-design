Sayfie's product and marketing design: pen.dev files, specs, mockup sources and their PNG exports.

# Sayfie design

One folder per design topic (`script-listen-mode/`, `music-pane/`, `design-system/`, ...). A topic usually has:

- `spec.md`: the decisions, the sizes in points, the tokens and the open questions. Start here.
- `<topic>.pen` or an HTML source in `src/` or `mockup/`.
- `exports/`: the PNGs the founder reviews.

## Working in pen.dev

- `design-system/sayfie-app.pen` is the source of truth for components and tokens. Work on a copy in your topic's folder, never on it directly, unless the change is to the design system itself.
- Use the pen CLI 0.3.26 or later: older versions cannot open the 2.28 file format.
- Commit the `.pen` and its exports together, so the PNGs always match the file.

## What is not in this repo

Audio, video and 3D scenes (`.wav`, `.pcm`, `.mp4`, `.mov`, `.scn`), `node_modules`, build output and Pen's `backup/` stay on the Mac mini (see `.gitignore`). Credentials never go here.
