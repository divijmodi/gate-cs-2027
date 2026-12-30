# Check of added text: pds2 (queues, linked lists, trees, BST, heaps, graphs)
Read: every new block, each chapter in order, the notes in content/pds.json and the 89 dictionary entries of these topics.
Compiled and run (scratchpad/add_pds2/c.js, gcc -Wall -Wextra): both new queues (random tests against a model; empty and full), all new list functions (all lists of 0 to 6 nodes over 4 values), doubly linked insert including the wrong order, the tree function g, isBST on every tree shape with every key order up to 5 nodes.
Brute force (scratchpad/add_pds2/v.js): traversal rules on all shapes up to 8 nodes; BST range, LCA, largest and second largest on all BSTs up to 8 keys; AVL insert and delete on all AVL trees up to 10 keys; all heaps up to 9 keys; d-ary index formulas; all simple graphs up to 6 vertices; all 4-vertex directed graphs for source and sink. All worked examples recomputed.
Looked at: the two new diagrams and the moved AVL tree.
Old blocks: one was moved (final AVL tree); one old heading was replaced by the exam heading, nothing lost. content/pds.json not changed.

## Sources opened
- Merging k sorted lists O(n log k): https://en.wikipedia.org/wiki/K-way_merge_algorithm
- Merge sort for lists, O(N log N), constant extra storage in the bottom-up form: https://www.chiark.greenend.org.uk/~sgtatham/algorithms/listsort.html
- Random insertion order gives height O(log n): https://www.cs.yale.edu/homes/aspnes/pinewiki/RandomizedSearchTrees.html ; simulation gave about 2.1 to 2.5 times log2 n for n = 1000 to 100000
Seen only as a search-result summary: k smallest keys of a heap in O(k log k) with a second heap (Kaplan, Kozma, Zamir, Zwick, https://arxiv.org/pdf/1802.07041; the abstract page opened gives no bound), expected height O(lg n) (MIT 6.046J lecture 9). The k-smallest method itself was also checked on all heaps up to 9 keys.

## Changes
- **pds-queues.json** (inserting ever larger numbers into a min-heap never sifts up, so not every operation costs log n)
  - before: But with a heap each operation then costs O(log n) instead of O(1).
  - after: But with a heap, removing an item then costs O(log n) in the worst case instead of O(1).
- **pds-queues.json** (one test position does not expose wrong options)
  - before: test the option on a queue with 0 items and on one with n - 1 items, for example n = 3. Wrong options fail at once.
  - after: test the option on a queue with 0 items and on one with n - 1 items (the full state when one cell is kept free), for example n = 3. Try more than one start position of front: "full when rear == n - 1" looks right for front = 0, but it is wrong for front = 1.
- **pds-queues.json** (true for the standard method only, as in the notes)
  - before: a stack from queues has one O(n) operation.
  - after: a stack from queues, in the usual method, has one O(n) operation.
- **pds-linked-lists.json** (missing condition)
  - before: Now b is the k-th node from the end.
  - after: Now b is the k-th node from the end (the list must have at least k nodes).
- **pds-linked-lists.json** (a cyclic list has no last node)
  - before: If two singly linked lists meet at some node,
  - after: If two singly linked lists without cycles meet at some node,
- **pds-linked-lists.json** (with the chapter's middle() the cut gives endless recursion on 2 nodes)
  - before: Merge sort fits best: find the middle with slow and fast, cut there, sort both halves, merge them.
  - after: Merge sort fits best: find the middle with slow and fast, cut after it, sort both halves, merge them. Use the version that stops at the **first** middle. With the second middle a list of 2 nodes would be cut after its last node, so it would never get smaller.
- **pds-linked-lists.json** (binary search is not a sorting method)
  - before: Heapsort and binary search are not suitable, because they jump to positions by index.
  - after: Heapsort is not suitable, because it jumps to positions by index.
- **pds-linked-lists.json** (rule is false for other functions, e.g. "is it sorted?" returns 1 for NULL)
  - before: of a recursive function**: put one node into it first.
  - after: of a recursive function that counts the nodes**: put one node into it first.
- **pds-trees.json** (struct tnode with val was never defined)
  - before: int g(struct tnode *t) {
  - after: struct tnode { int val; struct tnode *left, *right; };

int g(struct tnode *t) {
- **pds-bst.json** (where long has 32 bits, a key equal to INT_MIN was rejected (reproduced with gcc on Windows))
  - before: int isBST(struct node *t, long low, long high) {  /* first call: very small, very large */
  - after: /* first call: isBST(root, LLONG_MIN, LLONG_MAX), from limits.h */
int isBST(struct node *t, long long low, long long high) {
- **pds-bst.json** (sorted input is not the only bad case)
  - before: The bad case comes from sorted or almost sorted input.
  - after: The typical bad case is sorted or almost sorted input. Other orders can be bad too: 1, 5, 2, 4, 3 also gives a chain.
- **pds-bst.json** (missing condition)
  - before: Compare any two elements; the smaller one is not the maximum.
  - after: With at least 2 distinct keys, compare any two of them; the smaller one is not the maximum.
- **pds-bst.json** (false for AVL trees)
  - before: In an insertion order all ancestors of a key come before it.
  - after: In an insertion order all ancestors of a key come before it (plain insertion, no rotations).
- **pds-bst.json** moved 1 block(s): the picture "The final AVL tree" belongs to the insertion example but stood after the new deletion example, so it looked like the result of the deletion
- **pds-bst.json** (clear reference)
  - before: The final AVL tree. Both
  - after: The final AVL tree of the insertion example. Both
- **pds-heaps.json** (the depth rule alone gives too many places, e.g. 6 instead of 4 for n = 7, k = 6; the full rule was checked on all heaps up to n = 9)
  - before: The k-th smallest: depth at most k - 1, and never the root for k ≥ 2.
  - after: The k-th smallest: depth at most k - 1, and never the root for k ≥ 2. All keys below it are larger, so its subtree can have at most n - k + 1 nodes. An index is possible exactly when both conditions hold. Example: n = 7, k = 6. Indices 2 and 3 have subtrees of 3 nodes, but only 7 - 6 + 1 = 2 are allowed, so just the 4 leaves remain.
- **pds-heaps.json** (condition)
  - before: **"At how many positions
  - after: **(Distinct keys) "At how many positions
- **pds-heaps.json** (convention, not a law)
  - before: "Build a heap", "heapify the array" and "bottom-up" mean:
  - after: "Build a heap", "heapify the array" and "bottom-up" normally mean:
- **pds-heaps.json** moved 8 block(s): "Joining and comparing structures" and "Heaps with d children" now come after build-heap and heapsort, because they use bottom-up building
- **pds-graphs.json** (the reason covered only the sink)
  - before: which is a cycle.
  - after: which is a cycle. For the source, walk backwards along the arrows in the same way.
- **pds-graphs.json** (missing condition; false for directed graphs)
  - before: **When is A² = I?** The diagonal says
  - after: **When is A² = I** (simple undirected graph)? The diagonal says
- **pds-graphs.json** (the tests are necessary, not sufficient)
  - before: check first that the sum is even and that no degree is larger than V - 1.
  - after: check first that the sum is even and that no degree is larger than V - 1. These tests can only reject: 3, 3, 1, 1 passes both, but no simple graph has these degrees (two vertices joined to all others give everyone degree 2 or more). The full test is Havel-Hakimi, in the graph theory chapters of Discrete Mathematics.
- **glossary/pds.json** Sift down: "the better child" -> smaller child (min-heap) or larger child (max-heap); Balance factor: note that some books subtract the other way
- **glossary/pds.json** added: Source / sink (graph)
- **glossary/pds.json** added: Edge list
