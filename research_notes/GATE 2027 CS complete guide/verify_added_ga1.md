# Check of added text: ga1 (2026-12-30)
Chapters: ga-grammar, ga-vocab, ga-reading, ga-sequencing, ga-logic, ga-analogy, ga-reasoning. All new blocks and content/glossary/ga1.json were read. No correct old text was lost. aptitude.json: no error found, not edited.
Scripts (scratchpad/add_ga1/calc.js): syllogism pairs over all 256 Venn models, with and without empty classes; neighbour grid; shading grid (one solution); rounds puzzle (only round 3); ages; three groups; letter and number codes; both round-trip graphs.
Viewed on screen: the two new diagrams (neighbour grid, round trips) and the edited tense and premise tables. Other pages were checked by check-chapter.js only.

## Changes
1. `ga-grammar`
   **Before:** The **subject** is who or what does the action, and the **object** receives it: in "Ravi (subject) kicked the ball (object)".
   **After:** In a normal sentence the **subject** is who or what does the action, and the **object** receives it: "Ravi (subject) kicked the ball (object)". The subject is also the word that the verb agrees with.
   **Reason:** In the passive the subject receives the action, so the definition was not general
2. `ga-grammar`
   **Before:** Only a countable singular noun can take a/an.
   **After:** Normally only a singular countable noun takes a/an.
   **Reason:** too absolute: "a good knowledge of", "a coffee"
3. `ga-grammar`
   **Before:** started in the past and still going on
   **After:** started in the past and still going on, or only just stopped
   **Reason:** also used for something that has just stopped
4. `ga-grammar`
   **Before:** (missing)
   **After:** Past perfect continuous (had been + -ing) | a longer action that went on up to a past moment | She **had been waiting** for an hour when the bus came.
   **Reason:** tense set was incomplete
5. `ga-grammar`
   **Before:** (missing)
   **After:** Future continuous (will be + -ing) | in progress at a future moment | This time tomorrow I **will be flying** to Pune.
   **Reason:** tense set was incomplete
6. `ga-grammar`
   **Before:** (missing)
   **After:** could have + V3 | it was possible, but usually it did not happen | You **could have won**, but you gave up.
   **Reason:** common form was missing
7. `ga-grammar`
   **Before:** The passive is always a form of **be + V3**. Only "be" changes with the tense: is written, is being written, was written, has been written, will be written.
   **After:** The passive is normally a form of **be + V3**. Only "be" changes with the tense: is written, is being written, was written, has been written, will be written. Informal English also uses **get**: "The glass got broken." Only a verb that has an object can become passive, so "was happened" is wrong: say "It **happened**."
   **Reason:** "always" is false: the get-passive exists (British Council)
8. `ga-grammar`
   **Before:** A reported question keeps the normal word order: "He asked where I **lived**", not "where did I live".
   **After:** A reported question keeps the normal word order: "He asked where I **lived**", not "where did I live". A yes/no question takes **if** or **whether**: "She asked **if** I was ready."
   **Reason:** yes/no questions were missing
9. `ga-grammar`
   **Before:** British English also allows "should take".
   **After:** "That he **should take** a break" is also correct and is common in British English, where even "that he takes" is heard. In an exam, prefer "take". But when **insist** only states a fact, the verb is normal: "He insists that he **is** innocent."
   **Reason:** sources: British use varies; insist has a second meaning with the ordinary verb
10. `ga-grammar`
   **Before:** so the usual rule is a plural verb.
   **After:** so the usual rule is a plural verb. (Some good guides also accept a singular verb here, but the plural is the safer choice.)
   **Reason:** good sources disagree (Merriam-Webster accepts both, Garner wants the plural)
11. `ga-grammar`
   **Before:** The **comparative** compares two (taller). The **superlative** picks the top of a group (the tallest).
   **After:** The **comparative** compares two sides (taller). The **superlative** picks the top or bottom of a group (the tallest, the least useful).
   **Reason:** least forms
