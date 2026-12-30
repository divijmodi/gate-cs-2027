# Check of added text, part cn1 (9 chapters, dictionary 147 -> 151 entries)
All new examples, tables and traces recomputed from the problem text (scratchpad add_cn1/sim.js). The four new diagrams were rendered and viewed. No answer was wrong. No correct old text was lost.

Independent results: GBN 11 and SR 9 (event simulation with real timers; 9 frames, W = 3, every 5th lost gives 16). Backoff 13/1/2 of 16, three stations 3/8. ALOHA simulated 0.184, 0.303, 0.37. Stations 183 and 367. CRC remainders 111, 0, 111; 127 of 1023 patterns missed; order of 1101 is 7. Checksums 54CA and 55CA. Hamming x = 1, y = 0. SEC-DED all 1 and 2 bit errors tried. Fragments 696/696/680. Dijkstra table 1, 3, 6.

## Changes (before -> after, reason)
- routing: loop probability r/(r + 1) for "random, independent times" -> only for Poisson times. With fixed timers and r = 3 the simulation gives 0.833, not 0.75.
- routing: "take the minimum again. This always gives the right result" -> "this is exactly what the protocol does", may be wrong with an old vector. It contradicted count to infinity.
- routing: area border router belongs to "two areas" -> "more than one area". Sentence added before the sample table.
- error: "Most links and TCP use detect and send again" -> Ethernet only drops, a protocol with ACKs sends again. Contradicted the Ethernet chapter.
- error: two bit error rule now needs last generator bit 1. Counterexample: 110 divides the pattern 110 but not x + 1.
- error: SEC-DED case "position 0, overall parity wrong" was missing -> added.
- flow: lost ACK "nothing must be sent again" -> only if the next ACK comes before the timeout.
- flow: Selective Repeat with loss was missing -> U = 1 - p, with its limit. Simulated: window much larger than 1 + 2a gives 0.90 for p = 0.1; W = 1 + 2a gives only 0.60 (a = 5).
- flow summary: "if the window is full" -> "only for W >= 1 + 2a".
- mac: longest cable: subtract repeater delay "of both directions". Padding sentence rewritten. SIFS also comes before data after a CTS (Dordal, wireless chapter). Variant 1/(1 + 6.44a) added, derived by adding one Tp to the cycle.
- ethernet: 4096 ID values -> 2 reserved, 4094 usable (802.1Q article).
- fragmentation: DSCP and ECN named for the type of service byte.
- performance: average 1/s tries needs independent tries.
- layering, switching: no change needed.
- dictionary: added Packet, Repeater, Path vector, 1-persistent. Backoff (stops at 10), Segment, SIFS made exact.

Sources opened: RFC 2453 (30, 180, 120 s, port 520), RFC 791 (68, 576, timer, TTL), IEEE 802.1Q article, Dordal wireless chapter.
Not confirmed by a page opened now: SR formula U = 1 - p (standard textbook model, checked by simulation only), NAV and exposed terminal wording (from general knowledge), DSCP/ECN split.
