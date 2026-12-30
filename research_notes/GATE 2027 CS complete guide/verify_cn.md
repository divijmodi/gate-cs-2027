# Verification of cn.json (Computer Networks)

## Changes (before -> after)
- cn-socket PYQ 2017 ref: "GATE CS 2017 Set 2, Q.20" -> "GATE CS 2017 Set 2, Q.18". Reason: wrong question number. GATE Overflow page shows Q.18; Q.20 of that set is a different (record route) question
- cn-socket PYQ 2017 source: "https://questions.examside.com/past-years/gate/question/pconsider-socket-api-on-a-linux-machine-that-supports-conn-gate-cse-computer-networks-qguh91p5ub2akqmy" -> "https://gateoverflow.in/118209/gate-cse-2017-set-2-question-18". Reason: this page shows the number, the old one does not
- cn-socket PYQ 2015 ref: "GATE CS 2015 Set 2 (socket call order question)" -> "GATE CS 2015 Set 2, Q.20". Reason: number was unknown; opened a page whose title shows it
- cn-socket PYQ 2015 source: "https://questions.examside.com/past-years/year-wise/gate/gate-cse/gate-cse-2015-set-2/aTQF1at5Vi8eopNl" -> "https://gateoverflow.in/8108/gate-cse-2015-set-2-question-20". Reason: page that shows the number
- cn-socket PYQ 2015 answer: "bind, listen, accept, recv" -> "(B) bind, listen, accept, recv". Reason: option letter added, order of options seen on the page
- cn-old-apps PYQ 2019 officialKey: "" -> "B". Reason: official 2019 PDF opened: question on page 6, key on page 18
- cn-old-apps PYQ 2019 keyVerified: "false" -> "true". Reason: same
- cn-old-apps PYQ 2019 source: "https://gateoverflow.in/302832/gate-cse-2019-question-16" -> "https://gate2026.iitg.ac.in/doc/download/2019/cs_2019.pdf". Reason: official file
- cn-ethernet shortcut "Count domains": "Collision domains: count each switch, bridge or router port in use as one. All hubs joined together are one. | Broadcast domains: count router interfaces (and VLANs)." -> "Collision domains: every separate link on a switch, bridge or router port is one. A link between two such devices counts once, not twice. All hubs joined together, with their hosts, are one. | Broadcast domains: count router interfaces (and VLANs).". Reason: counting ports counts a switch to switch or switch to router link twice
- cn-cidr shortcut "Block step method": "Find the byte where the mask is not 255 or 0. | Step = 256 - mask byte. | Network = largest multiple of step that is ≤ the address byte. Broadcast = network + step - 1 (later bytes 255). | Example: 192.168.10.77/27. Step 32. Network .64, broadcast .95." -> "If the prefix is /8, /16 or /24 there is no mixed byte: just set all later bytes to 0 (network) or 255 (broadcast). | Find the byte where the mask is not 255 or 0. | Step = 256 - mask byte. | Network = largest multiple of step that is ≤ the address byte. Broadcast = network + step - 1 (later bytes 255). | Example: 192.168.10.77/27. Step 32. Network .64, broadcast .95.". Reason: the method failed for /8, /16, /24, where no mask byte is between 0 and 255
- cn-cidr shortcut "Is this block valid?": "Block a.b.c.d/n: in the mixed byte, the value must be a multiple of the step. | Also check that it lies inside the ISP block." -> "Block a.b.c.d/n: in the mixed byte, the value must be a multiple of the step, and all later bytes must be 0. For /8, /16 and /24 only the later bytes matter. | Also check that it lies inside the ISP block.". Reason: later bytes were not checked: 10.0.32.5/19 passed the old test but is not a valid block
- cn-performance shortcut "What happens if I change one thing?" validWhen: "Fixed window protocols on one link with no loss" -> "Stop-and-wait, or a fixed window that does not yet fill the link, on one link with no loss". Reason: with a sliding window already at 100%, these changes may leave utilisation at 100%
- cn-performance same shortcut failsWhen: "Lossy links, where bigger frames get more errors" -> "Utilisation is already 100% and W is still at least 1 + 2a after the change (it stays 100%). Lossy links, where bigger frames get more errors". Reason: same
- cn-tcp mustKnow: added "Main flags: SYN (start), ACK (ACK number is valid), FIN (no more data from me), RST (reset the connection), PSH (push data to the application), URG (urgent pointer is valid).". Reason: flags were used but never listed; checked in RFC 9293
- cn-tcp formulas: added "First RTT sample: SRTT = R, RTTVAR = R/2, so RTO = R + 4 x R/2 = 3R". Reason: the update formulas need a starting value; checked in RFC 6298
- sources: the 2015, 2017 and 2019 entries now point to the pages above. unverified: the 2015 number note was removed and 2019 was taken out of the "key not opened" note.
- No past question was deleted. The 2015 and 2017 questions were at risk, but a page showing each number was opened.

## What was checked
- All 51 past questions were solved from ref and idea before looking at the answers. All final answers were right.
- 2022-2026 (36 questions): official paper and official key opened. Year, set, number, type, marks and key match. pdftotext -layout shifts the 2026 Set 2 key by one row; the page itself was read, and the values in cn.json are right.
- 2021 (8) and 2020 (2): question text read again on GATE Overflow; key read in the official key files. 2019 (1): official paper and key.
- 2005, 2014, 2015, 2017 (4): question pages opened; official keys not opened.
- Node.js tests: CRC, Hamming, fragmentation, window growth and sequence bits for the questions; store and forward total (2000 random cases), best packet size, CRC missed burst fractions, 2D parity, Go-Back-N with loss, pure and slotted ALOHA, fragment count formula, AIMD loss formula. No formula was wrong. The other formulas were checked by hand.
- mustKnow and traps were read one by one from general knowledge. Pages reopened: RFC 6298, RFC 5681, first part of RFC 9293, Peterson and Davie on Ethernet.
- Coverage: every networks phrase of the 2027 syllabus is taught.

## Not confirmed
- Official keys for 2005, 2014, 2015 and 2017.
- The routing table of 2025 Set 1 Q.40 and the MTU values of Q.57 are pictures in the official paper. The Q.40 table matched a web search summary; the Q.57 values were not seen in the paper, but they give the official answer 7.
- 2021 and 2020 question text was not compared with the official papers (too large, or images).
- Most facts were not looked up again in a source one by one. The topic counts in priorityWhy were only partly rechecked: the 2022-2026 papers were searched by keyword, 2021 was not.
