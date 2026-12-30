# Theory of Computation and Compiler Design for GATE CS 2027

## Which topics recur in 2021-2026, and which methods are fast and valid?
### Takeaway
Finite automata appear in every paper checked; parsing and grammars/PDA in 8 of 10. Closure and decidability tables, FIRST/FOLLOW, LR conflicts, basic-block counts and liveness give the fastest marks.
### Cited Findings
- Topic counts come from reading the ten official papers, listed on the [GATE 2026 downloads page](https://gate2026.iitg.ac.in/download.html). For 2021, [GATE Overflow tags](https://gateoverflow.in/tag/gatecse-2021-set1) were used for questions not solved here.
- Closure of CFL and DCFL: [Wikipedia CFL, citing Hopcroft-Ullman](https://en.wikipedia.org/wiki/Context-free_language), [Wikipedia DCFL](https://en.wikipedia.org/wiki/Deterministic_context-free_language), [Mandrioli and Pradella](https://arxiv.org/pdf/1705.00984).
- Closure of recursive and RE languages: [UIUC CS373](https://courses.grainger.illinois.edu/cs373/sp2013/Lectures/lec26.pdf).
- Decidability: [MIT 18.404](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/78c0346bd81b6abcb2b1dde899adfc88_MIT18_404f20_lec7.pdf), [Queen's CISC 462](https://research.cs.queensu.ca/home/cisc462/moni/m3.pdf).
- LR and LALR relations: [Cornell](https://www.cs.cornell.edu/courses/cs4120/2023sp/notes/lr/), [Stanford](https://web.stanford.edu/class/archive/cs/cs143/cs143.1128/handouts/140%20LALR%20Parsing.pdf).
- Dataflow: [Cornell](https://www.cs.cornell.edu/courses/cs4120/2023sp/notes/dataflow/). Constant propagation: [Rochester](https://www.cs.rochester.edu/~sree/courses/csc-255-455/spring-2022/static/09-fdfa-2.pdf).
- Intermediate code and array addressing: [FSU](https://cs.fsu.edu/~whalley/cop5621/chap6.handout.pdf). Runtime: [NYU](https://cs.nyu.edu/~gottlieb/courses/2000s/2007-08-fall/compilers/lectures/lecture-13.html).
### Inferences
- Table cells without a direct quote were proved from other cells (for example, DCFL difference from intersection and complement; DCFL disjointness from inclusion).
- DFA state-count rules were tested by a Node script on small cases, not proved in full there. Parser classes, conflicts, FIRST/FOLLOW, basic blocks and liveness were also computed by script.
### Gaps
- No question on constant propagation itself was found.
- Left out: closure under quotient (sources disagree), decidability of regularity for DCFL (seen only in a search summary), a general divisibility formula for other bases (failed the script check).
- Some standard textbook facts were not matched to an opened page; they are listed in "unverified" in each JSON file.

## What does the official key say for each past question used?
### Takeaway
All past questions used were read on the official papers, and each answer matches the official key.
### Cited Findings
- Keys: [2021](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf), [2022](https://gate2026.iitg.ac.in/doc/download/Answer_keys2022/cs_2022.pdf), [2023](https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf), [2024 Set 1](https://gate2024.iisc.ac.in/wp-content/uploads/2024/CS1FinalAnswerKey.pdf), [2024 Set 2](https://gate2024.iisc.ac.in/wp-content/uploads/2024/CS2FinalAnswerKey.pdf), [2025 Set 1](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS1_Keys.pdf), [2025 Set 2](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf), [2026 Set 1](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf), [2026 Set 2](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf).
- The 2026 Set 2 key loses row alignment in extracted text, so it was read as a rendered page. The 2024 keys were re-extracted in raw row order; the first rows of the Set 2 key (up to Q.24) were also seen rendered and agree.
### Inferences
- Figure questions are described as data read from the rendered page.
### Gaps
- GATE CS 2022 Q.23 is not used, because one operator symbol could not be read.
