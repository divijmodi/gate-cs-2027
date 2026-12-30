# Check of added text, Databases (part dbms)
All 11 content/chapters/dbms-*.json and content/glossary/dbms.json. Scripts: scratchpad add_dbms (a.js algebra and SQL, f.js dependencies and MVDs, t.js/t2.js schedules, timestamp and validation protocols, p.js lock protocols, b.js B+ trees and binary search, r.js chapter SQL, edit.js the edits).

## Confirmed
- INTERSECT ALL min(m, n), EXCEPT ALL max(m - n, 0): postgresql.org/docs/current/sql-select.html.
- No nested aggregates: search summaries of the PostgreSQL, BigQuery, Teradata, Informix and MaxDB documentation (pages not opened); SQLite refuses it too. The SQL standard text itself was not read. Oracle accepts MAX(AVG()) with GROUP BY as its own extension (from general knowledge).
- MVD rules: Harvey Mudd CS133 slides (cs.hmc.edu/courses/2004/spring/cs133/mvds.pdf): FD is MVD, complementation, no splitting of either side, 4NF is in BCNF. Cambridge lecture 8 (cl.cam.ac.uk/teaching/0809/Databases/lec_08.pdf): lossless if and only if the MVD holds. Also 200000 random instances.
- Validation protocol: Silberschatz 7th ed. ch. 18 slides (cse.iitkgp.ac.in/~ksrao/pdf/dbms-22/ch18.pdf), same two conditions. 200000 random runs: always conflict serialisable in validation order. Starvation: search summary of Kung and Robinson 1981.
- Normal-form facts and keys: all FD sets on 2 and 3 attributes, 300000 random sets on 4 and 5. Superkey counts 40, 14, 16. No failure.
- Algebra rewritings: 40000 random relation pairs with NULLs, set semantics. With duplicates in the SQL table, OR and UNION give different row counts, as the chapter says.
- Protocol table: 60000 random runs for each lock protocol, all rows agree. Schedule counts 6/4, serial orders 8 and 3 agree.
- All SELECT code blocks of the SQL chapter were run in node:sqlite. ANY / ALL by a three-valued script.
- The new B+ tree diagram, the ISA diagram and the three-level diagram were rendered and looked at; data matches the text. The B+ tree was rebuilt by script.

## Changes (before -> after)
- btree-bplus, exam steps: "divide with ceiling until 1 ... maximum means half-full nodes" -> ceiling only for the fewest levels; for the most levels use the minimum-keys formula. Reason: 100 keys, p = 5 gave 5 levels, the right answer is 4.
- btree-bplus: "+1 read if the index is dense" -> +1 if the leaves hold only pointers and the record is wanted. A sparse index needs the data block too. Summary: search cost is for the B+ tree; a B tree search can end earlier.
- tuple-calculus, table: "for all ... implies exists = division" -> only if the required set is the same for everybody. Reason: the chapter's own last check question has this form and is not a division. Worked counterexample added. "For all over an empty set is true" now stands in the text, not only in the summary.
- concurrency-control: Thomas rule "not always, but view serialisable" -> result is that of the timestamp order (view serialisable). Reason: taken literally with the skipped write, R1 W2 W1 is not view serialisable. 2PL exam step: clash check added (without it example (b) looks possible). Deferred update added to the summary. Worked validation example added.
- file-organization: the clustering example spoke of "the 60,000 records" before the file was introduced -> own statement. Exam steps lacked the cost of searching the index -> added.
- sql: aggregate query without GROUP BY gives one row -> or none if HAVING fails. "About the whole table" -> all rows that the subquery selects. Required set written once only if not correlated. ALTER added to DDL. Copies example, and the counting form of "for all" with its difference for an empty set, added.
- normal-forms: MVD right side cannot be split, lossless exactly when the MVD holds: added. Summary: lossless test holds "with FDs only".
- relational-algebra: rewritings with a left outer join added (GATE style), and the direction that always holds for the two "no" rows.
- relational-model: dname is an alternate key because of UNIQUE and NOT NULL, not UNIQUE alone.
- er-model: table count says that weak sets count and that 1:N and identifying relationships add nothing.
- transactions: recoverability cannot be decided without commits only if somebody reads from another transaction.
- functional-dependencies: no change needed.
- glossary: 211 -> 216 terms (UNIQUE, INTERSECT ALL / EXCEPT ALL, full dependency, conflict equivalent, view equivalent); DDL now has ALTER.
- content/dbms.json: no error found, not changed.
