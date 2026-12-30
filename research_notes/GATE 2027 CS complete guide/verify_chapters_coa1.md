# Chapter check: COA part 1
Chapters: coa-isa, coa-addressing, coa-alu, coa-control, coa-datapath, coa-memory-interface.

## Chapter changes (before -> after)
- coa-isa: "Interrupts are checked at the end, after the present instruction is complete." -> "Interrupts are checked at the end, after the present instruction is complete. After the PC is saved, the cycle starts again at Fetch, now with the first instruction of the interrupt routine.". Reason: the drawn box had no way out and the text did not say what happens next.
- coa-isa: "T = clock period, f = clock frequency = 1/T. One program on one CPU." -> "T = clock period, f = clock frequency = 1/T. One program on one CPU. If the time is given and T is asked, turn it around: T = CPU time / total cycles, where total cycles = Σ (count × CPI) of all types.". Reason: shortcut 'clock period from execution time' of the notes was missing.
- coa-isa: "(missing)" -> "Three groups of instructions / [list] / CALL is a jump that also remembers the way back. It saves the **return address**, which is the address of the instruction after the CALL. Some machines save it on the stack, others in a register. RETURN puts that address back into the PC.". Reason: instruction groups and CALL/RETURN are in the notes' mustKnow but were not taught.
- coa-alu: "Only the carry (thick lines) connects neighbours." -> "Only the carry (thick lines) connects neighbours. M also goes to the XOR gate inside every slice (not drawn).". Reason: figure shows M only at C₀; a reader could think it goes nowhere else, the very mistake listed at the end.
- coa-alu: "so a signed number is divided by a power of 2:" -> "so a signed number is divided by a power of 2 (rounded down if it does not divide exactly):". Reason: not exact division for e.g. −5 >> 1 = −3.
- coa-alu: "M507 226V190" -> "M507 226V182". Reason: arrow stopped short of the MUX.
- coa-control: "A name ending in `in` loads a register from the bus." -> "A name ending in `in` loads a register from the bus. (`Zin` is the exception: it loads Z from the ALU output.)". Reason: Zin does not load from the bus, which carries Rb in that step.
- coa-control: "and the flags. Logic gates combine these and make the signals." -> "and the flags. If memory can be slow, there is also a "memory ready" input, and the counter waits for it. Logic gates combine these and make the signals.". Reason: 'memory ready' is in the figure but was never explained.
- coa-control: "In fact all seven bus destinations are in one group." -> "In fact all seven `in` signals of the "Bus destination" group are never on together, so they share one field.". Reason: says why; Zin is not loaded from the bus.
- coa-control: "The decoders add delay." -> "The fifth field, PC step, is 0 here and is not drawn. The decoders add delay.". Reason: figure shows 4 of the 5 fields.
- coa-control: "The address field must be able to reach every word." -> "The address field must be able to reach every word. The other way round: a full address field of a bits means the control memory has 2^a words.". Reason: reverse form (used in the notes' shortcut) was missing.
- coa-datapath: "because the 100 ps steps waste half of their cycle." -> "because the short steps waste time: a 100 ps step wastes half of its 200 ps cycle, and the 150 ps ALU step wastes a quarter.". Reason: ALU step also wastes 50 ps.
- coa-memory-interface: "(missing)" -> "Too many rows for one decoder / Suppose there are 16 rows but you only have 2×4 decoders. A decoder has an **enable** input: when enable is off, all its outputs are off. So build a tree. Four decoders give the 4 × 4 = 16 chip selects. One more decoder in front turns on exactly one of these four. Total: 4 + 1 = 5 decoders. The first decoder gets the 2 highest address bits. The other four all get the next 2 bits. / The general method: divide the number of rows by the number of decoder outputs, round up, and repeat with the result until you reach 1. Then add all the results. For 16 rows: 16/4 = 4, 4/4 = 1, sum 5. Use this when the number of rows is a power of 2.". Reason: decoder tree is a shortcut in the notes and a check question uses it, but it was never taught.
- coa-datapath: "An arrow into a box is an "in" control signal. An arrow out of a box to the bus is an "out" control signal." -> "An arrow from the bus into a register is an "in" control signal. An arrow from a register to the bus is an "out" control signal.". Reason: arrows into the ALU and into memory are not register "in" signals.
- coa-addressing: no change needed.

## Changes in coa.json (before -> after)
- memory-interface shortcut "Address range from chip select logic", failsWhen: "If a free bit lies between fixed bits" -> "If a free bit lies between or above the fixed bits". Reason: a free bit above the fixed bits also gives separate ranges.
- addressing PYQ 2021 Set 1 Q.55: "locations 3000 to 3020 all hold 50" -> "locations 3000 to 3010 all hold 50". Reason: Testbook copy of the question (page opened) says 3010, and a search extract agrees. Answer 50 is the same. Official paper not opened.

## What was checked
- Every sentence read. All six chapters are complete: beginning, worked examples, mistakes list and closing checks are there, and each phrase of the 2027 syllabus for them is taught. Data-path is a support topic.
- Each mustKnow, formula, shortcut and trap of coa.json compared with the chapter; the missing ones were added (above). The corrections of verify_coa.md are reflected.
- Examples, checks and tables recomputed in Node.js: field sizes, expanding opcode, CPI, Amdahl, all addressing modes, branch offset, loop trace, 8 arithmetic settings, all 4-bit signed and unsigned comparisons, ALU delay, rotator trace, every hardwired equation and every microprogram word against the step table, control memory sizes, nano memory, single and multi-cycle time, address ranges, aliases, refresh, interleaving. A few one-step answers were checked by hand. No wrong answer was found.
- All 23 diagrams rendered and looked at before the last caption change.
- Looked up (search extracts of university notes unless said): horizontal and vertical microcode (uomustansiriyah.edu.iq, Stallings slides), N xor V and C = 0 tests (ARM blog), overflow as carry in xor carry out of the MSB (cs.umd.edu, Cornell ECE 2300), full and partial decoding (tamu.edu, ubc.ca), DRAM refresh row by row (utah.edu, maine.edu).

## Not confirmed
- Official 2021 paper not opened.
- n log2 n MUX count of a barrel rotator, nanoprogramming and the other standard theory were judged by reasoning, not looked up.
- site/data still holds the old text until the site is built again.
