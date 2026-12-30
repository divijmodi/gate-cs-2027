# Chapter check: pds2 (queues, linked lists, trees, BST, heaps, graphs)

## Notes changed (content/pds.json)
- **pds-queues**, shortcut "Count with mod": "If rear is the last filled cell, add 1." -> "If rear is the last filled cell, use (rear - front + 1 + n) mod n. Add the 1 before the mod: added after it, an empty queue gives n instead of 0." Simulated for n = 2 to 8, every front and every size 0 to n - 1 (203 cases): adding 1 after the mod is wrong for all 35 empty queues and right otherwise; adding it inside the mod is always right.

## Chapters changed (before -> after)
- **pds-queues**, "Read the convention first": "Then every formula shifts by one." -> the same, plus how an empty queue starts when rear is the last item (for example front = 0, rear = n - 1), and that the 1 is added before the mod.
- **pds-graphs**, cycle: "a path that returns to its start" -> "a walk that ends where it started, with no other vertex and no edge repeated". (Path was defined as having no repeated vertex, so the old line contradicted itself.)
- **pds-graphs**, weighted matrix: now says that a special value such as ∞ marks a missing edge.
- **pds-graphs**: BFS and DFS were used without being named -> written out at first use.
- **pds-graphs**, degree sum: added that a self-loop adds 2 to the degree. (Without this the formula fails for graphs with self-loops.)
- **pds-graphs**, maximum edges when disconnected: "The fewest edges are lost when one group is a single vertex" -> reason added, k(V - k) edges are missing and this is smallest for k = 1. Condition V ≥ 2 added, as in the notes.
- **pds-bst**, delete: "It has no left child, so this is case 1 or 2" -> "one of the two easy cases above (leaf or one child)". ("Case 1/2" already meant the successor cases.)
- **pds-bst**, successor: "We stopped there because no left child was left" -> "The walk to the left ends only at a node with no left child".
- **pds-linked-lists** and **pds-trees**: in "what does this function do?" and "find what the function computes" the code came after the answer -> code moved before the example, wording changed to "above".
- **pds-heaps**: no change needed.

## Checked
- Every example, check, table and trace: recomputed by Node.js script or by hand. No wrong number was found.
- Insertion orders (20, positions 2 to 4), the 14 BSTs with 4 keys (8 of height 3), the 80 heaps with 7 keys and the third-smallest positions: brute force. Heap height formulas: n = 1 to 599.
- All C code blocks compiled with gcc -std=c99 -Wall and run on small inputs, including lists of 1 to 7 nodes for the middle node. No fault found.
- Diagrams: traversals of the trees, the BST and heap trees, queue rows and graph matrix were compared by script with the text. All 31 diagrams were then rendered in Chrome and viewed, including the five in pds-trees. No overlap, and captions match.
- Chapters compared with the notes after their corrections (verify_pds.md): no contradiction left. No example repeats a past question from the notes.
- node check-chapter.js: ok for all six files.

## Not checked
- No textbook or website was opened. Standard facts (operation costs, AVL rotation counts, heapsort not stable) were judged from textbook knowledge.
- The site was not rebuilt, and the pages were not viewed inside the site itself.
