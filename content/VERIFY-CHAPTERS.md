# Checking chapters (someone else wrote them; assume there are errors)
Read content/CHAPTERS.md first. The checked notes are content/<subject>.json; the corrections made there are in "research_notes/GATE 2027 CS complete guide/verify_<subject>.md". Chapters may have been written from the older notes, so make sure every correction is reflected.
For each chapter given to you:
1. Read every sentence and judge it true or false. Look up anything absolute or doubtful in a textbook/RFC/university source.
2. Redo every worked example and "check" from the problem text alone, by Node.js script (gcc for C), before reading the answer. Recompute every table and trace.
3. Every diagram: check its data (edges, weights, states, times, cell values, highlights) against the text and by script; the caption must describe what is drawn.
4. No contradiction with the checked notes. If the notes are the wrong side, fix the notes too and log it.
5. A weak student can follow it: terms defined at first use, no missing step, the reason for each rule is given. No worked example is presented as a real GATE question. Nothing reads as copied from a source.
Fix problems directly in the chapter JSON; delete what cannot be confirmed. Run node check-chapter.js on each file afterwards.
Write research_notes/GATE 2027 CS complete guide/verify_chapters_<your part>.md with before -> after and reasons. Scripts stay in the scratchpad, in a NEW subfolder named chk_<your part> (other agents share the scratchpad; never overwrite their files).
Return a short summary: chapters checked, substantive errors fixed, anything still unconfirmed.
