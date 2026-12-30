# Verification: Compiler Design, second half (compiler-icg, compiler-local-opt, compiler-constprop, compiler-dataflow)

No wrong answer or false formula was found in the old notes. The changes add missing facts, make answers readable without the options, and add three past questions.

## Changes (before -> after)
- "Intermediate forms: syntax tree, DAG, postfix, three-address code (3AC)." -> "Intermediate forms: syntax tree, DAG, postfix, three-address code (3AC), control flow graph. The symbol table is NOT an intermediate form of the program. It is a table of facts about names."
- "x[i] = y needs two triples, because it has three operands." -> "x[i] = y needs two triples, because it has three operands (x, i, y) and one triple holds only two."
- "answer: "D (7 and 6)"" -> ""D (7 basic blocks, largest has 6 instructions)""
- "officialKey: "6"" -> ""6 to 6""
- "priorityWhy: "Named in the syllabus. A direct 2-mark question on redundant expressions came in 2026 Set 1."" -> ""Named in the syllabus. A direct 2-mark question on common subexpressions came in 2021 Set 2 and in 2026 Set 1.""
- "steps: ["Walk backwards from the point along every path.","On each path you must meet the same expression before you meet an assignment to one of its operands.","If one path fails, it is not redundant."]" -> "["Walk backwards from the point along every path.","On each path you must meet the same expression before you meet an assignment to one of its operands.","In x = x + y walk backwards: you meet the write to x first, so x + y is not available after it.","A path that reaches the start of the program without meeting the expression fails.","If one path fails, it is not redundant."]"
- "answer: "D"" -> ""D (B4: {g*k}, B5: { })""
- "idea: "Match the phase with what belongs to it. Phases: lexical analyser, syntax analyser, intermediate code generator, code optimiser. Items: token, parse tree, abstract syntax tree, constant folding."" -> ""Match the phase with what belongs to it. Phases: lexical analyser, syntax analyser, intermediate code generator, code optimiser. Items: token, parse tree, abstract syntax tree, constant folding. A: lexical–folding, syntax–abstract tree, intermediate–parse tree, optimiser–token. B: lexical–token, syntax–parse tree, intermediate–abstract tree, optimiser–folding. C: lexical–token, syntax–abstract tree, intermediate–parse tree, optimiser–folding. D: lexical–folding, syntax–parse tree, intermediate–token, optimiser–abstract tree.""
- "answer: "B"" -> ""B (lexical–token, syntax–parse tree, intermediate–abstract syntax tree, optimiser–constant folding)""
- "Within a block, if S2 follows S1 then OUT(S1) = IN(S2)." -> "Within a block, if S2 follows S1 then OUT(S1) = IN(S2). For one statement: IN(S) = USE(S) ∪ (OUT(S) − DEF(S))."
- "Very busy (anticipated) expressions: backward, intersection." -> "Very busy (anticipated) expressions: on every path from here the expression is computed before an operand changes. Backward, intersection."
- "answer: "A"" -> ""A (B1{a,b,c,e,f}, B2{d,e}, B3{b,c,e,f}, B4∅)""
- "answer: "B"" -> ""B (register assignment to variables)""
- compiler-icg formula: added the backpatching rules for if, if-else and while; the "when" of the 1-D address now defines base and low.
- compiler-local-opt mustKnow: added array and pointer stores, and regrouping of sums (needed for 2021 Set 2 Q.30).
- compiler-constprop mustKnow: added that input values are NAC.
- compiler-dataflow formula: added very busy expressions.
- New past questions, all from the 2021 Set 2 paper: Q.13 (compiler-icg, key D), Q.30 (compiler-local-opt, key D), Q.38 (compiler-dataflow, key A).
- sources: added the 2021 Set 2 mirror copy.

## Checked
- 8 old questions + 3 new ones were solved again; all agree with the official keys. Scripts gave: 2024 Set 1 Q.39 = 7 blocks, largest 6; 2025 Set 1 Q.52 = 6 blocks; live sets of 2023 Q.37 and 2026 Set 2 Q.45; available expressions of 2026 Set 1 Q.42; 303 additions and 2 dereferences for 2021 Set 2 Q.30.
- Keys: the 2024 final keys (both sets) and the 2021 key were read on the rendered pages. The keys of 2023, 2025 and 2026 were read from the extracted text of the official PDFs, where the rows are aligned.
- Figures of 2023 Q.37, 2026 Set 1 Q.42 and 2026 Set 2 Q.45 were read on the rendered pages and match the notes.
- 2023 Q.60 is a syntax-directed translation question, not one of these topics.
- Script tests on thousands of random flow graphs: liveness equations = path definition; available expression equations = backward walk on every path; constant propagation never claims a wrong constant.
- Address formulas tested on all elements of small arrays with different lower bounds. Backpatching rules for ||, &&, !, if, if-else, while: about 74,000 runs of random programs compared with direct execution.

## Sources and limits
- Constant propagation forward, monotone, not distributive: Wisconsin CS704 dataflow notes, Rochester slides. GEN/KILL problems distributive: Wisconsin CS704, CMU 15-411 slides.
- The 2021 paper was read in the mirror copy, not in the 10 MB official file. The key is official.
- Not found on an opened page: that an array store kills DAG nodes, and the exact backpatching rules per production. The first follows from i = j being possible; the second was tested by script.
