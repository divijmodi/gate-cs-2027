# Completeness pass: Operating System (os)

Scripts: scratchpad cmp_os (verify.js computes every new number and trace, look.js the short-view OPT, g1-g4.js insert the blocks). Originals: content/before_complete. Old text is kept; no error was found in chapters or notes, so content/os.json is unchanged. Items without a named web source are standard textbook statements written from knowledge and checked by reasoning, not looked up separately.

Word counts are those of check-chapter.js (they include JSON field names).

## os-processes (2461 -> 3462 words)
What runs after a trap, fault or interrupt; interrupt vector; privileged instructions; which library calls always enter the kernel; ready and device queues, CPU-bound and I/O-bound; example on counting ready-queue entries; limits per state; output orders with wait (verify.js "fork order"); exam section; summary. "Subreaper" explained.

## os-threads (1549 -> 2331 words)
Benefits; concurrency against parallelism; create and join; effect of return, exit, exec and fork on threads (man7.org fork(2): the child has one thread, the caller); CPU share example; user/kernel table; exam section; solving Amdahl for S (verify.js); summary.

## os-ipc (945 -> 1572 words)
Producer/consumer code for the circular buffer; deadlock with blocking send/receive; four pipe rules, SIGPIPE and byte stream (man7.org pipe(7)); comparison table; exam section; summary.

## os-sync (2555 -> 3783 words)
Lost updates in loops (verify.js, full state search: 2 to 6); atomic statements and listing orders (verify.js); bakery algorithm; compare-and-swap and fetch-and-add; semaphore with sleep list; barrier (verify.js: all outputs); monitor code; priority inversion; exam section by question type; summary.

## os-deadlock (1853 -> 2698 words)
Sum of maxima < R + n; ordering example; counting safe sequences; smallest free units; cost m × n²; claim edges; choosing victims that hit all cycles (all by verify.js); exam section; summary.

## os-cpu-scheduling (2180 -> 3192 words)
Decision moments; utilisation and throughput; LJF/LRTF trace; efficiency with short bursts; full HRRN run; feedback queue run; several CPUs with example and chart; FCFS without a chart; exam section; summary. Numbers from verify.js.

## os-io-scheduling (1593 -> 2247 words)
Sector number backwards, cylinders from capacity; transfer rate; random sectors on given tracks; SSD; controller and driver; exam section; summary. Numbers from verify.js.

## os-contiguous-memory (1643 -> 2443 words)
Fixed partition example; 50-percent rule (only as a rough estimate; Silberschatz course slides); swapping; dynamic loading and linking; segment address bits; segment + page translation; buddy address by XOR; exam section; summary. Numbers from verify.js.

## os-paging (2185 -> 3186 words)
Entry size; shared pages; two-level walk; page size so that a table fits; hashed page table; cache with TLB; TLB size and set-associative TLB; TLB with page faults; exam section; summary. Numbers from verify.js.

## os-virtual-memory (2088 -> 3120 words)
Temporal and spatial locality, swap space, prepaging; OPT with a short view (example and frame diagram, look.js); aging bits; one fault under five algorithms, and finding the algorithm from a frame table; loop over N pages (verify.js: 20, 20, 8 faults); minimum frames; "row-major" named; exam section; summary.

## os-file-systems (2068 -> 2970 words)
Disk layout diagram (boot block, superblock, maps, inodes, data; OSTEP ch. 40); mounting; access methods; path lookup with disk reads; permission bits; limits of one index block and FAT; total blocks including pointer blocks; exam section; summary. Numbers from verify.js.

Total 21120 -> 31004. Dictionary: content/glossary/os.json, 245 terms.

Sources read: man7.org fork(2) and pipe(7). Seen in search results only: bakery algorithm (University of Washington cs425 lecture notes), safety check cost m × n² (MIT algorithm wiki; LSU slides give it for detection), 50-percent rule (first-fit estimate, course slides), file system layout (OSTEP ch. 40).
