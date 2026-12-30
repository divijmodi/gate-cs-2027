# Check of the added text: maths1, 2026-12-30
All new or changed blocks of the 8 chapters, the 8 summaries and the 141 dictionary entries were read and judged; each chapter was read once in full.
Script add_maths1/calc.js (scratchpad): 2911 checks, 0 failures. It covers the numbers of the new examples, and random small matrices for rank bounds, rank by minors, adjoint, LU existence and the leading-minor test.
The 5 new diagrams and 9 new tables were rendered and looked at (the last rows of the last table, in calc-integration, were read as text only). No wrong number, wrong trace or wrong diagram was found. The errors were rules without their conditions.
No web page was opened in this check. The theorem sources are those listed in complete_maths1.md; the corrections below rest on the counterexamples given in brackets.
Old blocks that were changed by the completeness pass lost nothing correct. content/maths.json was not changed.

## la-matrices
- "Use row operations on the whole wide row until the left half is I. Then the right half is A⁻¹." -> "A row operation is one of three steps: swap two rows, multiply a row by a non-zero number, or add a multiple of one row to another. R3 ← R3 − R1 means: the new row 3 is the old row 3 minus row 1. Do such steps on the whole wide rows until the left half is I. Then the right half is A⁻¹. If a row of the left half becomes all 0, stop: A has no inverse." (notation and row operations were used before they were explained; singular case was missing)
- "Clear column 3 above the pivot." -> "Use the 1 in row 3 to clear column 3 above it." ('pivot' is defined only later)
- "It is 0 exactly when two of the letters are equal, because then two rows are equal." -> "It is 0 exactly when two of the letters are equal, because then one of the three factors is 0." (equal rows prove only one direction)
- "Eliminate until k stands in the last rows. Find the k that makes a pivot 0." -> "Eliminate until k stands in the last rows. Find each k that makes a pivot 0, put it back and count the non-zero rows." (a zero pivot need not lower the rank: (1,1,1),(0,k,1) has rank 2 also for k = 0)
- "Dividing by an expression with k that may be 0." -> "A pivot of 0 does not always lower the rank. The rows (1, 1, 1) and (0, k, 1) give rank 2 even for k = 0. Also never divide by an expression with k that may be 0." (same)
- "(AB)⁻¹ = B⁻¹A⁻¹: the order turns around." -> "(AB)⁻¹ = B⁻¹A⁻¹ (when both inverses exist): the order turns around." (condition)
- "det(A⁻¹) = 1/det A, det(adj A)" -> "det(A⁻¹) = 1/det A if det A ≠ 0, det(adj A)" (condition)
- "Nilpotent: Aᵏ = 0.","For big" -> "Nilpotent: Aᵏ = 0 for some k.","For big" (condition)

## la-systems
- "If det A and all det(Aᵢ) are 0, you still know nothing for 3 or more unknowns: use ranks." -> "If det A and all det(Aᵢ) are 0, this test does not decide between none and infinitely many: use ranks." (0x + 0y = 1 shows it also fails for 2 unknowns; and 'know nothing' was too strong (a unique solution is excluded))

## la-eigen
- "Here 125 = 5p + q and 8 = 2p + q give p = 39 and q = −70." -> "Here 125 = 5p + q and 8 = 2p + q give p = 39 and q = −70. If λ is a double eigenvalue, the two equations are the same. Then take the derivative with respect to λ as the second one: k·λᵏ⁻¹ = p. Example: `[[3,1],[0,3]]` with k = 5 gives p = 5·81 = 405 and q = 243 − 3·405 = −972, so A⁵ = `[[243,405],[0,243]]`." (repeated-eigenvalue case was missing)
- "Row reduction first: it changes the eigenvalues." -> "Taking the row sum as the largest without a check. It is safe when no entry is negative. But `[[1,−1],[−1,1]]` has row sum 0 and eigenvalues 0 and 2. Also, row reduction changes the eigenvalues." (row-sum eigenvalue is not always the largest)
- "Why: take Av = λv and Aw = μw." -> "The **dot product** v·w multiplies matching entries and adds; it is 0 exactly when v and w are perpendicular. Why the claim holds: take Av = λv and Aw = μw." (dot product was never defined)

