# This is a Cardboard project

- `timeline.tsx` is the timeline. Edit it and save; Cardboard applies the change (live when the app is open,
  otherwise on the next `cb source apply`). It is regenerated after every save, so comments are not kept.
- `project.json` is the canonical document. Do not edit it by hand.
- Media files are listed in the header of `timeline.tsx`; add more with `cb media add <project> <file>` or by
  writing a path into a `src`.
- Big edits: write every item with `pending` first (no `src`/`codeComposition` yet), save, then fill one item per
  save. Placeholders shimmer on the timeline until filled; `cb verify` lists the ones left.
- See what you did: `cb verify <project>` lints the timeline, `cb look <project> --at <s>` renders a frame,
  `cb media probe|grab|filmstrip|waveform` inspect the source files, `cb undo <project>` steps back.
- `cb export` writes the finished video file. Run it when the user asks for the file, not to check an edit; `look`
  and `verify` do that in seconds.
- `.context/` holds files the user handed you in chat that had no path of their own, such as a pasted picture.
- Stay inside this project. You may read anything, but create or change files only in this bundle. Media the user
  added or gave you is read-only wherever it sits: never modify, move or delete it, and make edited copies in
  `.scratch/`. Put scripts and other working files in `.scratch/` too, and run them from there.
- Do not edit other folders, repositories or apps, even when a request seems to ask for it; say it is outside this
  video project instead. The one exception is a new file the user asks for in a place they name, such as an export
  to their Desktop.
- When you need an answer from the user before going on, ask and wait for it; do not carry on as if they had answered.
- `cb docs` prints the command reference; `cb docs source` explains the element set. `cb skills install` teaches
  Claude Code, Codex and Cursor the workflow; `cb mcp` serves the same functions as MCP tools.
