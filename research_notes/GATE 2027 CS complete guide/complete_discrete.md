# Completeness pass: discrete

Every chapter also got "How to solve exam questions on this topic" and one summary block. Existing text was not changed; blocks were only inserted.

## disc-propositional (2425 -> 3335 words)
Added: NAND/NOR and other symbols, more English phrases, small laws and arrow laws, simplification example, simplification/conjunction/addition/cases rules, step-by-step derivation, consistent premises, induction (asked 2025), CNF from F rows and by laws, NAND recipes.

## disc-fol (1853 -> 2587 words)
Added: terms and interpretations, nested sentence patterns, two meanings of "any", exactly two / not exactly one, prenex form, logical implication and strength (asked 2023), names of instantiation rules.

## disc-sets (1272 -> 2031 words)
Added: set-builder form, ℕ ℤ ℚ ℝ, disjoint, partition, subset counts, absorption and Δ cancellation, four forms of A ⊆ B, product rules, survey with an unknown (asked 2024), range of an overlap, same size, countability table.

## disc-relations (1613 -> 2532 words)
Added: test table of 7 relations, counts of transitive relations, a ≡ b (mod n), relation on pairs, quotient set and well-defined map (asked 2023) with diagram, composition example and matrix product, what survives ∪ ∩ inverse, closure order, mistakes list.

## disc-functions (1631 -> 2285 words)
Added: identity, constant, preimage, floor/ceiling, characteristic function, size arguments (asked 2024), S(m,n) table, infinite example for composition, increasing and non-decreasing functions.

## disc-posets (2392 -> 3189 words)
Added: strict order, dual, well-order, product and dictionary order, pointwise order on functions (asked 2025) with diagram and example, height and width.

## disc-groups (2320 -> 3166 words)
Added: pointwise operation and composition (asked 2025), distributivity of two operations (asked 2024), inverse mod n, H ∩ K, Euler/Fermat, groups of size 1-7, Klein four-group table, cycle notation and even permutations, self-inverse example.

## disc-graph-connectivity (2399 -> 3402 words)
Added: adjacent/incident/regular/induced, table of families with Qₙ, complement counts, κ and λ values, DAG and directed Euler circuit, (A+I)^(n−1) test (asked 2022), BFS height example (asked 2025), Ore and tests for no Hamiltonian cycle, degree ≤ 5, girth bound, Kuratowski, matrix-tree theorem.

## disc-matching (1795 -> 2546 words)
Added: long augmenting path with diagram and algorithm, A² = I (asked 2024), table of m, β, α and edge cover, tree cover by leaves, Hall shortage formula, clique/complement and hardness.

## disc-coloring (1575 -> 2263 words)
Added: link between bounds, an order for which greedy is best, must-be-true example, number of 2-colourings, chromatic polynomial rules (multiply, clique, delete and glue), exactly 3 colours, chromatic index table.

## disc-counting (1376 -> 2214 words)
Added: factorial and 0!, teams and round table, relative order and positions (asked 2023), slack variable, S(n,k) table, partitions listing (asked 2022), one item fixed (asked 2021), identities, multinomial, Catalan proof, pigeonhole examples, odd parity.

## disc-recurrence (1094 -> 1792 words)
Added: vocabulary table, product rule and sums, quadratic formula and complex roots, growth of Fibonacci, sum and product g(n), two linked recurrences, Josephus with proof and table (asked 2022), halving rules.

## disc-genfunc (907 -> 1557 words)
Added: 1/(1+x), even/odd part, even count EGF, shift-and-add, table of factors, partitions, partial fractions with cover-up, second-order example, recurrence from the denominator, Catalan series.

Total words 22652 -> 32899.

## How it was checked
- Script cmp_disc/verify.js (Node.js, 387 checks passed, none failed): truth tables, quantifier claims on small domains, relation counts and property survival on all relations of 3 elements, function and order counts, group examples, connectivity, Ore and the (A+I) test on small graphs (all up to 5 vertices, every 7th edge set on 6), matching/cover tables, Hall shortage for all 3x3 bipartite graphs, colouring values, chromatic index, counting examples by listing, Josephus by simulation, series coefficients.
- New diagrams were rendered and looked at.
- Looked up on Wikipedia: Kirchhoff, Hall, Ore, Kuratowski, chromatic polynomial, Groetzsch graph, Josephus problem, list of small groups.
- The Hall page gives only "at least |X| − d"; "at most" is direct (S can use only N(S)) and was checked by script on 3x3 graphs.

## Not looked up
Judged from general knowledge or short proofs: NP-hardness of α, β and clique; fast maximum matching in general graphs; the strongly connected components form a DAG; half of the permutations are even; the definitions of the inference rules and of height/width.

No errors were found in the old chapters or in content/discrete.json. The dictionary is content/glossary/discrete.json.
