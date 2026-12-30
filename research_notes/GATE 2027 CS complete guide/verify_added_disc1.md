# Check of added text: disc1 (2026-12-30)
All new blocks of disc-propositional, -fol, -sets, -relations, -functions, -posets, -groups and their dictionary entries were read, and each chapter was read in order. No old block had been removed. content/discrete.json: no error found, not edited.

## Changes (before -> after, reason)
- fol, question table: "∃ statements about one x can never prove a ∀ statement" -> false (∃y∀x Q implies ∀x∃y Q, taught in the same chapter). Now: ∃x P alone does not prove ∀x P, but look for a ∀ inside.
- fol, prenex: "if you forget to rename you get ∀x (P ∨ Q)" -> you get ∀x∃x (P ∨ Q), which only says ∃x (P ∨ Q). Added the flip for the left side of an arrow.
- fol, "any": ∃ inside the "if" fails for "if any student fails, that student repeats" -> outer ∀ form added.
- fol: interpretation also fixes functions; "stronger" only if B does not imply A back; look for differences in worlds of 2 or 3 things, not only 2 ("exactly two" needs more).
- groups: "values in a set without inverses: the functions have none either" -> the zero function has one; the functions form a commutative monoid.
- groups: even/odd now says that the same permutation is never both; self-inverse rule limited to ℤₙ parts, Uₙ needs x² = 1; ℤₘ × ℤₙ named in the cyclic rule; summary item on permutations added.
- posets: function order "not total, not symmetric" -> conditions n ≥ 2 and two values; "size not 2ⁿ" -> finite size; height and width named in the summary.
- relations: the table now says which set is meant (integers); sections 4a and 4b were in the wrong order; "everything survives" -> every property in this table; equivalence test must check all three properties; f(a) = f(b): one class for each value taken; n positive in mod n.
- functions: S(m,n) rule had no starting values; "infinite sets: same size does not mean equal" holds for finite sets too; m ≥ 1 added to the onto formulas in the summary.
- sets: products split over ∪, ∩, − (not over complement).
- propositional: contingency = true in some but not all rows; strong induction needs a second base case if the step looks back two places.
- dictionary: Interpretation, Resolution, Cyclic group, Generator, Sublattice corrected or made exact. Added: Height and width, Strict order, Product order, Dual order, Cycle notation, Universal and existential generalisation.

## Script (scratchpad/add_disc1/v.js, temporary): 6410 checks, none failed
Truth tables for all new laws, recipes and both examples; quantifier claims on all models with 1-4 elements (binary predicates 1-3); all relations on up to 4 elements (transitive 2, 13, 171, 3994; orders 1, 3, 19, 219); union, intersection, inverse and composition for all pairs on 3 elements; all functions up to 5 -> 5; chain and antichain covers on all 219 orders of 4 elements; Euler for n ≤ 60; permutations up to n = 6; groups of size 1 to 6 by table search. Size 7 follows from Lagrange (prime). Infinite cases were judged by proof, not by script.
4 new diagrams and 8 tables were rendered and looked at: correct.

## Looked up (search summaries of the pages; only the partial order page was opened)
- Height = most elements in a chain, width = most elements in an antichain: Georgia Tech Math 3012 lecture 14; chain/antichain cover theorems: same and Wikipedia.
- Simplification, conjunction, addition and the other rule names: UMBC CMSC203, UC Davis ECS20 handout, Tulane CMPS2170. The four quantifier rules: Maryland CMSC250, ODU, Tulane.
- Strict, dual, product and lexicographic order: Wikipedia, Partially ordered set.
- Two conventions for height (number of elements, or one less): Applied Combinatorics (runestone) and Macaulay2 documentation, in search results.
- Not looked up: "proof by cases" as a name; the rule itself was checked by truth table.
