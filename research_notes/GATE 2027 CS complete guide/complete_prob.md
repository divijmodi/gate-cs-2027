# Completeness pass: prob (2026-12-30)
Originals: content/before_complete/prob-*.json. All old blocks are still present and unchanged, except one heading in prob-conditional ("How to attack an exam question" -> "How to solve exam questions on this topic"). No error was found in the old text or in the notes, so content/maths.json was not edited.
How checked: numbers in new examples were computed in Node.js (listing outcomes, exact sums, numeric integration). Formulas were derived; the reasons are in the text. No web page was used. Scripts: scratchpad/cmp_prob/<chapter>.js (temporary folder).
Question types in prob-conditional were matched with the paper texts: 2018 Q15 and Q44; 2021 Set 1 GA Q8; 2022 GA Q8; 2024 Set 1 Q14, Q27, Q63; 2024 Set 2 Q18; 2025 Set 1 Q32; 2025 Set 2 Q64; 2026 Set 1 GA Q10 and Q11; 2026 Set 2 GA Q10 and Q63.

## prob-conditional (words 2163 -> 3186)
Meaning of fair and uniformly at random; 6x6 grid of sums; n! and C(n,k); exactly one, neither, not both; bounds on P(A and B); rules inside a condition; draws where the bag changes; groups without replacement (example, formula); split on a shared part (example); deciding in round k and the round ratio; table of 9 question types; summary.
## prob-rv (1604 -> 2645)
Symbols; exact values and "at least" from a CDF; example starting from a CDF; distribution of g(X) and max(X,0); order of means; E[Y²] = Var + mean²; keys per hash slot; joint and marginal distributions with a table, independence of variables; variance of sums and averages, 2X against X1+X2; which product statements always hold; expectation by cases; larger of two dice; P(N > k); question types; summary.
## prob-discrete (1018 -> 1734)
Symbols; reason for (n²−1)/12 and the version for a..b; mode of binomial and Poisson (binomial mode tested for n < 40 and six values of p); k-th success at a fixed trial; parity with a fair coin; Poisson limit for general k; mean of a square; splitting a Poisson stream; known total; question types; summary.
## prob-continuous (1227 -> 2100)
Symbols; uniform CDF; random coefficient of a quadratic; max on (a,b); interval, right tail and 2Φ(k)−1; from probability back to value; average of n normals; E[X²] and max(X,0); central limit theorem, marked as background; exponential interval, mode, E[X²], expected remaining wait; n equal parts, first and last failure; second event; general density example; question types; summary.
## prob-stats (1103 -> 1866)
Range, percentile, quartile; what mean and median minimise; grouped data (formula, example); value added or removed; largest possible value (searched by script); median of a discrete variable; table of the five syllabus distributions (binomial median tested for n < 60 with p in steps of 0.05, Poisson median for λ up to 40); question types; summary.
## Dictionary
content/glossary/prob.json: 72 entries.
## Not confirmed against a book or site
The central limit theorem, that quartile rules differ between books, and that the exponential is the only memoryless continuous distribution (the last was looked up in the earlier check, verify_chapters_maths2.md). The binomial and Poisson median entries are tested numerically over the ranges above, not proved.
