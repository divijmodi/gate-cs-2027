# Completeness pass: COA part 2
Old text was kept unchanged in all six chapters (compared block by block with content/before_complete). No errors were found in the old text or in the notes, so content/coa.json was not edited. Each chapter got a "How to solve exam questions on this topic" table and one summary. Dictionary: content/glossary/coa2.json, 139 entries.
Numbers: sim.js (cache simulator and 5-stage pipeline simulator) for traces and timing; the simulator was first checked against known results (chapter example 12/14/9 cycles; GATE 2021 Set 2 Q.53 16/30 cycles). Simple arithmetic examples were computed in the same script or worked by hand from the formula.

Words by check-chapter.js, before -> after (it also counts field names inside diagrams).
- coa-memory-performance 1991 -> 2779: SRAM/DRAM and average cost, ns to cycles, building a miss penalty (with interleaving), three cache levels, misses per instruction, split cache AMAT.
- coa-cache-mapping 2467 -> 3745: powers of 2, splitting a small address, total cache bits, word-addressable example, hit time, LRU against FIFO, working backwards from tag or line to ways or size, two arrays in conflict and padding, inclusive/exclusive, VIPT.
- coa-io 2281 -> 3088: memory-mapped and isolated I/O, interrupt enable, nesting and latency, three priority methods, interrupt per byte, burst mode.
- coa-pipeline 2019 -> 2549: clock and frequency, MIPS, S = k/(1+stalls), pipelined EX unit, finish-time table, superpipelining and VLIW, find n for a speedup.
- coa-hazards 2777 -> see checker (about 3800): renaming, NOPs, how forwarding is detected, operands read in EX, branch decided in ID, delay slot, static/dynamic prediction, BTB, cycle count with a taken branch.
- coa-secondary 631 -> 1255: HDD/SSD, sector number and back, zoned recording, data rate, seek per track, file in pieces.

## Looked up
- VIPT limit (search extracts): https://www.cse.iitk.ac.in/users/biswap/CS422/L19-VC.pdf and https://comp.anu.edu.au/courses/comp3710-uarch/assets/lectures/week11-part2.pdf
- Branch decided in ID, 1 stall after ALU and 2 after load (PDF text read): https://clcheungac.github.io/comp2611/note/COMP2611_processor_2015Fall_part3.pdf
- Static rule backward taken, forward not taken (PDF text read): https://wiki.eecs.yorku.ca/course_archive/2015-16/F/2021/_media/chapter_4_the_processor_pipelines.pdf
- Inclusion and dropping the L1 copy (search extract): https://archive.nptel.ac.in/content/storage2/courses/106104025/lecture4/4_3.htm
- Interleaved miss penalty method (search extract): https://courses.grainger.illinois.edu/cs232/sp2010/lectures/L17.pdf
- Priority methods (search extract): https://users.utcluj.ro/~baruch/ro/media/siee/lecture/IOS-Methods-IO-2.pdf
- Sector number formula and zoned recording (search extract): Wikipedia, Logical block addressing

## Not looked up
Standard theory judged from general knowledge: renaming, BTB, delay slot, VLIW, superpipelining, interrupt enable bit and nesting, memory-mapped/isolated I/O, SSD, "inclusive does not require a write-through L1".
