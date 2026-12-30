# Completeness pass: Digital Logic (dl-*)
Chapters agree with verify_digital.md (11 corrected facts). No error was found in content/digital.json; it was not edited.
Every chapter got "How to solve exam questions on this topic" and one summary block. Dictionary: content/glossary/digital.json (177 terms).
Confirmed by "script" = Node.js scripts facts.js / v3.js of this pass (exhaustive tests or simulation). No web source was opened in this pass; definitions are standard textbook knowledge.

| Chapter | Added | Confirmed by |
|---|---|---|
| dl-boolean | truth table and MSB/LSB, positive/negative logic, expression to minterm/maxterm list, XOR cancelling, Post's five tests, partial completeness | script: lists; all 16 two-input functions with and without constants; Post's test against closure for all sets of up to 3 two-input functions (816 sets) |
| dl-kmap | filling a map from an expression, reading a figure with other labels, redundant/selective PIs, function given by conditions, POS with don't cares; caption named a colour that is not on the page | script: exhaustive minimiser |
| dl-tabular | meaning of cheapest, minimal POS example, chart picture for the Petrick example, K-map comparison | script: exhaustive minimiser |
| dl-combinational | adder/subtractor table, MUX as gates, priority encoder table, decoder sizes, Gray converter, parity check, critical path, which edge glitches, static-0 hazard; decoder has an active output only when enabled | script: event simulation of hazards, table generated; decoder and critical path sums by hand |
| dl-flipflops | D latch from SR, clock symbols, preset/clear, load register, mod-M ripple counter with clear, synchronous counter equations and clock periods, counter comparison, LFSR | script: counters, clear state, LFSR; delay sums by hand |
| dl-seq-design | what a state must remember, non-overlapping detector, divisible-by-3 machine, T flip-flop counter, up/down counter; "equal" states now "equivalent" (next states same or equivalent) | script: detectors, remainder and 2's complement machines on all 12-bit inputs, counters |
| dl-numbers | hex digits, digits needed, excess-K, overflow in subtraction, sign-magnitude, code table, 9's and 10's complement subtraction | script: code table; arithmetic by script or hand |
| dl-arithmetic | overflow bit V = C4 xor C3, two-level CLA delays, number of CSAs, paper multiplication picture, Booth with unsigned Q, non-restoring trace, BCD adder | script: V for all 4-bit cases, delays, trace, BCD for all digit pairs |
| dl-float | mantissa/precision, double encoding, special results, overflow/underflow, count of numbers, question-defined format, subtraction, machine epsilon, guard/round/sticky, other rounding directions | script: hex words, counts, rounding cases |
