# Check of chapters, Compiler part 2
Chapters: compiler-icg, compiler-local-opt, compiler-constprop, compiler-dataflow; dictionary content/glossary/compiler2.json; notes content/compiler.json.

## How it was checked
- Own scripts (scratchpad chk_compiler2/t.js): leaders and block sizes, array addresses by walking through memory, DAG builder, liveness, available expressions, constant propagation, reaching definitions, operation counts. Every number, set and table in the examples and checks was right.
- Rewritten code (improvement chain, DAG code, SSA, finished backpatching code, 10-line loop) was run against the original. Backpatching rules, including a sequence of statements: 16,510 random programs, no difference.
- All 12 diagrams were rendered and looked at. They match the text.
- GATE 2021 Set 2 Q.13, Q.30, Q.38 were read in the official paper (pages 17, 26, 32 of Set 2) and the official key: D, D, A. Text, options and answers in the notes are right. Q.30 gives 303 and 2 by script.

## Changes (before -> after)
compiler-icg
- Backpatching table had no rule for a simple comparison or for one statement after another, though the example uses both -> two rows added (NPTEL 8_44, 8_49). N.nextlist and the empty nextlist of an assignment explained.
- Last check answer "Not from this block falling through" was unclear -> plain No, with the edge that does exist.
- 3AC table: return y added (it is in the notes). SSA: how to count names in code without branches.
compiler-local-opt
- Exam step "mark the values that never change in the loop and compute them once before it" -> only if already computed on every path before the loop. Moving a new computation out is loop-invariant code motion, not CSE, so the old step could give a wrong count.
- "B2 computes c only after z, so it kills c*d" -> wrong reason; B2 writes c and does not compute c*d again.
- DAG questions: how to count edges, and that "minimum" may need algebra (example with 3 nodes, 2 edges).
- Array note: reads can be reused when no store lies between.
compiler-constprop
- "Monotone is enough to be sure that the method stops" -> also needs the limited number of steps down (finite height).
- Loop shortcut "one that is increased in the loop is NAC" -> only if it is not set back in the same round.
compiler-dataflow
- "Smallest number of registers = most variables live at one point" -> conditions added: a result may reuse the register of a dying operand, every value is used.
- Live range caption: meaning of the numbers 0 to 6. Interference graph: why t5 is not drawn.
Dictionary
- "Short circuit evaluation" was cut off ("The second part of") -> full meaning. "Monotone" corrected as above. Added makelist / merge / backpatch, Redundant expression, Commutative, Point (program).
content/compiler.json
- The three 2021 questions now point to the official paper instead of the mirror copy. Four sources added. The "unverified" line on copy propagation, list rules and column-major was removed, because pages were found.

## Sources found
- Backpatching rules: NPTEL compilers 8_43, 8_44, 8_48, 8_49 (all rules used); University at Buffalo CSE 443 slides lec21, lec22 (||, &&, if-else, while).
- Array store kills remembered array reads: INFLIBNET e-book, DAG construction module; the CMU 15-411 slides also say that assigning to an array or pointer kills.
- Row- and column-major, copy propagation, termination (monotone and finite height): Wikipedia pages.
