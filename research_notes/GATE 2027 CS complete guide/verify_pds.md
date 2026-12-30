# Verification: Programming and Data Structures (pds.json)

## Changes (before -> after)
- **pds-c-functions**: "Arrays of fixed size declared inside a function are on the stack, not on the heap." -> "A normal (non-static) array declared inside a function is on the stack, not on the heap. If it is declared static, it is in the static data area." (the old line was false for static local arrays)
- **pds-c-functions**: "Structures can be assigned and passed by value. p->m is the same as (*p).m." -> "Structures can be assigned and passed by value, but they cannot be compared with ==. p->m is the same as (*p).m." (missing rule)
- **pds-c-functions** (mustKnow), added: "A static or global variable must be initialised with a constant. static int x = f(); is a compile error in C." (tested with gcc -std=c99)
- **pds-arrays**: "A nested or flat initialiser list fills a multi-dimensional array in row-major order. Missing values become 0." -> "A flat initialiser list fills a multi-dimensional array in row-major order. With inner braces each pair fills its own row: int m[2][3] = {{1},{2,3}} gives rows 1 0 0 and 2 3 0. Missing values become 0." (the old line was false for short inner lists; tested with gcc)
- **pds-bst** shortcut "Which key can be k-th in the insertion order?": "Find all ancestors of the key in the final tree. / The key can be k-th only if (number of ancestors) ≤ k - 1." -> "Find all ancestors of the key in the final tree, and count its descendants. / In a tree with n keys, the key can be k-th exactly when (number of ancestors) + 1 ≤ k ≤ n - (number of descendants)." (the old test checked only the earliest position; for example the root passed for every k, but it can only be first. New rule brute-forced for all BSTs with up to 7 keys)
- **pds-c-basics**: "x << k multiplies by 2^k and x >> k divides by 2^k for non-negative x when there is no overflow." -> "x << k multiplies by 2^k and x >> k divides by 2^k (fraction dropped), for non-negative x when there is no overflow. Right shift of a negative number is implementation-defined. A shift by a negative count, or by at least the width of the type, is undefined." (cppreference, arithmetic operators)
- **pds-c-basics** (mustKnow), added: "Undefined: anything may happen (signed overflow, array out of bounds). Unspecified: one of several allowed results, not documented (order of evaluating function arguments). Implementation-defined: the compiler must document its choice (size of int, right shift of a negative number)." (the three terms were used but never separated; cppreference)
- **pds-c-basics** (mustKnow), added: "The commas between function arguments are not the comma operator, so they fix no order. int a = (1, 2, 3); uses the comma operator and gives 3." (clears up the comma rule; tested with gcc)
- **pds-c-basics** (mustKnow), added: "sizeof(char) is always 1. In C, 'a' has type int, so sizeof('a') = sizeof(int). sizeof does not run its operand: after sizeof(i++), i is unchanged (exception: variable-length arrays)." (sizeof was not taught in this topic; gcc and cppreference)
- **pds-c-basics** shortcut "Add brackets first", last step: "Then calculate." -> "Then calculate. Remember that &&, || and ?: may skip a part." (skipped side effects)
- **pds-c-pointers** (mustKnow), added: "s1 == s2 compares addresses, not text. Use strcmp(s1, s2), which returns 0 when the strings are equal." (missing essential)
- **pds-stacks**: "Postfix evaluation: push operands; for an operator pop two values. The first popped value is the RIGHT operand." -> "Postfix evaluation: scan left to right, push operands; for an operator pop two values. The first popped value is the RIGHT operand. Prefix evaluation: scan right to left; then the first popped value is the LEFT operand." (prefix evaluation was missing)
- **pds-stacks**: "Infix to postfix: the stack holds operators. Pop operators of higher precedence, or of equal precedence if left-associative. Do not pop on equal precedence if right-associative." -> "Infix to postfix: the stack holds operators. Pop operators of higher precedence, or of equal precedence if left-associative. Do not pop on equal precedence if right-associative. Push "("; on ")" pop until "("." (bracket rule was missing)
- **pds-queues**: "A stack can be made from two queues, but one of push or pop becomes O(n)." -> "A stack can be made from two queues, but in the standard method one of push or pop becomes O(n)." (limits an absolute claim to the standard method)
- **pds-linked-lists**: "Middle node: when fast reaches the end, slow is at the middle." -> "Middle node: when fast reaches the end, slow is at the middle. For an even number of nodes, while (fast && fast->next) stops at the second of the two middle nodes." (even length was not defined)
- **pds-heaps** formula: "indices floor(n/2) + 1 to n (index from 1); count = ceil(n/2)" -> "indices floor(n/2) + 1 to n (index from 1), or floor(n/2) to n - 1 (index from 0); count = ceil(n/2)" (0-based form added)
- **pds-graphs** when: "simple undirected graph" -> "simple undirected graph, V ≥ 2" (one vertex is always connected)
- **pds-graphs** priorityWhy: "Representation is usually tested inside algorithm or graph-theory questions. A direct adjacency matrix question came in 2022. Traversals, MST and shortest paths are in the Algorithms subject." -> "Adjacency matrix questions came in 2022 (Q.37, Q.52, Q.58) and 2024 Set 2 (Q.17). Representation is also tested inside algorithm questions. Traversals, MST and shortest paths are in the Algorithms subject." (2022 had three such questions, not one)

- **sources**: three cppreference pages added (arithmetic operators, behaviour, sizeof).

## Checked
- All 45 past questions were solved from ref and idea before the stored answers were seen. All 45 answers agree. C questions were run with gcc 6.3; the others by Node.js script or by hand.
- 44 questions (2022-2026): text, number, set, type, marks and official key compared with the official IIT papers and keys. All match. The figure or symbols of 2022 Q.52, 2025 Set 1 Q.62 and 2026 Set 2 Q.50 were read on the rendered page.
- 2021 Set 1 Q.10: official key read (D). The text is from GATE Overflow only.
- Formulas brute-forced: tree counts (n up to 9), equal preorder and postorder (n up to 7), BST counts and insertion orders (n up to 7), stack permutations (n up to 7), heap counts (n up to 7, plus the product formula for 8), heap leaves, heights and node counts (n below 300), Fibonacci calls, AVL minimum nodes, triangular index, disconnected graph edges and triangles.
- Every mustKnow, trap and shortcut was read and judged. C rules were tested with gcc or read on cppreference where doubtful.
- priorityWhy counts were compared with the eight 2022-2026 papers by keyword search and reading the hits.

## Not checked
- The official 2021 question paper (over 10 MB) was not opened.
- Kernighan & Ritchie and CLRS were not opened. Standard running times (heap, list, AVL rotations) were judged from textbook knowledge, not from an opened source.
- The figure of 2022 Q.62 (initial and final queues) was not viewed; the answer 0 was computed from the paraphrase and equals the official key.
- The prefix evaluation rule was added from standard knowledge, without a source. strcmp, struct comparison and the even-length middle node were tested with gcc.
