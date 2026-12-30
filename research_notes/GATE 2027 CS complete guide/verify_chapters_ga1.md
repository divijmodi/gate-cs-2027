# Check of the Aptitude chapters, part ga1 (2026-12-30)

Chapters: ga-grammar, ga-vocab, ga-reading, ga-sequencing, ga-logic, ga-analogy, ga-reasoning.

## Changes (before -> after, reason)
1. `content/aptitude.json`
   **Before:** superlatives (the best) and ordinals (the first).
   **After:** superlatives (the best) and usually ordinals that point to one known item (the first page). "a" + ordinal means one more: "a second chance".
   **Reason:** "the" with ordinals is not always true
2. `content/aptitude.json`
   **Before:** After if/when/until in a future sense use the present: "If it rains, we will stay."
   **After:** In a CONDITION or TIME clause about the future (if, unless, when, until, after, as soon as) use the present: "If it rains, we will stay." When "if" means "whether", will is correct: "I don't know if it will rain."
   **Reason:** the rule holds only for condition and time clauses
3. `content/aptitude.json`
   **Before:** No direct source text was found for: capable of, consist of, junior to.
   **After:** "capable of", "consist of" and "junior to" were later confirmed on English-teaching sites.
   **Reason:** sources found in this check
4. `content/chapters/ga-grammar.json`
   **Before:** and ordinals that point to one item (the first).
   **After:** and ordinals that point to one known item (the first page). With **a**, an ordinal means "one more": "She got **a second** chance."
   **Reason:** "the" with ordinals is not always true
5. `content/chapters/ga-grammar.json`
   **Before:** Start at the left and answer each question.
   **After:** Start at the left and answer each question. Names such as India or Mount Everest follow the list further below.
   **Reason:** the chart sent "India" to "the"
6. `content/chapters/ga-grammar.json`
   **Before:** Do not put "will" in the condition: "If it **will rain**" is wrong here. The same holds for when, until, after and as soon as when they speak of the future: "Call me when you **reach**."
   **After:** When an if-part states a **condition** for the future, use the present, not "will": "If it **rains**, we will stay", not "If it will rain". The same holds for **time clauses** with when, until, after and as soon as: "Call me when you **arrive**." The reason is that "will" in the main part already shows the future.
   **Reason:** limited to condition and time clauses; "reach" needs an object
7. `content/chapters/ga-grammar.json`
   **Before:** Exams usually follow the simple rule **between** for two and **among** for a larger group. Good dictionaries also accept "between" for three or more separate, named things:
   **After:** Use **between** for two. Use it also for three or more when they are separate, named items:
   **Reason:** unsupported claim about exams; notes and dictionaries allow between for 3+ separate items
8. `content/chapters/ga-grammar.json`
   **Before:** "an agreement between India, Nepal and Bhutan".
   **After:** "an agreement between India, Nepal and Bhutan". Use **among** for a group taken as a whole: "popular among students".
   **Reason:** among was left undefined
9. `content/chapters/ga-grammar.json`
   **Before:** not "enter into the room". Say
   **After:** not "enter into the room" (but we do say "enter into an agreement"). Say
   **Reason:** too absolute
10. `content/chapters/ga-grammar.json`
   **Before:** and **it's** means it is.
   **After:** and **it's** means it is or it has.
   **Reason:** it's = it has was missing
11. `content/chapters/ga-grammar.json`
   **Before:** "Being tired" is an -ing phrase and not a clause. With "although" you need a subject and verb:
   **After:** "Being tired" is an -ing phrase and not a full clause. After "although" we normally use a subject and verb:
   **Reason:** "Although tired" is also correct, so "need" was too absolute
12. `content/chapters/ga-grammar.json`
   **Before:** After verbs such as be, seem, look, taste and feel, use an adjective, because it describes the subject:
   **After:** After be, seem, look, taste and feel, use an adjective when the word describes the subject:
   **Reason:** "She looked carefully" also exists
13. `content/chapters/ga-grammar.json`
   **Before:** (missing)
   **After:** "I don't know **if it will rain**" is correct. Here "if" does not state a condition. It reports a yes/no question: will it rain? Test it: if you can put "whether" in its place, "will" is allowed.
   **Reason:** needed exception
14. `content/chapters/ga-grammar.json`
   **Before:** (missing)
   **After:** agreement row: most of / some of / half of + B: verb follows B
   **Reason:** the "A of B: verb follows A" row was false for these words
15. `content/chapters/ga-vocab.json`
   **Before:** verb: to influence / noun: a result
   **After:** affect: usually a verb, to influence / effect: usually a noun, a result
   **Reason:** too absolute; correction 4 of verify_aptitude.md was not reflected
16. `content/chapters/ga-vocab.json`
   **Before:** "Discrete" is a word you already use
   **After:** "Effect" can also be a verb: "to **effect** a change" means to bring it about. That is rare in questions of this kind, but do not be surprised by it. "Discrete" is a word you already use
   **Reason:** effect is also a verb
17. `content/chapters/ga-vocab.json`
   **Before:** Blank 1 comes after "will", so it needs a verb meaning influence
   **After:** Blank 1 comes after "will", so it needs a verb. The rule acts on people, so the meaning is influence
   **Reason:** "effect" is also a verb, so grammar alone does not decide
18. `content/chapters/ga-vocab.json`
   **Before:** reveal a secret
   **After:** reveal a secret (the second one usually by mistake)
   **Reason:** correction 5 of verify_aptitude.md was not reflected
19. `content/chapters/ga-reading.json`
   **Before:** Yet many students lose these 2 marks. The reason is not weak English. The wrong options sound
   **After:** Yet it is easy to lose the marks, even with good English, because the wrong options sound
   **Reason:** unsupported claim about students
