# Check of content/toc.json (Theory of Computation)
## Past questions
27 questions now in the file (26 checked, 1 added). Every one was solved again. Automata, regex, grammar and counting questions were computed by Node.js scripts.
Official keys for 2021-2026 were read on rendered pages (not extracted text): all answers match. In extracted text the 2026 Set 2 key is misaligned (Q.29 looks like B;D; the page shows B;C).
Paper pages with figures or formulas were rendered and compared: 2022 Q12, 23, 46, 47; 2023 Q14, 40; 2024-1 Q23, 50, 61; 2024-2 Q22; 2025-1 Q19, 44, 45; 2026-1 Q52; 2026-2 Q29, 48. The others were compared with extracted text.
## Changes (before -> after, reason)
- 2023 Q.14, 2024 Set 2 Q.22, 2025 Set 1 Q.19: options missing -> options added, and for the two regex questions a string that kills each wrong option (script).
- 2021 Set 1 Q.39: the question text gave away the answer -> removed.
- 2022 Q.23: listed as unreadable -> rendered page shows L1 ∩ L2 in option D; question added to toc-tm. Key B;C;D.
- Shortcut "Shrink the repeated part": claimed to cover w x w -> WRONG. Counterexample abaab (w = ab, x = a). Now limited to w x wᴿ and aⁿ w aⁿ, with w x w given as the failing case (that is 2025 Set 1 Q.44).
- Shortcut "Products modulo a prime": added the case of an unreachable target (empty language, 1 state).
- Trap "A DPDA accepts any CFL": unclear answer -> clear statement.
- toc-dfa-count, toc-classification, toc-tm priorityWhy: missing papers (a 2021 Set 2 question on minimal DFA size, 2025 Set 2 Q.52, 2022 Q.23) -> added.
- Added missing basics: definition of PDA, definition of TM, Chomsky hierarchy.
## Tested by script
Regex identities (also with 100 pairs of sub-expressions); contains / ends / starts with w for all w up to length 6 over 2 and 3 letters; length rules; m·n rule for all m, n < 6; kth from left and right; divisibility rule for k < 200; "ab" = "ba" rule; wxwᴿ rule; Catalan numbers.
## Not checked on the original page
- 2021 question pages (Set 1 Q.39, Set 2 Q.41): the local copies would not render. Web copies (Testbook, Collegedunia, EduRev) agree on the content. The official key was read. Option order of Set 2 Q.41 fits the official key.
- Closure and decidability tables were judged against textbook theory, not proved by script.
