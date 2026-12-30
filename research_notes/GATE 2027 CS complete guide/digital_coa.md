# Digital Logic and Computer Organization (GATE CS 2027)

### Takeaway
Two files are ready: content/digital.json (9 topics, 31 past questions) and content/coa.json (12 topics, 41 past questions). Both follow the 2027 syllabus wording. 64 of the 72 past questions have keyVerified true because the official key was read. The other 8 are older questions; their answers were worked out again but the official key was not opened.

### Cited Findings
- Question papers 2022 to 2026 were read from the GATE 2027 site, for example [2026 Set 1](https://gate2027.iitm.ac.in/static/doc/download/2026/QPs/CS1.pdf), [2026 Set 2](https://gate2027.iitm.ac.in/static/doc/download/2026/QPs/CS2.pdf), [2025 Set 1](https://gate2027.iitm.ac.in/static/doc/download/2025/CS12025.pdf), [2024 Set 2](https://gate2027.iitm.ac.in/static/doc/download/2024/CS224S6.pdf), [2023](https://gate2027.iitm.ac.in/static/doc/download/2023/cs_2023.pdf), [2022](https://gate2027.iitm.ac.in/static/doc/download/2022/cs_2022.pdf).
- Official keys were read for the same papers and for 2021, for example [2026 Set 1 key](https://gate2027.iitm.ac.in/static/doc/download/2026/Keys/CS1_Keys.pdf), [2026 Set 2 key](https://gate2027.iitm.ac.in/static/doc/download/2026/Keys/CS2_Keys.pdf), [2021 key](https://gate2027.iitm.ac.in/static/doc/download/Answer_keys2021/cs_merged_2021.pdf).
- 2021 questions were read on GATE Overflow, for example [Set 2 pipeline question](https://gateoverflow.in/357484/gate-cse-2021-set-2-question-53). One (Set 2 Q.19) was read in a [BYJU'S PDF](https://cdn1.byjus.com/wp-content/uploads/2022/04/gate_2021_cs_engineering_quesitons_43.pdf).
- Older questions on control unit, ALU and memory chips were read on ExamSIDE, for example [2004 control memory](https://questions.examside.com/past-years/gate/question/the-microinstructions-stored-in-the-control-memory-of-a-proc-gate-cse-2004-marks-2-hf82c82vs3oysasu.htm).

### Inferences
- My own count over the 8 papers of 2022-2026 for COA: cache mapping/behaviour 9, pipeline and hazards 9, instruction set/encoding/addressing/CPI 9, I/O 6, memory performance 4, disk 3, memory chips 1, data-path 1, control unit 0.
- Data-path and secondary storage are not named in the 2027 syllabus, so they are short and "low". Disk questions did appear in 2024 and 2026.

### How it was checked
- Node.js scripts recomputed the numeric past-question answers and compared them with the key.
- Brute force checks: Quine-McCluskey for K-map questions, minimum NAND/NOR counts for 2-input functions, overflow and comparison flags, Booth recoding, carry lookahead, Johnson and other counters, IEEE 754 values, cache traces, pipeline timing.
- officialKey, type and marks in the JSON were compared by script with the key files for the 2022-2026 questions. Key values for 2026 Set 2 and both 2024 sets were typed by me after viewing the PDF pages.
- Not script-checked: textbook statements (mustKnow, traps) and theory questions. The theory answers rest on the official key, or on normal textbook reasoning for the older questions.

### Gaps
- Official keys before 2021 were not opened (8 questions, keyVerified false).
- The 2021 official question paper PDF was too large to open.
- Left out: GATE 2019 chip select question (figure not seen) and GATE 2015 Set 2 adder delay question (sources disagree).
- The 2003 ALU figure was understood from the explanation on the page, not from the figure.
- The data-path topic has no past question of its own. The 2025 Set 1 data-path question is under ALU.
