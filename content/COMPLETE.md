# Completeness pass ("I should never need Google or an AI for this topic")
The student said: "make sure everything is detailed and also there is summary like everything, so that I need not google stuff or ask AI."
The chapters you get are already checked and correct. Your job is to find what is MISSING or too thin, add it, and add summaries and a dictionary.
FIRST copy each chapter file you were given to content/before_complete/<id>.json (mkdir -p; never overwrite an existing copy). A checker compares later.

For each chapter:
1. Read content/CHAPTERS.md, the notes for the topic in content/<subject>.json, the topic's lines in content/SYLLABUS.md and its past questions. Then read the chapter as a weak student who knows nothing beyond it. List every place they would stop and search: a term, abbreviation or symbol not explained; a rule with no reason; a step skipped; a question type asked in past papers (idea/solution in the notes) that the chapter never teaches; a named algorithm, theorem or standard fact of this topic that GATE can ask and the chapter omits; a prerequisite assumed.
2. Fix each one in the chapter: explanation, small diagram, or worked example. Insert at the right place, do not append a heap at the end. Low-priority chapters should reach about 900-1300 words, medium 1300-2000, high 1800-3000, but ONLY with useful content. No filler, no repetition, nothing outside the syllabus unless marked as background needed to understand it.
3. Add a section {"t":"h","text":"How to solve exam questions on this topic"} if the chapter has no equivalent: the question types seen in the past papers of this topic, and for each the shortest safe steps, and when the short way fails.
4. Before "Check yourself" (or at the end if there is none) put exactly one block {"t":"summary","items":["..."]}: 6-12 short complete sentences that hold the whole chapter: definitions, key formulas with symbols, the method, the main trap. Someone who reads only this the night before must get the topic. Every item must be explained in the chapter.
Keep correct existing text. Never present a made-up example as a past GATE question.

Dictionary: write content/glossary/<your part>.json = [{"term":"TLB","full":"Translation lookaside buffer","meaning":"one or two plain sentences a beginner understands","topic":"os-paging"}]. "full" only for abbreviations. Include every technical term, abbreviation and symbol used in your chapters (usually 8-20 per topic). "topic" is the id of the chapter that explains it best. One entry per term.

Accuracy: every new number, trace, table and diagram is computed by script (Node.js; gcc for C). Every new factual claim is looked up in a textbook, RFC or university source if there is the slightest doubt; leave out what you cannot confirm. If you find an error in old text, fix it in chapter and notes.
Save after each chapter; a usage limit may stop you. Do not rerun old generator scripts. Run node check-chapter.js on every file: no ERROR, no warn.
Log: "research_notes/GATE 2027 CS complete guide/complete_<your part>.md": per chapter, what was added and the source or script that confirms it.
Return a short summary: chapters done, main additions, words before -> after, anything unconfirmed.
