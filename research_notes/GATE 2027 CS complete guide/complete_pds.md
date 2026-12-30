# Completeness pass: pds (Programming and Data Structures)

All 12 chapters done. Old text was kept; only two headings were renamed (recursion, linked lists) to "How to solve exam questions on this topic". Every chapter now has that section and one summary block before "Check yourself". No error was found in the old text, so content/pds.json was not changed.

Scripts: scratchpad folder cmp_pds (c1.js to c6.js, gloss.js). Each new C block was compiled with gcc 6.3 -std=c99 -Wall and its output compared with the text. This gcc is 32-bit, so 8-byte pointer sizes are standard facts, not measured. Every new trace or formula was checked in Node.js.

| Chapter | Words before -> after | Added | Confirmed by |
|---|---|---|---|
| pds-c-basics | 2111 -> 3297 | program shape, compile and run-time errors, type table, printf/scanf, casts and float comparison, two's complement, ?:, lvalue, bit tasks, character and bit example, dangling else, loop counts | gcc |
| pds-c-functions | 1695 -> 2753 | parameter, argument, declaration, definition; int ** parameters; call by reference; storage classes; double padding, endianness, typedef; "does it compile?" table | gcc, including 7 programs that must fail; cppreference storage_duration |
| pds-c-pointers | 1835 -> 2842 | NULL, int *p, q; sizeof table; array parameters; 2-D pointer types; function pointer code; string functions, unsigned strlen trap; malloc, calloc, realloc | gcc; cppreference realloc |
| pds-arrays | 1238 -> 2182 | cost table, size from two addresses, 3-D column-major, upper triangular and tridiagonal, one-pass scanning (largest sum, at most two values) | brute force: index formulas n = 2 to 8, 20,000 random arrays |
| pds-recursion | 1554 -> 2493 | kinds, mutual and nested recursion, memoisation, gcd, fast power, recurrence table, arrays, remainder states | gcc, Node.js |
| pds-stacks | 1767 -> 2907 | push/pop and bracket code, linked stack, strange precedence table, prefix conversion, stack size, helper stack rule, next greater element | gcc; helper rule by brute force for n up to 6, every capacity |
| pds-queues | 1661 -> 2599 | count version, linked queue code, rotation, S and Q examples | gcc, simulation, S/Q rule for n up to 8 |
| pds-linked-lists | 2187 -> 3245 | comparison with arrays, head insert and delete, filter loop, recursive reversal, k-th from the end, shared tail, sorting, doubly insert, circular walk | gcc, Node.js |
| pds-trees | 1837 -> 2755 | array storage, sibling form, inorder + postorder, equal orders table, counting full trees, function patterns, path-sum example | all tree shapes up to 7 nodes, gcc |
| pds-bst | 2007 -> 2999 | average comparisons, structure table, BST test, k-th key, range, LCA, complete BST in an array, AVL deletion | gcc, Node.js AVL simulation; random BST height: Wikipedia Random binary tree |
| pds-heaps | 1810 -> 2604 | insertion and middle-delete examples, k smallest, melding, k-way merge, d-ary heaps | Node.js; Wikipedia D-ary heap |
| pds-graphs | 1430 -> 2322 | graph names, edge list, incidence matrix, transpose, source and sink, components, (A + I)^(V-1), perfect matching | all simple graphs up to 5 vertices |

Dictionary: content/glossary/pds.json, 200 entries.

Not looked up (standard textbook knowledge): k smallest heap keys in O(k log k), k-way merge O(N log k), merge sort as the best fit for lists.
Six new diagrams were viewed in a browser; the site itself was not rebuilt.