## la-lu
- "If you take the diagonal out of U and keep it separately, you get **A = LDU**" -> "If no pivot is 0, you can take the diagonal out of U and keep it separately. Then you get **A = LDU**" (dividing a row of U by its pivot needs a non-zero pivot)
- "A = LU splits a square matrix into a lower triangular L and an upper triangular U." -> "A = LU splits a square matrix, when this is possible, into a lower triangular L and an upper triangular U." (not every matrix has it)

## calc-limits
- "then f + g → L + M, f·g → L·M, and f/g → L/M when M ≠ 0. If L ≠ 0 but M = 0, the fraction grows without bound: look at the sign on each side to see if it is +∞, −∞ or different on the two sides." -> "then f + g → L + M, f − g → L − M, f·g → L·M, and f/g → L/M when M ≠ 0. If L ≠ 0 but M = 0, the size |f/g| grows without bound, so there is no finite limit. Look at the sign on each side to see if it is +∞, −∞ or different on the two sides. If L and M are both 0, the form is 0/0 and needs more work (next section)." (sharper wording; 0/0 case)
- "**Three ways to be discontinuous.**" -> "**Ways to be discontinuous.**" (oscillation is a fourth way)
- "**Infinite:** f grows to +∞ or −∞ on at least one side." -> "**Infinite:** f grows to +∞ or −∞ on at least one side. **Oscillating:** f keeps swinging and settles nowhere, such as sin(1/x) at 0." (sin(1/x) fits none of the three)
- "The bottom is not exactly x − a. Take out the constant factor first." -> "The bottom is not exactly x − a: take out the constant factor first. The number must be the value of the root at a, otherwise the form is not 0/0." (condition)
- "Equal slopes: no corner there. Example: |x³| is differentiable at 0." -> "Equal slopes: no corner there. For |f| this means f′ = 0 at the zero: |x³| is differentiable at 0. Also check points where f or g itself has a corner." (max(|x|, −1) has a corner although the two never meet)
- "Counting both ends of the domain." -> "Counting the ends of an open domain. Also, a single point with its own value between two equal pieces is a discontinuity: do not merge over it." (⌊x⌋ + ⌊−x⌋ is −1 except 0 at whole numbers)
- "A break can be removable, a jump, or infinite." -> "A break can be removable, a jump, infinite, or oscillating like sin(1/x) at 0." (as above)

## calc-maxmin
- "Open interval or ℝ: check what happens near the ends or for x → ±∞." -> "Open interval or ℝ: check what happens near the ends or for x → ±∞. The same at a point where f has a break." (list method needs continuity)
- "Write f′ for each part. Compare the values of f′ at the joint, then its slopes." -> "First check that f itself is continuous at the joint. Then write f′ for each part. Compare the values of f′ at the joint, then its slopes." (f = 0 for x < 0 and 1 for x ≥ 0 has matching slopes but no derivative at 0)
- "Stopping after f itself is smooth." -> "Comparing slopes only. A step from 0 to 1 has slope 0 on both sides, but no derivative at the step." (same)
- "Minimum 2√(AB) at x = √(B/A)." -> "For A, B and x all positive: minimum 2√(AB) at x = √(B/A)." (condition)

## calc-mvt
- "Using the ordinary MVT on f and on g separately would give two different points." -> "Using the ordinary MVT on f and on g separately gives in general two different points." (they can coincide)
- "The two numbers differ: use the values of f at the roots of f′." -> "The two numbers differ: use the values of f at the roots of f′. Or f has a break: 1/x changes sign at 0 but has no root." (sign change needs continuity; the bound k + 1 needs f differentiable everywhere)
- "Cauchy MVT: (f(b) − f(a))·g′(c)" -> "Cauchy MVT, with the same two conditions for f and g: (f(b) − f(a))·g′(c)" (condition)
- "Equal derivatives mean the functions differ by a constant." -> "Equal derivatives on an interval mean the functions differ by a constant." (condition)
- "A differentiable f has at most one more real root than f′." -> "If f is differentiable everywhere, f has at most one more real root than f′." (condition)

