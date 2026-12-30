# Discrete Mathematics, Engineering Mathematics, General Aptitude

## Which topics recur in GATE CS 2021-2026, and which quick methods are valid?

### Takeaway
Linear algebra, calculus and graph theory had at least one question in each of the 8 papers of 2022-2026. Probability was in 7 of the 8 CS sections. The mean value theorem was not asked. Counts are a hand tally by the researcher, so treat them as close, not exact.

### Cited Findings
- Papers read: [2022](https://gate2026.iitg.ac.in/doc/download/2022/cs_2022.pdf), [2023](https://gate2026.iitg.ac.in/doc/download/2023/cs_2023.pdf), [2024 Set 1](https://gate2026.iitg.ac.in/doc/download/2024/CS124S5.pdf), [2024 Set 2](https://gate2026.iitg.ac.in/doc/download/2024/CS224S6.pdf), [2025 Set 1](https://gate2026.iitg.ac.in/doc/download/2025/CS12025.pdf), [2025 Set 2](https://gate2026.iitg.ac.in/doc/download/2025/CS22025.pdf), [2026 Set 1](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf), [2026 Set 2](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS2.pdf).
- Syllabus covered: [CS 2027](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf), [GA 2027](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/GA_GATE2027_Syllabus.pdf).

### Inferences
- Tally over the 8 papers: linear algebra 17, calculus 11, probability 15, logic 5, relations/functions/posets 6, groups 5, colouring 5, counting 4, matching 3, generating functions 1.
- Each shortcut in the JSON files states when it is valid and when it fails. Many underlying formulas were tested by script; the shortcut wording itself was checked by reasoning.

### Gaps
- 2021 is not in the tally. The 2021 papers were too large to open.

## What does the official key say for each past question used?

### Takeaway
141 past questions are used. For 138 the official key was read and agrees with the answer given. For 3 it was not opened (keyVerified is false).

### Cited Findings
- Keys read: [2021](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf), [2022](https://gate2026.iitg.ac.in/doc/download/Answer_keys2022/cs_2022.pdf), [2023](https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf), [2024 Set 1](https://gate2026.iitg.ac.in/doc/download/2024/CS1FinalAnswerKey.pdf), [2024 Set 2](https://gate2026.iitg.ac.in/doc/download/2024/CS2FinalAnswerKey.pdf), [2025 Set 1](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS1_Keys.pdf), [2025 Set 2](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf), [2026 Set 1](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf), [2026 Set 2](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf).
- 132 questions of 2022-2026: a script compared type, marks and key with the text of the key PDFs. No mismatch.
- 6 questions of 2021: question text read on GATE Overflow or Testbook; answer matched by eye to the official key. URLs are in the JSON entries.

### Inferences
- Two Node.js scripts ran 8,794 individual assertions with 0 failures. Most are repeated cases (small graphs, random matrices), not separate facts. They cover most counting, matrix, calculus, probability and arithmetic formulas and most numeric answers.
- Not testable by script and checked only by reasoning: definitions, theorem statements (Hall, Konig on general graphs, Brooks, Vizing, Dilworth, Lagrange), "which statements are true" questions, grammar, vocabulary, reading, and picture questions.

### Gaps
- 2014 Set 1 Q.47, 2017 Set 2 Q.47 and Q.48: official keys not opened. In the 2014 question a second option can also be proved; the entry says so.
- Grammar rules, word meanings and idioms were not checked against a dictionary.
- Left out: 2023 Q.30 (double key, needs figure); 2024 Set 2 Q.59 and Q.60; 2022 aptitude Q.2, Q.5, Q.9, Q.10; 2026 Set 1 Q.2, Q.7, Q.8 (all depend on figures or unreadable text); 2023 aptitude Q.2 (marks to all).
