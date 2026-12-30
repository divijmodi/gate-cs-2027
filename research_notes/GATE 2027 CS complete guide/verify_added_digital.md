# Check of added text: digital (9 dl-* chapters, glossary)
All new blocks read in the context of the whole chapter. content/digital.json was not changed. No old block had been removed without a replacement.

Recomputed by script (add_digital/v.js), all agree with the text except the K-map error below: exhaustive minimiser for every new K-map, tabular and Petrick example; Post's test against closure for all sets of 1 to 3 two-input functions; adder and borrow tables; T up/down counters, the 0-3-1-2 counter, up/down counter, ripple counters with clear (mod 6, mod 10; synchronous clear mod 11), LFSR with XOR and XNOR; 101 detector with and without overlap; divisibility machine for 0 to 4095; V = C4 xor C3 for all 4-bit cases; Booth with unsigned Q; non-restoring trace; BCD adder for all digit pairs; CLA delays 9/10 and 5/7/8; float words, rounding cases, 0x43D0; code table.
Checked by hand only: critical path, hazards (glitch direction), counter clock periods, number of carry save adders, MUX table.
Rendered and viewed: all 6 new or changed diagrams (kmap 35, tabular 32, seq-design 10 and 18, arithmetic 27, float 32) and every new table and formula. Colours match the captions.

Looked up (web search results and their excerpts; the full pages were not opened): Post's theorem (Pelletier and Martin 1990; Wikipedia), IEEE 754 rounding directions and guard/round/sticky (CMU 15-213, UCSD CSE 140, USC CS 356, Utah CS 6210 slides), preset/clear both active (74LS74 datasheets, LibreTexts), LFSR maximum length and stuck state (Wikipedia, OpenTitan), two-level CLA (NYU notes: carries at 5, inner carries at 7, sum at 9 because the XOR counts 2), Booth with an extra 0 for unsigned operands (UMBC, NTU), redundant and selective prime implicants (GeeksforGeeks, BYJU'S).

