# Completeness pass: maths1 (la-matrices, la-systems, la-eigen, la-lu, calc-limits, calc-maxmin, calc-mvt, calc-integration), 2026-12-30

Copies from before the pass are in content/before_complete. Word counts are those of check-chapter.js.
A Node.js script recomputed the numbers of the new examples and compared the formulas with numeric derivatives and integrals (3243 checks, most of them random linear systems, 0 failures).

| Chapter | Words before -> after | Added |
|---|---|---|
| la-matrices | 1631 -> 2675 | adding and scaling, cost m·n·p, why the 2×2 inverse works, Gauss-Jordan inverse, 3×3 determinant formula, Vandermonde example, adjoint example, rank by minors, rank facts, most zeros in an invertible matrix, reasons for special matrices, AAᵀ, counting symmetric matrices |
| la-systems | 1335 -> 2283 | three planes, none/infinite example with the full solution, table by shape and rank, b as sum of columns, 3 equations in 2 unknowns, span/basis/dimension with example, Cramer when det = 0 |
| la-eigen | 1418 -> about 2180 | complex numbers, solving the cubic, zero eigenvalues and rank, sum of squares for symmetric A, positive definite, complex pairs, A = PDPᵀ, Cayley-Hamilton example and power reduction |
| la-lu | 932 -> 1778 | multiplier recipe, example with negative multipliers, formulas by comparing entries, LDU, reason for the cost, inverse from LU, leading-block diagram, singular case, solving with PA = LU, partial pivoting, 2×2 Cholesky steps |
| calc-limits | 1277 -> 2099 | limit laws, squeeze theorem, repeated L'Hôpital, digit step function, more derivatives and worked rules, f′ exists / continuous / differentiable |
| calc-maxmin | 895 -> 1543 | value and point, sign chart, convex/concave diagram, example with abs(x), whole-number minimum, box problem |
| calc-mvt | 486 -> 1301 | meaning of the conditions, Rolle diagram, detail of the proof, when it applies (3 cases), why the middle for quadratics, inequalities, Cauchy example, IVT diagram, bisection, three roots, fixed point |
| calc-integration | 1070 -> 1936 | the symbol, integrable, limit of a sum, bounds and average, both parts of the fundamental theorem, more standard integrals, sin², cyclic by parts, how to find A and B, x·sin x by mirror rule, floor, periodic functions, improper examples |

Every chapter also got "How to solve exam questions on this topic" (in la-eigen the old "Exam method" was renamed and extended) and one summary block. Dictionary: content/glossary/maths1.json, 141 terms.

## Theorem statements looked up
- Rank-nullity: Georgia Tech, Interactive Linear Algebra, https://textbooks.math.gatech.edu/ila/rank-thm.html
- Diagonalisation, multiplicities: same book, https://textbooks.math.gatech.edu/ila/diagonalization.html
- Cayley-Hamilton: Millersville University notes, https://sites.millersville.edu/bikenaga/linear-algebra/cayley-hamilton/cayley-hamilton.html (stated for linear operators)
- LU existence and uniqueness: UT Austin, https://www.cs.utexas.edu/~flame/laff/alaff/chapter05-lu-factorization-def.html ; UCLA, https://www.math.ucla.edu/~njhu/notes/nla/lin-direct/lu (also PA = LU for every square matrix, and the first n − 1 minors as a sufficient condition)
- Cost (2/3)n³ and Cholesky condition: https://en.wikipedia.org/wiki/LU_decomposition (the cost was also summed by script)
- Leading principal minors test for positive definite: Sylvester's criterion, https://en.wikipedia.org/wiki/Sylvester%27s_criterion
- Rolle, Lagrange and corollaries: OpenStax Calculus 1, section 4.4. Rolle, Lagrange, Cauchy: Lebl, Basic Analysis, https://www.jirka.org/ra/html/sec_mvt.html
- L'Hôpital: OpenStax Calculus 1, section 4.8
- Fundamental theorem (both parts), MVT for integrals: OpenStax Calculus 1, section 5.3. It gives c in [a, b]; the chapter says c in (a, b), which also holds (apply the Lagrange MVT to F).
- Determinant rules: Kuttler, A First Course in Linear Algebra, section 3.2 (LibreTexts)

No old statement contradicted these sources. No error was found in the notes; content/maths.json was not changed.

## Diagrams
The old triangle under y = x in calc-integration was rendered and looked at: correct, labels readable, no overlap. All new diagrams were rendered and looked at. The two c labels of the Rolle diagram first overlapped the tangents and were moved.
