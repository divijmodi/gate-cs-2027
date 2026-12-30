# Completeness pass, aptitude part 2 (ga2), 2026-12-30
Originals: content/before_complete/. All old blocks are kept unchanged and in order; new blocks were inserted between them. Every chapter also got "How to solve exam questions on this topic", one summary and 1-2 extra checks. Glossary: content/glossary/ga2.json (139 terms).
Checks: t1.js (percent, powers), t2.js (pnc, series), t3.js (geometry, stats, data), t4.js (spatial), run with Node; all assertions passed. "Listed" = confirmed by listing all cases in code. All new diagrams were rendered in a browser and looked at.

| Chapter | Words before -> after | Added | Confirmed by |
|---|---|---|---|
| ga-percent | 1393 -> 2852 | direct/inverse proportion, worker-days, partnership, pass marks, same spending, two discounts, finding MP, wrong weight, shares, speed-distance-time with units, relative speed, trains, boats, faster/slower worker, adding water, repeated replacement, half-yearly interest, depreciation | t1.js |
| ga-powers | 1160 -> 2662 | number types, order of operations, divisibility rules with reasons (11 included), missing digits, prime factors, number of factors, HCF/LCM, Euclid, remainders, roots, exponent equations, ln and log, log example, word equations, ages, 2^x = 3^y = 6^z, inequalities, absolute value | t1.js (7A3B: all 100 digit pairs listed) |
| ga-pnc | 947 -> 1910 | factorial table, 0!, n^r, 2^n selections, gap method, dictionary rank, grid paths, round table with a pair, at least one each, unnamed groups, derangements, pigeonhole, formula table | t2.js (rank, gap method, round table, derangements, pens, dice listed) |
| ga-series | 800 -> 1549 | changing multiplier, signs, wrong term, mixed series picture, squares and cubes lists, number of terms, middle term, means, bouncing ball, repeating decimals, telescoping with gap 2, term from sum, letter-number series, repeating blocks | t2.js |
| ga-geometry | 1174 -> 2434 | triangle names, parallel lines, sin/cos/tan table, median, centroid, bisector, inner/outer circle, area in two ways, similarity test and shadows, quadrilaterals, path, units, chord, tangents, cyclic quadrilateral, midpoint, slope, line, displaced water, cut cone, sector to cone | t3.js; standard school theorems |
| ga-stats | 1212 -> 2138 | even median, frequency table, overlapping groups, n and n - 1, sample space, odds, coins/dice/cards table, second roll larger, exclusive and independent, Bayes with 1000 items, expected value | t3.js |
| ga-data | 1568 -> 2593 | comparing fractions, several changes, total from a difference, percent of a part, cumulative graph, two axes, trend line, outlier, bubble plot, 3-D as a table of heights, saddle, area scale, table with gaps | t3.js |
| ga-transform | 1238 -> 2226 | mirrors in x = a, y = b, y = -x, naming two movements, combination table, series with two rhythms, scaling about a point, symmetry table, words in mirrors, why the clock rule fails for a water image | t4.js |
| ga-folding | 1297 -> 2398 | backward question, two diagonal folds with coordinates, zigzag fold, is it a net, dice, stacking between cuts, painted box, corner cut out | t4.js (35 shapes regenerated: 11 nets; 23 pass the quick tests, so the text says that the tests do not remove all; painted box listed) |
| ga-patterns | 1412 -> 2509 | missing cells list, chessboard argument, relation puzzle, line-figure table, matchsticks, counting triangles, surface of a stack, slices of sphere and cone, edges of a football solid | t4.js (surface 42 counted) |

Errors found in old text or notes: none. content/aptitude.json was not changed.
Not looked up online: everything added is standard school mathematics and was recomputed. Names (Bayes, Heron, Euler, pigeonhole, derangement, BODMAS) rest on general knowledge.
