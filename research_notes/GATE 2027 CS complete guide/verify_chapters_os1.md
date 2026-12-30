# Check of OS chapters, part os1
Chapters: os-processes, os-threads, os-ipc, os-sync, os-deadlock, os-cpu-scheduling.

## Method
- Node.js: all fork counts and prints; lost-update ranges with and without a semaphore; both semaphore print programs and the two-waits program (every interleaving); state search for turn, two flags, Peterson (both orders), test-and-set, lock variable; units 3, 4, 6 (deadlock at 10, none at 11); Banker safe sequences and both requests; detection table; all schedules, averages, response times and the I/O example; Amdahl; 1 - p^n; exponential average.
- By hand: thread timeline (8 and 12 ms), circular buffer states, semaphore value (4 - 9 + 3), wait-for and resource graphs, round robin quantum example, n = 4 units example, the short check answers, all definitions.
- All 31 diagrams rendered and looked at.
- Opened: fork(2) manual page; OSTEP chapter on condition variables. Other statements judged from general knowledge and the checked notes.
- No worked number, table or trace was wrong.

## Changes (before -> after)
- processes: malloc enters the kernel "only when the heap must grow" -> "only when it needs more memory from the OS". Correction in the notes (mmap) was missing.
- processes: added call number, handler, return-from-trap. Added to the notes, missing here.
- processes: both continue "from the line after fork()" -> "from the point where fork() returns". Old text is wrong for fork() && fork().
- processes: wait() "blocks until one child ends" -> also says it returns at once if a child has already ended.
- processes: zombie timeline showed the parent in wait() from 7 to 9 -> parent goes on after wait() at 7. The child is already a zombie, so wait() does not block.
- processes: "How many A and B are printed" -> "How many times is each print executed". Avoids the buffer issue.
- threads: caption "runs" -> "can run" (many-to-many has two arrows from U2).
- ipc: caption now says the drawn buffer is full; end-of-file also needs an empty pipe.
- sync: two flags, bounded waiting "No" -> "Not reliable (*)" with a paragraph. State search: no overtaking while your flag is up, but both can hang; sources differ on the label.
- sync: bounded waiting "so nobody starves" -> "together with progress". Alone it is not enough.
- sync: range formula now covers all-negative changes.
- sync: philosophers diagram was mirrored. Facing the centre, the drawn P1 was on P0's left, but holding left forks means waiting for the right neighbour. P1/P4 and P2/P3 swapped, seating stated.
- sync: added Hoare and Mesa monitors and "while, not if". Added to the notes, missing here.
- cpu-scheduling: SRTF also chooses again when a process ends (the table already did so).
- cpu-scheduling: added how the OS chooses between queues in a multilevel queue.

## Points asked about
- Deadlock reduction, shared file offset after fork, timer only for time slices: already correct in the chapters.

## Unconfirmed
- Whether an exam would mark two flags as failing bounded waiting. The chapter says so and gives only the sure facts.
