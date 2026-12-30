# Chapter check: Databases part 1
Chapters: dbms-er-model, dbms-relational-model, dbms-relational-algebra, dbms-tuple-calculus, dbms-sql.

Method: every sentence read. All SQL run in node:sqlite on the college database. ALL/ANY worked out with a three-valued-logic script. Cascade, superkeys, join sizes, division and the calculus truth table recomputed by script. All 17 diagrams rendered and compared with the text.

## Changes (before -> after, reason)
**dbms-er-model**
- 1:1 becomes one table only with both sides total -> three cases: both total (one table, no NULL); one total (one table possible with the partial side's key and NULLs); both partial (two tables). Reason: with one total side, every row still has the partial side's key.
- Minimum-table formula subtracted only both-total pairs -> subtracts merged pairs, and says when the one-side-total merge applies. Reason: same.
- ER diagram had an arrow only at Dept of Majors -> arrows also at Student (Has) and Dept (Offers), caption changed. Reason: the chapter says a line without arrow means "many", so the old drawing contradicted the "1" labels.
- Guardian is "up and left" -> "to the left"; Offers now described. Reason: matches the drawing.
- Majors caption: "each student has at most one line" -> stated as the college's rule. Reason: one instance cannot prove a cardinality.
- Three or more sets: "no single row can hold the link" -> one link needs three or more keys and an entity can be in many links. Reason: clearer and correct.
- "In Teacher, most rows would be NULL" -> teachers who are not heads would have NULL. Reason: "most" is not given.

**dbms-relational-model**
- Self-reference: "can be dangerous" -> states that the "safe" entry does not hold, with the example of deleting student 1. Reason: child and parent are the same table.
- "the programs broke" -> "often had to be rewritten". Reason: too absolute.
- Foreign-key diagram: highlighted Dept now explained in the caption.

**dbms-relational-algebra**
- Maximum by difference "leaves 90" -> first drop NULL marks. Reason: the script gives {NULL, 90} otherwise.
- "joins are monotonic" -> inner joins; outer joins are not. Reason: a NULL-filled tuple disappears when a partner arrives.
- "a bigger S makes R − S smaller" -> "can make".
- Foreign-key join size m: now says it must be the only common attribute. Reason: a second common name can remove tuples (the chapter's own did example).

**dbms-tuple-calculus**: no change needed.

**dbms-sql**
- ON/WHERE note: WHERE "removes the NULL rows" -> removes every row whose dname is not CS, also NULL. Reason: Maths rows go too.

## Problems in content/dbms.json (not edited, as told)
- Line 275 "Deleting from the referencing table never breaks referential integrity": false if the table refers to itself.
- Lines 168 and 190, 1:1 one table only if both sides total: also possible with one total side, using the partial side's key and NULLs.
- Line 354, monotonic operators: outer joins and antijoin should be excluded as well as difference and division.

## Open
- verify_dbms.md did not exist, so later corrections to the notes could not be compared with these chapters.
- Sources disagree on the 1:1 case with one total side (GeeksforGeeks "Minimization of ER Diagrams" merges to 1; the usual textbook design keeps 2). The chapter gives both and says when each applies.
