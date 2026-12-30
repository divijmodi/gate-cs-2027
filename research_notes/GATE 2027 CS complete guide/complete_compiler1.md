# Compiler Design, first half: chapters and dictionary
Five chapters were written new with the points of COMPLETE.md built in (exam method section, one summary block, dictionary). So there is no older version to compare.
- compiler-lexical: phases, front/back end, symbol table, tokens, DFA, longest match, token counting, error phases. Checked by script: a small C tokenizer, a longest-match lexer, a DFA run (c1.js).
- compiler-ll: ambiguity, recursive descent, left recursion (direct and indirect), left factoring, FIRST/FOLLOW, table, stack run, LL(1) test. Checked by script: every set, table and run; the grammars before and after each repair give the same strings up to length 7 or 8 (c2.js, lib.js).
- compiler-lr: handles, items, closure, GOTO, LR(0)/SLR/CLR/LALR, merging, conflicts, precedence. Checked by script: automata, tables, runs, conflict counts, class of every named grammar (c3.js, lib.js).
- compiler-sdt: attributes, S- and L-attributed, dependency graph, evaluation during parsing, actions, left recursion with an inherited attribute, binary values, AST. Values and printed output checked by script (c4.js); the classification examples by hand.
- compiler-runtime: memory layout, activation tree, record, allocation, access links, display, scoping, parameter passing. Checked by simulation (c5.js, rt.js).
- Dictionary: 100 terms in content/glossary/compiler1.json.
General theory statements (for example LR(1) = deterministic context-free languages, yacc defaults, operator precedence relations, display) come from standard textbook knowledge and were not looked up line by line.