12. `ga-grammar`
   **Before:** Ravi is also in the class, and he cannot be taller than himself.
   **After:** Ravi is also in the class, and he cannot be taller than himself. With a group he does **not** belong to, leave "other" out: "Ravi is taller than any boy in his sister’s class." In both sentences one side of the comparison is Ravi, so -er is right although the group is large.
   **Reason:** condition of the rule was missing; it also seemed to clash with "compare two with -er"
13. `ga-grammar`
   **Before:** "She is senior to me", "I prefer tea to coffee".
   **After:** "She is senior to me", "I prefer tea **to** coffee", "I prefer reading **to** watching TV". With "prefer to + verb", use **rather than**: "I prefer to read **rather than** watch TV."
   **Reason:** the "to, not than" rule fails with an infinitive
14. `ga-grammar`
   **Before:** This explains "look forward to **meeting** you": here "to" is a preposition and not part of the verb.
   **After:** This explains "look forward to **meeting** you": here "to" is a preposition and not the "to" of "to meet". Test it: if "it" can follow ("look forward to it"), use -ing. One exception: after "do nothing **but**" or "do nothing **except**" comes the plain verb: "He did nothing but **complain**."
   **Reason:** wording was loose ("not part of the verb"); exception and test added
15. `ga-grammar`
   **Before:** used to (past habit)
   **After:** used to (past habit or state)
   **Reason:** also states: "I used to live here"
16. `ga-grammar`
   **Before:** means he paused another activity in order to smoke.
   **After:** means he paused another activity in order to smoke. "I remember **locking** the door" is a memory of it, but "Remember **to lock** the door" is a duty. "I forgot **to call**" means I did not call. "Try **restarting** it" means test whether this helps, but "I tried **to lift** it" means I made an effort. Note also: "I **used to** play", but after did: "I **didn’t use to** play" (some guides also accept "didn’t used to").
   **Reason:** the text said the meaning changes for four verbs but showed only one; spelling after did, where sources disagree
17. `ga-grammar`
   **Before:** Use who for people and which for things.
   **After:** Use who for people and which for things and animals. **Whose** shows belonging and may refer to things too: "a house **whose** roof leaks".
   **Reason:** whose for things is correct and is a common doubt
18. `ga-grammar`
   **Before:** "Ravi eats only fish" means he eats nothing else.
   **After:** "Ravi eats only fish" means he eats nothing else. In speech people often say "Ravi **only eats** fish" for the second meaning, and good dictionaries accept that. In formal writing and in an exam, put "only" directly before the word it limits.
   **Reason:** guides disagree: Merriam-Webster accepts the free position, formal prose prefers the exact one
19. `ga-grammar`
   **Before:** Use "so + adjective + that" and "such + noun + that": "It was **so hot** that we stopped", "It was **such a hot day** that we stopped". And "enough" comes after an adjective: "old **enough** to vote".
   **After:** Use "so + adjective or adverb + that" and "such + (a/an) + (adjective) + noun + that": "It was **so hot** that we stopped", "It was **such a hot day** that we stopped". But many, much, few and little take **so** even before a noun: "**so many people** that we left". **Enough** comes after an adjective or adverb ("old **enough** to vote") but before a noun ("**enough money**").
   **Reason:** so many/so much breaks the simple rule; enough stands before a noun (British Council)
20. `ga-grammar`
   **Before:** say the next word aloud: vowel sound?
   **After:** is the thing already known? Then **the**
   **Reason:** the order was wrong: "the" must be tested before a/an
21. `ga-grammar`
   **Before:** then ask if the thing is already known
   **After:** not known: say the next word aloud. Vowel sound: an, else a. Plural or uncountable: no article
   **Reason:** same
22. `ga-grammar`
   **Before:** The passive is be + V3. After a modal
   **After:** The passive is normally be + V3. After a modal
   **Reason:** see above
23. `ga-vocab`
   **Before:** had almost one vocabulary question each. These are the forms they took.
   **After:** had 7 vocabulary questions together, most of them for 1 mark. The table shows these and closely related forms.
   **Reason:** the notes count 7 in 8 papers; not every row was seen in a paper
24. `ga-vocab`
   **Before:** **Parched** is very dry, beyond arid.
   **After:** **Parched** is dried out completely, and it is placed above arid in such chains, although dictionaries give "very dry" for both.
   **Reason:** Merriam-Webster: arid = excessively dry, parched = deprived of moisture; the order is a convention
