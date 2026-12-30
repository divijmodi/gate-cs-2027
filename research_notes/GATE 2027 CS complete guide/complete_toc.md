# TOC chapters: log
All six chapters were written new with the points of COMPLETE.md built in (exam section, one summary block, dictionary content/glossary/toc.json).
Every automaton, regex, grammar, trace and count was computed in the generator scripts (Node.js) with assertions that stop the script on a mismatch.
- toc-regex-fa: "ends with ab" DFA/NFA, ε-NFA to DFA (5 states), three regex derivations (equality tested on the product machine), counts 21 and 21.
- toc-dfa-count: 6-state minimisation, all state counts, divisibility by 4, 5, 6, 8, 12, 20, products mod 5 and 7.
- toc-cfg-pda: grammar languages compared with their descriptions for all strings up to length 7-9, parse-tree counts, CNF, CYK table, PDA for aⁿb²ⁿ.
- toc-classification: w x wᴿ and w x w tests, separated prefixes for w x w (small m, k), grammar for the complement of ww up to length 8.
- toc-closure: product machine, homomorphism examples, intersection of the two block CFLs up to length 6.
- toc-tm: Turing machine for aⁿbⁿ tested on all strings up to length 9, trace of 13 steps.
Not script-checked (standard theory, argued in the text or known theorems): closure and decidability tables, Rice, Post, halting proof, DPDA equality, closure of CSL under complement, DCFL counterexamples. A web search in this pass confirmed CSL closure (union, intersection, complement, concatenation, star, reversal) and, for DPDAs, decidable equality and universality and undecidable inclusion; DPDA disjointness follows from inclusion and closure under complement. The other DCFL closure entries rest on the sources in toc_compiler.md.
Diagrams were rendered in a browser and looked at.
