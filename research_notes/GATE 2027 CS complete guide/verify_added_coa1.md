# Check of added text: coa1
All 64 new blocks read in context. Every new number, trace and flag test recomputed by script (add_coa1/v.js), all correct: program size 1000/1600, loop 6 tests and r3 = 610, flag table over all 65536 pairs of 8-bit numbers, MUX counts for n = 4 to 32, nano 264 against 224 (from the microprogram table itself: 14 words, 13 different, words 6 and 9 equal) and 15168 against 81920, step times, address ranges, decoder example, 640 MB/s, 3.072%.

## coa-isa
- block 39: "compute the sum and check that it is not more than 2^L." -> "and the opcode length may vary, compute the sum Σ Nᵢ × 2^(kᵢ) and check that it is not more than 2^L.". Reason: with a fixed-length opcode this test is wrong
- block 64: "If it is fixed: 2^(opcode bits)." -> "If it is fixed: 2^(opcode bits), minus the opcodes already used.". Reason: the question type is "how many MORE"
- block 64: "Add the length of each fetched instruction." -> "Add the length of each fetched instruction. If an instruction jumps, go on from its target.". Reason: adding lengths fails after a taken jump
- block 64: "Total cycles = Σ count × CPI." -> "Total cycles = Σ count × CPI, plus stall cycles if they are given separately.". Reason: unsafe short form; the chapter's own mistakes list says so
## coa-addressing
- block 17: "once for the address and once for the operand." -> "once for the address and once for the operand. (ARM manuals use the same two words for something else, so follow the definition in the question.)". Reason: the student will meet the other meaning
- block 47: "Immediate and register 0, memory indirect 2, the others 1." -> "Immediate, register and a branch target 0, memory indirect 2, the other modes 1.". Reason: a PC-relative branch reads no operand (table in the same chapter)
- block 47: "If a question asks for a cell just after that, the cell is unchanged." -> "A cell to which no turn stores keeps its old value. Questions often ask for the cell just after the last one.". Reason: "the cell after is unchanged" fails if the loop goes down or another instruction stores there
- block 48: "Total memory accesses = words of instructions fetched + operand reads and writes." -> "If memory gives one word at a time and there is no cache: total memory accesses = instruction words fetched + operand reads and writes.". Reason: condition was missing
## coa-alu
- block 35: "Conditional branches use exactly these tests. C is the carry out of A + B′ + 1." -> "On a CPU with flags, conditional branches use exactly these tests. C is the carry out of A + B′ + 1. If a CPU stores the inverted bit (borrow), swap C = 0 and C = 1 in the last column.". Reason: not every CPU has flags; some store a borrow
- block 53: "Do the addition A + B′ + 1 bit by bit." -> "For A − B do the addition A + B′ + 1 bit by bit; for A + B add directly.". Reason: step was wrong for flags of an addition
- block 53: "n log₂ n for a barrel rotator." -> "n log₂ n for a barrel rotator (n a power of 2).". Reason: condition
- block 54: "A rotator needs n × log₂ n two-input MUXes." -> "For n a power of 2, a rotator needs n × log₂ n two-input MUXes.". Reason: condition
## coa-control
- block 41: "If exactly one signal of the group is always on, use ⌈log₂ nᵢ⌉." -> "If exactly one signal of the group is always on, or if the question gives only the sizes of the exclusive groups and never mentions an idle group, use ⌈log₂ nᵢ⌉ (see the note below).". Reason: see block 48
- block 48: "Find the phrase in the question first." -> "Find the phrase in the question first. If the question says only "groups of mutually exclusive signals" and never mentions "none", the usual exam answer is ⌈log₂ n⌉ for each group. GATE IT 2005 did this: groups of 20, 70, 2, 10 and 23 signals need 5 + 7 + 1 + 4 + 5 = 22 bits in place of 125, so 103 bits are saved. With the "none" code it would be 102, which was not an option. When you are unsure, compute both and look at the options.". Reason: following the old rule gives a wrong answer in a real past question
- block 51: "The word from the micro memory is only the address of a wide word in the nano memory." -> "The control part of a micro word is only the address of a wide word in the nano memory. (The part that chooses the next micro word is not drawn.)". Reason: the micro word also needs next-address information
- block 52: "Only the control part is counted." -> "Only the control part is counted. If each micro word also holds a next address of a bits, add m × a to both sizes. The saving in bits stays the same.". Reason: a question may give the full word; published size formula includes this term
- block 61: "Forgetting the "none" code in a vertical field." -> "Forgetting the "none" code in a vertical field when a group may be idle.". Reason: condition
- block 63: "Vertical: ⌈log₂(nᵢ + 1)⌉ per group, then add. Leave out the +1 only if the question says that exactly one signal of the group is always on." -> "Vertical: add one term per group. Use ⌈log₂(nᵢ + 1)⌉ if a group may be idle ("none or one", "at most one"). Use ⌈log₂ nᵢ⌉ if exactly one is always on, or if idle groups are not mentioned at all. In the last case compute both and check the options.". Reason: old step gives 102 in place of 103 for GATE IT 2005
- block 64: "At most one of n: ⌈log₂(n + 1)⌉ bits. Exactly one of n: ⌈log₂ n⌉ bits. Any subset of n: n bits." -> "At most one of n: ⌈log₂(n + 1)⌉ bits. Exactly one of n: ⌈log₂ n⌉ bits. Any subset of n: n bits. If a question gives only the group sizes and no idle case, ⌈log₂ n⌉ is the usual answer.". Reason: same
- block 64: "encoded, Σ ⌈log₂(nᵢ + 1)⌉ bits." -> "encoded, Σ ⌈log₂(nᵢ + 1)⌉ bits if a group may be idle.". Reason: condition
- block 64: "keeps each different wide word once: m × ⌈log₂ u⌉ + u × w bits." -> "keeps each different wide word once. For m microinstructions with u different control words of w bits: m × ⌈log₂ u⌉ + u × w bits in place of m × w.". Reason: symbols were not defined in the summary
## coa-datapath
- block 12: "so it also goes to the ALU together with the constant 4 (for 4-byte instructions), and the sum goes to Z." -> "so it also goes to the second ALU input. A MUX in front of the first input gives the constant 4 (for 4-byte instructions) in place of Y, and the sum goes to Z.". Reason: the figure has only Y at the first input, so the reader could not see where 4 enters
## coa-memory-interface
- block 49: "because the row lines must be prepared again before the next access." -> "because the chip must first get its bit lines (the column wires) ready again. This is called **precharge**.". Reason: it is the bit lines that are precharged, not row lines
- block 57: "Then rows = words ratio, chips per row = bits ratio, and multiply." -> "Then rows = words ratio, chips per row = bits ratio, round each up, and multiply.". Reason: unsafe if a ratio is not whole
- block 57: "If a free bit is above or between the fixed bits, write each range separately." -> "If a free bit or a chip bit is above or between the fixed bits, write each range separately.". Reason: chip bits above decoder bits also split the range (example in the chapter)
- block 58: "then fill the other bits with 0 for the lowest and with 1 for the highest address." -> "then fill the other bits with 0 for the lowest and with 1 for the highest address. It is one single range only if all other bits are below the fixed bits.". Reason: false without the condition (free bit in the middle)
- block 58: "Block time is then t_addr + t_mem + W × t_bus in place of" -> "With at least W banks, the time for W words is then t_addr + t_mem + W × t_bus in place of". Reason: condition was missing
## Glossary coa1.json
- added: Carry in (Cin); PCout, MARin (signal names); Condition select field; Next address field; Precharge. Reason: used in the chapters but missing.
- PC: added "It grows by the instruction length at each fetch."
## Notes content/coa.json (coa-control, traps)
- "Forgetting the no-operation code in vertical fields." -> "Forgetting the no-operation code in vertical fields when a group may be idle. If a question gives only the sizes of the exclusive groups and never mentions idle, the usual answer is ⌈log2 n⌉ per group (GATE IT 2005: 103 bits saved).". Reason: without the condition the trap gives a wrong answer for that past question.
- coa-alu block 12 (figure): gapX 150 -> 195. Reason: labels input 1 and input 2 covered most of their arrows.

## Sources (all search extracts unless noted)
- GATE IT 2005 Q.49: geeksforgeeks.org page (options 0, 103, 22, 55 read; answer 103 from the search extract of its AMP page, which gave 404 when opened). No official key seen.
- Two-level size: search extract of a slide deck, total = Hm(log Hm + log Hn) + N x Hn, and patent US 4307445. Same as our formula plus the next address term. No textbook page opened.
- Pre-/post-indexed: Stallings-based slides, EA = (A + (R)) and (A) + (R).
- Hardwired design methods: tutorialspoint, Univ. of Wisconsin ECE 352 lecture 26. DRAM precharge: Univ. of Michigan EECS 373 lecture 9.
- ARM use of pre-/post-indexed (offset before or after the access, with write-back): search extracts of Microchip and Microsoft pages.

## Diagrams
Rendered and viewed: ALU operand MUXes, nanoprogramming figure (wide version is fine: no overlap, labels readable, arrows visible, data match the text), data-path figure.
