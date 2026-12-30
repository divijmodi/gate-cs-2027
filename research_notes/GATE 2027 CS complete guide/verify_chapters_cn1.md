# Check of Computer Networks chapters, part cn1
Chapters: cn-layering, cn-switching, cn-performance, cn-error, cn-mac, cn-ethernet, cn-flow, cn-routing, cn-fragmentation.

## Changes (before -> after)
- cn-layering: "every small change would break it." -> "every small change could break something else.". Reason: "would" was too strong.
- cn-layering: "It is used only on one link. IP is often called" -> "It is used only inside one local network. **IP** (Internet Protocol) is the network layer protocol. **TCP** and **UDP** are the two main transport protocols. **Ethernet** is the most common wired link. IP is often called". Reason: MAC addresses are used across a whole switched local network, not one wire. IP, TCP, UDP and Ethernet were used without being introduced.
- cn-layering: "On Ethernet the link trailer is a 4 byte CRC." -> "On Ethernet (Eth) the link trailer is a 4 byte CRC, a check value for finding errors.". Reason: CRC was undefined.
- cn-layering: "(unless NAT, which rewrites addresses, is used)" -> "(unless NAT, network address translation, is used, which rewrites IP addresses)". Reason: NAT was undefined.
- cn-switching: "A 2 Mbps link is shared by TDM" -> "A 2 Mbps link (1 Mbps = 1,000,000 bits per second) is shared by TDM". Reason: unit was undefined at first use.
- cn-performance: "A faster link cuts only Tt. Nothing you buy makes the signal itself faster." -> "A higher bandwidth cuts only Tt. It does not make the signal travel faster. The signal speed v depends only on the medium (the kind of cable, or air).". Reason: False as an absolute: another medium has another signal speed.
- cn-error: "Every row and column then has two flips, so all parities still look right." -> "Each of the two rows and two columns then has exactly two flips, so all parities still look right.". Reason: Only the two rows and two columns of the rectangle have flips, not every one.
- cn-mac: "divide the channel by time (TDMA), frequency (FDMA) or code (CDMA)." -> "divide the channel by time (TDMA), frequency (FDMA) or code (CDMA). The letters DMA mean division multiple access.". Reason: abbreviations were not expanded.
- cn-mac: "A station waits a short time, then a random backoff, then sends." -> "A station first checks that the channel stays idle for a short fixed time. If so, it may send. If the channel was busy, it waits until it is idle again, then also waits a random backoff time, and then sends.". Reason: Wrong for an idle channel: 802.11 lets a station send after DIFS without backoff (York EECS 3214 notes).
- cn-ethernet: "the frame goes out on that port only. If it is unknown," -> "the frame goes out on that port only (or is dropped, if that is the port it came from). If it is unknown,". Reason: case was missing.
- cn-ethernet: "To go from one VLAN to another, you need a router." -> "To go from one VLAN to another, a frame needs a router (or a switch with a router built in, called a layer 3 switch).". Reason: statement was too absolute.
- cn-routing: "Try all neighbours and take the best:" -> "Try all neighbours and take the best. This is the **Bellman-Ford** equation:". Reason: name was used in the table but never linked to the formula.
- cn-routing: "So B believes it can go through A with cost 3." -> "So B believes it can go through A with cost 3. (This starts only if the old message of A reaches B before the bad news of B reaches A. If A hears the bad news first, A also drops the route and there is no loop.)". Reason: the condition for the loop was missing.
- cn-routing: "C tells A and B, but the message to B is late. B still believes 2 and may tell A, because B learned the route from C, not from A. Then A = 3 through B. A tells C, so C = 4. C tells B, so B = 5, and so on around the triangle. Every router follows split horizon, but the count still climbs." -> "C tells A and B "infinity", but the message to B is lost. A drops the route. B still believes 2 and may tell A, because B learned the route from C, not from A. Then A = 3 through B. A may tell C, so C = 4 through A. C may tell B. C is the next hop of B, so B must accept: B = 5. Then A = 6, C = 7, B = 8, and so on around the triangle until all reach 16. Every router follows split horizon, but the count still climbs. Poison reverse does not help here either.". Reason: Simulated. With a late message the result depends on the order of events; with a lost message the trace is certain. Missing reasons added.
- cn-routing: "Every router sends it on to all others by **reliable flooding**: when you get a new LSP," -> "Every router sends it on to all others by **reliable flooding**. Reliable means that each neighbour confirms the LSP, and it is sent again if no ACK (confirmation) comes. Flooding means: when you get a new LSP,". Reason: reliable was unexplained.
- cn-routing: "Dashed: Y and Z also send it to each other, but both have already seen it, so it stops there." -> "Dashed: Y and Z also send it to each other, but both have already seen it, so it stops there. W may also send the copy it got first on to the other side. That one stops too.". Reason: by the stated rule W forwards too; the drawing leaves it out.
- cn-routing: "OSPF **areas** are a hierarchy:" -> "The names: RIP = Routing Information Protocol, OSPF = Open Shortest Path First, BGP = Border Gateway Protocol. **Path vector** means that each route carries the list of organisations it passes. A router that finds its own organisation in the list rejects the route, so loops are avoided. OSPF **areas** are a hierarchy:". Reason: names and path vector were unexplained.
- cn-fragmentation: "ICMP 1, IGMP 2, TCP 6, UDP 17, OSPF 89." -> "ICMP (error and control messages) 1, IGMP (multicast groups) 2, TCP 6, UDP 17, OSPF (routing) 89.". Reason: terms were undefined.

