# Verification of Databases notes (content/dbms.json)

44 past questions solved first from ref and idea only, then compared. All 44 stored answers were already right.

## dbms-er-model
Reason: The 1:1 rule missed the one-side-total case (matches chapter dbms-er-model). ISA conversion was missing (db-book ch. 6).
- mustKnow
  - before: 1:1 relationship: put a foreign key on either side, best on the side with total participation.
  - after: 1:1 relationship: the usual design keeps 2 tables, with a foreign key (declared UNIQUE) on either side, best on the side with total participation. | 1:1 as ONE table: total on both sides: possible with no NULLs, either key is the primary key. Total on one side only: possible only if NULLs are allowed, and the primary key must be the key of the PARTIAL side. Partial on both sides: keep 2 tables. | ISA to tables, method 1: one table for the parent, and one per child with the parent key + the child's own attributes. Method 2: one table per entity set with all own and inherited attributes; data may repeat if children overlap.
- formulas[Tables for binary 1:1].formula
  - before: 2 in general; 1 is possible if both sides have total participation
  - after: usual design 2; smallest possible 1 if at least one side has total participation
- formulas[Tables for binary 1:1].when
  - before: Relationship merged into one side.
  - after: Both sides total: 1 table without NULLs. One side total: 1 table only with NULLs, and sources differ (many answer 2). Partial on both sides: 2.
- shortcuts[Minimum number of tables].steps
  - before: If a 1:1 has total participation on both sides, that pair can become one table.
  - after: If a 1:1 has total participation on both sides, that pair becomes one table. If it is total on one side only, the usual answer keeps 2; it is 1 only if the question wants the smallest number and allows NULLs.
- shortcuts[Minimum number of tables].failsWhen
  - before: The question forbids NULLs and participation is partial. Then a separate relationship table is needed.
  - after: The question forbids NULLs and participation is partial. Then a separate relationship table is needed. ISA hierarchies are also not covered: count them by the method the question uses.

## dbms-relational-model
Reason: The delete rule was false for self-referencing tables (matches chapter dbms-relational-model; PostgreSQL constraints page). CHECK was missing.
- mustKnow
  - before: Foreign key check on the referencing table: INSERT and UPDATE can violate. On the referenced table: DELETE and UPDATE can violate.
  - after: Foreign key check when the two tables are different: on the referencing table INSERT and UPDATE can violate; on the referenced table DELETE and UPDATE can violate. In a self-referencing table, all three can violate. | CHECK constraint: a condition each row must not make FALSE (UNKNOWN, from a NULL, is accepted).
- traps
  - before: Deleting from the referencing table never breaks referential integrity.
  - after: "Deleting from the referencing table can break referential integrity" -> not when it is a separate table. But if the table refers to itself, deleting a row that other rows point to (a manager) can break it.

## dbms-relational-algebra
Reason: Outer joins and antijoin are also not monotonic (matches chapter). An empty divisor is not a failure of the method (tested on 5000 random cases).
- mustKnow
  - before: Adding tuples to R can only add results if the query uses no difference and no division (monotonic operators).
  - after: Selection, projection, union, intersection, product and inner joins are monotonic: adding input tuples never removes a result. Difference, antijoin, outer joins and division (when the divisor grows) are not monotonic.
- shortcuts["For all" pattern].validWhen
  - before: Every division query.
  - after: Every division query. With an empty divisor the result is all candidates.
- shortcuts["For all" pattern].failsWhen
  - before: Empty divisor: result is all candidates.
  - after: The required set is taken from the wrong table.
- pyqs[GATE CS 2022, Q.25].answer
  - before: (i) and (ii) (A, B)
  - after: Own divided by the bIds of Brand, and all owners minus those with a missing pair (A, B)

## dbms-sql
Reason: "Most" was too strong. NOT IN trap needed its scope. ON/WHERE in outer joins and LIKE were missing.
- priorityWhy
  - before: Found in 6 of the 10 papers of 2021-2026. Most ask for the number of rows or the value returned.
  - after: Found in 6 of the 10 papers of 2021-2026. Many ask for the number of rows or the value returned.
- mustKnow
  - before: (missing)
  - after: Outer join: a condition in ON only decides matching, so unmatched rows of the kept side stay with NULLs. A condition in WHERE runs later and can remove them. | LIKE patterns: % = any string (also empty), _ = exactly one character.
