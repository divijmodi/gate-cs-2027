# Chapter check: algo2
Checked on 2026-12-30 by an agent that did not write them: algo-greedy, algo-dp, algo-traversal, algo-mst, algo-shortest-paths. Every sentence was read.

## Changes
1. algo-greedy
   - before: ties can be broken in different ways. The total cost is always the same.
   - after: ties can be broken in different ways. Ties can even change the code **lengths**. Frequencies 1, 1, 2, 2 allow lengths 2, 2, 2, 2 or 3, 3, 2, 1. The total cost is always the same, here 12 bits.
   - reason: The notes correction (ties can change code lengths) was missing. Both length sets found by trying every tie.
2. algo-greedy
   - before: Frequencies 1, 1, 2, 3, 5 can give lengths 4, 4, 3, 2, 1.
   - after: Frequencies 1, 1, 2, 3, 5 give lengths 4, 4, 3, 2, 1.
   - reason: All tie choices give these lengths, so "can" was misleading.
3. algo-greedy
   - before: so 3 rooms are needed and are enough.
   - after: so 3 rooms are needed. They are also enough: when a meeting starts, at most 2 others are running, so one of the 3 rooms is free.
   - reason: Reason for "enough" was missing.
4. algo-greedy
   - before: The result is always a proper colouring.
   - after: The result is always a **proper colouring**: the two ends of every edge have different colours.
   - reason: Term was not defined.
5. algo-greedy
   - before: If the largest degree is Δ,
   - after: The degree of a vertex is its number of neighbours. If the largest degree is Δ,
   - reason: Term was not defined.
6. algo-dp (diagram)
   - before: knapsack table highlights K(0, 2)
   - after: highlights K(0, 0)
   - reason: item 1 (weight 2) is taken at K(1, 2), so the way back goes to K(0, 0). Item 3 was already treated this way.
7. algo-dp
   - before: Highlighted cells are used on the way back.
   - after: Highlighted cells are the ones you stand on while going back.
   - reason: K(2, 6) and K(0, 2) are also read, for comparison, so "used" did not fit the picture.
8. algo-dp
   - before: so item 1 was taken.
   - after: so item 1 was taken. Capacity left: 0, so the way back ends at K(0, 0).
   - reason: Last step was missing.
9. algo-dp
   - before: S(i, t) = S(i-1, t) or S(i-1, t - aᵢ). The time is Θ(nT).
   - after: S(i, t) = S(i-1, t) or S(i-1, t - aᵢ). Use the second part only if aᵢ ≤ t. The base cases are S(0, 0) = true and S(0, t) = false for t > 0. The numbers must be non-negative. The time is Θ(nT).
   - reason: Base cases and the conditions were missing.
10. algo-dp
   - before: If they differ, they cannot both be the last matched letter. Drop one or the other and keep the better result.
   - after: If they differ, they cannot be matched with each other. Both are last letters, so at least one of them stays unmatched. Drop one or the other and keep the better result.
   - reason: The old reason was unclear and did not explain the step.
11. algo-dp
   - before: Each new number replaces the first stored value that is not smaller than it, found by binary search.
   - after: Each new number replaces the first stored value that is not smaller than it, found by binary search. If there is no such value, add the number at the end, and the longest length grows by 1.
   - reason: The rule never said when the list grows.
12. algo-dp
   - before: The last multiplication splits the chain after some A_k, so we try every k.
   - after: The last multiplication splits the chain after some A_k. We do not know the best k, so we try every k.
   - reason: Reason made clear.
13. algo-dp
   - before: the least value of cost(i, r-1) + cost(r+1, j).
   - after: the least value of cost(i, r-1) + cost(r+1, j). An empty range costs 0.
   - reason: Base case was missing.
14. algo-traversal
   - before: This counts **edges**. If edges have different weights, BFS can give a wrong distance.
   - after: This counts **edges**. With weights, BFS gives the shortest paths for sure only if all weights are **equal and positive**. With different weights it can give a wrong distance. With equal negative weights, fewest edges is not the smallest total.
   - reason: The notes correction (equal AND positive) was missing.
15. algo-traversal
   - before: In a directed graph, an edge can go from a deep level back to a much higher level, but it can never jump **down** by more than 1. So BFS has no forward edges that skip levels.
   - after: In a directed graph, an edge can go from a far level (say 5) back to a near one (say 1), but it can never go more than 1 level **farther** from the start. So BFS has no forward edges, which would skip levels.
   - reason: "Higher" and "down" were ambiguous for level numbers.
16. algo-traversal
   - before: because the call that starts later must end first.
   - after: because a call that starts while another one is open must end before that one ends.
   - reason: False as written for separate intervals: there the later call ends later.
17. algo-traversal
   - before: Two separate branches therefore have no edge between them.
   - after: Two separate branches therefore have no edge between them. So an undirected graph has a cycle if and only if DFS meets a marked vertex that is not the parent of the current one (in a graph without parallel edges).
   - reason: Cycle check in undirected graphs is in the notes but was missing.
