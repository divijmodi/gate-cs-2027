# Independent verification: Engineering Mathematics (content/maths.json), 2026-12-30

## Checked
- 45 past questions: solved from ref and idea before the answers were read; all 45 answers agreed. Numeric ones were also computed with Node.js.
- 41 questions of 2022-2026: official paper and key re-opened; year, set, question number, type, marks and key match. The 2026 Set 2, 2024 (both sets) and 2022 keys were read on the rendered pages.
- 2 questions of 2021: key read on the rendered pages of the official key; question text seen only on GATE Overflow and Testbook.
- All formulas, shortcuts, facts and traps were read and judged. Determinant, 3x3 characteristic polynomial, x ln x, Wallis, Gaussian, factorial, normal areas, Poisson moment, even heads, uniform max/min and exponential race formulas were tested by script. The others were checked by reasoning.
- The question counts in priorityWhy were recounted from the 8 papers: linear algebra 17, calculus 11, probability 15. They agree.

## Changes (before -> after, reason)
- la-matrices shortcut 1 failsWhen: "trace is not 0" -> "A² is not a multiple of I (then use eigenvalues). Trace not 0 alone does not decide it: 3I has A² = 9I". Old line was false: 3I has non-zero trace, and larger matrices such as swaps also have A² = I
- la-matrices shortcut 2 validWhen: "any square matrix" -> "any square matrix; the arithmetic-progression test needs at least 3 rows". Precision
- la-matrices trap 2: "Swapping rows keeps symmetry or trace -> no, only |det| and rank stay the same." -> "Swapping rows keeps symmetry or trace -> not in general. A row swap keeps |det|, rank and null space.". "only |det| and rank stay the same" was false: the null space also stays
- la-eigen mustKnow 12: "Geometric multiplicity (number of independent eigenvectors) ≥ 1 and ≤ algebraic multiplicity. Diagonalisable ⇔ equal for every λ." -> "Geometric multiplicity (number of independent eigenvectors) ≥ 1 and ≤ algebraic multiplicity. Diagonalisable over the complex numbers ⇔ equal for every λ. To diagonalise with real matrices, all λ must also be real.". A rotation by 90° has equal multiplicities but is not diagonalisable over ℝ
- la-eigen trap 1: "Row operations keep eigenvalues -> no, they change them. They only help find det and rank." -> "Row operations keep eigenvalues -> no, in general they change them. They help to find det and rank.". Not every row operation changes them
- la-eigen mustKnow: added "To find the eigenvectors of a known λ: solve (A − λI)v = 0 and take every non-zero solution.". Coverage: finding eigenvectors was not taught
- la-lu shortcut 2 validWhen: "always" -> "the diagonal test needs Doolittle form (1s on the diagonal of L) and no row swaps; the corner test needs A = LU without row swaps". With Crout the diagonal of U is all 1s, so "always" was false
- la-lu 2022 Q.45 idea: "Solve x₁+x₂−2x₃ = 4, x₁+3x₂−x₃ = 7, 2x₁+x₂−5x₃ = 7 by LU. Pick the right L₃₂, U₃₃ and x₁." -> "Solve x₁+x₂−2x₃ = 4, x₁+3x₂−x₃ = 7, 2x₁+x₂−5x₃ = 7 by LU with 1s on the diagonal of L. Find L₃₂, U₃₃ and x₁. (The paper writes a general L; the correct option is the one from this standard form.)". L₃₂ and U₃₃ are not unique unless the diagonal of L is fixed
- calc-limits L'Hopital condition: "form 0/0 or ∞/∞, both differentiable near the point, g′ ≠ 0 nearby, and the second limit exists" -> "form 0/0 or ∞/∞, both differentiable near the point, g′ ≠ 0 nearby, and lim f′/g′ exists or is ±∞". Added the infinite case
- calc-limits shortcut 2 validWhen: "the expression has exactly that shape" -> "the expression has exactly that shape and f is differentiable at a". Condition was missing
- calc-limits formulas: added {"name":"Standard derivatives","formula":"(xⁿ)′ = n·xⁿ⁻¹ ;  (eˣ)′ = eˣ ;  (aˣ)′ = aˣ·ln a ;  (ln x)′ = 1/x ;  (sin x)′ = cos x ;  (cos x)′ = −sin x ;  (tan x)′ = 1/cos²x ;  (√x)′ = 1/(2√x)","when":"x in radians; a > 0; x > 0 for ln and √; cos x ≠ 0 for tan"}. Coverage: only the rules were listed
- calc-limits mustKnow: added "Types of discontinuity: removable (the limit exists but is not f(a)), jump (left and right limits differ), infinite (f grows to ±∞).". Coverage
- calc-maxmin mustKnow 2: "First derivative test: f′ changes + to − → local maximum; − to + → local minimum; no change → neither." -> "First derivative test, for f continuous at c: f′ changes + to − → local maximum; − to + → local minimum; no change → neither.". Without continuity at c the test can fail
- calc-mvt: deleted "GATE CS 2014 Set 1, Q.47". Two of its options can be proved: g(y) = f(y) − f(y+1) goes −2 to 2, and h(y) = f(y) + f(2−y) goes −2 to 2 on [0,1]. The official key was not opened.
- calc-mvt shortcut 1: added a worked example of the method (not labelled as a past question).
- calc-integration mustKnow: added "Substitution: put u = g(x), du = g′(x)dx, and change the limits to g(a) and g(b). Example: ∫₀¹ 2x·e^(x²) dx = ∫₀¹ eᵘ du = e − 1.". Coverage: substitution appeared only in a trap
- prob-conditional priorityWhy: "Counted in the official papers of 2022-2026 (8 papers): probability appears in 7 of the 8 CS sections, 15 questions; 9 of them were on events, conditional probability or Bayes. 2022 had only a probability question in the aptitude part." -> "Counted in the official papers of 2022-2026 (8 papers): probability appears in 7 of the 8 CS sections, 15 questions; 9 of them were on events, conditional probability or Bayes. 2022 had no separate probability question in the CS part.". 2022 Q.64 (networks) also uses probability
- prob-rv formulas: added {"name":"Probability from the CDF","formula":"P(a < X ≤ b) = F(b) − F(a)","when":"any random variable, a < b"}. Coverage: the CDF was defined but not used
- prob-rv mustKnow 4: "E[X+Y] = E[X] + E[Y] always, even when X and Y are dependent." -> "E[X+Y] = E[X] + E[Y], even when X and Y are dependent (both expectations must exist).". Precision
- prob-discrete priorityWhy: "Counted in the official papers of 2022-2026 (8 papers): binomial ideas appeared in 2025 Set 1 (bit errors) and in the 2026 Set 2 aptitude part. Poisson last seen in 2017 among the papers checked." -> "Counted in the official papers of 2022-2026 (8 papers): binomial ideas appeared in 2025 Set 1 (bit errors) and in the 2026 Set 2 aptitude part. No direct Poisson calculation in these papers; the one below is from 2017.". "Last seen in 2017" was not supported: the 2018-2021 papers were not all read
- GATE CS 2024 Set 2, Q.47 answer: "A and B" -> "A and B: det B = −det A, and A invertible means B invertible". Letters alone meant nothing without the option list.
- GATE CS 2025 Set 1, Q.23 answer: "A and D" -> "A and D: exactly one k (k = 1) gives no solution; exactly one k (k = −1) gives infinitely many". Letters alone meant nothing without the option list.
- GATE CS 2024 Set 1, Q.49 answer: "A" -> "A only: at least m−n independent solutions". Letters alone meant nothing without the option list.
- GATE CS 2026 Set 1, Q.20 answer: "B and D" -> "B and D: det = 0, and at least two non-zero vectors in the null space". Letters alone meant nothing without the option list.
- GATE CS 2022, Q.53 answer: "A, C, D" -> "A, C, D: (−1,1,0,1), (−1,0,2,2) and (0,1,−3,0)". Letters alone meant nothing without the option list.
- GATE CS 2025 Set 2, Q.44 answer: "A, B, C" -> "A, B, C: all except "P symmetric means L and U symmetric"". Letters alone meant nothing without the option list.
- GATE CS 2026 Set 1, Q.46 answer: "A, C, D" -> "A, C, D: has a local maximum; f′ is continuous on ℝ; f′ is not differentiable on all of ℝ". Letters alone meant nothing without the option list.
- GATE CS 2026 Set 2, Q.27 answer: "A and C" -> "A and C: does not depend on a; positive for some a (it is always 4)". Letters alone meant nothing without the option list.
- GATE CS 2023, Q.53 answer: "C and D" -> "C and D: B and C are independent, and P(B|C) = P(B)". Letters alone meant nothing without the option list.
- sources and unverified lists: removed the 2014 Q.47 page; the first unverified note now says why that question was removed.

## Not confirmed
- GATE CS 2017 Set 2 Q.48: question and answer (54) seen on GATE Overflow and computed, but the official 2017 key was not opened (keyVerified stays false).
- The 2021 questions were not read in the official paper.
- Question pages were read as extracted text, not as images. Some symbols are missing there (2025 Set 1 Q.31 is one). For those, the paraphrase fits the readable text and gives the official key.
- Theorem statements (LU existence, L'Hopital, diagonalisability, mean value theorems) were checked by proof and counterexample, not looked up again in a textbook.
