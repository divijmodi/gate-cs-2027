# Verification: Digital Logic (content/digital.json)

Checked: 31 PYQs, 43 formulas, 23 shortcuts, 125 mustKnow lines, 38 traps (counts before edits).

## Changes

### dl-kmap / mustKnow
- Before: "Checkerboard map (no two 1s adjacent) = XOR or XNOR type. It cannot be reduced in SOP."
- After: "Checkerboard map (1s and 0s alternate everywhere, half the cells are 1) = XOR or XNOR of all the variables. No two 1s are neighbours, so its SOP cannot be reduced."
- Reason: "No two 1s adjacent" alone does not make XOR (a single 1 is a counterexample).

### dl-kmap / shortcuts
- Before: {"title":"Fast PI and EPI count","steps":["For each 1, find the biggest groups containing it.","If a 1 has only one biggest group, that group is an EPI.","List all groups that cannot grow. Count them for the PI number."],"validWhen":"Any K-map up to 4 variables.","failsWhen":"Do not stop after covering all 1s when the question asks for the number of PIs. Redundant PIs count too."}
- After: {"title":"Fast PI and EPI count","steps":["For each 1, find every group containing it that cannot grow (every PI, big or small).","If a 1 lies in only one PI, that PI is an EPI.","List all groups that cannot grow. Count them for the PI number."],"validWhen":"Any K-map up to 4 variables.","failsWhen":"Do not look only at the biggest group. Example Σ(0,1,2,3,5,6,7,8): cell 0 has one biggest group w'x', but it is also in the pair 0,8, and w'x' is not essential. Also, redundant PIs count when the question asks for the number of PIs."}
- Reason: Wrong rule: a brute force over all 4-variable functions found 5224 where the only biggest group of some 1 is not essential.

### dl-tabular / mustKnow
- Before: "Step 6: for the rest use row dominance (delete a row covered by a better or equal-cost row) and column dominance (delete the column that contains all marks of another column)."
- After: "Step 6: for the rest use row dominance (delete a row covered by a better or equal-cost row) and column dominance (delete the column that contains all marks of another column). This finds one minimal answer."
- Reason: Equal-cost row dominance finds one minimum, not all; Petrick needed to list or count all.

### dl-tabular / mustKnow
- Before: "If still stuck, use Petrick's method: write the POS of PIs for each column, multiply out, choose the product with the fewest PIs, then the fewest literals."
- After: "If still stuck, or if you must find or count ALL minimal forms, use Petrick's method on the chart after taking EPIs: write the POS of PIs for each column, multiply out, choose the products with the fewest PIs, then the fewest literals."
- Reason: Equal-cost row dominance finds one minimum, not all; Petrick needed to list or count all.

### dl-tabular / traps
- Before: (new)
- After: "Using row dominance to list all minimal forms -> it can delete equally good answers. In GATE 2026 Set 1 Q.48 it leaves only Q'RS' + PRS' and loses both correct options. Use Petrick's method."
- Reason: Shows the effect on a real question, checked by brute force and against the official key.

### dl-combinational / mustKnow
- Before: "n×2^n decoder: exactly one output is active. Output i = minterm i. Decoder + OR gates makes any function in SOP. Active-low decoder + NAND gate gives the same."
- After: "n×2^n decoder: exactly one output is active when it is enabled. Output i = minterm i. Decoder + OR gates makes any function in SOP. Active-low decoder + NAND gate gives the same."
- Reason: With enable off, no output is active.

### dl-flipflops / mustKnow
- Before: "SR: S=1 sets, R=1 resets, 00 holds, 11 is not allowed (for NOR SR latch)."
- After: "SR: S=1 sets, R=1 resets, 00 holds, 11 is not allowed (NOR latch). The basic NAND latch has active-low inputs: 11 holds and 00 is not allowed."
- Reason: NAND latch forbidden input is the opposite one; was missing.

### dl-seq-design / mustKnow
- Before: "State reduction: two states are equal if outputs are the same for every input and next states are equal (partition method)."
- After: "State reduction: two states are equivalent if, for every input, their outputs are the same and their next states are the same or equivalent (partition method)."
- Reason: Next states need only be equivalent, not identical.

### dl-numbers / mustKnow
- Before: (new)
- After: "Fixed point: the binary point has a fixed place. With f fraction bits, value = (stored integer) / 2^f. Example: 0110.1000 (f = 4) = 104/16 = 6.5."
- Reason: Coverage: fixed point is named in the syllabus but was not taught.

