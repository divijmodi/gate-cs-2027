# Check of chapters, part algo1
Checked on 2026-12-30 by an agent that did not write them: algo-asymptotic, algo-recurrences, algo-searching, algo-sorting, algo-hashing, algo-divide-conquer.

## Changes (before -> after, reason). Block numbers start at 0.
1. algo-asymptotic / block 43
   - before: Calls made by fib(4). There are 9 calls in total, but at most 4 are alive together: the highlighted path fib(4), fib(3), fib(2), fib(1).
   - after: Calls made by a recursive Fibonacci function f with f(4) at the top. There are 9 calls in total, but at most 4 are alive together, for example the highlighted path f(4), f(3), f(2), f(1).
   - reason: The caption said fib(4) but the nodes say f(4).
2. algo-recurrences / block 45
   - before: The largest root wins only if its coefficient is not zero. If the starting values make it zero, the smaller root decides the growth.
   - after: The root with the largest absolute value wins (between 2 and −3 it is −3), but only if its coefficient is not zero. If the starting values make it zero, the other root decides the growth.
   - reason: WRONG for negative roots: size without sign decides, for example (−3)ⁿ against 2ⁿ.
3. algo-recurrences / block 48
   - before: which is at most c·n·log₂ n when c ≥ 1. Done.
   - after: which is at most c·n·log₂ n when c ≥ 1. Also check a starting value. At n = 1 the guess says T(1) ≤ 0, which is false, so start at n = 2: with T(1) = 1, T(2) = 4 ≤ c·2·1 needs c ≥ 2. So c = 2 works for all n ≥ 2 that are powers of 2. Done.
   - reason: Induction had no base case, and c = 1 fails at n = 2 (T(2) = 4 > 2).
4. algo-sorting / block 18
   - before: **Partition**: move smaller items to its left and larger items to its right. The pivot is now in its final place.
   - after: **Partition**: move smaller items to its left and larger items to its right. Items equal to the pivot can end up on either side, depending on the version. The pivot is now in its final place.
   - reason: Correction 3 of verify_algo.md (equal keys) was not reflected.
5. algo-sorting / block 16
   - before: The best case of a merge is when one list ends before the other starts being used.
   - after: The best case of a merge is when the whole shorter list is taken before any item of the longer list.
   - reason: If the longer list ends first, the count is max(m, n), not min(m, n).
6. algo-hashing / block 33
   - before: It stops when it finds the key, or when it meets an **empty** slot: if the key were in the table, it would have been put there at the latest.
   - after: It stops in one of three cases. (1) It finds the key. (2) It meets an **empty** slot: if the key were in the table, it would have been put there at the latest. (3) It has made m probes, the whole probe sequence, without success. Case 3 is needed because a full table has no empty slot, so without it the search would never end.
   - reason: Correction 6 of verify_algo.md (stop after m probes) was not reflected.
7. algo-hashing / block 42
   - before: n keys, m slots, each key uniform and independent, n ≤ m.
   - after: n keys, m slots, each key uniform and independent, n ≤ m. If n > m the probability is 0, because two keys must share a slot.
   - reason: Correction 7 of verify_algo.md: the case n > m was missing.
8. algo-hashing / block 49
   - before: an enemy who knows it can choose keys that all fall into one slot.
   - after: an enemy who knows it can choose keys that all fall into one slot (there are far more possible keys than slots, so enough such keys exist).
   - reason: Condition and reason were missing.
9. algo-divide-conquer / block 6
   - before: the exact count is 3n/2 − 2 comparisons when n is a power of 2.
   - after: the exact count is 3n/2 − 2 comparisons when n is a power of 2 and n ≥ 2.
   - reason: For n = 1 the formula gives −0.5.
10. algo-divide-conquer / block 27
   - before: In 4 7 3 the pivot 3 is 1st. Go right and look for the 1st of 4 7. Pivot 7 is 2nd there, so go left: the answer is 4.
   - after: In 4 7 3 the pivot 3 is 1st; the partition swaps it with 4 and gives 3 7 4. Go right and look for the 1st of 7 4. Pivot 4 is 1st there, so the answer is 4.
   - reason: Trace did not match the Lomuto partition taught in the sorting chapter: the right part is 7 4, not 4 7.
11. algo-divide-conquer / block 31
   - before: Half of the groups have 3 items that are not larger than the pivot. So about 3n/10 items are surely dropped, and at most about 7n/10 remain.
   - after: At least half of the groups have a median that is not larger than the pivot. Each of these groups has 3 items that are not larger than the pivot: its median and the two items below it in value. So about 3n/10 items are surely on the small side, and in the same way about 3n/10 are on the large side. Whichever side we drop, at least about 3n/10 items go, and at most about 7n/10 remain.
   - reason: Missing step: why 3 per group, and why it holds for both sides.
12. algo-divide-conquer / block 24
   - before: Points on the same side are at least δ apart, so only a few fit near each other. It is enough to compare each point with the next 7 in the list: a constant number.
   - after: Points on the same side are at least δ apart, so only a few fit near each other. Why 7? Take a point p. A partner closer than δ must be less than δ higher, so it lies in a box of width 2δ and height δ. Cut the box into 8 squares of side δ/2. Two points in one square would be at most about 0.71δ apart, but they are on the same side, so this is impossible. So the box holds at most 8 points: p and 7 others. It is enough to compare each point with the next 7 in the list, a constant number.
   - reason: The bound was stated without a reason; it is now proved.

algo-searching: no change needed. content/algo.json: no change needed.

## Points the writer had not confirmed
- Linear probing averages: confirmed. Simulation with m = 100003, 20 runs: α = 0.5 gives 2.51 / 1.50, α = 0.75 gives 8.46 / 2.50, α = 0.9 gives 50.27 / 5.50 (unsuccessful / successful), close to the formulas. Same formulas in the Harvey Mudd CS70 notes (seen in search results): https://cs.hmc.edu/cs70/lessons/week12/lesson2/linearprobing
- Strassen, 18 block additions: confirmed. The seven products were coded and tested on 200 random matrix pairs: 10 additions or subtractions before and 8 after. Search results from Wikipedia and a University of Washington deck agree. (Winograd's later version uses 15.)
- Closest pair, next 7 points: confirmed by the box argument now in the chapter; search results from UMass, Dartmouth and CLRS-based notes give the same bound. 20000 random point sets gave no violation (largest gap seen was 2, so this test alone is weak).

## Earlier corrections to the notes
- Heapsort Θ(n log n) worst, Θ(n) for equal keys: already in the chapter; simulated (about 3n comparisons for equal keys).
- Partition with equal keys, stop after m probes, n > m: were missing or incomplete, fixed above.

## Recomputed by script
Every trace, table and count: curves of the first figure, loop counts, call tree, recursion level costs, exact recurrences, Master table ratios, binary search tree and counts, first copy, peak, min-max, tournament, three simple sorts, merge tree and worst count (n ≤ 8, all orders), Lomuto, quicksort average and bad cases, heap step, counting, radix, decision tree, chaining picture, linear, quadratic and double hashing, insertion orders, birthday value, merge inversions, rotated array, median of medians grid, fast power, closest pair figure (δ and strip).

## Judged by reasoning only
Prose, the general proofs, the claims on universal hashing, and stability. The web sources were read as search summaries, not opened in full. CLRS was not opened.
