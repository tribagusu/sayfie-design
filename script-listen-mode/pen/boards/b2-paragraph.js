const b=board("07-paragraph-board",7300,"Paragraph breaks: one newline vs a blank line","Spacing A (lineSpacing 6, paragraphSpacing 16) in all three. The stored text is never changed; only how an empty line is drawn. Script mode shown; Listen draws the same.");
const r=row(b,"Columns");
col(r,"One newline (recommended)","Paragraphs separated by a single newline: one clear 16 pt break. This is what the sample script uses everywhere else in this design.",SC["02-script"],{pick:true});
col(r,"Blank line as typed","Two newlines draw an empty 27.7 pt line plus two paragraph gaps: about 60 pt, which reads as two blank lines. This is the look that was too wide.",SC["07e-blank-line-as-typed"]);
col(r,"Blank line drawn short (recommended)","When the user types or pastes a blank line, the empty paragraph is drawn 8 pt tall with no paragraph gap of its own: about 24 pt, one clear break, a little more than a single newline.",SC["07f-blank-line-drawn-short"],{pick:true});
Update(b,{placeholder:false});
