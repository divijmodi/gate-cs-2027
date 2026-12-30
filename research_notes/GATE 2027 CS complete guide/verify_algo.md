# Verification of content/algo.json (Algorithms)

Checked on 2026-12-30 by an agent that did not write the file.

## Counts
- PYQs 38: all solved from ref and idea before reading the answer. No answer was wrong.
- Official key read for 35 (2021-2026); every key, question type and mark matches. Year, set and question number were compared with the papers for the 34 questions of 2022-2026.
- mustKnow 132, formulas 47, shortcuts 21, traps 39: every one read and judged.

## Changes (before -> after, reason)
1. algo-asymptotic / mustKnow.2
   - before: for constants k > 0 and 0 < ε < 1
   - after: for constants k > 1 and 0 < ε < 1
   - reason: WRONG for k ≤ 1: with k = 1/2, (log n)^k is smaller than log n; with k = 1 they are equal.
2. algo-sorting / mustKnow.7
   - before: Heapsort: Θ(n log n) worst case for distinct keys, in place, not stable.
   - after: Heapsort: O(n log n) for every input (worst case Θ(n log n)), in place, not stable. If all keys are equal it takes only Θ(n).
   - reason: Old wording limited the worst case to distinct keys. Simulated: equal keys use about 3n comparisons.
3. algo-sorting / mustKnow.12
   - before: with smaller items to the left and larger items to the right.
   - after: with smaller items to the left and larger items to the right (distinct keys; equal keys can be on either side).
   - reason: False as written when keys repeat.
4. algo-searching / mustKnow.8
   - before: A peak of an array can be found in O(log n).
   - after: A peak of an array (an element not smaller than its neighbours) can be found in O(log n). This gives one peak, not always the maximum.
   - reason: Peak was not defined.
5. algo-searching / mustKnow.9
   - before: continue to the left half after a match.
   - after: save the position and continue in the left half after a match.
   - reason: Without saving the match the answer is lost.
6. algo-hashing / mustKnow.7
   - before: stops at the key or at an EMPTY slot.
   - after: stops at the key, at an EMPTY slot, or after the whole probe sequence (m probes).
   - reason: A full table has no empty slot.
7. algo-hashing / formulas.5.when
   - before: n keys, m slots, uniform and independent
   - after: n ≤ m keys, m slots, uniform and independent; if n > m the probability is 0
   - reason: Range of n was missing.
8. algo-greedy / traps.0
   - before: the code words can differ, but the total cost is the same.
   - after: the code words, and even the code lengths, can differ when there are ties, but the total cost is the same. Example: frequencies 1, 1, 2, 2 allow lengths 2, 2, 2, 2 or 3, 3, 2, 1; both cost 12.
   - reason: Incomplete: a student could think the lengths are fixed.
9. algo-traversal / mustKnow.14
   - before: A bridge or cut vertex can be found by one DFS
   - after: In an undirected graph, all bridges and cut vertices can be found by one DFS
   - reason: The rule is only for undirected graphs.
10. algo-traversal / traps.0
   - before: only if all weights are equal.
   - after: only if all weights are equal and positive.
   - reason: With equal negative weights fewest edges is not smallest weight.
11. algo-shortest-paths / shortcuts.0.steps.0
   - before: All weights equal → BFS.
   - after: All weights equal and positive → BFS.
   - reason: Same reason.
12. algo-shortest-paths / mustKnow.6
   - before: all shortest paths with at most k edges are correct (they may already be better).
   - after: every vertex that has a shortest path with at most k edges has its final distance. Other vertices may also be final already.
   - reason: Old text was unclear ("better" than correct).
13. algo-shortest-paths / mustKnow.8
   - before: A shortest path has at most V - 1 edges if there is no negative cycle.
   - after: If there is no negative cycle, there is always a shortest path with at most V - 1 edges.
   - reason: With a zero-weight cycle a shortest walk can have more edges; only the existence is guaranteed.
