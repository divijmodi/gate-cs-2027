# Verification of Computer Networks chapters, part cn2
Chapters: cn-cidr, cn-nat, cn-tcp, cn-congestion, cn-socket, cn-dns-http, cn-old-models-udp, cn-old-link, cn-old-routing, cn-old-support, cn-old-apps.

## Changes (before -> after)
- cn-cidr: "They are the only values a mask byte can have, because the 1s must all be on the left:" -> "Together with 0 (no network bits), they are the only values a mask byte can have, because the 1s must all be on the left:". Reason: 0 is also a mask byte; the table did not list it
- cn-cidr: "At most one byte is mixed. In that byte, blocks begin" -> "At most one byte is mixed (neither 255 nor 0). In that byte, blocks begin". Reason: define "mixed byte" at first use
- cn-cidr: "It follows from the split. A /27 can start at .0, .32, .64 and so on, but never at .40." -> "It follows from the split. A /27 can start at .0, .32, .64 and so on, but never at .40. The test looks at **all** host bits. So for a.b.c.d/n, the mixed byte must be a multiple of its step (see below) and every later byte must be 0. For example 10.0.32.5/19 is not a valid block: 32 is a multiple of 32, but the last byte is 5. For /8, /16 and /24 there is no mixed byte, and only the later bytes must be 0.". Reason: the corrected validity rule of the notes was missing
- cn-cidr: "160.75.48.0/20: 75 is inside. The step for /20 is 16, and 48 is a multiple of 16. Valid." -> "160.75.48.0/20: 75 is inside. The step for /20 is 16, 48 is a multiple of 16, and the last byte is 0. Valid.". Reason: apply the full validity test
- cn-cidr: "Checking only the size of a block. Also check that it is aligned and lies inside the parent block." -> "Checking only the size of a block. Also check that it is aligned (all host bits 0, also in the later bytes) and lies inside the parent block.". Reason: same
- cn-nat: "This is an upper limit. Port 0 is reserved, and real devices keep some ports free." -> "This is the upper limit if every connection gets its own public port, as exam questions assume. Port 0 is reserved, and real devices keep some ports free.". Reason: some NATs reuse one public port for connections to different servers, so the limit needs its condition
- cn-nat: "and then it is left as 0." -> "and then the router leaves it as 0 (RFC 3022).". Reason: confirmed in RFC 3022 section 4.1; source named
- cn-tcp: "If the other side has nothing left, it can put its ACK and FIN together, and then three are enough." -> "If the other side has nothing left, it can put its ACK and FIN together, and then three are enough. (The active closer then goes straight from FIN_WAIT_1 to TIME_WAIT. The diagram below leaves this shortcut out.)". Reason: a missing transition (RFC 9293 figure 5, note 2)
- cn-tcp: "The ACK flag is 0 only in the very first SYN." -> "In a normal connection, the ACK flag is 0 only in the very first SYN. (Some RST segments also have ACK = 0.)". Reason: as an absolute it is false: a RST can be sent without ACK (RFC 9293)
- cn-tcp: "the host answers with RST, not FIN." -> "the host answers with RST, not FIN. (Only a RST itself is never answered with a RST.)". Reason: exception in RFC 9293
- cn-tcp: "The RFC also has a minimum of 1 s" -> "The RFC also doubles RTO after each timeout and has a minimum of 1 s". Reason: rule was used in the example but not stated in the formula
- cn-congestion: "Nobody tells a sender how much the network can carry. It must find out by trying" -> "In basic TCP, nobody tells a sender how much the network can carry. It must find out by trying". Reason: explicit congestion notification exists
- cn-congestion: "No ACK at all came for a long time. Perhaps nothing gets through." -> "The timer ran out before the segment was acknowledged. Perhaps nothing gets through.". Reason: a timeout can also happen after one or two duplicate ACKs
- cn-congestion: "After a timeout there is no such proof. The sender" -> "After a timeout, TCP does not have this proof (fewer than three duplicates came). The sender". Reason: same
- cn-congestion: "The window of Reno (thick line) and Tahoe (dashed) with first ssthresh 16." -> "The window of Reno (thick line) and Tahoe (dashed) with first ssthresh 16. Up to round 9 (thin line) both are the same.". Reason: caption did not explain the thin line
- cn-socket: "`recv` returns 0 when the other side has closed its direction." -> "On TCP, `recv` returns 0 when the other side has closed its direction and all its bytes have been read. (With UDP, 0 just means an empty datagram.)". Reason: confirmed in recv(2), with its limits
- cn-socket: "the system answers a SYN by itself with SYN + ACK. When the final ACK comes" -> "the system answers a SYN by itself with SYN + ACK. When the final ACK of the handshake comes". Reason: clearer
- cn-dns-http: "It is a request-response protocol on top of TCP. The port" -> "It is a request-response protocol on top of TCP. (Only the newest version, HTTP/3, does not use TCP. Exam questions mean the TCP versions.) The port". Reason: HTTP/3 runs on QUIC over UDP
- cn-old-models-udp: "the value 0 means that it is not used." -> "the value 0 means that it is not used. (If the computed checksum happens to be 0, the sender writes all 1s instead.)". Reason: explains how 0 stays free as a signal (RFC 768)
- cn-old-routing: "E links and N routers in a connected network, every router forwards the packet once. Here 2 × 5 - 3 = 7." -> "E links (each joins two routers) and N routers in a connected network. No copy is lost, the hop limit is not reached, the source sends once on all its links, and every other router forwards only the first copy, on all links but the one it came from. Copies that are later dropped are counted too. Here 2 × 5 - 3 = 7.". Reason: exact assumptions of the formula
- cn-old-routing: "A network has 6 routers and 7 links. One packet is flooded and repeats are dropped." -> "A connected network has 6 routers and 7 links. One packet is flooded and routers drop repeats.". Reason: formula needs a connected network
- cn-old-routing: "Flooding tries all paths, so one copy always takes the shortest (fastest) path." -> "Flooding tries all paths, so if no copy is lost and the hop limit is large enough, the first copy to arrive took the fastest path.". Reason: needs conditions; "shortest" by link cost need not be fastest
- cn-old-support: "Also, none is sent about a fragment other than the first." -> "Also, none is sent about a fragment other than the first, or about a broadcast or multicast packet.". Reason: missing case, RFC 1122 section 3.2.2
- cn-old-apps: "from the sender to the sending server, and from server to server." -> "from the sender to the sending server, and from server to server. (Today mail programs often use port 587 for the first step. For the exam, remember 25.)". Reason: port 25 is not the usual submission port now (RFC 6409)
- cn-old-apps: email diagram, box "Ravi" x 5.2 -> 5.6. Reason: the label "POP3 / IMAP" covered the arrow head
- cn-old-link: no change needed.

