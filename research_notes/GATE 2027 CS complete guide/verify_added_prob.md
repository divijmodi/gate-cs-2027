# Check of added text: prob (2026-12-30)
All new blocks of the 5 chapters and the dictionary were read. No old block was removed. Every new numeric example was recomputed in Node.js (scratchpad/add_prob/calc.js, temporary): no wrong number found. The two new diagrams and the six new tables were rendered and looked at: correct. content/maths.json: no error found, not edited.

## Changes (before -> after, reason)
- conditional: overlap "at least P(A)+P(B)−1" -> added "or 0 if that is negative". "Three quick cases" -> added P(B) > 0.
- rv, question table: "find C only for a mean" -> mean = ∫x·shape / ∫shape (C is not needed there either). Row E[(X+c)²], Var(aX+b) had no step for Var -> added a²·Var(X).
- discrete: "Only an average, and no upper limit? Poisson" -> average number of events in time or space; geometric named, because it also has no upper limit. Binomial mode limited to 0 < p < 1 (p = 1 would give n+1). "Exactly k of n" now warns about dependent trials. "A shift changes only the mean" -> changes the mean, not the variance.
- continuous: central limit theorem now says n large, finite variance above 0, variables need not be normal. "Number under the square = 2σ²" -> write the exponent as −(x−μ)²/N (fails for −2x² otherwise). Type table: x·e^(−x) is none of the three.
- stats: median of a discrete variable was wrong when a running total is exactly 1/2 (fair die: 3, should be 3.5) -> case added. Quartiles: both common rules for an odd count, with an example. Binomial median: np if whole, else rounded down or up. Poisson median: λ if whole, else within 0.7 of λ. Note on two modes. "Extreme value moves the median very little" -> usually only a little. Summary: joined σ, class intervals, discrete median added.
- dictionary: added Fair coin or die, Quartiles, Modal class (75 entries); conditions added to P(A|B) and Central limit theorem.

## Looked up
- Central limit theorem (i.i.d., finite mean, 0 < variance < ∞): probabilitycourse.com 7.1.2 (textbook, read). Search summaries of the Univ. of Maryland handout and MIT RES.6-012 agree; those pages were not opened successfully.
- Quartiles: Langford, "Quartiles in Elementary Statistics", J. Statistics Education 14(3): textbooks use several rules, the median rule is common to nearly all.
- Binomial median: abstract of Kaas and Buhrman 1980 (whole mean: mean = median = mode), seen in search results; ⌊np⌋ ≤ m ≤ ⌈np⌉ from Wikipedia citing them. Own test: n ≤ 60, p in steps of 0.01, no exception.
- Poisson median: λ − ln 2 ≤ m < λ + 1/3, Wikipedia citing Choi 1994; the paper itself was not opened. Own test: λ from 0.01 to 60 in steps of 0.01 agrees, and the median equals λ for every whole λ up to 60.
- "All of them occurred in GATE CS papers between 2018 and 2026": the types were matched with the saved paper texts.
