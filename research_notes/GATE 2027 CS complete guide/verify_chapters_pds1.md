# Chapter check: pds part 1 (pds-c-basics, pds-c-pointers, pds-c-functions, pds-recursion, pds-arrays, pds-stacks)

## Wrong statements fixed (before -> after, reason)
- **pds-arrays** check 1: using the number of rows in the row-major formula works "Only when the number of rows equals the number of columns" -> also works for a matrix with a single row. Tested by script for all sizes up to 4 x 4.
- **pds-stacks** bracket example: `{ ( ] }` was used to show that counting is not enough, but there the counts per kind are already unequal, so counting does find the error -> `( [ ) ]`. Also added: an empty stack at a pop means a closing bracket too many.
- **pds-c-functions** "Declaring the same name twice in the same block is a compile error" -> limited to variables; a repeated `extern` declaration compiles (gcc). Added: a parameter name cannot be declared again in the outermost block (gcc error).
- **pds-c-functions** table "local variable, local array: stack" -> "normal local variable or array (not static)"; the static row now includes arrays, and a sentence compares `int a[10];` with `static int a[10];` (correction from the checked notes).
- **pds-c-basics** formula "ends with x = y = gcd(x, y)" -> "gcd of the two starting values". "If one is 0 the loop may never stop" -> if exactly one is 0 it never stops.
- **pds-c-basics** "x << k is x · 2ᵏ as long as no bit is lost" -> for non-negative x, as long as the result fits the type (cppreference).

## Unclear or incomplete, completed
- **pds-c-basics**: table of undefined / unspecified / implementation-defined; comma operator `int a = (1, 2, 3)`; `sizeof('a')`, `sizeof(i++)`; right shift of a negative number and shift count limits (all in the checked notes, missing in the chapter). Assumed sizes stated: 4-byte int, 8-bit bytes. Tree caption reworded. Fall-through ends at `break` or at the end of the switch.
- **pds-c-pointers**: `s1 == s2` against `strcmp`; pointer subtraction also allowed one past the end; "with 4-byte int" added to the 4 and 40 byte steps; use the pointer size the question states; `free(NULL)` is allowed; `free(p)` does not set p to NULL; freed pointer "still points to the old place" instead of "holds the old address"; string literal lives for the whole run.
- **pds-c-functions**: static and global initialisers must be constant; structures cannot be compared with `==` (both gcc errors, both in the checked notes).
- **pds-arrays**: "missing values become 0" needs an initialiser list; cache and miss defined.
- **pds-stacks**: depth-first search explained in a few words.
- **pds-recursion**: no change needed.

## Checked
- All 18 programs were extracted from the chapter JSON, compiled with gcc 6.3 -Wall -std=c99 (no warnings) and run. Every output agrees with the text. The code blocks were not changed by the fixes.
- Snippets, checks and examples without a full program were put in a test program: outputs agree (operators, short circuit, gcd trace, bit loop, unsigned char, pointer steps, copy loops, struct and union sizes, macros, enum, g(3), Fibonacci calls 9 and 15, the range 81..242, m(13, 11), j(7), q(10), floor(log₂ n) for n below 5000).
- Statements of the form "does not compile" were tested with gcc.
- By Node.js: postfix and prefix evaluation with stack size, the infix conversion table row by row, stack permutations against the 3-1-2 rule for n = 1 to 6 (1, 2, 5, 14, 42, 132), stack sizes, row-major and column-major addresses, triangular positions.
- Diagrams were compared with the text and the computed traces by reading their JSON data, not by viewing them rendered.
- cppreference pages read through a page-reading tool: order of evaluation, array, string literal, storage duration, free, sizeof, arithmetic operators, behaviour, initialisation, const.
- The chapters agree with content/pds.json. The notes were not changed.

## Not checked
- The local gcc is 32-bit, so an 8-byte pointer was not run. No answer in these chapters depends on the pointer size.
- The statement that a call with an unspecified operand order could print different results (`return f(n-1) + s`) is from the C rules, not from two compilers.
- Struct padding is what gcc does; the C standard does not fix it, and the chapter says so.
- No textbook was opened. Hanoi minimality, the amortised queue bound and the cache behaviour were judged by reasoning.
