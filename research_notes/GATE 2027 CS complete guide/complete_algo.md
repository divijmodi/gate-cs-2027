# Completeness pass: Algorithms (11 chapters)
Originals: content/before_complete/algo-*.json. Old text kept; one sentence in algo-divide-conquer extended (what the "2" in 2T(n/2)+2 means). No error found in the old text or notes; content/algo.json not changed.
Every chapter also got "How to solve exam questions on this topic" and one summary block. Dictionary: content/glossary/algo.json (211 entries).
Check: scratchpad/cmp_algo/verify.js (82 checks) recomputes the new numbers, traces and tables; s.c (gcc) runs the two sort codes on 20,000 random arrays; hoare.js runs Hoare partition.
"Standard result" below = known textbook result, from general knowledge; no web page or book was opened in this pass.

| Chapter | Words before -> after | Added | Confirmed by |
|---|---|---|---|
| algo-asymptotic | 1738 -> 2685 | symbols and log rules, rules for bounds, average and amortised, why 2^n < n! < n^n, testing a rule on four functions, loop table | verify.js (loop counts, array doubling); rest derived in the text |
| algo-recurrences | 1380 -> 2052 | time vs returned value, geometric sums, a vs b^c shortcut, nested recurrence, factor sqrt(n), table for a·T(n-1)+f, Tower of Hanoi | verify.js (values and growth ratios) |
| algo-searching | 1287 -> 2181 | recursive code, average case, endless loop with low = mid, majority item, two pointers, doubling, checking a property | verify.js; property and doubling arguments in the text |
| algo-sorting | 1702 -> 2706 | code for insertion and bubble, merge trace, Hoare, heap build cost, counting sort trace, base n radix, bucket sort, choice table, merging k lists | verify.js, s.c, hoare.js; bucket sort and k-way merge times are standard results |
| algo-hashing | 1937 -> 2734 | word keys, triangular probing, quadratic example, search code, DEL insertion, rehashing, colliding pairs and exact-k probability | verify.js (all 8^4 cases enumerated) |
| algo-divide-conquer | 1411 -> 2093 | bitonic search, median of two sorted arrays, maximum subarray, fast power code | verify.js; med.js (median method on 100,000 random pairs of arrays) |
| algo-greedy | 1693 -> 2457 | waiting time, coin sets that work, deadline check, equal frequencies, probabilities, table of rules | verify.js (brute force and random tests) |
| algo-dp | 1726 -> 2762 | code, comparison table, grid paths and fill order, one-row knapsack, coin change, counting LCSs, Kadane, optimal BST example | verify.js |
| algo-traversal | 2355 -> 3228 | graph words, counting BFS orders, tree that is both BFS and DFS, Kahn trace, Kosaraju trace and reason | verify.js (all 5-vertex graphs for the BFS = DFS tree claim) |
| algo-mst | 1993 -> 3014 | why V-1 edges, union-find trace, exchange trick, weight changes, maximum spanning tree, weights by rule, determinant | verify.js; union by rank height is a standard result |
| algo-shortest-paths | 2039 -> 2833 | undirected edges, Dijkstra code, tight edges and counting paths, at most k edges, transitive closure, Dijkstra from every vertex | verify.js |
