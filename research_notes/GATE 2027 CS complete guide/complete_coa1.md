# Completeness pass: coa1 (coa-isa, coa-addressing, coa-alu, coa-control, coa-datapath, coa-memory-interface)
All old blocks are unchanged and in the old order; new blocks were inserted between them. No error was found in the old text or notes, so content/coa.json was not changed. Every chapter got "How to solve exam questions" and a summary. New numbers were recomputed in Node.js (cmp_coa1/verify.js).

## coa-isa (words 2382 -> 3164)
- Memory, byte, word, register explained; sign and zero extension; CALL/RETURN trace with SP; separate register files; program size with byte and word alignment; units; interrupt order. Script or arithmetic.
## coa-addressing (1639 -> 2299)
- Mode field size; assembly notation; pre-/post-indexed (NPTEL slides, archive.nptel.ac.in 106103068 module04 lect_01, seen in search results); sign extension of offsets; blanks in a compiled loop (simulated: BEQ 6 times, r3 = 610).
## coa-alu (1709 -> 2454)
- Symbols; operand MUXes (idea of GATE 2025 Set 1 Q.27); overflow by signs and the signed/unsigned table (checked for all 65536 pairs of 8-bit numbers); left shift.
- Rotator MUX count n log2 n CONFIRMED: Wikipedia "Barrel shifter" gives n log2 n and 8->24, 32->160, 64->384. A US patent extract in search results says the same. A model built from 2x1 MUXes (n = 4, 8, 16, 32) used exactly n log2 n and gave correct results for rotate and for one-direction zero-fill shift.
## coa-control (2178 -> 3109)
- Three hardwired design methods (search extracts of several lecture notes); microcode, firmware, sequencer, writable control store (Wikipedia "Microcode"); one or two address fields (search extracts, NIT Srinagar unit 5 and others); step time example; nano diagram; case where nanoprogramming does not pay (264 against 224 bits, script).
- Nanoprogramming CONFIRMED: encyclopedia.com "microprogramming" (page read): first level holds addresses, the second (nanostore) holds the used subset of horizontal words, two memory references per microinstruction. Wikipedia "Microcode" (page read): vertical layer over horizontal nanocode. Size formula: search extract of slides gives pointer width log2(nano words) and total = micro memory + nano memory, as in the chapter.
- Styles CONFIRMED: Wikipedia "Microcode" (vertical: decoding, smaller, slower; horizontal: wide, little decoding, parallel), D. Jones, Univ. of Iowa notes 13micro (page read), other lecture extracts. The word "vertical" is used in two ways; the chapter now says so.
## coa-datapath (671 -> 1174)
- Reading control signals; PC increment through the ALU; table to recognise fetch, load, store, interrupt. Interrupt transfers: search extracts of Stallings-based slides.
## coa-memory-interface (1903 -> 2769)
- Tri-state; hex; free bit in the middle; middle bits to the decoder; bandwidth; access and cycle time (search extracts: Univ. of Michigan EECS 373, Wisconsin CS 752); rows of a square chip. Numbers by script.

## Not confirmed / limits
- Berkeley CS150 page (login) and the USPTO patent PDFs (HTTP 429) could not be opened. Sources marked "search extract" were not opened as full pages.
- No textbook was opened. The two-level size formula is confirmed by a slide extract and by counting bits, not by a textbook page.
