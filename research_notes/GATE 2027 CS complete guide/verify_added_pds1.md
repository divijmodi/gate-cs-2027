# Check of added text: pds-c-basics, pds-c-functions, pds-c-pointers, pds-arrays, pds-recursion, pds-stacks
Scripts: scratchpad/add_pds1 (codes.js = compile and run all C blocks, t1.c = C facts, t2.js = algorithms, render.js = diagrams).

## Tested
- All 29 C blocks (old and new) compiled with gcc 6.3 -std=c99 -Wall -Wextra -pedantic and run: every stated output is right. Warnings only where the text teaches the trap (dangling else, signed/unsigned) or for parameters set but not used. The stack code without main got a small test main.
- "Does it compile?" table and the lvalue / register / struct-in-itself claims: each line compiled alone, all as stated. Passing int[3][4] to int ** gives only a warning in gcc 6.3; the text says "does not fit", which is right.
- Sizes: struct 24 / 240 / 16 bytes, union bytes 2 1 0 0, row steps 16 / 4 / 48. gcc here is 32-bit (pointer 4 bytes); the 8-byte pointer values in the sizeof table follow from the size stated in its heading, not from a run.
- Loop count formulas, tridiagonal / upper / 3-D column-major positions, longest subarray (50000 random arrays against brute force), Kadane, power calls for n < 200, r(L) for L < 3000, helper-stack rule (all orders for n <= 6, capacity 0 to 4, against full search), next greater element, strange precedence (36 and 19), prefix/infix conversions, stack sizes: all right.
- New diagrams (arrays 42 and 53, recursion 59, stacks 56) rendered and looked at.

## Changes (before -> after)
- c-basics: "dividing by 0" as run-time error -> integer division by 0, officially undefined behaviour.
- c-basics: scanf returns "how many items it could read" -> items stored, or EOF.
- c-basics: double to int must fit (else undefined); too large value into a smaller signed type is implementation-defined (200 -> -56 usually).
- c-basics: 1 << k limited to k <= 30 for 4-byte int; loop table got conditions b > a, s > 0, n >= 1.
- c-basics summary: "a signed value that meets an unsigned one becomes unsigned" -> only int with unsigned int. Counterexample run: (-1LL) < 1u and -1 < (unsigned char)1 are true.
- c-basics summary: "continue goes to the update step" -> next round (while has no update step); gcd by subtraction needs positive numbers.
- c-functions: 4-byte int stated for the endian example; extern may also refer to a later global in the same file; union size rounded up to the alignment; only structs of the same type can be assigned.
- c-pointers: 4-byte int stated for the 2-D table; type of &a added; the heading "after decay" was wrong for &a.
- c-pointers: s + s[4] - s[0] is grouped as (s + 71) - 66, which leaves the array: strictly undefined. Kept, because exam questions write it so, with a note and the safe form.
- c-pointers: malloc / calloc / realloc can return NULL; after a failed realloc the old block stays valid.
- arrays: "the better idea is always the same" -> often helps; Kadane takes at least one element; summary got upper, symmetric and tridiagonal storage.
- recursion summary: F(1) = F(2) = 1 added; tail recursion worded for the recursive call; recurrence table added as one item.
- stacks: "the final number must be 1, otherwise wrong" was not enough. Counterexample: a + b (infix) also ends at 1. Now every operator must also find two values.
- stacks: waiting items "always decrease" -> never increase (equal items stay). Bracket code: limit of 100 open brackets stated.
- glossary: run-time error, upper triangular, realloc, malloc improved; added EOF, Block, Local variable, Global variable, Declaration / definition.

## Sources opened
cppreference: conversion, operator_arithmetic, realloc, eval_order, storage_duration, fscanf, union.
