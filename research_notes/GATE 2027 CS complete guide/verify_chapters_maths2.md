# Chapter check: maths2 (prob-conditional, prob-rv, prob-discrete, prob-continuous, prob-stats), 2026-12-30

## Checked
- Every sentence was read. Every worked example, check block, table and tree was recomputed in Node.js by listing outcomes, summing series or numeric integration. No numeric answer was wrong.
- Every curve point was compared with its formula: 2x, uniform, normal, exponential and x·e^(−x) are within 0.12 px. The binomial and Poisson bar heights match the probabilities. All 22 diagrams were rendered and looked at, and no text overlaps.
- The chapters agree with content/maths.json after the changes below. The notes needed no change.
- Looked up in search results: exponential is the only memoryless continuous distribution (Columbia and William & Mary notes); mean > median > mode is only a tendency, and mode ≈ 3·median − 2·mean is only an approximation. The n − 1 rule was checked by derivation: E[Σ(x−x̄)²] = (n−1)σ².

## Changes (before -> after, reason)
- prob-conditional: "The **sample space** is the list of all possible results" -> "The **sample space** is the set of all possible results". continuous results cannot be listed, as prob-rv says
- prob-conditional: "A and B are **independent** when P(A|B) = P(A). Put this in the chain rule:" -> "A and B are **independent** when P(A|B) = P(A), that is, when learning B does not change the chance of A. Put this in P(A∩B) = P(B)·P(A|B):". names the exact rule used
- prob-conditional: "Use it as a test: compute both sides and compare." -> "Use it as a test: compute both sides and compare. This form also works when P(B) = 0, where P(A|B) is not defined.". P(A|B) = P(A) needs P(B) > 0
- prob-conditional: "Each factor is conditioned on everything before it." -> "Each factor is conditioned on everything before it. The conditions must have positive probability.". condition is in the checked notes, was missing
- prob-conditional: "Statements about separate items are independent." -> "Statements about separate items (no item in common) are independent.". defines "separate"
- prob-rv: "There are too many values to list, so each exact value has probability 0." -> "There are too many values to list, and each exact value has probability 0. (This does not mean the value is impossible: some value will occur, but no single one gets a positive share.)". a reader could conclude that nothing can happen
- prob-rv: ""where":"Always true. For a discrete X watch the ends" -> ""where":"True for every random variable, with a < b. For a discrete X watch the ends". a < b was missing (checked notes have it)
- prob-rv: "ALWAYS true, even if X and Y depend on each other." -> "True even if X and Y depend on each other. (Both means must exist. In exam questions they normally do.)". same correction as in verify_maths.md: both expectations must exist
- prob-rv: "Why is it always true? For every" -> "Why is independence not needed? For every". follows the change above
- prob-rv: "If X and Y are independent, E[XY] = E[X]·E[Y]. If not, the two sides can differ." -> "If X and Y are independent, E[XY] = E[X]·E[Y]. Reason: E[XY] adds x·y·P(X=x)·P(Y=y) over all pairs, and this sum splits into (Σ x·P(X=x))·(Σ y·P(Y=y)). If X and Y are not independent, the two sides can differ.". the reason was missing
- prob-rv: ""where":"Always. For independent X, Y both" -> ""where":"True whenever the variances are finite. Why: expand ((X−μ₁) ± (Y−μ₂))² and average. The two squares give the variances and the cross term gives ±2·Cov. For independent X, Y both". "Always" too strong, and the reason was missing
- prob-rv: "To find E = E[N], use one trial always. With probability 1−p it fails, and you are back at the start." -> "To find E = E[N], look at the first trial. It always costs 1. With probability 1−p it fails, and you are back at the start.". unclear sentence
- prob-rv: "The successful trial is counted. For p = 1/4" -> "The successful trial is counted. The variance comes from the same restart idea: E[N²] = 1 + (1−p)(2E + E[N²]) gives E[N²] = (2−p)/p², and then subtract 1/p². For p = 1/4". variance was given without a reason
- prob-rv: "For p = 0.25 this is 0.6875. It is more than 1/2, because" -> "For p = 0.25 this is 0.6875. For every p strictly between 0 and 1 it is more than 1/2, because". at p = 0 or 1 it equals 1/2
- prob-discrete: "Add the two: odd terms cancel and even terms double." -> "Add the two: odd terms cancel and even terms double. Here q + p = 1 and q − p = 1 − 2p, so twice P(even) is 1 + (1−2p)ⁿ.". missing step between the idea and the formula
- prob-discrete: "Using a binomial when p changes from draw to draw, as in drawing without replacement." -> "Using a binomial when the trials are not independent, as in drawing without replacement.". false as written: the unconditional chance is the same on every draw (prob-conditional shows it); what fails is independence
- prob-discrete: "A page has on average 0.5 errors, following a Poisson distribution. What" -> "A page has on average 0.5 errors, following a Poisson distribution, and different pages are independent. What". independence was assumed only in the answer
- prob-discrete: "For 8 independent pages λ" -> "Independent Poisson counts add, so for 8 pages λ". names the rule used
- prob-continuous: "Two processes that must overlap" -> "Two processes that start too close together". the title contradicted the problem: it asks for a conflict, not a required overlap
- prob-continuous: "If you scale and shift a normal variable, aX + b, it is again normal" -> "If you scale and shift a normal variable, aX + b with a ≠ 0, it is again normal". a = 0 gives a constant
- prob-continuous: "Half the range gives half the value." -> "By symmetry, the integral from 0 to ∞ is half of each.". "half the range" was vague
- prob-continuous: "Median: solve e^(−λm) = 1/2." -> "Variance: E[X²] = ∫₀^∞ 2x·e^(−λx) dx = 2/λ², and 2/λ² − (1/λ)² = 1/λ². Median: solve e^(−λm) = 1/2.". variance was given without a reason
- prob-continuous: "X and Y independent. Rates add, means do not." -> "X and Y independent. Rates add, means do not. Why the share: X comes first at time x with density λ₁e^(−λ₁x) while Y is still waiting, e^(−λ₂x). ∫₀^∞ λ₁e^(−(λ₁+λ₂)x) dx = λ₁/(λ₁+λ₂).". second formula had no reason
- prob-continuous: "class='el'></text>" -> "class='el'>1</text>". exponential curve: the axis tick at x = 1 had an empty label
- prob-stats: "the middle value after sorting. Half of the data lies on each side." -> "the middle value after sorting. At most half of the values are smaller and at most half are larger.". "half on each side" is false for odd counts and for repeated values (4,5,6,8,12 has 2 of 5 on each side)
- prob-stats: "so the squared distances come out a little too small on average. Dividing by n − 1 instead of n corrects this exactly." -> "so the squared distances come out a little too small. If the values are drawn independently, dividing by n − 1 instead of n makes s² equal to the true σ² on average (this is what "unbiased" means).". one sample is not corrected "exactly"; only the average of s² is. Also defines "unbiased", used in the next line
- prob-stats: "For the mean alone there is a shortcut when the count stays the same: change in mean = change in total ÷ count. Here −10/10 = −1." -> "For the mean alone there is a shortcut when the count stays the same: change in mean = change in total ÷ count. Here −10/10 = −1. Turned round, it finds the count: if a correction raises the total by 12 and the mean by 0.5, there are 12/0.5 = 24 values.". the notes' shortcut for finding the count was not covered
- prob-stats: "In the picture: 3(1.678) − 4 ≈ 1.03" -> "In the picture: 3(1.678) − 4 = 1.034". exact value is 1.03504, so ≈ 1.03 was a rounding of a rounding
- prob-stats: "In a symmetric shape with one peak all three are equal." -> "In a symmetric shape with one peak all three are equal (if the mean exists).". condition
- prob-stats: "the **coefficient of variation** σ/μ (μ ≠ 0)." -> "the **coefficient of variation** σ/μ (use it for data with a positive mean).". a negative mean would give a negative spread
- prob-stats: added the formula block for the first n natural numbers. It is in the checked notes but was missing from the chapter. The example (1001 to 1010) was computed by script
- prob-stats: in the number-line picture, "median 4" was drawn under 3.5 and "mean 5" to the right of 5 -> each label is now centred under its own value

## Not confirmed
- Standard results other than those named above were checked by proof or computation, not looked up in a textbook.
