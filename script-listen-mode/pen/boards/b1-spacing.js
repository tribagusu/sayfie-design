const b=board("07-spacing-board",6200,"Line spacing: today, A and B","Same text, same 402 pt screen, Listen playing on the 4th sentence. Font .reading (Plus Jakarta Sans 400, 22 pt; natural line 27.7 pt). One newline is one paragraph. The block height is the whole script laid out at 362 pt wide (the text column).");
const r=row(b,"Columns");
col(r,"Today (Listen as built)","Each sentence its own block, padding 8, lineSpacing 8. 23 lines, 1014 pt tall. Paragraphs are lost; every sentence looks like a paragraph.",SC["07a-spacing-today"]);
col(r,"A: lineSpacing 6, paragraph 16 (recommended)","22 lines, 806 pt tall (-21%). Paragraphs read as one clear break. The highlight (28 pt) still has 6 pt air to the next line.",SC["07b-spacing-A"],{pick:true});
col(r,"B: lineSpacing 4, paragraph 12","22 lines, 746 pt tall (-26%). Denser; the highlight nearly touches the line below, and paragraph breaks get weaker at a glance.",SC["07c-spacing-B"]);
Update(b,{placeholder:false});
