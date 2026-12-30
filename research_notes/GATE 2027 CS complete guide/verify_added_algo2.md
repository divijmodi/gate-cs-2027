# Check of added text: algo2
Checked on 2026-12-30: algo-greedy, algo-dp, algo-traversal, algo-mst, algo-shortest-paths, and their dictionary entries. No old block had been removed or changed in any of the five; new blocks were read together with the whole chapter.

## How it was checked
- All new examples, tables and check answers were recomputed with Node.js. The rules were compared with brute force on random small inputs (hundreds to thousands of cases each), with no failure except those fixed below.
- New diagrams and most new tables were rendered and looked at (algo-traversal block 46 was only recomputed).
- Coin sets in which each coin divides the next: Proposition 6 of https://arxiv.org/html/2407.19137v1
- Union by rank, height at most log2 n: search result summaries of Cornell CS410 and UMD CMSC420 notes (pages themselves not opened), plus 20000 random runs.
- Dijkstra from every vertex: https://www.cs.cornell.edu/courses/cs410/1999fa/Lectures/lec21.txt gives n^3 + mn, nm log n and nm + n^2 log n.

## Chapter changes
1. algo-greedy
   - before: greedy uses the fewest coins. For any other set, do not trust greedy without a proof; use dynamic programming.
   - after: greedy uses the fewest coins (a coin of 1 makes sure that every amount can be paid). Some other sets work too: 1, 2, 5, 10 does, although 2 does not divide 5. So "does not divide" is not a proof that greedy fails. For such a set, look for a counterexample, and use dynamic programming to be safe.
   - reason: The divisibility rule is sufficient, not necessary; a student could wrongly reject 1, 2, 5, 10. Compared with DP up to 2000.
2. algo-greedy
   - before: Best: with 4 or 5 items, check the subsets that nearly fill the bag.
   - after: Best: with 4 or 5 items, check every subset to which no other item can be added.
   - reason: Unsafe shortcut: in random tests the best 0/1 choice sometimes left most of the bag empty (one valuable light item).
3. algo-greedy
   - before: or one good item that blocks two others."
   - after: or one good item that blocks two others. If you find no counterexample, that alone does not prove the rule."
   - reason: Missing warning.
4. algo-greedy
   - before: ["Total waiting time","shortest job first","yes"]
   - after: ["Total waiting time, all jobs ready at time 0","shortest job first","yes"]
   - reason: Condition missing.
5. algo-greedy
   - before: go by decreasing profit and use the latest free slot before the deadline."
   - after: go by decreasing profit and use the latest free slot that is not after the deadline.","All jobs ready at time 0 on one machine: shortest job first gives the least total waiting time."
   - reason: The slot that ends at the deadline is allowed; and the new section was not in the summary.
6. algo-dp
   - before: and every cell in the first row and first column has 1 way. A blocked cell gets 0.
   - after: and every cell in the first row and first column has 1 way. A blocked cell gets 0. Careful: if a blocked cell lies in the first row, all cells to the right of it in that row also get 0, and in the first column all cells below it. Without blocked cells the number is C(i+j, i), here C(5, 2) = 10.
   - reason: With a blocked cell in the first row or column, the old base case gave wrong answers. Closed form added as a check.
7. algo-dp
   - before: over all coins c ≤ a, with C(0) = 0.
   - after: over all coins c ≤ a, with C(0) = 0. If no coin fits, C(a) = ∞.
   - reason: Case missing (coin sets without 1).
8. algo-dp
   - before: add in place of taking the minimum, and handle one coin at a time
   - after: add in place of taking the minimum, start with ways(0) = 1, and handle one coin at a time
   - reason: Base case missing: with 0 the whole table stays 0.
9. algo-dp
   - before: Divide and conquer needs Θ(n log n) for the same task.
   - after: The usual divide and conquer method takes Θ(n log n) for the same task. If all items are negative, the answer is the largest single item, unless the question allows an empty block with sum 0.
   - reason: "Needs" was too strong (a divide and conquer version with extra stored sums is linear); all-negative case missing.
10. algo-dp
   - before: n minus the longest non-decreasing subsequence. This fails if the result must be strictly increasing.
   - after: n minus the length of the longest non-decreasing subsequence, if one change may replace an item by any integer. This can fail if the result must be strictly increasing.
   - reason: Condition missing; it does not always fail.
11. algo-dp
   - before: K(i−1, w − wᵢ)), Θ(nW), which is pseudo-polynomial."
   - after: K(i−1, w − wᵢ)); if wᵢ > w use only K(i−1, w). Time Θ(nW), which is pseudo-polynomial."
   - reason: Condition missing in the summary.
12. algo-dp
   - before: going up allows an item to be used again."
   - after: going up allows an item to be used again (unbounded knapsack, coin change).","Edit distance is Θ(mn), subset sum Θ(nT), fewest coins Θ(k·A) and maximum subarray (Kadane) Θ(n)."
   - reason: Topics of the chapter that the summary left out.
13. algo-dp
   - before: optimal binary search tree Θ(n³) and Held-Karp
   - after: optimal binary search tree Θ(n³) (simple version) and Held-Karp
   - reason: Knuth's version is Θ(n²).
