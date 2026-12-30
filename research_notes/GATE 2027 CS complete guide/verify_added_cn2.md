# Check of the newly added text, part cn2
Eleven chapters read in full. New numeric examples, the four-bridge spanning tree, UDP checksum, stuffing, flooding count and process/socket counts recomputed by script (scratch folder add_cn2, calc.js): all match. New tables and diagrams rendered and looked at: fine. "How to" and summary items read one by one. No new example is presented as a GATE question. Notes (cn.json) not changed.

| Chapter | Before -> after | Reason |
|---|---|---|
| cn-cidr | aggregation: rows of a router table need the same next hop (text and method table) | condition was missing |
| cn-cidr | mixed byte list started at /9 -> starts at /1 to /7, first byte | incomplete |
| cn-nat | "Total Length stays", "inside end changes" -> only with NAT, and length stays unless fragmented (method and summary) | contradicted the fragmentation row |
| cn-tcp | crash list: added what happens if the host stays down, and "has no keepalive"; delayed ACK "at most" -> "less than" 0.5 s; closing states "normally" | missing case, conditions |
| cn-congestion | ssthresh = half of current window -> of min(cwnd, rwnd) in the method; "third RTT" row is now clearly the window in that RTT | unsafe when rwnd is smaller |
| cn-socket | address in use: only if the server closed first; SO_REUSEADDR; parent must wait for children | missing condition and cure |
| cn-old-link | table entry "not used" -> "machine sends nothing"; hub repeats on all other ports | ageing depends on the source address |
| cn-old-support | Offer and ACK may be unicast or broadcast; protocol list is "for example" | missing, list is not complete |
| glossary | 6 terms added (directed broadcast, iterative server, passive socket, SO_REUSEADDR, safe method, demultiplexing) | used in chapters, not listed |
cn-dns-http, cn-old-routing, cn-old-models-udp, cn-old-apps: no change needed.

## Facts the writer had not looked up
- Socket calls, blocking: man7 socket(7), send(2), recv(2), accept(2), connect(2), close(2). Confirmed.
- Fork server: fork(2), CMU 15-213 slides on concurrent programming (reference count of connfd, zombies, second client connects before accept). Confirmed.
- Address in use and TIME_WAIT: Harvard CfA page "Bind: Address Already in Use", socket(7). Confirmed with the condition above.
- Ethernet preamble (7 + 1 bytes) and 96 bit gap: search summary of UBC and Maine lecture notes, not opened page by page.
- ARP directly in Ethernet, broadcast request, target stores the sender: RFC 826. Confirmed.
- Older timeout formula: RFC 793 (alpha 0.8 to 0.9, beta 1.3 to 2.0). Confirmed.
- DHCP Offer and ACK delivery: RFC 2131 section 4.1.
RFCs and man pages were read through a summarising tool, not word by word.
