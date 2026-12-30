# Detailed chapters
The student wants to READ and understand: detailed explanations, diagrams, worked examples. They did not qualify GATE CS 2026 and may not know the basics.
One file per topic id of content/<subject>.json: content/chapters/<topic-id>.json = {"id":"<topic-id>","blocks":[...]}

How to teach each topic
- Start from the problem the idea solves, in everyday words. Then how it works step by step, then the exam-level detail. Define each term and abbreviation at first use.
- Simple English, short sentences, "you". A real textbook-style explanation, not a list of facts: explain WHY each rule and formula is true (short derivation or intuition).
- Cover everything in the topic's syllabus, mustKnow, formulas, shortcuts and traps, so the chapter can be read alone. Length: high priority 1200-2200 words, medium 800-1400, low 300-700. No filler.
- Diagrams: high 3+, medium 2+, low 1+. Each shows something the text needs (a state machine, trace, timeline, layout). Explain the diagram in the text next to it.
- Worked examples: high 3+, medium 2+, low 1+, from easy to GATE level, every step shown, numbers computed with a script. They are examples made for teaching: never present one as a past GATE question. Do not repeat the pyqs already in the notes.
- End with 3-5 "check" blocks (question + full answer).
- Write in your own words. Do not copy text or figures from any book or site. No LaTeX: use Unicode (², ≤, Σ, log₂, →, ∪).
- Accuracy rules of content/SPEC.md apply: script-check every number and trace, look up what you are not sure of, leave out what you cannot confirm. If the notes JSON looks wrong, do NOT edit it (a checker is working on it); report the problem.

Blocks (text supports **bold** and `code`)
{"t":"h","text":""}  {"t":"p","text":""}  {"t":"list","ordered":false,"items":[""]}  {"t":"note","title":"","text":""}
{"t":"formula","text":"","where":"what the symbols mean and when it is valid"}  {"t":"code","code":""}
{"t":"table","head":[""],"rows":[[""]]}   (4-5 columns at most, or very short cells)
{"t":"example","title":"","problem":"","steps":[""],"answer":""}  {"t":"check","q":"","a":""}
Diagrams, all need "caption". "hl":true highlights an item. "\n" in a label breaks the line. Keep labels short.
{"t":"graph","nodes":[{"id":"a","label":"A","x":0,"y":0,"shape":"circle|box","double":true,"start":true,"hl":false}],"edges":[{"from":"a","to":"b","label":"","dir":true,"curve":0,"dash":false,"hl":false}]}
   x,y are grid positions (fractions allowed); double = accepting state, start = start arrow; dir:false = undirected; curve 0.3 bends an edge (use on both of a pair a->b, b->a; and where a straight edge would cross a node); from = to draws a loop above the node. Loops sit ABOVE nodes, so send long back-edges BELOW: a right-to-left edge with curve -0.4 passes below, a left-to-right edge with curve 0.4 passes below (opposite signs pass above). Optional gapX (120), gapY (95).
{"t":"tree","root":{"label":"8","shape":"circle|box","hl":false,"edge":"label on edge to parent","children":[{...},null]}}   null = missing left/right child
{"t":"gantt","unit":"ms","bars":[{"row":"CPU","label":"P1","from":0,"to":4}]}   (also pipelines and timelines)
{"t":"cells","tight":false,"rows":[{"label":"a","cells":[{"v":"5","w":1,"top":"0","hl":false}]}]}   arrays, bit fields, packet headers, memory maps, stacks (tight:true stacks rows); w = relative width; top = index above the cell
{"t":"seq","actors":["Client","Server"],"msgs":[{"from":"Client","to":"Server","label":"SYN","lost":false}]}   from = to writes a note on that line
{"t":"svg","svg":"<svg viewBox='0 0 600 300' width='600' height='300'>...</svg>"}   only when nothing above fits (logic circuits, curves). Use classes, no colours or fonts: nd (node box), hl (highlighted box), ed (line), eh (highlighted line), da (dashed), bk (background patch), ah (solid fill); <text> with class el (small) or th (on hl). Text must not overlap lines; keep 12px clear.
Run: node check-chapter.js content/chapters/<id>.json   (fix every ERROR; also see how wide it says diagrams are). Do not edit draw.js or check-chapter.js.
