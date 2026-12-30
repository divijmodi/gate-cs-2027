# Check of chapters, part disc1
Checked on 2026-12-30 by an agent that did not write them: disc-propositional, disc-fol, disc-sets, disc-relations, disc-functions, disc-posets, disc-groups.

## Changes (before -> after, reason)
1. content/discrete.json
   - before: the power set of ℕ, all languages over a finite alphabet.
   - after: the power set of ℕ, the set of all languages over a non-empty finite alphabet (over the empty alphabet there are only 2 languages: ∅ and {ε}).
   - reason: WRONG for the empty alphabet: its only string is ε, so it has 2 languages.
2. content/toc.json
   - before: The set of all languages is uncountable.
   - after: The set of all languages over a non-empty alphabet is uncountable.
   - reason: same missing condition.
3. content/chapters/disc-sets.json
   - before: the set of all languages over a non-empty finite alphabet. 
   - after: the set of all languages over a non-empty finite alphabet. (Non-empty is needed: over the empty alphabet the only string is the empty string ε, so there are just 2 languages, ∅ and {ε}.) 
   - reason: the condition was right, but its reason was not given.
4. content/chapters/disc-sets.json
   - before: x is in exactly one of them
   - after: x is in exactly one of them, so A Δ B = (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B)
   - reason: formula in the notes was missing.