25. `ga-vocab`
   **Before:** "The __ (council/counsel) will __ (adapt/adopt) the new plan on Friday." Choose both.
   **After:** "The __ (council/counsel) voted to __ (adapt/adopt) the new plan exactly as it was written." Choose both.
   **Reason:** "adapt the plan" was defensible; now excluded by the sentence
26. `ga-vocab`
   **Before:** To adapt it would mean to change it, and nothing in the sentence speaks of a change.
   **After:** To adapt it would mean to change it, but the plan stays exactly as it was written.
   **Reason:** same
27. `ga-reading`
   **Before:** What is the tone of the writer?
   **After:** What is the tone of the writer: neutral, sceptical, nostalgic or appreciative?
   **Reason:** without options "sarcastic" or "critical" could be defended
28. `ga-reading`
   **Before:** Prefer an option that only reports the picture.
   **After:** An option that only reports the picture is usually safe.
   **Reason:** not a general rule
29. `ga-sequencing`
   **Before:** R: Thus a disaster taught the people how much they could do together.
   **After:** R: Thus the sight of those children taught the people how much they could do together.
   **Reason:** S P T R Q could be defended; "those children" now fixes Q before R
30. `ga-sequencing`
   **Before:** R draws the lesson from everything. It is last.
   **After:** "Those children" in R are the children crossing the bridge in Q. So Q comes before R, and R draws the lesson. It is last.
   **Reason:** same
31. `ga-sequencing`
   **Before:** so "this massive edifice" must follow a sentence in which something large rises or is built.
   **After:** so "this massive edifice" should follow a sentence in which something large rises or is built.
   **Reason:** not absolute
32. `ga-sequencing`
   **Before:** R: To make it easier, many schools run clubs where members read together.
   **After:** R: To solve this problem, many schools run clubs where members read together.
   **Reason:** Q R P could be defended with "To make it easier"
33. `ga-sequencing`
   **Before:** "To make it easier" in R needs the difficulty in P: it is hard alone, so a club helps.
   **After:** "This problem" in R is the difficulty in P: the habit is hard to build alone, so a club helps.
   **Reason:** same
34. `ga-logic`
   **Before:** (missing)
   **After:** No A is B. All C are B. | No A is C. // No A is B. Some B are C. | Some C are not A. // All B are A. All B are C. | Some A are C.
   **Reason:** three valid patterns were missing, and the next paragraph wrongly ruled them out (checked by enumeration)
35. `ga-logic`
   **Before:** So that A is caught. In "All A are B, some B are C" nobody speaks about all of B, so the B that is C may be a member that is not A. In the last row no A is inside B at all, so B links nothing.
   **After:** So that A is caught. In "All A are B, some B are C" nobody speaks about all of B, so the B that is C may be a member that is not A. In "No A is B, no B is C" nothing is known to lie inside B, so B links nothing. In the row "No A is B, some B are C", the C that lies in B cannot be an A. That gives "some **C** are not **A**", but not "some A are not C": keep the order. The last row works only because B has a member: that member is both A and C. If a question allows empty classes, that row gives nothing.
   **Reason:** old reason ("no A is inside B, so B links nothing") is false for "No A is B, all C are B"; existence condition stated
36. `ga-logic`
   **Before:** "Men were 70% of those who took a test.
   **After:** "All test takers were men or women. Men were 70% of those who took a test.
   **Reason:** needed for "women 30%, men 45%"
37. `ga-logic`
   **Before:** feelings and reasons are never forced
   **After:** feelings and reasons do not follow unless they are stated
   **Reason:** too absolute
38. `ga-logic`
   **Before:** one liar, one truth: "When it fails": none
   **After:** two cases fit: then only what is true in both is certain
   **Reason:** the step can leave more than one case
39. `ga-logic`
   **Before:** They took these forms.
   **After:** The table shows these forms and closely related ones.
   **Reason:** syllogisms and liar puzzles are not among the 6 listed
40. `ga-logic`
   **Before:** "No" and "some" can be turned round, but "all" cannot.
   **After:** "No A is B" and "some A are B" can be turned round. "All A are B" and "some A are not B" cannot.
   **Reason:** "some ... are not" was a hidden exception