### dl-numbers / mustKnow
- Before: (new)
- After: "Fixed point add or subtract: both numbers must have the same f, then use normal integer addition. Multiply: the product has f1 + f2 fraction bits."
- Reason: Coverage: fixed point is named in the syllabus but was not taught.

### dl-numbers / mustKnow
- Before: (new)
- After: "Fixed point has equal gaps between numbers but a small range. Floating point has a large range, and the gaps grow as the numbers grow."
- Reason: Coverage: fixed point is named in the syllabus but was not taught.

### dl-numbers / formulas
- Before: (new)
- After: {"name":"Signed fixed point range","formula":"−2^(n−1−f) to 2^(n−1−f) − 2^(−f), step 2^(−f)","when":"n bits in 2's complement, f of them after the binary point"}
- Reason: Coverage: fixed point ranges, checked for n = 2..8 and all f < n.

### dl-numbers / formulas
- Before: (new)
- After: {"name":"Unsigned fixed point range","formula":"0 to 2^(n−f) − 2^(−f), step 2^(−f)","when":"n bits, f of them after the binary point"}
- Reason: Coverage: fixed point ranges, checked for n = 2..8 and all f < n.

### dl-arithmetic / mustKnow
- Before: "Booth shift is arithmetic right shift. There are n steps for an n-bit multiplier."
- After: "Booth shift is arithmetic right shift. There are n steps for an n-bit multiplier. If M can be the most negative number −2^(n−1), register A needs one extra bit, because −M does not fit in n bits. Example: n = 4, M = −8, Q = 1 gives +8 with a 4-bit A, but the correct −8 with a 5-bit A."
- Reason: Booth simulated for n = 3..6: n-bit A fails only for M = -2^(n-1), n+1 bits never fails; 0101 pattern costs n, 1010 costs n-1.

### dl-arithmetic / mustKnow
- Before: "Booth is best for long runs of 1s or 0s. Worst case is alternating bits 0101... : n operations."
- After: "Booth is best for long runs of 1s or 0s. Worst case is alternating bits ending in 1 (0101...01): n operations. If they end in 0 (1010...10) it is n−1."
- Reason: Booth simulated for n = 3..6: n-bit A fails only for M = -2^(n-1), n+1 bits never fails; 0101 pattern costs n, 1010 costs n-1.

### dl-float / mustKnow
- Before: "0.1 has no exact binary form. A fraction is exact in binary only if its denominator is a power of 2."
- After: "0.1 has no exact binary form. A fraction in lowest terms ends in binary only if its denominator is a power of 2."
- Reason: Needs lowest terms: 3/6 = 0.1 in binary.

### dl-float / formulas
- Before: {"name":"Product exponent field","formula":"E = E1 + E2 − 127 (+1 if significand product ≥ 2)","when":"single precision, result normal"}
- After: {"name":"Product exponent field","formula":"E = E1 + E2 − 127 (+1 if the significand product, after rounding, is ≥ 2)","when":"single precision, result normal"}
- Reason: Rounding can also carry the significand up to 2.

## PYQs
- All 31 were solved before reading the answers (Node.js scripts, plus reasoning for the glitch, latch and CLA questions). All 31 answers match; no PYQ was changed.
- 29 have an official key entry (2021, 2023-2026) and all 29 match in year, set, question number and value. The 2024 keys, 2026 Set 2 key and 2021 key (a scan) were read as rendered pages; the others from aligned text.
- Question text was checked in the official papers for 2023-2026. Figures seen rendered: 2025 Set 1 Q.59, Q.60; 2025 Set 2 Q.43; 2023 Q.43; 2024 Set 1 Q.28; 2024 Set 2 Q.50; 2026 Set 1 Q.48; 2026 Set 2 Q.59.

## Not confirmed
- GATE 2015 Set 3 Q.43 and the 2016 Set 1 CLA question: official keys not opened. 3 was recomputed; Θ(log n) follows from the fan-in argument. keyVerified stays false. The 2016 page was only partly readable, so its options come from a summary.
- 2021 questions: wording read on GATE Overflow, not in the official paper (image PDF).
- 2023 Q.21 and Q.44 figures: read from text labels, not seen as pictures.
- "How often asked" lines were checked against the 2022-2026 papers; the 2021 part was not checked question by question.
- Theory lines were judged by derivation, brute force or standard knowledge; no textbook page was opened for them.