- traps
  - before: NOT IN with a NULL in the list returns no rows.
  - after: A WHERE with only x NOT IN (list) returns no rows when the list has a NULL.
- pyqs[GATE CS 2025 Set 2, Q.54].answer
  - before: First, third and fourth (A, C, D)
  - after: The EXISTS, COUNT(*) and NATURAL JOIN queries (A, C, D)

## dbms-functional-dependencies
Reason: Trivial dependencies had to be excluded. The step that removes extra dependencies was missing.
- mustKnow
  - before: An attribute that is on no right side must be in every candidate key.
  - after: An attribute that is on no right side must be in every candidate key (ignore trivial dependencies such as A -> A).
- pyqs[GATE CS 2024 Set 1, Q.44].answer
  - before: Last three (B, C, D)
  - after: XY->ZW gives XY->Z; (XY->Z and W->Y) gives XW->Z; (X->Y and Y->Z) gives X->Z (B, C, D)
- shortcuts[Is a dependency extra (minimal cover)?].title
  - before: (missing)
  - after: Is a dependency extra (minimal cover)?
- shortcuts[Is a dependency extra (minimal cover)?].steps
  - before: (missing)
  - after: To test X -> A, remove it from the set. | Compute X+ with the remaining dependencies. | If A is still in X+, the dependency is extra: leave it out.
- shortcuts[Is a dependency extra (minimal cover)?].validWhen
  - before: (missing)
  - after: After right sides are single and extra left attributes are removed. Test one at a time.
- shortcuts[Is a dependency extra (minimal cover)?].failsWhen
  - before: (missing)
  - after: Do not test all against the full set and delete them together: update the set after each deletion.

## dbms-normal-forms
Reason: The old 2NF step used only the given dependencies and answered 2NF for some 1NF relations in random tests.
- shortcuts[Highest normal form in order BCNF, 3NF, 2NF].steps
  - before: For each dependency (single right side): is the left side a superkey? If all yes: BCNF. | For the still failing ones: is the left side a proper part of a candidate key? If any yes: not 2NF (only 1NF). Otherwise 2NF.
  - after: For each non-trivial dependency (single right side): is the left side a superkey? If all yes: BCNF. | Now test 2NF: take the closure of every proper part of each candidate key. If it has a non-prime attribute outside that part: only 1NF. Otherwise 2NF.
- shortcuts[Highest normal form in order BCNF, 3NF, 2NF].failsWhen
  - before: Testing a decomposed part: use the projected dependencies (closures inside that part), not only the visible ones. For 2NF also check dependencies that follow from F, by taking the closure of every proper part of each key.
  - after: Testing a decomposed part: use the projected dependencies (closures inside that part), not only the visible ones.
- pyqs[GATE CS 2026 Set 1, Q.31].answer
  - before: First three (A, B, C)
  - after: The 3NF, 1NF and BCNF statements are true; the 2NF one is false (A, B, C)
- pyqs[GATE CS 2019, Q.32].answer
  - before: Only II (C)
  - after: Only statement II: lossless and dependency preserving (C)

## dbms-file-organization
Reason: ceil(log2 1) + 1 = 1, but 1 index block + 1 data block = 2. Spanned files and bucket overflow were missing.
- mustKnow
  - before: (missing)
  - after: Hash file: the hash function gives a bucket. If the bucket is full, overflow buckets are chained, so a search may need more than one access. Extendable and linear hashing let the table grow.
- formulas[Search with one-level index].when
  - before: Binary search on the index, plus 1 data block. Leave out the +1 if only the block address is asked.
  - after: 2 or more index blocks: binary search on the index, plus 1 data block. With exactly 1 index block, log2 gives 0 but that block must still be read: total 1 + 1 = 2. Leave out the data block if only the block address is asked.
- formulas[Data blocks, spanned records].name
  - before: (missing)
  - after: Data blocks, spanned records
- formulas[Data blocks, spanned records].formula
  - before: (missing)
  - after: ceil(records x record size / block size)
- formulas[Data blocks, spanned records].when
  - before: (missing)
  - after: Records may cross block borders; no block header.

