# Completeness pass: Databases (part "dbms")
11 chapters. Copies of the old files: content/before_complete/dbms-*.json. Every chapter got "How to solve exam questions on this topic" and one summary block (11 or 12 items). Glossary: content/glossary/dbms.json, 211 terms. content/dbms.json was not changed: no real error found.

Scripts (session scratchpad, folder cmp_dbms): verify.js (SQL, three-valued logic, binary search, B+ trees, schedules), fdra.js (FD claims, normal-form facts, algebra rules by brute force), runsql.js (runs the SQL code blocks and the inline SELECTs of the chapters), p1.js, p2.js, gl.js (the edits).

| Chapter | Words before -> after | Added | Confirmed by |
|---|---|---|---|
| dbms-er-model | 1933 -> 2703 | roles, counting links, symbol table, third way for ISA (one table with NULLs), when the ISA parent can be left out, aggregation as a table | Silberschatz ch. 6 slides (symbols, methods 1 and 2, aggregation); U. Virginia CS 4750 slides (3 options); Cornell CS 330 slides (each entity must be in a child set); own reasoning for the link count |
| dbms-relational-model | 1582 -> 2091 | meaning of C(n, k) and floor, how to read the CREATE TABLE code, SET NULL on a key attribute is refused, what a view is | node:sqlite |
| dbms-relational-algebra | 1734 -> 2292 | natural join, semijoin and antijoin from basic operations, table of safe and unsafe rewritings, algebra to SQL table | fdra.js: 20000 random relation pairs for most rows; the join formulas and the SQL table are by definition |
| dbms-tuple-calculus | 1270 -> 1784 | order of "exists" and "for all", calculus to algebra table and example, exam steps | node:sqlite for the college data |
| dbms-sql | 1923 -> 2885 | four joins compared, COUNT(DISTINCT), grouping by two columns, HAVING without GROUP BY, EXCEPT and the ALL forms, = ANY / <> ALL / <> ANY, scalar subquery, derived table, k-th highest, effect of the changes, DDL and DML | node:sqlite; ANY / ALL by three-valued script. INTERSECT ALL, EXCEPT ALL and the rule on nested aggregates: standard knowledge, not looked up |
| dbms-functional-dependencies | 1992 -> 2599 | F+, signs, table of true and false claims, three or more keys | closure script |
| dbms-normal-forms | 2238 -> 2868 | reminder of terms, full dependency, 3NF = BCNF with one key or only single-attribute keys, MVD rows and two MVD rules | brute force: all FD sets on 2 and 3 attributes, 200000 random sets on 4. MVD rules: standard theory, not looked up |
| dbms-file-organization | 1654 -> 2472 | block and record pointer, secondary index on a non-key, clustering index example, binary search note, background note on growing hash files | script; Silberschatz ch. 14 slides; Ramakrishnan-Gehrke ch. 11 slides |
| dbms-btree-bplus | 2011 -> 2833 | fewest and most levels, effect of the split rule, building a tree from nothing with diagram, sorted input and bulk loading, equal keys | B+ tree simulation; Silberschatz ch. 14 slides |
| dbms-transactions | 1655 -> 2273 | reads-from, counting serial orders and conflict serialisable schedules, NP-complete in plain words, compensating transaction | enumeration script |
| dbms-concurrency-control | 2292 -> 3052 | starvation, validation protocol, table of all protocols | Silberschatz ch. 18 slides; the rows of the protocol table follow from the rules in the chapter |

## The three open points
- **Extendable and linear hashing:** not named in the syllabus. No hit in the text of the 2022-2026 papers, a web search or one GATE Overflow tag page. The 2019 and 2020 paper text could not be searched. So only a short background note, from the Ramakrishnan-Gehrke slides (cs.cornell.edu/courses/cs432/2002fa/slides/Chapter11.pdf).
- **ISA parent table:** can be left out only if the specialisation is total (Cornell CS 330 slides: each employee must be in one of the subclasses). With overlap it is still possible but data repeats (U. Virginia slides). No foreign key can then point to "any parent" (reasoning).
- **Binary search:** exact worst case is floor(log2 b) + 1. A simulation for b = 1 to 5000 differs from ceil(log2 b) only at powers of 2, by one read. The same formula is reported from lecture notes (CSUDH, Rose-Hulman) in a search summary; those pages were not opened. Note added, exam formula kept.

## Not checked
- New diagrams were checked by check-chapter.js only, not looked at in a browser.
