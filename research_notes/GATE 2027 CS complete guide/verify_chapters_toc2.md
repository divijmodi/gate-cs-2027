# Check of toc-classification, toc-closure, toc-tm (and their notes and dictionary entries)
## Wrong or unsafe -> fixed
- classification, block languages: "two equations on the same block are not a CFL" -> only "the same number needed twice (i = j = k)". Counterexample to the old rule: i+j = k+l with j = k means i = l and j = k, nested, a CFL. Also fixed in the notes shortcut and the summary.
- classification, "When may you shrink?" -> w must also be free. Counterexample: w = aⁿb gives aⁿb x baⁿ, not regular. Notes shortcut fixed too.
- classification, first guess: "two independent things compared -> not a CFL" is false for aⁿbⁿcᵐdᵐ -> reworded.
- classification, type 1 grammar: S → ε exception added.
- tm, step limit: the chapter let a machine stop at once on a missing move. Then "halts within 3 steps" can depend on the 4th symbol, and the test with inputs of length ≤ 3 is wrong (script: machine that halts on 0000 only). -> a missing move is now a step into the reject state; with that rule the test is correct.
- closure, star of an NFA: "also accept ε" -> new accepting start state, with the reason. Reversal: new start state if there are several final states.
- closure, DCFL concatenation and star had no example -> L = {d aⁿbⁿ} ∪ {aⁿb²ⁿ} (LL and L* checked by script on d a⁺b⁺).
- closure, mixed classes: the "with a regular language" row is for ∩ and ∪ only.
- tm, Rice: "outside the theorem" does not mean decidable; example added (enter state q).
## Settled items added
- Quotient: right quotient by a regular language: regular, DCFL, CFL, RE closed; recursive not (M, w, k marks). Left quotient: DCFL not. Sources: Eremondi, Ibarra, McQuillan arXiv 1607.00931 (cites the DPDA theorem, left counterexample); Wikipedia DCFL (Hoogeboom and Engelfriet), CFL, Quotient of a formal language.
- "Is a DCFL regular?" decidable: Löding arXiv 1405.5596, Theorem 1 (Stearns 1967, Valiant 1975). Row added to the decidability table.
- Added reasons: emptiness for halting TMs, LBA membership and emptiness, "L(M) is finite" neither RE nor co-RE, RE closure constructions.
## Sources opened for the tables
- DCFL closure: Wikipedia DCFL; Mandrioli and Pradella arXiv 1705.00984. Inclusion undecidable, equality decidable: same paper and Löding. Universality: Wikipedia DPDA. Disjointness follows from inclusion and complement. Membership, emptiness and finiteness follow from CFG.
- CFL: Wikipedia CFL (closure and decision problems); IIT Kharagpur slides; Queen's CISC 462 m4.
- Recursive and RE closure: UIUC CS373 lecture 26; Cornell CS381 solutions 9.2.6. Reversal, ∩/∪ regular and difference follow directly.
- CSL: Auckland project (union, concatenation, star, intersection, complement, membership); Wikipedia Cone (inverse homomorphism, no erasing homomorphism); Queen's m4 (LBA membership D, emptiness U). Reversal: reverse the grammar rules.
- DFA, TM: Queen's m3 and m4, MIT 18.404 lecture 7. The recursive column was proved by reduction (k marks), no page with that column was opened.
## Scripts (scratchpad chk_toc2/v.js)
TM built from the drawn graph and run on all strings up to length 11; tape trace; w x wᴿ, aⁿ x aⁿ, ab = ba up to length 9; separated prefixes for w x w; product DFA from the drawn edges; homomorphisms; quotient example. Pumping arguments, reductions and Rice conditions were read for quantifiers and direction: correct. All diagrams rendered and looked at.
## Not opened
Stearns 1967 itself (scan without text) and the Hopcroft-Ullman tables.
