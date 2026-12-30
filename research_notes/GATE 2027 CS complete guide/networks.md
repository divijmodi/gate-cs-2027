# Computer Networks (cn.json)

## Which topics recur in 2021-2026, and which methods are fast and valid?

### Takeaway
52 networks questions were counted in the ten CS papers of 2021-2026. IPv4 addressing (8), TCP connection/sequence numbers (7), fragmentation (5) and sliding window (5) lead.

### Cited Findings
- 2022-2026 question text was read in the official papers, reached from the [official download page](https://gate2026.iitg.ac.in/download.html) and the [2026 papers page](https://gate2026.iitg.ac.in/QPs-answer-keys.html).
- 2021 text was read on GATE Overflow, for example [Set 1 Q.29](https://gateoverflow.in/357422/gate-cse-2021-set-1-question-29).
- Congestion rules, including "cwnd = ssthresh may use either algorithm" - [RFC 5681](https://www.rfc-editor.org/rfc/rfc5681.txt)
- IPv4 header and fragmentation rules - [RFC 791](https://www.rfc-editor.org/rfc/rfc791.txt); TCP - [RFC 9293](https://www.rfc-editor.org/rfc/rfc9293.txt); NAT - [RFC 3022](https://www.rfc-editor.org/rfc/rfc3022.txt)
- Window and sequence number limits - [Peterson and Davie](https://book.systemsapproach.org/direct/reliable.html)

### Inferences
- Topic counts are our own classification. A question that touches two topics was counted once.
- A Node.js script checked the numeric PYQ answers and the main formulas: store-and-forward timing, sliding window use (also with loss), sequence number limits, CRC burst detection, ALOHA (simulation), backoff odds, unused links, DV rounds, fragmentation, prefix matching. No check failed.
- The usual "ceil" fragment count can be one too high when MTU - header is not a multiple of 8. cn.json says so.
- Efficiency formulas for CSMA/CD differ between books. Only the derived 1/(1 + 2e x a) is given.

### Gaps
- No past question on circuit or virtual circuit theory was found on an opened page.

## What does the official key say for each past question used?

### Takeaway
46 of 51 questions were matched to an official key, and each one agrees with our solution.

### Cited Findings
- Keys used: [2026 S1](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf), [2026 S2](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf), [2025 S1](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS1_Keys.pdf), [2025 S2](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf), [2024 S1](https://gate2026.iitg.ac.in/doc/download/2024/CS1FinalAnswerKey.pdf), [2024 S2](https://gate2026.iitg.ac.in/doc/download/2024/CS2FinalAnswerKey.pdf), [2023](https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf), [2022](https://gate2026.iitg.ac.in/doc/download/Answer_keys2022/cs_2022.pdf), [2021](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf), [2020](https://gate2026.iitg.ac.in/doc/download/2020/cs_2020.pdf)
- 2026 Set 2 Q.58 has key 4, which counts the round where cwnd equals ssthresh - [key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf)

### Inferences
- For 2021 and 2020, option letters rely on GATE Overflow keeping the official option order. Letters and keys agree in every case used.

### Gaps
- Official keys for the 2005, 2014, 2015, 2017 and 2019 questions were not opened (keyVerified false).
- The official 2021 paper PDF was too large for the fetch tool.