18. algo-traversal
   - before: Each vertex is handled once. With lists,
   - after: Take a search that covers the whole graph. Each vertex is handled once. With lists,
   - reason: Θ(V + E) needs all vertices to be reached or restarted from.
19. algo-traversal
   - before: A graph has 1000 vertices and 3000 edges and is stored as a matrix. What does BFS cost?
   - after: A connected undirected graph has 1000 vertices and 3000 edges and is stored as a matrix. What does BFS cost?
   - reason: V + 2E holds only for undirected graphs, and all vertices must be reached.
20. algo-traversal
   - before: One DFS finds them. Let low[v]
   - after: One DFS finds them all in Θ(V + E). This method is only for undirected graphs. Let low[v]
   - reason: Notes correction made explicit (cp-algorithms cut point page also starts from an undirected graph).
21. algo-mst
   - before: but A–B–D–F costs 5 + 7 + 6 = 18.
   - after: but A–B–D–F costs 5 + 7 + 6 = 18. The distance inside an MST is never **smaller** than the shortest distance in the graph, because every tree path is also a path of the graph.
   - reason: Added to the notes during their check; the chapter did not have it.
22. algo-shortest-paths
   - before: Without negative cycles, some shortest path has no repeated vertex, so it has **at most V - 1 edges**.
   - after: If there is no negative cycle, going around a cycle never helps. So for every vertex you can reach there **exists** a shortest path with no repeated vertex, and it has **at most V - 1 edges**.
   - reason: Reason added; only existence is guaranteed (a zero cycle allows longer ones).
23. algo-shortest-paths
   - before: for every edge u → v.
   - after: for every edge u → v, if no negative cycle can be reached from s.
   - reason: Condition from the notes was missing.
24. algo-shortest-paths
   - before: If all weights are equal, you need nothing new: BFS (breadth-first search) finds the fewest edges in Θ(V + E).
   - after: If all weights are **equal and positive**, you need nothing new. The path with the fewest edges is then the shortest, and BFS (breadth-first search) finds it in Θ(V + E).
   - reason: Notes correction was missing.
25. algo-shortest-paths
   - before: All weights equal
   - after: All weights equal and positive
   - reason: Same correction in the table.
26. algo-shortest-paths
   - before: After k rounds the end is correct. A shortest path has at most V - 1 edges.
   - after: After k rounds the end is correct. If no negative cycle can be reached, every reachable vertex has a shortest path with at most V - 1 edges, so V - 1 rounds are enough.
   - reason: FALSE without the condition; notes correction was missing.
27. algo-shortest-paths
   - before: This edge order is the worst one, so all 4 rounds were needed.
   - after: This edge order is a very bad one, so all 4 rounds were needed.
   - reason: Other orders are equally bad.
28. algo-shortest-paths
   - before: Let D_k(i, j) be the shortest path from i to j that may pass
   - after: Let D_k(i, j) be the length of the shortest path from i to j that may pass
   - reason: D_k is a number, not a path.
29. algo-shortest-paths
   - before: title "Four matrices"; answer "The final matrix is shown below"
   - after: title "Floyd-Warshall by hand"; answer "The three tables below show the start, the state after k = 3, and the end"
   - reason: only three tables (D₀, D₃, D₄) are drawn.
30. algo-shortest-paths (added)
   - before: (nothing)
   - after: The DAG of the next example. Highlighted edges form the shortest path from S to T.
   - reason: The example had nine edges and no picture.

## Recomputed by script (Node.js), no wrong numbers found
- Greedy: activity selection and rooms, knapsack (all subsets), job sequencing (all subsets), Huffman with every tie choice, tree sums and codes, file merging.
- DP: knapsack, LCS and matrix chain tables, bracket counts, edit distance, LIS trace; a single inner dimension 1 is always the best split (20000 random chains).
- Traversal: BFS and DFS traces, d/f, edge classes, time bars, the four orders (against all possible BFS/DFS orders), topological count, SCCs, bridges, cut vertices, low values, diameter and BFS heights.
- MST: all spanning trees enumerated for each graph, count 12, the range of x, spanning tree counts, matrix tree example.
- Shortest paths: Dijkstra, the failing example, Bellman-Ford rounds, DAG shortest and longest (all paths), Floyd-Warshall tables and highlights.
- Small counterexamples: shortest meeting first, earliest start first, coins 1, 3, 4, greedy colouring, stack that marks on push. Kraft inequality by brute force for lengths up to 3 and up to 5 letters.
- Diagram edges, labels and highlights were read from the chapter files. No straight edge passes through another node.

## Looked up
- cp-algorithms.com cut points page: low and the cut vertex rules, undirected graph.
- Wikipedia: Bellman-Ford, Held-Karp, Prim, longest path problem (secondary source; no textbook was opened).

## Judged by reasoning only
- Short proofs, Fibonacci heap Dijkstra time, Kosaraju and Tarjan, optimal BST.

## Notes
No error found in content/algo.json for these topics; it was not changed.
