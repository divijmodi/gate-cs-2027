# Chapter check: Databases part 2
Chapters: dbms-functional-dependencies, dbms-normal-forms, dbms-file-organization, dbms-btree-bplus, dbms-transactions, dbms-concurrency-control. Small additions to dbms-er-model and dbms-relational-model.

Method: every sentence read. The worked examples and checks that have a computed result were redone by Node script: closures, keys, normal forms, chase, preservation, covers, index sizes, B and B+ tree traces, precedence graphs, view test, recoverability, 2PL and strict 2PL feasibility, timestamp ordering with and without Thomas, wait-die/wound-wait, recovery, 4NF instance. All of these stored answers were right. All 28 diagrams of the six chapters were rendered and compared with the text. The scripts were written after a first reading of the chapters, so the answers had already been seen.

## Changes (before -> after, reason)
**dbms-functional-dependencies**
- Key rules by left/right side had no scope -> trivial parts are left out first. Reason: AB -> A would put A on a right side. (Agrees with the notes.)
- "The trick brings us back to AB, so all keys are found" -> these are the only FDs that give part of a key, and they lead to no other key. Reason: returning to the first key alone proves nothing.
- Minimal cover, extra FDs: added "one FD at a time, use the smaller set for the next test". Reason: deleting together can delete too much.

**dbms-normal-forms**
- Flowchart 2NF box "left side inside a key?" -> "Does a part of a key give a non-prime attribute?"; caption changed. Reason: the old test misses hidden partial dependencies.
- 2NF text -> closure of every proper part of every key, with a new example: A->D, D->A, AD->B has keys AC, CD and is only 1NF, though no given left side shows it (script).
- 4NF example: "no non-trivial FD" -> stated as a rule for many persons. Reason: with only Asha in the table, Language -> Person holds in that instance.

**dbms-file-organization**
- One-level index search -> separate case for exactly 1 index block: 1 + 1 = 2. Reason: log2 1 = 0.
- Sorted-file search: added "for b > 1". Same reason.
- Added spanned records: meaning, formula, 1000 x 100 bytes in 512-byte blocks = 196 blocks against 200 unspanned.
- Hash overflow: added that a search costs more than 1 block, and extendable/linear hashing by name.

**dbms-btree-bplus**
- Minimum/maximum table had no row for B tree keys -> added ceil(p/2) - 1 to p - 1. Reason: the deletion example used "minimum is 2" without giving the rule.

**dbms-transactions**
- Cascadeless rule "only after its last writer has committed" -> if Tj reads a value written by Ti, Ti committed before that read. Reason: exact definition, also right after a rollback.
- Committed: names the commit record and says what a log is. Reason: the log was used before it was explained.
- Isolation levels: added that serialisable also requires a serial-equivalent result. Reason: the standard says so.

**dbms-concurrency-control**
- Added a 4-step test for "possible under 2PL?", including the clash of an early lock with another transaction.
- Non-recoverable timestamp example: added "with T1 older than T2". Reason: otherwise it does not pass the test.
- Intention locks: added which parent lock is needed, that two-phase still applies, and the compatibility in one sentence. The table was already right.
- Recovery: added commit record on disk, undo backwards and redo forwards, why immediate update also needs redo, and what a checkpoint writes. Reason: missing steps.
- "Only conservative 2PL avoids it" -> of the four variants here. Reason: the tree protocol also has no deadlock.

**Part 1**
- dbms-er-model: ISA to tables was only one line in a caption -> both methods in a table, with weak points and when the parent table can be left out.
- dbms-relational-model: CHECK was used in code but not explained -> explained; a NULL makes it unknown and the row is accepted (tested in node:sqlite).
- dbms-relational-algebra: division is already called not monotonic in its divisor. No change.

## content/dbms.json
The Part 2 corrections in verify_dbms.md were checked and agree with the chapters. No new error found, file not edited.

## Sources
- Silberschatz slides, 7th edition ch. 18 (IIT Kharagpur copy): 2PL, tree protocol, intention lock rules, deadlock prevention, timestamp ordering, Thomas rule.
- Microsoft SQL Server locking guide: IS/IX/S/SIX/X compatibility table, read by an automatic page summary. A script derived the same table from the lock meanings. The matrix in the slides lost its marks in text form.
- Berenson et al., A Critique of ANSI SQL Isolation Levels, Table 1 and section 2.2 (arXiv cs/0701157).
- Purdue CS 448 slides (Silberschatz 7th edition): 4NF and trivial MVD.
- University of Pisa slides (Silberschatz): write-ahead logging, deferred and immediate modification, checkpoints, idempotence.

## Open
- Not looked up on the web in this check: extendable/linear hashing (in the checked notes), the rule for leaving out the ISA parent table, and basic FD, index and B tree theory. These rest on standard textbook knowledge, plus the scripts where a number is involved.
- ceil(log2 b) is the usual textbook/exam cost of binary search. The exact worst case can be one more when b is a power of 2. The chapter uses the exam formula.
