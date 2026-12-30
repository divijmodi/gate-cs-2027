# Check of aptitude chapters, part 2 (2026-12-30)
Chapters: ga-data, ga-percent, ga-powers, ga-pnc, ga-series, ga-geometry, ga-stats, ga-transform, ga-folding, ga-patterns.

## Changes (before -> after, reason)
1. **ga-patterns, odd letter out.** Before: A, H, M, N, T with answer N (no mirror line). After: T, V, N, M, W with answer N. Reason: A was also the only letter with a closed region, so the puzzle had two valid answers; H was the only one with two mirror lines.
2. **ga-transform, clock in a mirror.** Before: "image = 12:00 − real time (or 11:60 − h:mm)". After: 11:60 − h:mm for 1:00-11:59, 23:60 − h:mm for 12:01-12:59, result 0:xx read as 12:xx, 12:00 stays 12:00, and why the second line is needed. Reason: matches the corrected notes; 11:60 alone goes negative after 12:00.
3. **ga-folding, two punched holes.** Before: the outer four holes form "a larger one" (a larger square). After: a larger rectangle. Reason: they are at (2,3), (14,3), (2,13), (14,13), which is 12 × 10.
4. **ga-folding, cut on a fold.** Added that a cut on a fold does not always give one shape (2 copies with 4 layers). Reason: correction in the notes, stated directly.
5. **ga-folding, figure of three cuts.** Label "folded" under the open bottom edge -> "folded sheet"; "open" -> "open sheet". Reason: it read as "this edge is folded".
6. **ga-pnc, round table.** Before: "only the neighbours matter" / "same neighbours". After: left and right neighbour matter; necklace rule (n − 1)!/2 for n ≥ 3 added. Reason: a mirrored seating also has the same neighbours but is counted separately.
7. **ga-percent, average speed.** Before: "It is not the average of the two speeds". After: limited to two equal distances. Reason: for equal times the plain average is right, as the formula below it says.
8. **ga-data, bar heights.** Before: you can compare heights by eye only if the axis starts at 0. After: you can judge how many times taller only then. Reason: which bar is taller is visible with any axis start.
9. **ga-geometry, polygon angles.** Cutting from one corner into n − 2 triangles now limited to convex polygons; the angle sum holds for all.
10. **ga-geometry, angle at the centre.** Added that the point on the circle must lie outside the arc.
11. **ga-stats, variance.** Added variance = mean of squares − (mean)², which is in the notes but was missing (72 − 64 = 8).
12. **ga-series.** Added the notes' point about squares to 30 and cubes to 12.
13. **ga-transform, three-mark test.** The marks must not lie on one line. Two parallel mirrors: direction of the slide added. Empty text element removed.
14. **ga-patterns, floor tiles.** 360° rule: a corner in the middle of another tile's side counts that side as 180°.
15. **Cut-off labels.** Drawings widened: ga-transform block 8 (420 -> 450), ga-folding block 40 (420 -> 455).

ga-powers: no change needed.

## What was checked
- Median for an even count (ga-stats) and ratio totals (ga-percent: whole shares only, not litres) already match the corrected notes. The test for 11 does not appear in these ten chapters.
- 115 numeric checks from the problem texts (many by listing all cases): no failure.
- 3,024 checks on svg coordinates: bars, stacked bars, pie angles, histogram areas, tank and bend plots, contour nesting, town map, curves, dice table, dot plots, F shapes (slide, turns, mirrors), symmetry lines, symmetry grid, clock hands, unfolded triangles, holes and cuts, holes of the partly folded strip, cube nets, painted cube, hole and pieces, growing pattern, cube stack, three views, slices, circle angles, tubes, triangle strips. No failure.
- The 11 nets were regenerated from all 35 six-square shapes and match the drawing one to one; opposite faces of both labelled nets found by folding in code.
- Clock rule tested for all 720 minutes.
- check-chapter.js: all ten ok, no warning.
- Figures of ga-data, ga-transform, ga-folding and ga-patterns were also rendered in a browser and looked at: no cut-off label. The other six chapters were not rendered.

## Not independently confirmed
- Nothing was looked up online for this part: the mathematics was recomputed. General statements (letter symmetry for block letters, a pear as an example of a surface with both bends, "going round after Z is the usual reading") rest on ordinary usage.