20. `content/chapters/ga-reading.json`
   **Before:** The ladder of strength. The passage
   **After:** A rough ladder of strength. The passage
   **Reason:** ladder is a guide, not strict logic
21. `content/chapters/ga-reading.json`
   **Before:** The other direction is safe. If "all"
   **After:** The other direction is usually safe. If "all"
   **Reason:** too absolute
22. `content/chapters/ga-reading.json`
   **Before:** how sure: may, can / is likely to / will / must
   **After:** how sure: may, can / is likely to / almost surely / certainly will
   **Reason:** "must" is not a stronger prediction than "will"
23. `content/chapters/ga-sequencing.json`
   **Before:** The **first** sentence must stand alone.
   **After:** The **first** sentence should stand alone.
   **Reason:** too absolute
24. `content/chapters/ga-sequencing.json`
   **Before:** one sure pair is enough
   **After:** one sure pair may be enough
   **Reason:** the example below it needs two
25. `content/chapters/ga-sequencing.json`
   **Before:** P: He put it in his pocket.
   **After:** P: Seeing nobody near, he put it in his pocket.
   **Reason:** R Q P S was also readable
26. `content/chapters/ga-sequencing.json`
   **Before:** P uses "he" and "it", so it follows R. Q brings the girl.
   **After:** P uses "he" and "it", so it follows R. In P nobody is near, so the girl has not come yet: P is before Q.
   **Reason:** reason for P before Q was missing
27. `content/chapters/ga-analogy.json`
   **Before:** Tighter: "A downpour is a **very strong form** of drizzle."
   **After:** Tighter: "Drizzle is **light** rain, and a downpour is **very heavy** rain." So the pair goes from the light form to the very strong form of the same thing.
   **Reason:** a downpour is not a form of drizzle
28. `content/chapters/ga-analogy.json`
   **Before:** Test: "A ___ is a very strong form of breeze." Cloud
   **After:** Test: "A breeze is a light wind, and a ___ is a very strong wind." Cloud
   **Reason:** same
29. `content/chapters/ga-analogy.json`
   **Before:** The option that fits the simplest rule is the intended one.
   **After:** The option that fits the simplest rule is usually the intended one.
   **Reason:** too absolute
30. `content/chapters/ga-analogy.json`
   **Before:** n × (n + 1) fits both.
   **After:** n × (n + 1) fits both, and it is the simplest rule that does.
   **Reason:** other rules (9n − 15) also fit two pairs
31. `content/chapters/ga-reasoning.json`
   **Before:** D and E are brother and sister, one level below B.
   **After:** D and E are brother and sister, one level below B. (In these puzzles brother and sister share both parents, unless the question says otherwise.)
   **Reason:** without this, E need not be a child of B

Also: in all seven chapters "text" was stored as a one-item list; it is now a plain string as CHAPTERS.md asks. aptitude.json was saved with 1-space indentation like the other subject files.

## Recomputed by script (all agree with the chapters)
- Logic: n^2+n+41 is prime for n = 0..39 and 41 x 41 at n = 40; both syllogism examples and the phone/toy check by listing all models; the window and liar puzzles.
- Analogy: letter codes, 3:12, 5:30, 8:72.
- Reasoning: CABLE/TIGER/MOUSE code; row of five, circle of six, four teachers and the 4x4 grid each have exactly one solution; clock angles 130, 115, 100; dates; 201 days; remainder 76; 7^50 mod 5 = 4; HCF x LCM; 25 and 28 books; Python/Java counts; cricket/football: 12 like neither.
- Sequencing: each exercise has one order once its links are applied.

## Checked by reading
- Family tree: correct; it needs the usual convention that brother and sister share both parents, now stated.
- Reading answers: every other option was tested against the text; none is defensible.
- Diagram data was compared with the text. The pages were not viewed on screen.
- There is no clock analogy in ga-analogy. The clock questions in ga-reasoning were recomputed.

## Sources for the points the writer could not confirm
- "discuss" without "about": Cambridge Dictionary blog, https://dictionaryblog.cambridge.org/2015/11/03/protest-the-cuts/ (search summary).
- Preposition pairs: https://magoosh.com/ielts/dependent-prepositions-usage-examples-and-200-you-should-know/ (page read: succeed in, congratulate on, believe in, look forward to, comply with, consist of, interested in, satisfied with, afraid of, aware of, capable of, similar to, different from, according to); https://www.espressoenglish.net/100-verb-preposition-combinations-in-english/ (page read: accuse of, insist on, depend on, agree with, prevent from). Search summaries only: married to (Open Oregon "About Writing"), good at (British Council), senior/junior/superior/inferior to (englishgrammar.org).
- hard/hardly, late/lately: British Council, Linguapress and other learner pages (search summaries).
- scalpel: Merriam-Webster (search summary). Ornithology, entomology: Wikipedia (pages read).
- "if" = whether with "will": jakubmarian.com and Merriam-Webster (search summaries). Present in time and condition clauses: British Council (search summary).
- most of / some of / half of + noun: Vancouver Community College, Univ. of West Florida (search summaries).
- sit on the fence, see eye to eye, leave no stone unturned, white elephant: usingenglish.com, Merriam-Webster and others (search summaries).

## Still not confirmed by a strong source
- "a second chance" (a + ordinal = one more): only a forum thread and usage pages were found, no reference grammar. Kept as ordinary usage.
- "prefer X to Y": no source text found. Kept as ordinary usage.
- The other words, idioms, phrasal verbs and prefixes that are only in the chapter tables were judged by reading, not looked up one by one.
