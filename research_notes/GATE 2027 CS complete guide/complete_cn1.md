# Completeness pass, part cn1
Every chapter also got a section "How to solve exam questions on this topic" and one summary block. Old text was kept except for small wording additions (six blocks). No error was found in the notes.
Words are counted like check-chapter.js (JSON keys included). Scripts: scratchpad cmp_cn1.

## cn-layering (1139 -> 2083 words)
- Added: OSI seven layers mapped to the Internet model, why "host to host" and "process to process" both mean end to end, connection oriented and best effort service, multiplexing walk-through, visit counting (k + 2 and 2k + 2), overhead of a message cut into segments.
- Confirmed by: 2025 Set 1 Q.16 in the notes; calc.js (2674 bytes); EtherType and protocol values RFC 7042, RFC 791. Visit counts derived in the text.

## cn-switching (1370 -> 2283 words)
- Added: Phases of a circuit, finish time table for unequal packets, message and cut-through switching, circuit against packet time, statistical multiplexing with numbers, virtual circuit time, PVC and SVC.
- Confirmed by: calc.js: event recursion (11 ms, 14 ms, 103 ms, 77 ms), binomial tail 0.0104.

## cn-performance (1511 -> 2316 words)
- Added: Traffic intensity, queue of equal packets, unit table, shared bottleneck, waiting after every packet, exactly / at least one bit error, average number of tries.
- Confirmed by: calc.js.

## cn-error (1756 -> 2877 words)
- Added: Detect and send again against correction, linear codes, odd parity, receiver division with an error, two bit errors, fast generator test, number of missed patterns, real IPv4 header checksum, Hamming with unknown bits from the right, SEC-DED.
- Confirmed by: calc.js: division traces, all 1023 error patterns tried, checksums; (x + 1) test tried for all generators below 4096; RFC 791 checksum rule.

## cn-mac (1289 -> 2374 words)
- Added: Meaning of Poisson, where the ALOHA maxima come from, number of stations, one given station and average slots, polling and token, who detects a collision and when, NAV, DIFS, SIFS, RTS/CTS diagram, exposed terminal.
- Confirmed by: calc.js; Dordal, An Introduction to Computer Networks (wireless chapter); Peterson and Davie (wireless section).

## cn-ethernet (1375 -> 2203 words)
- Added: Type values and type or length rule, frames per second, group address test, ARP in short, 100 Mbps slot time, three station backoff, switch rules and loops, VLAN tag and trunk.
- Confirmed by: calc.js; RFC 7042, RFC 9542 (0x0600, group bit); Dordal ethernet chapter (512 bit slot, 96 bit gap); 802.1Q tag size from the 802.1Q article.

## cn-flow (1887 -> 2695 words)
- Added: ARQ, U x B and smallest frame, effect of a lost ACK, NAK, piggybacking, individual ACKs and timers in SR, counting transmissions with periodic loss, one combined example, TCP usable window example.
- Confirmed by: calc.js simulation of GBN and SR; it also gives the known total 16 for 9 frames, W = 3, every 5th lost.

## cn-routing (1746 -> 2753 words)
- Added: Routing against forwarding with a table, static and dynamic, minimum over stored vectors, who speaks first (probability of a loop), split horizon table example, message count of flooding, building the map from LSPs, Dijkstra table, RIP timers, OSPF LSA, backbone, area border router, AS.
- Confirmed by: Script: Dijkstra table, LSP network, race probability by simulation (0.750); RFC 2453 (30, 180, 120 s), RFC 2328 (protocol 89, area 0).

## cn-fragmentation (1478 -> 2362 words)
- Added: Version, type of service, options padding, TTL counting, header with options, decoding raw hexadecimal, 20B9 bit diagram, checking if a set is complete, reassembly timer, 576 and 68 bytes, path MTU discovery, MSS, IPv6 note.
- Confirmed by: calc.js; RFC 791 (68, 576), RFC 1122 (reassembly timeout), RFC 1191.

Total 13551 -> 21946 words. Dictionary: content/glossary/cn1.json, 147 entries.
