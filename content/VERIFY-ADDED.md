# Checking newly added text (someone else added it; assume there are errors)
The older text was already checked. Text added since then was not. `node added.js <topic-id>` lists every new or changed block (index and content).
For each chapter given to you:
1. Judge every new sentence true or false. Look up anything doubtful or absolute in a textbook, RFC or university source.
2. Redo every new example, check question, table and trace from the problem text alone by Node.js script (gcc for C; Python is not installed), before reading the answer.
3. Render every new or changed diagram and look at it; its data must match the text and caption.
4. Read the whole chapter once in order: new text must not contradict or repeat old text or the notes in content/<subject>.json, terms must be defined before use, and each "How to solve exam questions" step must be safe (look for a counterexample). If old blocks were removed or changed, make sure nothing correct was lost.
5. The one "summary" block: every item true with its conditions and explained in the chapter, and together they cover the topic.
6. Dictionary content/glossary/<part>.json: every meaning correct, simple and pointing to the right topic.
7. No example is presented as a real GATE question. No sentence copied from a source.
8. Does anything still force the student to search elsewhere? Add it briefly if so.
Fix problems directly, save after each chapter, then run node check-chapter.js on each file (no ERROR, no warn). Never rerun old generator scripts. Other agents share the folder: edit only your chapters and glossary, and change a notes file only for a real error, with a small script that re-reads it first. Scripts go in a new scratchpad subfolder add_<part>.
Log: "research_notes/GATE 2027 CS complete guide/verify_added_<part>.md", before -> after with reasons. Return a short summary: chapters checked, substantive errors fixed, anything unconfirmed.
