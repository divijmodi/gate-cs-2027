# Check of chapters, Operating Systems part 2
Chapters: os-io-scheduling, os-contiguous-memory, os-paging, os-virtual-memory, os-file-systems.

## How it was checked
- Every sentence was read and compared with content/os.json (checked notes).
- Recomputed by Node.js script: all six disk scheduling totals, the SSTF example, the C-SCAN/C-LOOK formulas (5000 random request sets, no mismatch), hole placement for four strategies, the best-fit check question, buddy split and join, table page minimums, all five page replacement tables (cells, highlights, fault marks), the Clock picture and total, the FIFO/LRU check question, both matrix loops, inode, linked-file and free-list sizes, most address and time sums. The remaining short sums were redone by hand.
- Diagrams rendered and looked at. The thrashing curve was checked from its coordinates only.
- Pages read: open(2) on man7.org (offset, fork); UIC operating systems notes, chapters 9, 10 and 12 (Clock, stack algorithms, SCAN family, file tables, allocation).

## Changes (before -> after)
os-file-systems
- "[per-process] entry stores the current position (offset)", with a two-table diagram -> each open() makes a system-wide entry that holds the offset; separate opens have separate offsets; parent and child share one after fork. New diagram, and a note on the textbook two-table picture. Reason: open(2); contradicted os-processes and the notes.
- Read block 40 of a linked file: 40 accesses -> 41 (blocks 0 to 40). Reason: the chapter counts blocks from 0, so the cost is i + 1.
- Added the "insert in the middle" row: contiguous 61, linked 32, indexed 1 (60 blocks, after 30). Reason: a trap in the notes that was missing.

os-paging
- Minimum table pages: "divide by entries per table and round up, level by level" -> do this for all k levels, do not stop at 1; 1 page with three levels needs 3 tables. Reason: corrected notes. The worked example (4 and 1113) was already right.

os-io-scheduling
- C-LOOK jump 180 to 10 was a solid line although the caption said the jump is dashed -> dashed, caption names both jumps and says the totals include them.
- Added C-SCAN and C-LOOK formulas, checked on the example (390, 332; without the jump 191, 162). Reason: in the notes, missing in the chapter.

os-contiguous-memory
- Added segmentation with paging. Reason: in the notes, missing in the chapter. Buddy steps and the best-fit check were right.

os-virtual-memory
- No change needed.

content/os.json: no change needed.

## Not confirmed
- Whether the return jump of C-SCAN/C-LOOK counts is a convention. The UIC notes do not say. The chapter counts it unless the question says otherwise and gives both totals.
