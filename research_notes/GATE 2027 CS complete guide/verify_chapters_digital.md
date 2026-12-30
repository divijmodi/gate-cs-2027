# Check of Digital Logic chapters, part digital
Chapters: dl-boolean, dl-kmap, dl-tabular, dl-combinational, dl-flipflops, dl-seq-design, dl-numbers, dl-arithmetic, dl-float.

## Method
- Node.js: Boolean identities by truth table; minimum NAND/NOR counts by exhaustive search; all PIs, EPIs and minimal SOPs of the main K-map and tabular examples; joining pairs; full adder with 9 NANDs; full subtractor; MUX, comparator, priority encoder; counter traces; 101 detectors (Mealy and Moore) on random input; JK mod-5 counter with unused states; state reduction; Booth trace and counts; restoring division; base conversions; every float hex word, limits and rounding cases.
- By hand: delay sums, BCD, Gray, endian, tiny float format, carry save, excitation table, carry lookahead formulas, definitions.
- All 43 diagrams rendered and looked at; the redrawn waveform was rendered again.
- No worked answer, table or trace was wrong.

## Sources opened
- ROM/PLA/PAL: bob.cs.sonoma.edu/testing/sec-pld.html. Chapter table is right.
- Race-around: learn.circuitverse.org/docs/seq-design/race-conditions.html.
- Setup and hold, NAND latch: Wikipedia, Flip-flop (electronics). Definitions are right.
- 9-NAND full adder: Wikipedia, Adder (electronics); wiring also simulated.
- IEEE 754 special values: Wikipedia, Single-precision floating-point format. Chapter tables are right.

## Changes (before -> after)
- kmap: "For each 1, find the largest groups" -> "find every PI that contains it, big or small", with the example Σ(0,1,2,3,5,6,7,8). The old rule can call a non-essential PI essential. Corrected in the notes, missing here.
- kmap: checkerboard was "no two 1s touch" -> 1s and 0s alternate everywhere. A few separate 1s are not XOR.
- flipflops: added the NAND SR latch (11 holds, 00 not allowed). In the notes, missing here.
- flipflops: race-around now says the clock pulse must last longer than the latch delay.
- flipflops: latch waveform had D falling at the same moment as the clock, so the held value was unclear -> D falls later.
- boolean: "no consensus term present, so nothing more can be removed" is not a valid proof -> each term is the only cover of a row, and no literal can go.
- tabular: added the rule that pairs join only if their differences are equal.
- numbers: added the fixed point range formulas, the comparison with floating point, and the sign-bit form of the overflow test. In the notes, missing here.
- arithmetic: division now says the divisor is in M and A has one extra bit; Booth extra-bit example (M = -8, Q = 1); alternating bits ending in 0 need n - 1 operations.
- float: product exponent +1 is decided "after rounding", as in the notes.
- combinational, seq-design: no change.

## Unconfirmed
- Nothing left open in the chapters.