5. content/chapters/disc-sets.json
   - before: For example De Morgan becomes (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ.
   - after: For example De Morgan becomes (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ and (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ, and distribution becomes A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) and A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).
   - reason: set laws in the notes were missing.
6. content/chapters/disc-propositional.json
   - before: If you hit a conflict, no failing row exists, so it is a tautology. If the values settle peacefully, you have found a failing row.
   - after: If every value was forced and you hit a conflict, no failing row exists, so it is a tautology. If at some point nothing more is forced, choose a value for one variable and go on; if that ends in a conflict, go back and try the other value. Only when all choices end in a conflict is it a tautology. If the values settle without a conflict, you have found a failing row.
   - reason: WRONG when a value was chosen, not forced: a conflict in one branch proves nothing about the other branch.
7. content/chapters/disc-propositional.json
   - before: Every formula has both forms, and the truth table gives them.
   - after: Every formula has both forms, and the truth table gives them. (Two special cases: a contradiction has no T row, so use p ∧ ¬p as its DNF; a tautology has no F row, so use p ∨ ¬p as its CNF.)
   - reason: the row method gives nothing for a contradiction (DNF) or a tautology (CNF); completeness of {¬,∧,∨} needs this case.
8. content/chapters/disc-propositional.json
   - before: if p then q; q if p; q whenever p
   - after: if p then q; q if p; q whenever p; q unless ¬p
   - reason: phrase in the notes was missing.
9. content/chapters/disc-fol.json
   - before: A first order formula is **valid** if it is true in every domain,
   - after: A first order formula is **valid** if it is true in every non-empty domain,
   - reason: the usual definition; with empty domains even ∀x P(x) → ∃x P(x) would fail.
10. content/chapters/disc-fol.json
   - before: (missing)
   - after: table row ∃x (P(x) → Q(x)) ≡ ∀x P(x) → ∃x Q(x), with its derivation
   - reason: rule in the notes was missing.
11. content/chapters/disc-relations.json
   - before: Then a R x and x R b, so a R b by transitivity, and everything related to a is also related to b. The classes are the same.
   - after: Then a R x and b R x. By symmetry x R b, so a R b by transitivity. Now anything related to a is related to b through a, and by symmetry the same holds the other way round. The classes are the same.
   - reason: the proof used symmetry without saying so and showed only one direction.
12. content/chapters/disc-functions.json
   - before: f(x) = 2x from ℕ to ℕ is one-one
   - after: Take ℕ = {0, 1, 2, ...}. f(x) = 2x from ℕ to ℕ is one-one
   - reason: the examples need 0 in ℕ; many books start at 1.
13. content/chapters/disc-posets.json
   - before: This always works: **the size
   - after: This works in every finite poset: **the size
   - reason: condition (finite) from the checked notes was missing.
14. content/chapters/disc-posets.json
   - before: The mirror statement is **Dilworth's theorem**: the size
   - after: The mirror statement, again for finite posets, is **Dilworth's theorem**: the size
   - reason: condition (finite) was missing; equality can fail for infinite width.
15. content/chapters/disc-posets.json
   - before: also always hold.
   - after: also always hold. So do: a ∨ b = b ∨ a, (a ∨ b) ∨ c = a ∨ (b ∨ c), a ∨ a = a, and the same three for ∧.
   - reason: commutative, associative and idempotent laws were missing.
16. content/chapters/disc-groups.json
   - before: In a finite group you must return to e at some time.
   - after: In a finite group two of these powers must be equal, say aⁱ = aʲ with i < j. Cancel aⁱ and you get aʲ⁻ⁱ = e, so you return to e at some time.
   - reason: the reason was missing.
17. content/chapters/disc-groups.json
   - before: If the powers of one element give the **whole** group,
   - after: If the powers of one element, negative powers a⁻¹, a⁻², ... included, give the **whole** group,
   - reason: WRONG for infinite groups: ℤ is cyclic with generator 1 only if negative powers count (in a finite group they add nothing new).
18. content/chapters/disc-groups.json
   - before: and two cosets are equal or disjoint. So
   - after: and two cosets are equal or disjoint (if x lies in both gH and kH, then gH = xH = kH). Every g lies in its own coset gH, because e is in H. So
   - reason: reason for the tiling was missing.
19. content/chapters/disc-groups.json
   - before: You must check: it contains e, it is closed, and it contains inverses.
   - after: You must check: it contains e, it is closed, and it contains inverses. One test does all three: a non-empty subset H is a subgroup when a, b in H always gives ab⁻¹ in H. (b = a gives e; then a = e gives inverses; then ab = a(b⁻¹)⁻¹ gives closure.)
   - reason: subgroup test from the notes was missing.
20. content/chapters/disc-groups.json
   - before: (missing)
   - after: 10a. When are two groups "the same"? / A **homomorphism** is a function f from one group to another that respects the operations: f(ab) = f(a)f(b). Example: f(x) = x mod 4 from (ℤ, +) to (ℤ₄, +), because the remainder of a sum is the sum of the remainders mod 4. It always sends identity to identity: f(e) = f(ee) = f(e)f(e), and cancelling f(e) leaves e = f(e). It also sends inverses to inverses, because f(a)f(a⁻¹) = f(e) = e. / An **isomorphism** is a homomorphism that is also a bijection. Then the two groups are the same up to renaming: same orders of elements, and both cyclic or both not. For example x → (x mod 2, x mod 3) is an isomorphism from ℤ₆ to ℤ₂ × ℤ₃. To show that two groups are **not** isomorphic, find a difference, such as an element of order 4 in only one of them.
   - reason: homomorphism and isomorphism are in the checked notes but were not in the chapter.

## What was checked
- Every sentence, table, diagram, worked example and check block was read, and coverage was compared with content/discrete.json and SYLLABUS.md.
- By Node.js script: truth tables, break tests, quantifier rules on domains of size 1 to 3, set and relation counts, Bell counts, the Warshall trace, function counts, Hasse diagram edges, complements in D(60), linear extensions, largest antichain, orders in Z12 and Z4 x Z6, operations with identity.
- By hand: Venn regions, caption texts, matrix highlights, proofs, the S3 diagram, cosets, levels of {1..12}, U8 and U10.
- Looked up (Wikipedia): M3/N5 theorem and the meaning of sublattice, Dilworth and its dual (finite condition), functionally complete sets, countable unions and products, cyclic groups (integer powers, subgroups, generators, product rule), Lagrange, prime order, A4 counterexample.

## Not confirmed
- The other standard statements (for example that every finite Boolean algebra has 2ⁿ elements) were judged from general knowledge, not looked up.
- Diagrams were checked from their data and with check-chapter.js, not looked at in a browser.