## calc-integration
- "The strip sum is (1/n)·[f(1/n) + f(2/n) + ... + f(n/n)], and for n → ∞ it becomes ∫₀¹ f(x)dx." -> "The strip sum, also called a **Riemann sum**, is (1/n)·[f(1/n) + f(2/n) + ... + f(n/n)]. For integrable f and n → ∞ it becomes ∫₀¹ f(x)dx." (name used in books and options; condition)
- "For the fourth and fifth: a > 0. For the last: x > 0. In general, if the inside is ax + b, integrate as usual and divide by a:" -> "For the fourth and fifth: a > 0. The fifth needs −a < x < a. For the last: x > 0. In general, if the inside is ax + b with a ≠ 0, integrate as usual and divide by a:" (domains)
- "If the degree on top is not smaller than the degree below, divide the polynomials first." -> "A repeated factor needs one term for each power: for (x + 1)² use A/(x + 1) + B/(x + 1)². A factor without real roots, such as x² + 1, gets (Ax + B)/(x² + 1). If the degree on top is not smaller than the degree below, divide the polynomials first." (A/(x+1) + B/(x+2) pattern fails for repeated and irreducible factors)
- "If f(x) + f(a + b − x) = k, the integral is" -> "If f(x) + f(a + b − x) = k for all x in [a, b], the integral is" (condition)
- "∫ from 1 to ∞ of 1/xᵖ converges for p > 1, and ∫ from 0 to 1 of 1/xᵖ for p < 1." -> "∫ from 1 to ∞ of 1/xᵖ converges only for p > 1, and ∫ from 0 to 1 of 1/xᵖ only for p < 1." (⇔)
- "Over −a to a an odd function gives 0 and an even" -> "For an integrable function over −a to a: an odd function gives 0 and an even" (1/x)
- "The function is unbounded inside, such as 1/x. Then nothing may be cancelled." -> "The function is unbounded inside. Then first check that each half converges. For 1/x it does not, so you may not answer 0. For x^(−1/3) both halves converge, and the answer is 0." (x^(−1/3) on [−1, 1] is unbounded, odd and convergent, by the p < 1 rule)

## Dictionary
- Complex number, meaning: "A number p + qi, where i² = −1. It is purely imaginary if p = 0." -> "A number p + qi, where i² = −1. It is purely imaginary if p = 0 and q ≠ 0." (0 is not purely imaginary; matches the chapter)
- Critical point, meaning: "A point where f′ = 0 or f′ does not exist." -> "A point of the domain where f′ = 0 or f′ does not exist." (1/x has no critical point at 0)
- Odd function, meaning: "f(−x) = −f(x), such as x³. Its integral from −a to a is 0." -> "f(−x) = −f(x), such as x³. If it is integrable, its integral from −a to a is 0." (1/x)
- Fundamental theorem of calculus, meaning: "Integration and differentiation undo each other: ∫ₐᵇ f(x)dx = F(b) − F(a) when F′ = f." -> "Integration and differentiation undo each other: for continuous f, ∫ₐᵇ f(x)dx = F(b) − F(a) when F′ = f." (condition)
- Positive definite, topic: "la-lu" -> "la-eigen" (defined and tested there)
- Σ (sigma), topic: "calc-integration" -> "la-lu" (that chapter explains the sign)
- Absolute (global) maximum, meaning: "The largest value on the whole set in question." -> "The largest value on the whole set in question. The absolute minimum is the smallest." (covers both)
- added: Dot product (v·w)
- added: Riemann sum
- added: Oscillating discontinuity