## Recomputed by script (no wrong number found)
- Switching: all delay examples with an event simulation, best packet size, bars of the timing diagram.
- Performance and layering: every delay, throughput, BDP, bit length, clean frame and overhead number.
- Error: code distances, CRC steps and error pattern diagram, 2D parity table (all 1, 2 and 3 bit errors caught, 60 four bit errors missed in that table), burst fractions with a degree 4 generator, checksum, Hamming codeword and repair.
- MAC: ALOHA numbers, both curves of the figure (within 0.05 px), efficiency values, cable length. Ethernet: 16 pairs of the race, backoff waits, efficiency.
- Flow: utilisation, windows, sequence number clash cases, Go-Back-N loss formula (4 million random frames), window scale value.
- Routing: table update, full DV run, Dijkstra network with tree and unused links, count to infinity table, n - 2 bound on 3000 random graphs.
- Fragmentation: all fragment lists, offsets and the exception case.

## Split horizon with three routers (simulated)
- Message C to B lost: A 3, C 4, B 5, A 6, C 7, B 8 ... until all are 16. Same with poison reverse.
- Message C to B only late, random message order, 20000 runs each: the count passed the starting distance 2 in about 3 of 4 runs, with and without poison reverse. In the other runs the bad news arrived first and no loop formed. So the old text could happen but was not certain. The text now uses the lost message.

## Sources opened
- RFC 2453: UDP 520, 16 = infinity, 15 hops, 30 s, split horizon stops two router loops only, news from the current next hop must be believed.
- RFC 2328 (first part): IP protocol 89, equal cost paths, authentication, areas. RFC 4271 (first part): TCP 179, AS path. RFC 7323: window scale in SYN segments only, shift at most 14.
- RFC 791: header fields, 8 byte offset units, reassembly at the destination. IANA protocol numbers: 1, 2, 6, 17, 89.
- Peterson and Davie, Ethernet and wireless sections: frame sizes, 51.2 µs, backoff, 16 tries, hidden terminal, RTS/CTS.
- 802.11 idle channel rule: read only as a search summary of York University EECS 3214 notes, the PDF was not opened.

## Not looked up in a source
- General textbook statements (layering, ALOHA model, Hamming, CRC rules, sliding window, silly window) were judged from knowledge, scripts and the checked notes.
- 12 byte gap between frames, 12 bit VLAN ID, and the examples ATM, Frame Relay and X.25: standard facts, not looked up. The CSMA/CD efficiency formula is a model; only its arithmetic was checked.

## Notes file
- No contradiction with content/cn.json was found, so it was not changed.
