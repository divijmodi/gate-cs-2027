# Completeness pass, Computer Networks part cn2
All eleven chapters were done. Every chapter also got "How to solve exam questions on this topic" and one summary block. Glossary: content/glossary/cn2.json (196 terms). Notes (cn.json): no error found, not changed. Old text was only extended, never corrected.
Numbers: script calc.js in the scratch folder cmp_cn2 (addresses, longest prefix match, segments, wraparound, windows, stuffing, Bellman-Ford, UDP checksum, Base64). Simple one-step sums, the port and process counts, and the four-bridge example were done by hand. C code: compiled with gcc against stub declarations, not run.
"WebFetch" below means a page read through a summarising tool, not word by word.

| Chapter | Added | Confirmed by |
|---|---|---|
| cn-cidr | byte to binary, AND, class bits, two broadcasts, counting subnets (drawing), k-th subnet, left-over blocks, single covering prefix, table with dotted masks, /32, 169.254 | RFC 1812 (class bits, longest match), RFC 3927; script |
| cn-nat | static, dynamic, NAPT table, pool limit, four address pairs, MAC change, ICMP errors, fragments, what NAT gives | RFC 3022 |
| cn-tcp | port ranges, TCP and UDP table, MSS, handshake flag table, opening states, crash and keepalive, ACK example, delayed ACK, wrap example, both conditions for sequence bits, older timeout form | RFC 9293, 5681, 7323, 6335, 1122 (keepalive) |
| cn-congestion | bandwidth-delay product, per ACK growth, exact fast recovery, rwnd limit, file time, NewReno, CUBIC, ECN | RFC 5681; Wikipedia and a search summary of NUS and CMU slides (Tahoe: fast retransmit, then cwnd 1) |
| cn-socket | address structure, what each call sends and when it waits, TCP states, shutdown, fork server, byte layout | man7: htonl, ip, listen, accept, connect, recv, shutdown |
| cn-dns-http | domain and zone, referral, recursive diagram, sample records, MX preference, DNS time, URL, safe and idempotent, cookie diagram, HTTP versions, ETag, link load with cache | RFC 1034, 1035, 3596, 5321, 9110, 9112, 9113, 9114 |
| cn-old-link | unstuffing, byte stuffing drawing, BPDU, four-bridge example | RFC 1662; Wikipedia (spanning tree) |
| cn-old-routing | growth of copies, Bellman-Ford example | script |
| cn-old-support | switch and MAC address trap (asked 2024 Set 2), DHCP addresses, lease, relay, ICMP codes, protocol numbers | RFC 826, 2131, 792; IANA |
| cn-old-models-udp | units and addresses per layer, multiplexing, UDP checksum example | RFC 768; Wikipedia (OSI) |
| cn-old-apps | SMTP talk, POP3 steps, IMAP, Base64, passive FTP, commands | RFC 5321, 1939, 9051, 2045, 959, 1123 |

## The facts that the last checker had not looked up
All agree with the chapters: byte order functions (man7), spanning tree (Wikipedia only), FTP, POP3, IMAP, MIME (RFCs), DNS records (RFC 1035, 3596), HTTP/3 on QUIC over UDP (RFC 9114), OSI layer jobs (Wikipedia only), address classes (RFC 1812), Tahoe (Wikipedia, slide search summary).

Also confirmed at the end: FTP data port 20 (IANA), HTTP codes 302, 304, 400, 403, 503 and If-None-Match (RFC 9110), a socket closes only with its last descriptor (close(2)).

## Not looked up this time (general knowledge)
Fork server behaviour beyond close(2), the exact table of what each socket call sends, Ethernet preamble and gap, ARP inside Ethernet frames with the all-ones address, original RFC 793 timeout form, "address in use" during TIME_WAIT (the man page says only "for some time after closing").
