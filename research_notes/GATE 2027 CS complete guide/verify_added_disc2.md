# Check of added text: disc2 (2026-12-30)
Chapters: disc-graph-connectivity, disc-matching, disc-coloring, disc-counting, disc-recurrence, disc-genfunc, plus their dictionary entries. All new blocks and the old text around them were read. No wrong number was found. The faults were missing conditions and loose wording. content/discrete.json: no error found, not edited.

## Changes (before -> after, reason)
- graph-connectivity: BFS height 6 to 11 -> 11 always occurs, 6 only if the radius is 6. Kuratowski: "contains no subdivision" -> no subgraph is a subdivision, and the graph itself counts as one. Ore: "simple graph" added. Directed Euler path condition added. Triangles in A³: "at that vertex". Component count from a forest: not for directed graphs. Summary: conditions "simple", "connected", "undirected" added; Euler path said only "two odd degrees" -> connected graph; Laplacian, Havel-Hakimi and isomorphism added.
- matching: K(m,n) row says m, n are side sizes (m is also the matching size in that table). Leaf rule: repeat while edges are left. "Must v be in the cover?" -> in every cover of size k, more than k neighbours. Hall shortage formula in the summary. A² = I: simple graph; cycle formula: n ≥ 3.
- coloring: "In a dense graph α is small, so n/α is usually better" -> often small, compute both (K(n/2,n/2) is dense with α = n/2). Vizing in the summary: simple graph. Delete-and-glue named for other graphs.
- counting: slack variable needs all variables ≥ 0. "6 numbers" -> 6 different numbers. Bell number explained (it was only a table heading). Summary: what n and k are, n = 0 to 6 for Catalan, "in the own place" corrected. Pigeonhole row added to the question table.
- recurrence: "Linear" was defined with a number in front, which contradicted the row on constant coefficients -> a factor without a. Growth by the largest root: only without an extra term (aₙ = aₙ₋₁ + 3ⁿ breaks it); warning for roots r and −r (aₙ = 4aₙ₋₂). Product term n·sⁿ: n² for a double root.
- genfunc: "for all n larger than the degree of the top" -> also n ≥ 2 (n = 1 would need a₋₁). Pointer to the partial fractions section, which comes after its first use.
- dictionary: 7 entries added (Adjacent and incident, Isolated vertex, Subgraph, Euler path, Ore's theorem, Subdivision, Linear recurrence). Kuratowski, Radius, Laplacian made exact.

## Own tests (scratchpad/add_disc2, temporary)
- graphs.js: one graph of each of the 208 types with 1 to 6 vertices; no failure. Covered: edge and component bounds, κ ≤ λ ≤ δ, (A+I)^(n−1), triangles, planarity by rotation systems against Kuratowski, girth bound, Dirac, Ore, vertex removal test, matrix-tree, m/β/α/edge cover, König, Hall shortage, leaf rule, colour bounds, Brooks, greedy order, Vizing. Delete-and-glue, the clique rule and the polynomial coefficients: up to 5 vertices. Family values for small paths, cycles, Kn, K(m,n), Q1 to Q4, Petersen and Grötzsch graphs.
- dig.js: all digraphs with 2 to 4 vertices: component graph acyclic; Euler circuit and path conditions on the 3891 weakly connected ones.
- count.js: the new counting, recurrence and series numbers, by listing where possible; Josephus simulated to n = 300; parity tables up to 4×4.

## Looked up
Most of these were read only as search summaries of the pages; the Wikipedia page on planar graphs was read through a fetch.
- NP-hard: vertex cover (Feige, Weizmann, matching notes), independent set and clique (Georgia Tech CS 3510 notes, Princeton COS 423). Maximum matching in general graphs by blossoms: Zwick notes, Jensen notes.
- Component graph acyclic: UIUC CS 473 notes. Directed Euler circuit: Lu, Math 776 notes (at most one nontrivial component, in-degree = out-degree).
- Dirac: Kostochka, UIUC Math 582 notes. Ore: arXiv 2505.12035 and Wikipedia.
- Matrix-tree: MIT 18.212 lecture 26, Stanford (Lin). Kuratowski, subdivision and Euler's formula (connected): Wikipedia, Planar graph.
- Euler for components, v − e + f = c + 1: search summary of lecture notes; MIT 6.042J has v − e + f − c = 1.
- Hall, shortage form: Wikipedia, Deficiency (graph theory).

## Not confirmed
- Two textbook PDFs (Wilson; UCSD Math 154 notes) were too large to open, so no textbook page was read directly for Hall, Dirac, Ore or Euler with k components.
- Theorems on graphs of any size (four colours, Grötzsch, Brooks, Vizing) were tested only on small graphs, not looked up again.