## The four facts that were not in the notes
- UDP checksum 0 stays 0 through NAT: confirmed, RFC 3022 section 4.1.
- recv returns 0 when the other side has closed: confirmed for stream sockets, recv(2). On UDP, 0 can be an empty datagram; this was added.
- Extra bytes of a UDP datagram are dropped if the buffer is too small: confirmed, recv(2) and udp(7) (the packet is truncated).
- Flooding count 2E - (N - 1): 12000 runs on 6000 random connected graphs (1 to 12 nodes, random and equal delays), 0 mismatches. The assumptions are now in the chapter.

## What was checked
- Every sentence read. Numbers of the worked examples, checks and tables were recomputed: by Node.js script for addresses, header checksums, RTO, window rows, AIMD, bit stuffing, flooding, shortest paths, HTTP times and wraparound; by hand for simple sums, counts and header fields. No wrong number was found.
- The CIDR block step text already had the /8, /16, /24 case. The block validity rule was incomplete and was corrected.
- Pages opened (only the parts needed of the long ones): RFC 768, 1122 (ICMP), 2131, 3021, 3022, 5681, 6298, 6409, 9110, 9112, 9293; man pages recv, connect, listen, udp.
- Diagrams: data compared with the text. All graph, tree, cell and curve diagrams were drawn and looked at. The message sequence diagrams were checked as data only.
- cn.json: no change needed.

## Not confirmed
- From general knowledge, not looked up again: byte order functions, spanning tree details, FTP, POP3, IMAP and MIME facts, DNS record types, HTTP/3 over QUIC, OSI layer jobs, address classes, Tahoe behaviour.
