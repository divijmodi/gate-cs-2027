# Check of added text, Operating Systems part 2
Chapters: os-io-scheduling, os-contiguous-memory, os-paging, os-virtual-memory, os-file-systems, and their entries in content/glossary/os.json.

## How it was checked
- All new blocks were read and judged, and each chapter was read in order against content/os.json. No old block was removed or changed by the writer (added.js).
- Every new example and trace was recomputed by script (scratchpad add_os2/re.js): all numbers were right, including the short-view OPT (5 faults, full OPT 4) and its frame table, the five-algorithm fault, the loop (20, 20, 8; 5, 5, 5), TLB size and fault averages, page sharing, segment and buddy addresses, 403 blocks. The same OPT code gives 6 for GATE 2025 Set 1 Q.54, as in the notes. The path reads (7) and permission digits were checked by hand.
- The two new diagrams (short-view OPT, disk layout) were rendered and looked at. Both match the text.

## Changes (before -> after)
os-contiguous-memory
- Buddy step "split from the largest block" -> take the smallest free block that is large enough. Reason: wrong when a smaller sufficient block is free (free 512 and 128, request 100).
- Segment + paging example compared offset 2576 with "the limit of segment 2", but the chapter's table gives segment 2 the limit 900, which would trap -> the example now states its own limit, 4000, and mentions the trap.
- 50-percent rule "up to one third" -> about one third may be unusable (N/2 out of 1.5N), a statistical estimate.
- Added: in simulations first fit and best fit usually beat worst fit.
os-paging
- Hashed page table "each process has its own hash table" -> claim removed (Wikipedia describes one shared table as the normal case; the course slides do not say). Added why the list exists, and the difference from an inverted table.
- "Everything about the count of entries uses the virtual address" -> normal page tables only; an inverted table counts frames.
- "This rule fails if the cache uses virtual addresses" -> only the cache part fails, not the TLB part.
- Set-associative TLB: the ASID is stored with the tag.
os-virtual-memory
- Short-view OPT: added the case that all resident pages are visible (remove the farthest).
- Aging: "smallest number was unused for the longest time" -> an approximation, with ties.
- Exam steps: a first use is always a fault; ties when excluding an algorithm; matrix rules need an empty start and LRU or FIFO; count over the whole string if LFU/MFU questions say nothing (fits the 2025 Set 2 key in the notes).
os-file-systems
- Insert step: the "shorter side" sentence stood after linked allocation -> moved to contiguous. Linked: no reads at the start, 2 writes in the middle. Indexed: only if the index block is in memory.
- Maximum size: which level goes with k² and k³.
os-io-scheduling
- LOOK with all requests on one side is one trip in either direction. Fixed start time per seek. "Sequential sectors" -> neighbouring sectors on one track.
Dictionary: "Hashed page table" reworded; added 50-percent rule, Dynamic loading, Aging (page replacement), Index block.
content/os.json: no change needed.

## Sources
- Hashed and inverted tables: Brooklyn College CISC 3320 slides (huichen-cs.github.io, mainmempagetbl.pdf); Wikipedia "Page table"; UIC notes ch. 8.
- 50-percent rule: UIC notes ch. 8 (0.5 N lost, first fit). One third, and first/best fit against worst fit: search results only (Silberschatz slides).
- TLB: Berkeley CS162 lecture 16 (index from page number bits, ASID in the entry). The index/tag split itself: search result only (a patent text).
- OPT with limited look-ahead: w3colleges.org solution of GATE 2025 Set 1 Q.54.
- FAT: Microsoft FAT specification (FAT16 at most 65524 clusters, bad cluster value 0xFFF7, two reserved entries). It supports "slightly less than 2^16". The one-index-block limit is arithmetic.

## Not confirmed
- Whether an LFU/MFU count continues after a page is removed is a convention; only the one GATE key supports it.
