# Check of toc-regex-fa, toc-dfa-count, toc-cfg-pda (part toc1)
Own simulators (Node.js, scratchpad chk_toc1): regex -> ε-NFA -> DFA -> minimal DFA, CFG language generator and tree counter, PDA simulator. Diagrams were read from the chapter JSON.
## Changes (before -> after, reason)
toc-regex-fa
- Thompson star: "add ε from end to start and an ε that skips R" -> new start and new end added first. Without them the machine for (a*b)* accepts a (script). For R + S the common new end is now stated too.
- Set simulation of an NFA: now says to begin with the ε-closure of the start state.
- Complement: now says to draw the dead state first, since it becomes final.
- Regular grammar: rules with several terminals (A -> abB) are also allowed by many books.
toc-dfa-count
- "nth symbol from the right: 2ⁿ is for exactly 2 symbols" -> WRONG. It holds for every alphabet with 2 or more symbols (script, 3 symbols, n up to 5), because only "a or not a" matters. Table, text and summary corrected; the condition in content/toc.json too.
- Divisibility by k = m·2ᵖ: the reason for the extra p states was unclear -> full count (m − 1) + (p + 1). Added: if ε must be rejected, m + p for even k and k + 1 for odd k (script, k < 300).
- "Remainder 0 is a dead state" -> only when the target is not 0.
- Summary "conditions on the same quantity need fewer" -> "can need fewer" (length divisible by 2 and by 3 needs all 6).
toc-cfg-pda
- "A DPDA can accept all regular languages and all DCFLs" -> true by final state only; by empty stack not even a*.
- PDA diagram: the label of the loop at q stood nearer to the loop at r -> two lines, more space, clearer caption.
- "Useless symbol" was used in a check question but not defined -> defined. GNF: S -> ε exception added. Emptiness test: a rule A -> ε also marks A. CYK: about n²/2 substrings.
- "Some papers write a/X/YX" could not be confirmed -> "other notations, such as".
Glossary (these three topics): conditions added to CNF, GNF, Arden's rule; new entries Rightmost derivation, Useless symbol, Acceptance by final state.
## Confirmed by script
All automata, grammars and PDAs against their languages on all strings up to length 7-13 (depending on alphabet and method); regex identities on 1500 random pairs; all state formulas including k = 0, 1 and one-letter alphabets; every example, trace, table and check answer.
## Not proved by script (theory)
Confirmed on Wikipedia pages (Deterministic pushdown automaton, Ambiguous grammar): prefix-free with empty stack, even palindromes not a DCFL but unambiguous, deterministic grammars are unambiguous, inherent ambiguity example, ambiguity undecidable.
From standard knowledge only, no page opened: two stacks = Turing machine, equality of two CFGs undecidable, Myhill-Nerode, Arden uniqueness.