41. `ga-analogy`
   **Before:** A good sentence is "a pen **needs** ink **in order to work**". Now "Petrol : Car" fits, but "Paper : Pencil" does not.
   **After:** A good sentence is "ink is **filled into** a pen and **used up** when it works". Now "Petrol : Car" fits, but "Paper : Pencil" does not. Notice that the sentence starts with ink, because ink stands first.
   **Reason:** the old sentence ran in the reverse order, against the rule of the chapter, and "a pencil needs paper to work" could be defended
42. `ga-analogy`
   **Before:** a **cobbler** mends shoes,
   **After:** a **cobbler** mends or makes shoes,
   **Reason:** the table uses cobbler : shoe as worker : product (Merriam-Webster: mender or maker)
43. `ga-analogy`
   **Before:** 4 : 15 and 7 : 48 follow one rule. Find x in 9 : x.
   **After:** 4 : 15, 7 : 48 and 10 : 99 follow one rule. Find x in 9 : x.
   **Reason:** two pairs also fit the line 11n − 29 (x = 70); the third pair excludes it
44. `ga-analogy`
   **Before:** The rule is n² − 1: 16 − 1 = 15, 49 − 1 = 48, 81 − 1 = 80.
   **After:** The rule is n² − 1: 16 − 1 = 15, 49 − 1 = 48, 100 − 1 = 99. So 81 − 1 = 80.
   **Reason:** same
45. `ga-reasoning`
   **Before:** try 2, then 0, 1, negative, fraction
   **After:** for primes try 2 and 3; for all numbers try 0, 1, a negative and a fraction
   **Reason:** 0, 1, negatives and fractions are not primes
46. `ga-reasoning`
   **Before:** brother of the spouse, or husband of a sister
   **After:** brother of the spouse, or husband of a sister (sometimes also the husband of the spouse’s sister)
   **Reason:** dictionaries give this third sense
47. `ga-reasoning`
   **Before:** Example: "ka ti mo" means
   **After:** Assume each word always has the same code word. Example: "ka ti mo" means
   **Reason:** assumption was silent
48. `glossary: Uncountable noun`
   **Before:** and no a/an
   **After:** and normally no a/an
   **Reason:** precision
49. `glossary: Passive voice`
   **Before:** be + V3, as in
   **After:** normally be + V3, as in
   **Reason:** precision
50. `glossary: Comparative`
   **Before:** compares two things
   **After:** compares two sides
   **Reason:** precision
51. `glossary: Superlative`
   **Before:** picks the top of a group
   **After:** picks the top or bottom of a group
   **Reason:** precision
52. `glossary`
   **Before:** (missing)
   **After:** Subjunctive
   **Reason:** used in options and guides
53. `ga-logic`
   **Before:** See the reason in the sure rows: the first
   **After:** See the reason in the first four rows: the first
   **Reason:** the reason covers only those rows

## Grammar rules: what supports them
Cambridge, Oxford Learner's and Merriam-Webster pages refused automated reading (403), so none of them was opened.
- Page read, British Council LearnEnglish: so/such, enough, passive with get, reported speech, relative clauses.
- Page read, Purdue OWL: describing phrases (dangling modifiers).
- Page read, Towson University: a thing must not be compared with a group that contains it. It does not name "other"; the "any other" wording was seen only in search summaries (PrepScholar, Dummies).
- Search summary only: -ing after a preposition (Memorial University, University of Toronto, a Cambridge University Press teachers' grammar); "do nothing but + plain verb" (an online copy of a usage guide was read); place of "only" (Merriam-Webster note, Chicago Manual Q&A); "suggest that he take" and "insist" (Wikipedia, a Karolinum journal study); "used to" (Merriam-Webster against Garner); "one of those who" (Merriam-Webster against Garner); "a second" = another, additional (Merriam-Webster, Dictionary.com); "prefer X to Y" and "rather than" (usage sites only, no major dictionary).
- Not looked up, standard grammar: "whose" for things (the British Council table allows it), could have + V3, the two added continuous tenses.
