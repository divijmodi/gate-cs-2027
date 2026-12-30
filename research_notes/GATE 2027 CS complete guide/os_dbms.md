# Operating System and Databases (GATE CS)

## Which topics recur in 2021-2026, and which methods are valid?

### Takeaway
OS is led by paging/TLB, CPU scheduling and processes/fork. DBMS is led by functional dependencies/normal forms, transactions and SQL. Counts below are my own reading of 8 official papers (2022-2026) plus GATE Overflow tags for the two 2021 sets, so treat them as approximate.

### Cited Findings
- Official papers and keys for 2021-2026 are listed on the IIT Madras download page — [GATE 2027 downloads](https://gate2027.iitm.ac.in/download)
- 2021 topic tags — [Set 1](https://gateoverflow.in/tag/gatecse-2021-set1?start=30), [Set 2](https://gateoverflow.in/tag/gatecse-2021-set2?start=30)
- OS questions in 10 papers: page translation/page tables/TLB about 10; processes, fork, threads, system calls about 10; CPU scheduling in 9 of 10 papers; synchronization 6; deadlock 5; page replacement about 5; file systems 4; disk time/geometry 3; contiguous allocation 1; IPC 0 (count from the papers listed in content/os.json sources)
- DBMS: FDs/keys/normal forms about 13; transactions and concurrency about 11; indexing/file organization about 7; SQL 6; relational algebra and calculus about 6; ER and relational model about 5 (count from the papers listed in content/dbms.json sources)
- B+ tree node with n pointers: internal ceil(n/2) to n children, leaf ceil((n-1)/2) to n-1 values — [Silberschatz slides ch. 14](https://www.db-book.com/slides-dir/PDF-dir/ch14.pdf)
- Timestamp ordering is deadlock-free but may be non-recoverable; Thomas rule allows view-serialisable, non-conflict-serialisable schedules; strict/rigorous 2PL definitions; wait-die and wound-wait — [ch. 18](https://www.db-book.com/slides-dir/PDF-dir/ch18.pdf)
- View serialisability, recoverable and cascadeless definitions — [ch. 17](https://www.db-book.com/slides-dir/PDF-dir/ch17.pdf); BCNF/3NF and dependency preservation — [ch. 7](https://www.db-book.com/slides-dir/PDF-dir/ch7.pdf)
- NOT IN with NULL, ALL/ANY on empty results — [PostgreSQL subqueries](https://www.postgresql.org/docs/current/functions-subquery.html); aggregates with NULL — [PostgreSQL aggregates](https://www.postgresql.org/docs/current/functions-aggregate.html)
- Banker's algorithm, cycle rules, safe vs unsafe — [UIC notes](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/7_Deadlocks.html)
- fork semantics — [fork(2)](https://man7.org/linux/man-pages/man2/fork.2.html)
- Inode capacity example (12 direct, single, double, 4 KB, 4-byte pointers: just over 4 GB) — [OSTEP file implementation](https://pages.cs.wisc.edu/~remzi/OSTEP/file-implementation.pdf)

### Inferences
- Brute-force or enumeration checks in Node.js passed for: minimum resources sum(max-1)+1; superkey counts with one or two keys; Sperner bound (n = 4); disjoint FD count 3^n - 2*2^n + 1; fork counts; B and B+ min/max keys; TLB access-time identity; page size sqrt(2se); Belady example. SCAN/LOOK totals were computed on one example only.

### Gaps
- Other formulas (Amdahl, HRRN, buddy, exponential average, multiprogramming CPU use, join size bounds, block-count formulas) are standard ones, not brute-forced.
- Elmasri-Navathe and Ramakrishnan-Gehrke order definitions were written from general knowledge; those books were not opened.
- Facts on IPC, monitors, segmentation, ER conversion, tuple calculus, recovery and SQL isolation levels were not checked against an opened page.

## What does the official key say for each past question?

### Takeaway
94 past questions were used (50 OS, 44 DBMS), all with the official key read. Each JSON entry stores the key value.

### Cited Findings
- Keys for 2022-2026 were read as text from the PDFs — [2026 CS1](https://gate2027.iitm.ac.in/static/doc/download/2026/Keys/CS1_Keys.pdf), [2026 CS2](https://gate2027.iitm.ac.in/static/doc/download/2026/Keys/CS2_Keys.pdf), [2025 CS1](https://gate2027.iitm.ac.in/static/doc/download/2025_Key/CS1_Keys.pdf), [2025 CS2](https://gate2027.iitm.ac.in/static/doc/download/2025_Key/CS2_Keys.pdf), [2024 CS1](https://gate2027.iitm.ac.in/static/doc/download/2024/CS1FinalAnswerKey.pdf), [2024 CS2](https://gate2027.iitm.ac.in/static/doc/download/2024/CS2FinalAnswerKey.pdf), [2023](https://gate2027.iitm.ac.in/static/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf), [2022](https://gate2027.iitm.ac.in/static/doc/download/Answer_keys2022/cs_2022.pdf)
- The 2021 key is a scan and was read as images — [2021 key](https://gate2027.iitm.ac.in/static/doc/download/Answer_keys2021/cs_merged_2021.pdf)
- 2019 and 2020 papers include their keys — [2019](https://gate2024.iisc.ac.in/wp-content/uploads/2019/cs_2019.pdf), [2020](https://gate2024.iisc.ac.in/wp-content/uploads/2020/cs_2020.pdf)

### Inferences
- In the extracted text of 2026 CS2 and 2024 CS2 keys the answer column is shifted against the question numbers. Rows were matched by order and question type. For 2026 CS2 the numeric answers (Q53, Q54, Q55) were also recomputed and fit.
- Computed answers in scheduling, paging, disk, file, semaphore, superkey, index and serialisability questions were recomputed by script. Theory questions were checked by reasoning only.
- GATE 2020 Q53 (key 154.5 to 155.5): the range is reproduced only if the page fault rate applies to TLB misses. IIT did not publish its working.

### Gaps
- The official 2021 question paper was over the fetch size limit. 2021 wording comes from GATE Overflow pages.
- Left out because they need a figure or table image: 2025 CS1 Q21 and Q55, 2024 CS1 Q20, 2022 Q56.
