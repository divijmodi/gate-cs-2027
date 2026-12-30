# Check of added text, aptitude part 2 (ga2), 2026-12-30
Read in full (old and new blocks): ga-data, ga-percent, ga-powers, ga-pnc, ga-series, ga-geometry, ga-stats, ga-transform, ga-folding, ga-patterns, plus the ga2 glossary and the matching notes in aptitude.json.
Recomputed with a new Node script: 87 assertions, all pass (counting answers by listing all cases). All 18 new or changed diagrams rendered and looked at. No web lookups were made: everything is standard school mathematics.

| Place | Before -> after | Reason |
|---|---|---|
| ga-folding 10 (backwards question) | open picture must be symmetric about "each fold line" -> about the first line if folded exactly in half; both lines if the folds cross at the centre; partial folds: only parts that lay on each other | false for zigzag, partial and repeated strip folds; would remove right options |
| ga-folding summary | "folded in half twice: closed corner is the centre" -> only with crossing folds; painted cube n ≥ 2 | false for two parallel folds |
| ga-series 42 (old block) | C, F, K, R, ? -> B, C, F, K, R, ? (answer still A) | differences 3, 5, 7 also fit primes (next 11, answer C); starting with difference 1 excludes this |
| ga-patterns 14 (old block) | T, V, N, M, W -> V, N, M, W | T was a second odd one out (only letter with a horizontal line) |
| ga-patterns summary | "only triangle, square, hexagon fill a floor" -> "among the regular polygons" | any triangle or rectangle also tiles |
| ga-transform 45 | sentence called the true statement a "wrong belief" -> rewritten | read as the opposite of the truth |
| ga-percent summary | net % = a + b + ab/100 "for several changes" -> for two changes | wrong for three |
| ga-powers 12, 17, 88 | LCM smallest positive; reduce a product again if it is not below the divisor; a ≠ 0, a > 0 | missing conditions |
| ga-geometry summary | p and q named, sector area written out, "same arc" | undefined letters, vague |
| ga-series summary | r ≠ 1 for the geometric sum | missing condition |
| ga-data 36 | new: box plot, also in the glossary | possible graph type, was not explained in the aptitude chapters |
| Glossary | "Conditional probability P(A", full "B)", meaning "-" -> repaired | entry was broken at the bar sign |

aptitude.json not changed. check-chapter.js: ok for all 10 files, no warnings.
