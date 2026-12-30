# Check of added text: os-processes, os-threads, os-ipc, os-sync, os-deadlock, os-cpu-scheduling
Scripts: scratchpad/add_os1 (sync.js = every interleaving, sched.js = numbers).

## Tested by script (all shown answers were right)
- sync: loops 3x2 give 2..6; lowest 2 also for 2x3 threads and for 2,3,4 rounds; pairs (12,5) (8,4) (12,4); barrier with count == 3 and == 2; semaphore with list (at most k inside, final value right); CAS lock; monitor buffer with Mesa rules (N = 1 and 2: correct with while, broken with if).
- deadlock: 2 safe sequences; smallest x = 2; victims. scheduling: LRTF BBABABAB, HRRN 4.25, two CPUs 4.6 and 3, FCFS 1.2, efficiency 80% and 67%. processes: ABC and BAC. threads: S = 1/9. 80%/50%, 13/14 and 30 ms job by hand.
- The one new diagram (two CPUs) rendered and looked at.

## Changes (before -> after)
- processes: "n + 1 prints" -> n + 1 processes; n + 1 prints only if each prints once after the loop. Counterexample: if (fork()) print inside the loop gives 2^n - 1.
- processes: all I/O-bound "the CPU is idle" -> "most of the time" (same for devices).
- threads: a thread that returns "only this thread ends" -> exception added: returning from main ends the process.
- ipc: message queue is now linked to the word mailbox.
- sync: bakery had no `choosing` flag and did not say why tickets can be equal -> added. Without the flag the script finds two processes inside together (n = 2 and 3); with it none.
- sync: CAS "always returns the old value" -> usual textbook form; some versions return true/false.
- sync: "nobody waits for ever" with a FIFO list -> only as long as signals keep coming.
- sync: deadlock step told the student to look only for hold-and-wait on semaphores -> now asks who can still signal. Counterexample: the chapter's own check with both waits first holds nothing.
- sync: "stop every thread after its first wait" -> can prove yes, cannot prove no.
- sync: mutual exclusion test -> stop between every two entry steps. Summary: bakery and compare-and-swap added.
- deadlock: "Start from the state in the last example" pointed to the wrong example after two new ones were inserted -> names the right example and state.
- deadlock: claim edge returns when the resource is released; "Available must equal the totals" only if all finish; "need is at most this sum" only for one resource type.
- scheduling: dispatch latency added.
- glossary: CAS made precise. Added: Ready queue, Handler, Strong semaphore, Deadlock detection, Instance (resource), Dispatch latency.

## Sources opened
- OSTEP locks chapter (CAS, fetch-and-add, priority inheritance); fork(2) and pipe(7) manual pages; UIC course notes on synchronisation (inheritance, negative semaphore, signal-and-wait / signal-and-continue) and deadlocks (claim edges).
- Search extracts only, not opened: University of Washington CS 425 (bakery, choosing), Columbia and FSU slides (claim edge grant rule).

## Not confirmed by a source
- Safety check cost m x n^2: follows from the loop argument in the text, no source opened.
- "No question asked only about IPC in 2021-2026": agrees with content/os.json, papers not read again.