14. algo-mst / priorityWhy
   - before: 6 of the 8 official papers of 2022-2026
   - after: 7 of the 8 official papers of 2022-2026 (all except 2023)
   - reason: 2024 Set 1 Q.34 (spanning trees of K4) was missed. Counted in the papers: 2022 Q.49 and Q.58, 2024-1 Q.34, 2024-2 Q.51 and Q.59, 2025-1 Q.18 and Q.64, 2025-2 Q.37, 2026-1 Q.49, 2026-2 Q.36.
15. algo-mst / pyqs.0.solution
   - before: B is false: all edges of one cycle can be heavier than edges of another cycle that already connects the vertices.
   - after: B is false: the lightest edge of one cycle can be the heaviest edge of another cycle, and then it is in no MST.
   - reason: Old reason was hard to follow.
16. algo-shortest-paths / pyqs.0.idea
   - before: All edge weights of an undirected graph are positive. A positive constant is added to every edge. What happens to minimum spanning trees (MSTs) and shortest paths (SPs)?
   - after: All edge weights of an undirected graph are positive. A positive constant is added to every edge. What happens to minimum spanning trees (MSTs) and shortest paths (SPs)? Options: A both stay; B only SPs stay; C MSTs stay but SPs need not; D neither need stay.
   - reason: Choices were missing.
17. algo-mst / mustKnow (added)
   - before: (nothing)
   - after: With positive weights: for any two vertices, the distance inside an MST is never smaller than the shortest distance in the graph (every tree path is also a path of the graph).
   - reason: Asked in 2025 Set 1 Q.18; the writer had left it out.
18. (file) / unverified.0
   - before: Official answer keys for GATE 2018 and 2014 were not opened. For the three questions from those years keyVerified is false; the answers were recomputed with a script and match the source pages.
   - after: The official GATE 2014 key was not opened. For 2018 only a copy of the key on Google Drive (linked by gatecse.in) was read, not one on an official site; it agrees (Q.31: C, Q.48: 16). For these three questions keyVerified stays false; the answers were recomputed with a script.
   - reason: 2018 key copy opened during this check.

## Tested by script (Node.js)
- PYQ: hashing tables, chain length, void merges, matrix chain (all 14 bracketings), knapsack, sorted-array distance, constrained prefix code, LCS count, both DP fill orders, BFS orders, MST count, largest x.
- Recurrences: numeric ratios for Master cases 1, 2 (k = 2, -1/2) and k = -1, Strassen and Karatsuba forms, αn + βn splits, sqrt form.
- Sorting and searching: inversions = bubble swaps = insertion shifts, merge sort worst count, quicksort average, binary search worst count, min-max (exact game search), second largest upper bound, heapsort and Lomuto on equal keys.
- Hashing: probe counts by simulation at α = 0.5, 0.8, 0.9.
- MST: about 1950 random graphs with equal and negative weights: cut property, edge classification shortcut, counting by weight groups, same sorted weights, monotone change, bottleneck, matrix tree theorem, parity question. Distinct weights: uniqueness, first two edges, third or fourth, lightest at a vertex.
- Directed graphs: 20000 random graphs: edge types by d/f, back edge iff cycle, unique topological order, no BFS forward edge, Bellman-Ford rounds and negative cycles, Floyd-Warshall diagonal, Dijkstra (fails with negative edges, as stated), wrong k loop order (fails, as stated).
- Undirected: no DFS cross edges, root cut vertex rule, BFS height, two-BFS tree diameter.
- Greedy and DP: Huffman, deadline jobs, activity selection, edit distance, supersequence, matrix chain split at a single 1.

## Judged by reasoning only
- Standard running times (heap and Fibonacci heap Prim/Dijkstra, Tarjan/Kosaraju, closest pair, median of medians, Held-Karp, optimal BST), the adversary lower bound for the second largest, and the general comparison sorting bound.

## Could not check
- Official 2014 key. The 2018 key was seen only as a Google Drive copy.
- The 2021 Set 2 question text comes from GATE Overflow, not the official paper (the key was read).
- CLRS was not opened.