## dl-numbers
- block 51: "then 253 + 1 = 254." -> "then 253 + 1 = 254. If no carry comes out, the answer is negative and its size is 999 minus the sum: 278 + 467 = 745 gives −(999 − 745) = −254.". Reason: the no-carry case of the 9's complement was missing
- block 57: "Arithmetic right by k is floor(x / 2ᵏ)." -> "2's complement: arithmetic right by k is floor(x / 2ᵏ).". Reason: holds only for 2's complement
- block 58: "so first ask: sign-magnitude, 1's complement or 2's complement, and how many bits?" -> "so first ask: unsigned, sign-magnitude, 1's complement or 2's complement, and how many bits?". Reason: unsigned was missing
- block 58: "The rule "different signs never overflow" is for addition." -> "The rule "different signs never overflow" is for addition of signed numbers.". Reason: condition
- block 59: "to read a number, give the MSB the weight −2ⁿ⁻¹." -> "to read a number, give the MSB the weight −2ⁿ⁻¹. Only −2ⁿ⁻¹ itself has no positive partner.". Reason: exception was missing
- block 59: "Sign extension copies" -> "In 2's complement, sign extension copies". Reason: not true for sign-magnitude
- block 59: "Addition overflows only when" -> "2's complement addition overflows exactly when". Reason: the summary item must carry its condition
- block 59: "An arithmetic right shift by k gives" -> "In 2's complement an arithmetic right shift by k gives". Reason: condition
## dl-boolean
- block 72: "De Morgan: swap AND and OR, complement every literal, keep the brackets." -> "De Morgan: swap AND and OR, swap 0 and 1, complement every literal, and keep every group in brackets. For an XOR, invert just one of its inputs.". Reason: constants and XOR were not covered, so the step was unsafe
- block 72: "Count the rows you may choose freely, say k. The answer is 2^k." -> "If each row is free or fixed, count the free rows, say k: 2^k functions. If rows are tied in pairs (self-dual), count one per pair. If the number of 1s is fixed, use C(rows, 1s).". Reason: 2^k fails for "number of 1s fixed" questions (neutral functions in the same chapter)
## dl-kmap
- block 24: "If it is needed in no minimal answer it is also called **redundant**. If you must choose between some non-essential PIs, as in the don't care example below, they are often called **selective**." -> "If the EPIs together already cover all its 1s, it is called **redundant**, and no minimal answer uses it. The other non-essential PIs are called **selective**: you choose among them to cover what is left, as in the don't care example below.". Reason: the usual definition of redundant is "all its 1s are covered by EPIs"; the old one gives other counts, e.g. in Σ(0,2,4,5,7,8,10,15) the PI A'C'D' is in no minimal answer but is selective
- block 36: "Cells 0 and 8 lie only in the corner block: B'D'. Cell 13 lies only in the centre block: BD. Both are essential." -> "Cell 8 lies only in the corner block 0, 2, 8, 10: B'D'. (Cell 0 does not prove this, because it is also in the PI A'D' = 0, 2, 4, 6.) Cell 13 lies only in the centre block: BD. Both are essential, and they cover 0, 7, 8, 13 and 15.". Reason: FALSE: with X at 2, 4, 6 cell 0 also lies in A'D'
- block 42: "gives AB. So F' = C' + AB and F = C(A'+B')." -> "gives AB. So F' = C' + AB and F = C(A'+B'). (With X at 6 the block 4, 6, 12, 14 gives BD' instead, so C(B'+D) is equally short.)". Reason: a second minimal POS exists; the text suggested only one
## dl-tabular
- block 46: "Take the EPIs, then use Petrick on the rest." -> "Take the EPIs, then use Petrick on the rest, without row dominance.". Reason: dominance loses answers
- block 48: "delete a dominated (smaller) row and" -> "delete a dominated (smaller) row, if the larger row does not cost more, and". Reason: condition of the rule was missing
## dl-combinational
- block 41: "Two changed bits cancel, so they are not found." -> "Two changed bits cancel, so they are not found. In general every odd number of errors is found and every even number is missed.". Reason: complete rule
## dl-flipflops
- block 14: "A circle on them means they are active-low: a 0 makes them act." -> "A circle on them means they are active-low: a 0 makes them act. Never make preset and clear active together: they give opposite orders, and if both are released together you cannot predict the state. In normal clocked work both are inactive.". Reason: the forbidden case was missing (74LS74 datasheet)
- block 38: "then 6 for a very short moment, then 0." -> "then 6 for a very short moment, then 0. It is enough to watch the bits that are 1 in M: counting up from 0, M is the first number in which all these bits are 1.". Reason: reason why Q0 need not be watched
- block 53: "since the all-zero state only leads to itself." -> "since the all-zero state only leads to itself. This maximum is reached only if the right outputs are fed back. For example, with new bit Q2⊕Q1⊕Q0 the start 001 gives only 4 states: 001, 011, 110, 100. So always trace.". Reason: a student could think that every LFSR has 2ⁿ − 1 states
- block 57: "Divide the clock by the number of states in the cycle. For chained counters multiply the moduli." -> "Write the output over one full cycle and see after how many clocks it repeats; divide the clock by that. The last bit of a mod-M counter normally gives f/M, but Q0 of a binary mod-8 counter gives f/2. For chained counters multiply the moduli.". Reason: UNSAFE: dividing by the number of states is wrong for lower outputs
- block 57: "Add clock-to-Q, the slowest gate path and setup. Then f = 1/T." -> "Synchronous: add clock-to-Q, the slowest gate path and setup. Ripple: n × t_pd. Then f = 1/T.". Reason: wrong for a ripple counter
- block 59: "A mod-M counter has M states and needs ⌈log₂ M⌉ flip-flops" -> "A mod-M counter has M states and needs at least ⌈log₂ M⌉ flip-flops". Reason: ring and Johnson counters need more
- block 59: "output i has frequency f/2ⁱ" -> "output i (i = 1 for the first) has frequency f/2ⁱ". Reason: index base
- block 59: "the fastest path must be at least the hold time" -> "clock-to-Q plus the fastest gate path must be at least the hold time". Reason: clock-to-Q belongs to it (formula in the chapter)
## dl-seq-design
- block 52: "Group by the full output row, then split" -> "Group by the full output row (Moore: by the output of the state), then split". Reason: step did not fit Moore tables
- block 54: "group the states by output row, split" -> "group the states by output, split". Reason: valid for Mealy and Moore
## dl-arithmetic
- block 19: "the carries inside the blocks at 7, and the last sum at 8." -> "the carries inside the blocks at 7, and the last sum at 8. (Some books count an XOR as 2 delays and get other totals, so use the gate delays of your question.)". Reason: university notes give 9 for the same adder with a 2-delay XOR
- block 27: "Each row is M or 0, moved one place to the left." -> "A row is M (amber) if its multiplier bit is 1 and 0 if not. Each row starts one place further left than the row above.". Reason: the marked cells were not explained and "moved one place" was wrong for bits 2 and 3
- block 36: "With 01111 it does +16 − 1, which is right." -> "With 01111 it does +16 − 1, which is right. If M is unsigned, put a 0 in front of M too, or its top 1 is read as a minus sign.". Reason: the multiplicand is also read as signed
- block 58: "Use only Q. Add a 0 on the right" -> "Use only Q (signed). Add a 0 on the right". Reason: condition
- block 60: "and works for signed Q; alternating bits" -> "and works for signed M and Q (put a 0 in front of unsigned ones); alternating bits". Reason: unsigned case
## dl-float
- block 23: "any operation with a NaN" -> "arithmetic (+ − × ÷) with a NaN". Reason: a comparison with NaN gives true or false, not NaN
- block 24: "Overflow** in floating point means the size of the result is too large for E = 254." -> "Overflow** in floating point means that the result, after rounding, is larger in size than the largest finite number.". Reason: clearer and exact
- block 35: "often called the **machine epsilon** of single precision." -> "often called the **machine epsilon** of single precision. (Some books use this name for half of it, 2⁻²⁴, the largest relative rounding error.)". Reason: two definitions are in use
- block 55: "less than half" -> "less than half (000: nothing is lost)". Reason: G R S = 000 is exact
- block 63: "e = E − 127, then move the point in 1.F." -> "If E is 0 or 255 use the special table. Else e = E − 127, then move the point in 1.F.". Reason: unsafe for special words
- block 63: "multiply the significands, normalise." -> "multiply the significands, normalise (add 1 to E if the product is 2 or more), round.". Reason: the exponent step was missing
- block 63: "Add k to the exponent field, then set the sign." -> "Add k to the exponent field. For −2ᵏ also flip the sign bit.". Reason: "set the sign" could be read as S = 1, wrong for a negative number
- block 63: "Think of rounding only if the numbers need more than 24 bits." -> "Think of rounding if a number or a result needs more than 24 bits.". Reason: results need rounding too
- block 63: "Else align, add, normalise." -> "Else align, add, normalise, round.". Reason: last step was missing
## glossary/digital.json
- "Redundant prime implicant": "A prime implicant that no minimal answer uses." -> "A prime implicant whose 1s are all covered already by the essential prime implicants. No minimal answer uses it.". Reason: usual definition
- new "Selective prime implicant": "A prime implicant that is neither essential nor redundant. You choose among these to cover the 1s that the essential ones leave."
- "Hazard": "The possibility of a glitch. A static-1 hazard is a short 0 in an output that should stay 1." -> "The possibility of a glitch. A static-1 hazard is a short 0 in an output that should stay 1. A static-0 hazard is a short 1 in an output that should stay 0.". Reason: static-0 was missing
- "Parity bit": "An extra bit that makes the total number of 1s even (even parity) or odd (odd parity). It finds a single wrong bit." -> "An extra bit that makes the total number of 1s even (even parity) or odd (odd parity). It finds a single wrong bit, but not two.". Reason: limit
- "Preset and clear": "Inputs that force a flip-flop to 1 (preset) or 0 (clear). The asynchronous kind does not wait for the clock." -> "Inputs that force a flip-flop to 1 (preset) or 0 (clear). The asynchronous kind does not wait for the clock. Both must never be active together.". Reason: forbidden case
- "LFSR": "A shift register whose new bit is the XOR (or XNOR) of some of its outputs." -> "A shift register whose new bit is the XOR (or XNOR) of some of its outputs. With n flip-flops a cycle has at most 2ⁿ − 1 states.". Reason: maximum length
- "Infinity (∞) in floats": "A special value for results that are too large. E is all 1s and F is 0." -> "A special value for results that are too large, or for a non-zero number divided by 0. E is all 1s and F is 0.". Reason: second source of infinity
- new "Characteristic table": "A table that gives the next state of a flip-flop for each input. It is used in analysis."
- new "Overflow (floating point)": "The rounded result is larger in size than the largest finite number. With the default rounding it becomes infinity."