## dbms-btree-bplus
Reason: Copy-up rule depends on the convention in the question.
- mustKnow
  - before: LEAF split in a B+ tree: the first key of the right leaf is COPIED up.
  - after: LEAF split in a B+ tree: the first key of the right leaf is COPIED up. Follow the question if it states another rule.

## dbms-transactions
Reason: Answer was only a position, not a statement.
- pyqs[GATE CS 2025 Set 2, Q.53].answer
  - before: Only (b) (B)
  - after: Only W2X R1X W2Y W1Y R1X W1X (B)

## dbms-concurrency-control
Reason: The 2PL shortcut ignored that an early lock may clash. Lock compatibility was missing (db-book ch. 18). "Only" needed a scope.
- mustKnow
  - before: Multiple granularity: intention locks IS, IX, SIX. Lock from root to leaf, unlock from leaf to root.
  - after: Multiple granularity: intention locks IS, IX, SIX. Lock from root to leaf, unlock from leaf to root. Compatible pairs: IS with all except X; IX with IS and IX; S with IS and S; SIX with IS only; X with none.
- shortcuts[Is the schedule possible under 2PL?].steps
  - before: If a transaction needs a new lock after it was forced to unlock, 2PL does not allow the schedule.
  - after: A lock taken early must not clash: no other transaction may use that item in a conflicting way between the early lock and its use. | If a transaction needs a new lock after a forced unlock and cannot take it early, 2PL does not allow the schedule.
- traps
  - before: "Strict 2PL has no deadlock" -> deadlock is possible. Only conservative 2PL avoids it.
  - after: "Strict 2PL has no deadlock" -> deadlock is possible. Among the 2PL types here, only conservative 2PL avoids it.
- pyqs[GATE CS 2024 Set 2, Q.27].answer
  - before: First, third, fourth (A, C, D)
  - after: Only serialisable schedules; no new lock after the first release; deadlock is possible (A, C, D)
- pyqs[GATE CS 2019, Q.11].answer
  - before: Both (C)
  - after: Both statements are true (C)
- pyqs[GATE CS 2021 Set 1, Q.13].type
  - before: MCQ
  - after: MSQ
- pyqs[GATE CS 2021 Set 1, Q.13].idea
  - before: The system crashes again during recovery, and there were no checkpoints. What is true in the second recovery?
  - after: The system crashes again during recovery, and there were no checkpoints. Which are true: the same undo and redo lists are used again; the system cannot recover any more; transactions already undone and redone are not recovered again; the database becomes inconsistent?

Reason for the past-question edits: 2021 Set 1 Q.13 is MSQ in the official key (it was MCQ) and its choices were missing. The other answers gave only a position ("first three"), so they now state the content.

## How it was checked
- Official keys 2019-2026 re-opened for all 44 questions: year, set, number, type, marks and key. The 2024 Set 2, 2021 and 2019 keys were read as page images. The 2024 Set 1 key prints NAT for Q.44 and Q.46, but the paper has choices and the key is B;C;D, so MSQ is kept.
- 2021 question text came from GATE Overflow; the keys are official.
- Brute force, 6000 random dependency sets on 2 to 5 attributes: candidate-key rules, superkey counts, normal-form facts, binary lossless test against the chase, preservation test, BCNF step.
- 40000 random schedules: conflict implies view serialisable; view-only schedules always had a blind write. 4000 more: every 2PL schedule was conflict serialisable in lock-point order; timestamp ordering gave timestamp order.
- B and B+ tree minimum/maximum keys for orders 3 to 7 and 1 to 4 levels; node capacity formulas (20000 cases); set-operation and left-outer-join size bounds (20000 cases).
- ER conversion: db-book ch. 6. Recovery: ch. 19. Isolation levels: PostgreSQL page quoting the SQL standard. Order d: Ramakrishnan-Gehrke slides ch. 10. Safe calculus: Cornell CS 432 slides.

## Not confirmed
- Elmasri-Navathe p_leaf: seen only in a search summary of lecture notes, not in the book.
- Topic counts in priorityWhy that include 2021 are approximate; the 2021 papers were not counted.
- 1:1 with one total side: the coordinator reported that sources differ (I did not open two conflicting sources) on whether the answer is 1 or 2 tables. The notes give both and when each applies.
- SQL statements were checked by reasoning and documentation; no SQL engine was available.
