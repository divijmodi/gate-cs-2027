# Independent check of content/os.json (Operating System)

## Counts
- 50 past questions solved from ref and idea before looking at the answers (scheduling, paging and semaphore questions by Node.js simulation or full interleaving search, the rest by hand). All 50 answers were right.
- 2022-2026 (37 questions): paper and official key opened again; year, set, number, marks and key match. The 2024 Set 2 and 2026 Set 2 keys were read as rendered pages.
- 2019, 2020 (7 questions): official paper and key pages read. 2021 (6 questions): official scanned key read; question wording read on GATE Overflow only.
- 53 formulas, 24 shortcuts, 144 facts, 45 traps judged. Scripted: fork counts, minimum resources, lost-update range, SCAN/LOOK/C-SCAN/C-LOOK, SJF sum, TLB time, best page size, Belady example, stack property, LRU rule, 1 - p^n (simulation), Amdahl. The rest checked by derivation.
- HRRN (w+b)/b, non-preemptive: confirmed in the Waterloo CS350 slides. IPC, monitors, segmentation, buddy system: confirmed in OSTEP, UIC notes, OpenDSA and Linux manual pages.
- GATE 2020 Q.53: kept. Fault rate on TLB misses only gives 155.0 (or 154.5), inside the official range 154.5 to 155.5. Applying 10% to every access gives over 700, far outside.

## Changes (before -> after)
- At the later reference 3, page 1 has been used 3 times and page 5 twice. MFU would remove 1. The table removed 5, so not MFU. -> At the later reference 3, page 1 has been used 3 times and page 5 twice. MFU would remove 1. The table removed 5, so not MFU. (This keeps the use counts for the whole string. If the count restarted when a page is loaded again, the table would also fit MFU; the official key accepts only optimal, so keep whole-string counts.). Reason: a script shows MFU with counts reset on reload reproduces the whole table, so the working needs its assumption stated
- Next level up = ceil(previous / E), until you get 1. -> Next level up = ceil(previous / E). Do this for all k levels. A level never has less than 1 table.. Reason: counterexample: 1 page with a 3-level table needs 3 tables, but "until you get 1" stops at 1 table
- Remove any process that is not waiting (no request edge) and free its resources. -> Pick any process whose requests can all be met from the free units now (or that has no request). Remove it and free everything it holds.. Reason: the old step removed only processes with no request, so with free units of a multi-instance resource it would report a false deadlock
- per-process table (file descriptors, offset pointer) and system-wide table (one copy of file information, open count) -> per-process table (file descriptors) and system-wide table of open files. In UNIX/Linux the file offset is in the system-wide entry made by open(), so parent and child share it after fork. (Some textbooks draw the offset in the per-process table.). Reason: the old text contradicted the fork fact in os-processes; open(2) manual page says the open file description holds the offset
- Preemption needs hardware support: a timer interrupt. -> Stopping a running job after a time slice needs hardware support: a timer interrupt.. Reason: preemption on an arrival or I/O completion does not depend on the timer
- malloc() enters the kernel only when the heap must grow, so it does not always do so. -> malloc() enters the kernel only when it needs more memory from the OS, so it does not always do so.. Reason: large requests may use mmap instead of growing the heap
- At least two processes can be in the update section together (no lock, or semaphore value >= 2). -> At least two processes can be in the update section together (no lock, or semaphore value >= 2), and there is at least one decrement.. Reason: with only increments the method has no process to pause; the formula list covers that case
- What can happen? -> Which can happen: final counter 5; final counter 1; final counter 0; deadlock of all threads?. Reason: the answer depends on the listed choices
- A = 1, B = 0, X = 0. -> Binary semaphores A = 1, B = 0; shared X = 0. Each line is atomic.. Reason: missing data from the paper
- How many blocks hold the free list? -> Take every block of the disk as free. How many blocks hold the free list?. Reason: the assumption is needed to get the key value
- Which condition guarantees that no other process can finish? -> Which condition guarantees that no other process can finish: X_p + X_q < min of the other Y; X_p + X_q < max of the other Y; min(X_p, X_q) >= min of the other Y; min(X_p, X_q) <= max of the other Y?. Reason: choices were missing
- What is printed? -> Which are true: both processes print x = 2; some process prints x = 4; some thread prints y = 2; every thread prints y = 1?. Reason: choices were missing
- ADDED to os-processes: How a system call works: the library puts the call number and arguments in agreed places (such as registers), then runs a trap instruction. The CPU goes to kernel mode, the kernel uses the number to pick the handler, and return-from-trap goes back to user mode. Reason: the syllabus phrase "System calls" was listed but the mechanism was not taught (OSTEP, Limited Direct Execution)
- ADDED to os-sync: Hoare monitor: signal runs the woken process at once. Mesa monitor (used in practice): the woken process only becomes ready, so it must check its condition again. Use while, not if, around wait. Reason: essential monitor fact (OSTEP, Monitors)
- ADDED to os-contiguous-memory: Segmentation with paging: each segment is itself divided into pages, so a segment does not need one continuous piece of memory. Reason: combined scheme was missing (OSTEP, Smaller Page Tables; UIC notes)
- ADDED to os-file-systems: Reading logical block i (counting from 0), with the control block or index block already in memory: contiguous 1 access, indexed 1 access, linked i + 1 accesses. Reason: access cost is the usual question on allocation methods; follows from the definitions
- ADDED shortcut to os-io-scheduling: C-SCAN (max - H) + max + l; C-LOOK (U - H) + (U - L) + (l - L). Reason: both algorithms were named but no way to compute them was given; tested on 1412 random request sets
- 2019 and 2020 source links -> the IIT Guwahati copies in papers.json, which I opened

- "unverified": removed the line saying buddy system, HRRN and monitors were unchecked (now checked); added that question counts are approximate.
- 12 sources added.

## Not checked
- GATE 2021 question wording against the official paper (over 10 MB, not opened).
- Question counts in "priorityWhy" for 2021 (the 2022-2026 papers were only searched by keyword).
- GATE 2020 Q.53: IIT published only the range, not the working.
- Buddy system external fragmentation: OpenDSA says it is less, not zero, which supports the note. OSTEP mentions only internal fragmentation.