14. algo-traversal
   - before: Back edges and cross edges are possible, because they give no shorter way to any vertex.
   - after: Back edges are always fine, because they lead up. A cross edge is fine only if it goes at most 1 level down. Example: with A → B → C → D, A → E and E → D, a DFS that starts with B reaches D on level 3, but BFS reaches D on level 2 through E.
   - reason: WRONG: cross edges can give a shorter way. Example run; and in all random directed graphs a DFS tree was a BFS tree exactly when no edge went more than 1 level down.
15. algo-traversal
   - before: and v completely before u is cross. In a DAG also remove back.
   - after: and v completely before u is cross. u completely before v is impossible for an edge u → v. In a DAG also remove back.
   - reason: The impossible case was not removed.
16. algo-traversal
   - before: but only if no vertex can be found from two places on the same level. Topological:
   - after: but only if no vertex can be found from two places on the same level. For a tree with a fixed root, the number of DFS orders is the same product. Topological:
   - reason: DFS counting was missing; checked by listing all orders of 60 random trees.
17. algo-traversal
   - before: is a bridge if low[v] > d[u]; the DFS root is a cut vertex if and only if it has 2 or more children.
   - after: is a bridge if low[v] > d[u]. A vertex u that is not the root is a cut vertex if some child v has low[v] ≥ d[u]; the root is one if and only if it has 2 or more children.
   - reason: Rule for other vertices was missing.
18. algo-mst
   - before: It closes one cycle. Remove the heaviest edge of that cycle"
   - after: It closes one cycle. Remove the heaviest edge of that cycle (it may be the new edge itself)"
   - reason: Case missing.
19. algo-mst
   - before: In some: x = m. In none: x > m.
   - after: In some but not all: x = m. In none: x > m. If there is no other path, the edge is a bridge and is in every MST for any x.
   - reason: Bridge case missing.
20. algo-mst
   - before: and it must be a lightest one that leaves the tree.
   - after: and it must be a lightest one that leaves the tree. If the start vertex is not given, try both ends of the first edge.
   - reason: Without this a correct Prim order can be rejected.
21. algo-mst
   - before: and the lightest edge of a cycle need not be in an MST."
   - after: and the lightest edge of a cycle need not be in an MST. The path inside an MST does have the smallest possible largest edge (bottleneck path)."
   - reason: Bottleneck fact missing in the summary.
22. algo-shortest-paths
   - before: This lets you count shortest paths.
   - after: (This is safe with positive weights; cycles of total weight 0 can spoil it.) This lets you count shortest paths.
   - reason: Condition missing.
23. algo-shortest-paths
   - before: which is better than Θ(V³) when E is close to V. For a dense graph Floyd-Warshall is the better choice.
   - after: which is better than Θ(V³) when E is close to V. With a Fibonacci heap it is O(VE + V² log V). For a dense graph the binary heap version costs O(V³ log V), so Floyd-Warshall is better. Dijkstra with an array costs O(V³) in total, the same order as Floyd-Warshall.
   - reason: Floyd-Warshall is better than the heap version only, not than the array version. Bounds as in Cornell CS410 notes.
24. algo-shortest-paths
   - before: no directed cycle → topological order; no negative weight → Dijkstra; else Bellman-Ford.
   - after: no directed cycle → topological order; no negative weight → Dijkstra; else Bellman-Ford. This is for one source.
   - reason: Condition missing.
25. algo-shortest-paths
   - before: Follow that order and use new values at once.
   - after: Follow that order and use new values at once, unless the question says that a round uses only the old values.
   - reason: Two-array version is also asked.
## Dictionary changes
- connected component: A largest piece of an undirected graph in which every vertex can reach every other one. -> A piece of an undirected graph in which every vertex can reach every other one, and to which no further vertex can be added.
- SCC: A largest group of vertices in a directed graph in which each can reach every other one. -> A group of vertices in a directed graph in which each can reach every other one, and to which no further vertex can be added.
- longest path in a DAG: Found in topological order with max in place of min, in Θ(V + E). -> The path with the largest total weight in a graph without directed cycles. Found in topological order with max in place of min, in Θ(V + E).
- triangle inequality: δ(s, v) ≤ δ(s, u) + w(u, v) for every edge u → v. -> δ(s, v) ≤ δ(s, u) + w(u, v) for every edge u → v, if no negative cycle can be reached from s.
- tight edge: An edge u → v with δ(s, u) + w(u, v) = δ(s, v). It lies on some shortest path from s to v. -> An edge u → v with δ(s, u) + w(u, v) = δ(s, v). With positive weights it lies on some shortest path from s to v.
- union by rank: When two union-find trees are joined, the one with the smaller rank goes under the other. -> When two union-find trees are joined, the leader with the smaller rank goes under the other. If the ranks are equal, either may go under, and the rank of the new leader grows by 1.
- Kₙ: A graph with n vertices in which every two vertices are joined. It has n^(n−2) spanning trees. -> A graph with n vertices in which every two vertices are joined. With labelled vertices it has n^(n−2) spanning trees.
- added coin change: Paying an amount with the fewest coins. Greedy is right for some coin sets only; dynamic programming is always right.
- added neighbour: A vertex joined to another one by an edge.
- added path: A way from vertex to vertex along edges.
- added key (Prim): The weight of the lightest edge that joins a vertex to the tree built so far.
- added shortest path with at most k edges: d_k(v), the smallest weight of a path from s to v that uses k edges or fewer. It never grows when k grows.