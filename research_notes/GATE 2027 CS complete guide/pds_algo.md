# Programming and Data Structures, and Algorithms (GATE CS)

## Which topics recur in GATE CS papers 2021-2026?
### Takeaway
C tracing is in all 8 official papers of 2022-2026. BST, MST, hashing, heaps, recursion, recurrences, linked lists and graph traversal are each in 5 or 6 of them.
### Cited Findings
- Papers opened and searched for these two subjects: 2022, 2023, 2024 Sets 1-2, 2025 Sets 1-2, 2026 Sets 1-2, from the [official download page](https://gate2026.iitg.ac.in/download.html).
- The exact paper and key URLs are in the `sources` list of `content/pds.json` and `content/algo.json`; each past question has its own `source` link.
### Inferences
- Counts were made by hand by classifying each question. A question that mixes topics can be counted under more than one.
### Gaps
- The 2021 paper PDF was too large to open, so 2021 is not in the counts.

## Which solving methods are fast and valid?
### Takeaway
Each shortcut in the JSON files states when it is valid and when it fails.
### Cited Findings
- Master theorem cases and limits: [Wikipedia](https://en.wikipedia.org/wiki/Master_theorem_(analysis_of_algorithms)).
- Sorting table (stable, in place, best and worst case): [Princeton cheat sheet](https://algs4.cs.princeton.edu/cheatsheet/).
- C precedence, evaluation order and storage: [precedence](https://en.cppreference.com/w/c/language/operator_precedence), [evaluation order](https://en.cppreference.com/w/c/language/eval_order), [storage](https://en.cppreference.com/w/c/language/storage_duration).
- Probing formulas: [Hash table](https://en.wikipedia.org/wiki/Hash_table), [Linear probing](https://en.wikipedia.org/wiki/Linear_probing).
- MST, shortest path, DFS and AVL facts: [MST](https://en.wikipedia.org/wiki/Minimum_spanning_tree), [Shortest path](https://en.wikipedia.org/wiki/Shortest_path_problem), [DFS](https://en.wikipedia.org/wiki/Depth-first_search), [AVL](https://en.wikipedia.org/wiki/AVL_tree).
### Inferences
- Checked by our own scripts: C questions were run with gcc 6.3; counting formulas (trees, BSTs, heaps, AVL, stack orders, spanning trees), sorting and searching comparison counts, probe formulas, and MST properties were tested with Node.js by brute force or simulation.
- The matrix chain "split at dimension 1" rule failed a random test when several dimensions are 1. It is now stated only for exactly one inner dimension equal to 1 (no failure in 120,159 random cases).
### Gaps
- Kernighan & Ritchie and CLRS were not opened.
- Not script-checked (standard textbook results): Strassen, Karatsuba, closest pair and heap-based Prim/Dijkstra running times.

## What does the official key say for each past question used?
### Takeaway
83 questions are used. For 80 the official key was read and matches our answer. For 3 it was not.
### Cited Findings
- Official 2021 key, used for two 2021 questions: [PDF](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf). Question text came from GATE Overflow: [357442](https://gateoverflow.in/357442/gate-cse-2021-set-1-question-10), [357514](https://gateoverflow.in/357514/gate-cse-2021-set-2-question-26).
- 2025 Set 1 Q.65 (double hashing): the official range is 10 to 11; the computed answer is 10.
- Keys not read: 2018 Q.31 ([page](https://gateoverflow.in/204105/gate-cse-2018-question-31)), 2018 Q.48 ([page](https://questions.examside.com/past-years/gate/question/consider-the-weights-and-values-of-items-listed-below-note-2018-marks-2-sbb0x3em9p2dbqyq.htm)), 2014 Set 2 Q.37 ([page](https://gateoverflow.in/1996/gate2014-2-37)).
### Inferences
- The three questions without an official key were recomputed by script (option C, 16, 34).
### Gaps
- Left out: 2025 Set 1 Q.18, because its symbols could not be read safely from the PDF.
