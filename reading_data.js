window.BB_ICT_READING_DATA = {
  "metadata": {
    "title": "Topic-Wise Reading Material — Bangladesh Bank AD (ICT)",
    "total_subjects_live": 8,
    "total_chapters_live": 40
  },
  "subjects": [
    {
      "subject_id": 1,
      "title_en": "Programming & OOP",
      "title_bn": "প্রোগ্রামিং ও অবজেক্ট ওরিয়েন্টেড ডিজাইন",
      "short_label": "Programming & OOP",
      "chapters": [
        {
          "id": "prog_c_basics",
          "number": 1,
          "subject_id": 1,
          "read_minutes": 35,
          "priority": "Tier 1 — Must-Master (BD Govt IT Core)",
          "title_en": "C/C++ Basics, Data Types, Operators, Control Flow & Memory Layout",
          "title_bn": "C/C++ বেসিক, ডেটা টাইপ, অপারেটর, লুপ ও মেমরি মডেল",
          "summary": "This foundational chapter builds exam-proof mastery over the entire C/C++ execution model — from the compilation pipeline, tokens, data type ranges, and implicit type promotions to operator precedence, bitwise shortcuts, control flow traps, storage classes, and RAM segment layout. Because Bangladesh Bank AD (ICT), Combined Bank IT (AP/AME/SO-IT/Officer-IT), BPSC Assistant Programmer, and Power/Gas/BCC exams (DU CSE, BUET, MIST & BIBM patterns) routinely test 4 to 8 direct MCQs and output-tracing written questions from these exact rules, mastering this chapter guarantees fast, zero-error marks.",
          "intuition": {
            "title": "Big-Picture Analogy: The Bank Processing Pipeline",
            "text": "Think of a C/C++ program like a highly disciplined Bangladesh Bank clearing branch. First, your raw source file passes through a strict document desk (Preprocessor, Compiler, Assembler, Linker) before a single transaction runs — catching typos, missing stamps, or missing signatures early. Inside the vault, every variable is a labeled locker of fixed capacity (`char` = 1-byte coin slot, `int` = 4-byte cash box, `double` = 8-byte gold vault), and signed vs unsigned decides whether the locker can record overdrafts (negative numbers) or only positive balances. Storage classes act like teller access rules: who can see the locker (scope) and whether it is emptied after a shift (lifetime). Finally, RAM is organized into five clean floors: Code/Text (the rulebook), Initialized Data (the pre-filled main ledger), BSS (blank zeroed ledgers), Heap (an expandable warehouse), and Stack (each clerk's active desk tray that clears automatically when a task returns)."
          },
          "sections": [
            {
              "heading": "1. C/C++ Compilation Pipeline & Error Types",
              "intro": "Before a single line of C or C++ executes on the CPU, your human-readable code passes through four build stages (plus the OS Loader at runtime). Exam questions frequently ask which stage expands `#include`, which stage generates machine code, and which stage throws `undefined reference` errors.",
              "code": "C/C++ Build & Load Pipeline (Low-Level Step-by-Step):\n\n  Source (.c / .cpp)\n         |\n         v   [1. Preprocessor  : gcc -E]\n             - Strips comments\n             - Expands #include headers, #define macros, #ifdef\n  Expanded Source (.i / .ii)\n         |\n         v   [2. Compiler      : gcc -S]\n             - Lexical, Syntax & Semantic analysis + Optimization\n             - Translates C/C++ into architecture-specific assembly\n  Assembly Code (.s)\n         |\n         v   [3. Assembler     : gcc -c]\n             - Converts assembly mnemonics to binary object code\n  Object File (.o / .obj)\n         |\n         v   [4. Linker        : ld / gcc]\n             - Combines multiple .o files + static/dynamic libraries\n             - Resolves external function & global variable addresses\n  Executable Binary (.exe / a.out)\n         |\n         v   [5. OS Loader     : Runtime]\n             - Maps segments into RAM (Text, Data, BSS, Heap, Stack)\n             - Jumps CPU to _start -> calls main()",
              "bullets": [
                "Header Inclusion (#include): Physically copy-pastes the header file contents into your `.i` file before compilation. Angle brackets `<stdio.h>` search system directories; double quotes `\"my.h\"` search the current directory first.",
                "Macro Substitution (#define): Pure blind text replacement with NO type checking and NO trailing semicolon. Classic trap: `#define SQR(x) x*x` turns `SQR(2+3)` into `2+3*2+3 = 11` (not `25`!) — always parenthesize as `((x)*(x))`.",
                "Conditional Compilation: Directives like `#ifdef`, `#ifndef`, `#endif`, and header guards (`#pragma once` or `#ifndef FOO_H`) prevent duplicate declarations when the same header is included multiple times.",
                "Preprocessor Ignorance: Because preprocessing runs before syntax/type checking, macros ignore variable scope and can accidentally evaluate arguments twice (e.g., `SQR(i++)` expands to `((i++)*(i++))` — Undefined Behavior!).",
                "Static vs Dynamic Linking: Static linking (`.a`/`.lib`) copies library code directly into the executable (larger file, standalone); dynamic linking (`.so`/`.dll`) loads shared libraries at runtime (smaller file, saves RAM)."
              ],
              "table": {
                "headers": [
                  "Error Type",
                  "Detected Stage",
                  "Program Runs?",
                  "Classic Exam Examples"
                ],
                "rows": [
                  [
                    "Syntax / Compile-Time",
                    "Compiler (.i -> .s)",
                    "No",
                    "Missing semicolon, unmatched brace, 08 octal literal, undeclared variable"
                  ],
                  [
                    "Semantic / Type Error",
                    "Compiler (.i -> .s)",
                    "No",
                    "Assigning string to int, wrong argument count, switch on float"
                  ],
                  [
                    "Linker Error",
                    "Linker (.o -> .exe)",
                    "No",
                    "undefined reference to func(), missing main(), duplicate global definition"
                  ],
                  [
                    "Runtime Error",
                    "Execution (CPU/OS)",
                    "Starts, then crashes",
                    "Division by zero, Segmentation Fault (NULL deref), Stack Overflow"
                  ],
                  [
                    "Logical Error",
                    "Human / Testing",
                    "Yes (wrong output)",
                    "Using = instead of ==, off-by-one loop bound, wrong formula"
                  ]
                ]
              }
            },
            {
              "heading": "2. Tokens, Identifiers, Keywords & Literal Traps",
              "intro": "A Token is the smallest indivisible unit recognized by the compiler's lexical analyzer (lexer). Remember the Maximal Munch rule: the lexer greedily grabs the longest valid token, so `a+++b` is tokenized as `(a++) + b`, never `a + (++b)`.",
              "table": {
                "headers": [
                  "C89 Keyword Group",
                  "Count",
                  "Exact Keywords (Total = 32)"
                ],
                "rows": [
                  [
                    "Data Types & Qualifiers",
                    "11",
                    "char, short, int, long, float, double, signed, unsigned, void, const, volatile"
                  ],
                  [
                    "Storage Classes",
                    "4",
                    "auto, register, static, extern"
                  ],
                  [
                    "Control Flow Statements",
                    "12",
                    "if, else, switch, case, default, for, while, do, break, continue, goto, return"
                  ],
                  [
                    "User-Defined & Misc",
                    "5",
                    "struct, union, enum, typedef, sizeof"
                  ]
                ]
              },
              "bullets": [
                "Six C Token Types: Keywords (`int`, `while`), Identifiers (`sum`, `_val`), Constants/Literals (`42`, `0x1A`, `'A'`), String Literals (`\"BB\"`), Operators (`+`, `&&`, `<<`), and Punctuators/Separators (`;`, `,`, `{}`, `()`).",
                "ANSI C89 Keyword Count: Exactly `32` keywords (memorize `11 + 4 + 12 + 5 = 32`!). C99 added 5 (`inline`, `restrict`, `_Bool`, `_Complex`, `_Imaginary`), C11 added 7 (e.g., `_Alignas`, `_Atomic`, `_Generic`).",
                "Identifier Naming Rules: May contain letters (`A-Z`, `a-z`), digits (`0-9`), and underscore (`_`) only. Must start with a letter or `_` (never a digit), is case-sensitive (`Tax` != `tax`), cannot contain spaces or keywords. Note: avoid leading `_` + uppercase (`_X`) — reserved for the compiler.",
                "Octal Literal Trap: Any integer literal starting with `0` (followed by digits `0-7`) is OCTAL (base 8)! So `010` equals decimal `8`, `012` equals `10`, and `08` or `09` causes a compile-time error because digits 8 and 9 do not exist in base 8.",
                "Hex and Binary Literals: Prefix `0x` or `0X` means hexadecimal (base 16), so `0x1A = 1*16 + 10 = 26`. Prefix `0b` or `0B` means binary (base 2), so `0b1010 = 10` (standard in C++14 and C23, supported as a GCC extension earlier).",
                "Char vs String Literal: `'A'` is a single character constant with ASCII value `65` (`'a' = 97`, `'0' = 48`). Crucial exam favorite: `sizeof('A')` is `4` bytes (type `int`) in C, but `1` byte (type `char`) in C++! Meanwhile, `\"A\"` is a null-terminated string (`'A'`, `'\\0'`), so `sizeof(\"A\")` is `2` bytes in both C and C++.",
                "Common Escape Sequences: `'\\0'` (null, ASCII 0), `'\\n'` (newline, 10), `'\\t'` (horizontal tab, 9), `'\\r'` (carriage return, 13), `'\\b'` (backspace), `'\\a'` (bell), `'\\\\'` (literal backslash), `'\\\"'` (double quote), `'\\101'` (octal 101 = `'A'`), `'\\x41'` (hex 41 = `'A'`)."
              ],
              "code": "// Verified Literal & sizeof('A') Traps:\nint oct = 010;      // Octal: 1*8 + 0 = 8 (NOT 10!)\n// int bad = 08;    // COMPILE ERROR: invalid digit '8' in octal constant\nint hex = 0x1A;     // Hex:   1*16 + 10 = 26\nint bin = 0b1010;   // Bin:   8 + 2 = 10 (C++14 / C23)\n\n// C vs C++ size difference:\n// In C:   sizeof('A') == sizeof(int)  == 4\n// In C++: sizeof('A') == sizeof(char) == 1\n// In BOTH: sizeof(\"A\") == 2   (stores 'A' and '\\0')"
            },
            {
              "heading": "3. Data Types, Sizes, Ranges & Signed/Unsigned Overflow",
              "intro": "The C/C++ standard specifies minimum ranges rather than fixed byte sizes (for example, `sizeof(char) <= sizeof(short) <= sizeof(int) <= sizeof(long) <= sizeof(long long)`). On modern 32-bit and 64-bit machines, know both LP64 (Linux/macOS 64-bit) and LLP64 (Windows 64-bit) models — `long` is the classic difference!",
              "table": {
                "headers": [
                  "Data Type",
                  "LP64 / LLP64 Size",
                  "Exact Range (Typical 2's Complement)",
                  "Precision / Note"
                ],
                "rows": [
                  [
                    "char (signed char)",
                    "1 byte / 1 byte",
                    "-128 to +127 (-2^7 to 2^7 - 1)",
                    "Plain char signedness is impl-defined"
                  ],
                  [
                    "unsigned char",
                    "1 byte / 1 byte",
                    "0 to 255 (0 to 2^8 - 1)",
                    "Wraps cleanly modulo 256"
                  ],
                  [
                    "short (short int)",
                    "2 bytes / 2 bytes",
                    "-32,768 to +32,767",
                    "Unsigned: 0 to 65,535"
                  ],
                  [
                    "int",
                    "4 bytes / 4 bytes",
                    "-2,147,483,648 to +2,147,483,647",
                    "Approx +/- 2.14 x 10^9"
                  ],
                  [
                    "unsigned int",
                    "4 bytes / 4 bytes",
                    "0 to 4,294,967,295",
                    "UINT_MAX = 2^32 - 1 (~4.29 x 10^9)"
                  ],
                  [
                    "long (long int)",
                    "8 bytes / 4 bytes",
                    "LP64: +/- 9.22x10^18 | LLP64: +/- 2.14x10^9",
                    "32-bit systems: 4 bytes everywhere"
                  ],
                  [
                    "long long",
                    "8 bytes / 8 bytes",
                    "-9.22x10^18 to +9.22x10^18",
                    "Exact: -2^63 to 2^63 - 1"
                  ],
                  [
                    "float",
                    "4 bytes / 4 bytes",
                    "~1.18x10^-38 to 3.4x10^38",
                    "IEEE 754: 1 sign, 8 exp, 23 mantissa (~6-7 digits)"
                  ],
                  [
                    "double",
                    "8 bytes / 8 bytes",
                    "~2.23x10^-308 to 1.79x10^308",
                    "IEEE 754: 1 sign, 11 exp, 52 mantissa (~15-17 digits)"
                  ]
                ]
              },
              "bullets": [
                "Compile-Time sizeof() Trap: `sizeof` is an OPERATOR, not a function! For normal types it resolves at compile time and NEVER evaluates its operand (exception: C99 VLAs). So `int x = 5; printf(\"%zu %d\", sizeof(x++), x);` prints `4 5` — `x` is NOT incremented!",
                "Signed Char Wrap-Around: In 8-bit two's complement, `signed char c = 127;` has bits `01111111`. Adding `1` gives `10000000`, which hardware interprets as `-128` (and `-128 - 1` wraps to `127`). Note strictly: `c = c + 1` promotes to `int` and narrows (implementation-defined), whereas signed `int` overflow (`INT_MAX + 1`) is Undefined Behavior!",
                "Unsigned Wrap-Around Rule: Unsigned overflow is 100% well-defined modulo `2^n`! For `unsigned char u = 255; u = u + 1;` wraps to `0`. For `unsigned char u = 0; u = u - 1;` wraps to `255` (`-1 mod 256`).",
                "Float 0.7 Comparison Trap: In `float f = 0.7; if (f < 0.7)`, the condition is TRUE! Why? Because `0.7` cannot be represented exactly in binary, and unsuffixed `0.7` is a 64-bit `double` (`0.69999999999999996`). Truncated to 32-bit `float`, `f` becomes `0.69999998807907104`, which is strictly smaller! Using `0.7f` makes them equal; exact powers of 2 like `0.5` are equal in both.",
                "Pointer Size Rule: Regardless of type (`char*`, `int*`, `double*`, `void*`), all data pointers have the exact same size on a given architecture: `4` bytes on 32-bit and `8` bytes on 64-bit systems."
              ],
              "code": "#include <stdio.h>\nint main() {\n    int x = 5;\n    printf(\"%zu %d\\n\", sizeof(x++), x);  // Output: 4 5 (x++ NEVER runs!)\n\n    signed char sc = 127;\n    sc = sc + 1;                          // Two's complement: -128\n    unsigned char uc = 0;\n    uc = uc - 1;                          // Modulo 256: 255\n    printf(\"%d %u\\n\", sc, uc);            // Output: -128 255\n\n    float f = 0.7;                        // 0.69999998807907104\n    if (f < 0.7)                          // 0.7 is double: 0.69999999999999996\n        printf(\"TRUE: float < double!\\n\");\n    return 0;\n}"
            },
            {
              "heading": "4. Type Conversion: Implicit Promotion, Signed-Unsigned & Casting",
              "intro": "Whenever an operator combines two operands of different types, C/C++ automatically applies Usual Arithmetic Conversions (coercion) to promote the narrower or lower-rank type to match the higher-rank type before performing the operation.",
              "code": "Implicit Promotion Ladder (Lowest Rank  --->  Highest Rank):\n\n  bool / char / short  -->  int  -->  unsigned int  -->  long\n      -->  unsigned long  -->  long long  -->  float  -->  double  -->  long double\n\n  Rule 1 (Integer Promotion): Anything smaller than int (char, short, bool)\n          is ALWAYS promoted to int BEFORE arithmetic!\n          Example: char a = 10, b = 20;  sizeof(a + b) == sizeof(int) == 4\n\n  Rule 2 (Signed vs Unsigned Trap): Mixing signed int (-1) and unsigned int (1U)\n          promotes the signed int to unsigned int!\n          -1 becomes UINT_MAX (4294967295 on 32-bit)\n          So (-1 < 1U) evaluates to (4294967295 < 1)  ==>  0 (FALSE)!  <-- HUGE TRAP!",
              "bullets": [
                "Integer Division Truncation: When both operands are integers, the result is an integer truncated toward zero (since C99). Thus `5 / 2 = 2` (NOT `2.5`!) and `-5 / 2 = -2`. Make at least one operand floating-point (`5.0 / 2 = 2.5`).",
                "Modulo Sign Rule: In C99/C++11+, the remainder `%` keeps the sign of the dividend (left operand): `-10 % 3 = -1`, `10 % -3 = 1`. Also, `%` is strictly illegal on `float` or `double` (use `fmod()` from `<math.h>`).",
                "Explicit Casting Order: `(double)a / b` casts `a` to `double` FIRST, then promotes `b`, giving `2.5` for `a=5, b=2`. In contrast, `(double)(a / b)` does integer division `5 / 2 = 2` FIRST, then casts `2` to `2.0`!",
                "Narrowing on Assignment: Assigning a larger type into a smaller type discards high bits or fractional parts: `int k = 3.99;` stores `3`; `int m = 300; unsigned char c = m;` stores `300 mod 256 = 44`.",
                "C++ Named Casts: Beyond C-style `(type)expr`, C++ provides safer explicit casts: `static_cast<T>` (compile-time numeric/hierarchy casts), `const_cast<T>` (add/remove `const`), `dynamic_cast<T>` (safe runtime polymorphic downcast), and `reinterpret_cast<T>` (raw bit reinterpretation)."
              ],
              "table": {
                "headers": [
                  "Expression (a=5, b=2)",
                  "Result Value",
                  "Result Type",
                  "Why?"
                ],
                "rows": [
                  [
                    "a / b",
                    "2",
                    "int",
                    "Both operands are int; fraction truncated"
                  ],
                  [
                    "(double)a / b",
                    "2.5",
                    "double",
                    "Cast binds tighter than /; b promoted to double"
                  ],
                  [
                    "(double)(a / b)",
                    "2.0",
                    "double",
                    "Parentheses force integer division (2) first"
                  ],
                  [
                    "-1 < 1U",
                    "0 (FALSE)",
                    "int",
                    "-1 promoted to UINT_MAX (4294967295)"
                  ],
                  [
                    "sizeof('A' + 'B')",
                    "4",
                    "size_t",
                    "Integer promotion converts char to int"
                  ]
                ]
              }
            },
            {
              "heading": "5. Input/Output (printf/scanf & cin/cout), Format Specifiers & Return Values",
              "intro": "BD Govt IT exams love testing exact `printf` formatting, nested `printf` return values, and `scanf` address/whitespace pitfalls. Memorize both the specifier table and the return-value rules below — they take 2 seconds to answer when you know them cold!",
              "table": {
                "headers": [
                  "Specifier",
                  "Data Type / Meaning",
                  "Key Exam Note"
                ],
                "rows": [
                  [
                    "%d",
                    "signed int (decimal)",
                    "Always reads base-10 in scanf"
                  ],
                  [
                    "%i",
                    "signed int (auto-base in scanf)",
                    "In scanf: 010 -> 8 (octal), 0x10 -> 16 (hex)"
                  ],
                  [
                    "%u",
                    "unsigned int",
                    "Printing -1 with %u outputs 4294967295 (32-bit)"
                  ],
                  [
                    "%ld / %lld",
                    "long / long long",
                    "Use %lu / %llu for unsigned variants"
                  ],
                  [
                    "%f / %lf",
                    "float / double",
                    "In scanf: %f=float*, %lf=double*. In printf: both print double"
                  ],
                  [
                    "%c",
                    "single character",
                    "Use \" %c\" (leading space) in scanf to skip newline"
                  ],
                  [
                    "%s",
                    "C-string (char*)",
                    "No & needed in scanf; stops at whitespace"
                  ],
                  [
                    "%x / %X",
                    "unsigned hex (a-f / A-F)",
                    "Add # flag (%#x) to print leading 0x"
                  ],
                  [
                    "%o",
                    "unsigned octal (base 8)",
                    "Prints 8 as 10; %#o prints 010"
                  ],
                  [
                    "%p",
                    "pointer address (void*)",
                    "Usually printed in hexadecimal (e.g. 0x7ffc...)"
                  ],
                  [
                    "%zu",
                    "size_t (sizeof result)",
                    "Standard C99 specifier for sizeof() output"
                  ],
                  [
                    "%%",
                    "literal % character",
                    "Single % starts a specifier; %% prints one %"
                  ]
                ]
              },
              "bullets": [
                "Width and Precision: `%.2f` rounds to 2 decimals (`3.14159` -> `3.14`). `%5d` right-aligns in 5 spaces (`\"   42\"`); `%-5d` left-aligns (`\"42   \"`); `%05d` pads with zeros (`\"00042\"`). `%*d` takes the width dynamically from an extra `int` argument.",
                "printf Return Value: Returns the TOTAL number of characters printed to stdout (or negative on error). Classic chain: `printf(\"%d\", printf(\"BB\"));` prints `BB` (returns `2`), then prints `2` -> total output `BB2`!",
                "scanf Return Value: Returns the number of input items successfully matched and assigned (or `EOF`, typically `-1`, on end-of-file/failure). Always pass `&var` EXCEPT for arrays/strings (array name already decays to an address).",
                "scanf Whitespace Trap: `scanf(\"%c\", &ch)` reads a leftover `'\\n'` sitting in the input buffer after a previous `scanf(\"%d\", &n)`! Put a space before `%c` (`scanf(\" %c\", &ch)`) to skip all whitespace.",
                "C++ Fast I/O: For competitive programming and large I/O, add `ios::sync_with_stdio(false); cin.tie(nullptr);` inside `main()` (never mix `printf`/`scanf` with `cin`/`cout` after disabling sync!). Use `'\\n'` instead of `endl` because `endl` forces an expensive buffer flush."
              ],
              "code": "// Verified Nested printf() Output Trace:\nprintf(\"%d\", printf(\"%d\", printf(\"ICT\")));\n// Step 1: Inner printf(\"ICT\") prints \"ICT\" -> returns 3\n// Step 2: Mid   printf(\"%d\", 3) prints \"3\"  -> returns 1\n// Step 3: Outer printf(\"%d\", 1) prints \"1\"  -> returns 1\n// FINAL OUTPUT: ICT31\n\n// Width / Padding Quick Check:\nprintf(\"[%05d] [%-5d] [%.2f]\", 42, 42, 3.14159);\n// FINAL OUTPUT: [00042] [42   ] [3.14]"
            },
            {
              "heading": "6. Operator Precedence, Associativity & Comma Operator",
              "intro": "When multiple operators appear without parentheses, Precedence decides WHO goes first (binding strength), and Associativity decides direction (Left-to-Right or Right-to-Left) when operators share the same precedence level. Only 3 groups are Right-to-Left: Unary, Ternary (`?:`), and Assignment (`= += ...`)!",
              "table": {
                "headers": [
                  "Level",
                  "Category",
                  "Operators",
                  "Associativity"
                ],
                "rows": [
                  [
                    "1 (Highest)",
                    "Postfix",
                    "()  []  ->  .  a++  a--",
                    "Left -> Right"
                  ],
                  [
                    "2",
                    "Unary",
                    "!  ~  ++a  --a  +  -  *  &  (type)  sizeof",
                    "Right -> Left"
                  ],
                  [
                    "3",
                    "Multiplicative",
                    "*  /  %",
                    "Left -> Right"
                  ],
                  [
                    "4",
                    "Additive",
                    "+  -",
                    "Left -> Right"
                  ],
                  [
                    "5",
                    "Bitwise Shift",
                    "<<  >>",
                    "Left -> Right"
                  ],
                  [
                    "6",
                    "Relational",
                    "<  <=  >  >=",
                    "Left -> Right"
                  ],
                  [
                    "7",
                    "Equality",
                    "==  !=",
                    "Left -> Right"
                  ],
                  [
                    "8 - 10",
                    "Bitwise AND / XOR / OR",
                    "&   then   ^   then   |",
                    "Left -> Right"
                  ],
                  [
                    "11 - 12",
                    "Logical AND / OR",
                    "&&   then   ||",
                    "Left -> Right"
                  ],
                  [
                    "13",
                    "Ternary Conditional",
                    "? :",
                    "Right -> Left"
                  ],
                  [
                    "14",
                    "Assignment",
                    "=  +=  -=  *=  /=  %=  &=  ^=  |=  <<=  >>=",
                    "Right -> Left"
                  ],
                  [
                    "15 (Lowest)",
                    "Comma Operator",
                    ",  (evaluates L->R, returns rightmost value)",
                    "Left -> Right"
                  ]
                ]
              },
              "bullets": [
                "Chained Equality Trap: `a == b == c` does NOT check if all three are equal! For `5 == 5 == 5`, Left-to-Right parsing gives `(5 == 5) == 5` -> `1 == 5` -> `0` (FALSE)!",
                "Chained Relational Trap: `10 > 5 > 2` parses as `(10 > 5) > 2` -> `1 > 2` -> `0` (FALSE)! In C/C++, always write `10 > 5 && 5 > 2`.",
                "Comma Operator Lowest Precedence: Assignment `=` beats `,`! So `x = 1, 2, 3;` parses as `(x = 1), 2, 3;` -> `x` gets `1`! Adding parentheses `x = (1, 2, 3);` forces comma evaluation L-to-R and returns the LAST value -> `x` gets `3`!",
                "Bitwise vs Equality Trap: `==` and `!=` bind TIGHTER than `&`, `^`, `|`! So `n & 1 == 0` parses as `n & (1 == 0)` -> `n & 0` -> `0`. Always write `(n & 1) == 0`!",
                "Equal-Precedence Left-to-Right: `10 / 5 * 2` is NOT `10 / 10 = 1`! Since `/` and `*` share Level 3 (L-to-R), it evaluates as `(10 / 5) * 2 = 4`."
              ],
              "code": "// Verified Precedence Expression Traces:\nint r1 = (5 == 5 == 5);    // (1 == 5) -> 0\nint r2 = (10 > 5 > 2);     // (1 > 2)  -> 0\nint r3 = 10 / 5 * 2;       // (10 / 5) * 2 -> 4\nint r4 = 6 & 1 == 0;       // 6 & (1 == 0) -> 6 & 0 -> 0\nint r5 = (6 & 1) == 0;     // 0 == 0 -> 1 (correct even check!)\nint x, y;\nx = 1, 2, 3;               // (x = 1), 2, 3  -> x = 1\ny = (1, 2, 3);             // comma returns 3 -> y = 3"
            },
            {
              "heading": "7. Increment/Decrement (++i vs i++), Short-Circuit (&&, ||) & Ternary (?:)",
              "intro": "These three constructs generate the highest number of tricky output-tracing MCQs across DU CSE, BUET, and Combined Bank exams. Understand both guaranteed evaluation rules and when the C/C++ standard explicitly declares Undefined Behavior!",
              "bullets": [
                "Prefix (++i) vs Postfix (i++): `++i` increments FIRST, then yields the new value. `i++` yields the old value FIRST, then increments. Also, `i++` returns a temporary value (rvalue), so `(i++) = 5;` is a compile error (in C++ `++i = 5;` is valid, but NOT in C).",
                "Short-Circuit AND (&&): Evaluates the left operand first. If it is `0` (false), the right operand is completely SKIPPED — zero side effects! Safe guard idiom: `if (p != NULL && p->data == 5)` prevents NULL dereference.",
                "Short-Circuit OR (||): Evaluates the left operand first. If it is non-zero (true), the right operand is completely SKIPPED! Classic trap: `if (1 || ++y)` never executes `++y`, so `y` stays unchanged.",
                "Logical Precedence (&& over ||): `&&` binds tighter than `||`. So `1 || 0 && 0` evaluates as `1 || (0 && 0)` -> `1` (in fact, `0 && 0` is skipped entirely due to short-circuiting!).",
                "Ternary Right-to-Left Associativity: `cond1 ? val1 : cond2 ? val2 : val3` parses as `cond1 ? val1 : (cond2 ? val2 : val3)`. Only the selected branch is evaluated (the other branch is skipped!).",
                "Undefined Behavior (UB) Warning: Modifying the same variable more than once (or modifying and reading it unsequenced) between two sequence points — such as `i++ + ++i`, `a[i] = i++`, or `printf(\"%d %d\", i, i++)` — is UNDEFINED BEHAVIOR! Different compilers give different outputs; in exams, always select 'Undefined Behavior / Compiler Dependent' if offered."
              ],
              "code": "// 1) Prefix vs Postfix Trace:\nint a = 5;\nint b = a++;   // b = 5, a becomes 6\nint c = ++a;   // a becomes 7, c = 7   -> (a, b, c) = (7, 5, 7)\n\n// 2) Short-Circuit Skipping Side Effects:\nint x = 0, y = 5;\nif (x != 0 && ++y > 5) { }  // Left FALSE -> ++y SKIPPED (y stays 5)\nif (x == 0 || ++y > 5) { }  // Left TRUE  -> ++y SKIPPED (y stays 5)\n\n// 3) Nested Ternary (Right-to-Left):\nint t1 = 1 ? 2 : 0 ? 3 : 4;  // 1 ? 2 : (0 ? 3 : 4) -> 2\nint t2 = 0 ? 2 : 1 ? 3 : 4;  // 0 ? 2 : (1 ? 3 : 4) -> 3\nint t3 = 0 ? 2 : 0 ? 3 : 4;  // 0 ? 2 : (0 ? 3 : 4) -> 4\n\n// 4) NEVER rely on output of these (Undefined Behavior!):\n// int bad1 = i++ + ++i;\n// printf(\"%d %d\", i, i++);"
            },
            {
              "heading": "8. Bitwise Operators & High-Yield Bit Manipulation Tricks",
              "intro": "Bitwise operators act directly on the individual binary bits of integer operands — making them lightning-fast in hardware, networking, OS flags, and competitive coding. Remember: bitwise operators CANNOT be applied to `float` or `double`!",
              "table": {
                "headers": [
                  "Operator",
                  "Name",
                  "Bit Rule (a, b)",
                  "Quick Example (4-bit)"
                ],
                "rows": [
                  [
                    "&",
                    "Bitwise AND",
                    "1 only if both bits are 1",
                    "5 & 3 = 0101 & 0011 = 0001 (1)"
                  ],
                  [
                    "|",
                    "Bitwise OR",
                    "1 if at least one bit is 1",
                    "5 | 3 = 0101 | 0011 = 0111 (7)"
                  ],
                  [
                    "^",
                    "Bitwise XOR",
                    "1 if bits are different",
                    "5 ^ 3 = 0101 ^ 0011 = 0110 (6)"
                  ],
                  [
                    "~",
                    "Bitwise NOT (1's comp)",
                    "Flips every bit (0<->1)",
                    "~x = -(x + 1) in 2's comp -> ~5 = -6"
                  ],
                  [
                    "<<",
                    "Left Shift",
                    "Shifts bits left, fills 0 on right",
                    "5 << 2 = 0101 << 2 = 20 (5 * 2^2)"
                  ],
                  [
                    ">>",
                    "Right Shift",
                    "Shifts bits right, drops LSB",
                    "20 >> 2 = 5 (20 / 2^2); -8 >> 1 = -4*"
                  ]
                ]
              },
              "bullets": [
                "Shift Arithmetic & UB: `x << k` multiplies by `2^k` (for non-overflowing non-negative `x`). For `>>`, unsigned types use Logical Right Shift (fills `0` from left); negative signed integers typically use Arithmetic Right Shift (preserves sign bit, implementation-defined in C/C++ before C++20). Shifting by negative `k` or `k >= bit_width` is Undefined Behavior!",
                "Bitwise NOT Shortcut: In two's complement, `~x` ALWAYS equals `-(x + 1)`. So `~5 = -6`, `~0 = -1`, and `~(-1) = 0` — saves 30 seconds of flipping 32 bits during an MCQ exam!",
                "Single-Bit Operations (0-indexed k): Check bit: `(n >> k) & 1`. Set bit to 1: `n | (1U << k)`. Clear bit to 0: `n & ~(1U << k)`. Toggle/flip bit: `n ^ (1U << k)`.",
                "Lowest Set Bit Tricks: `n & (n - 1)` CLEARS the rightmost `1`-bit (e.g., `12 & 11 = 1100 & 1011 = 1000 = 8`). `n & -n` ISOLATES the rightmost `1`-bit (e.g., `12 & -12 = 0100 = 4`).",
                "Power-of-2 Test: `n > 0 && (n & (n - 1)) == 0`. A power of 2 has exactly ONE `1`-bit in binary (e.g., `8 = 1000`, `7 = 0111`, `8 & 7 = 0`). Do NOT forget `n > 0`, otherwise `0` falsely passes!",
                "Brian Kernighan Set-Bit Count: Loop `while (n) { n &= (n - 1); count++; }`. Each step clears one set bit, so it runs in `O(number of 1-bits)` instead of scanning all 32 bits! Example: `29` (`11101`) terminates in 4 iterations.",
                "XOR Superpowers: Since `x ^ x = 0`, `x ^ 0 = x`, and XOR is commutative/associative: (1) Find the single unique element where all others appear twice by XOR-ing the whole array (`[4,1,2,1,2,4,9]` -> `9`). (2) Swap without temp: `a ^= b; b ^= a; a ^= b;` — warning: fails and zeroes out the value if `a` and `b` alias the SAME memory address!"
              ],
              "code": "// Bitwise vs Logical Trap (VERY FREQUENT!):\n//   4 & 2  = 0100 & 0010 = 0\n//   4 && 2 = true && true = 1\n\n// Manipulate k-th bit on n = 10 (binary 1010):\nint n = 10;\nint chk1 = (n >> 1) & 1;     // 1  (bit 1 is set)\nint set2 = n | (1 << 2);     // 14 (1110)\nint clr1 = n & ~(1 << 1);    // 8  (1000)\nint tgl0 = n ^ (1 << 0);     // 11 (1011)\n\n// Brian Kernighan's count set bits (n = 29 = 11101 -> count = 4):\nint t = 29, count = 0;\nwhile (t != 0) { t &= (t - 1); count++; }\n// count == 4"
            },
            {
              "heading": "9. Conditional Statements (if-else, Dangling-Else & switch-case Rules)",
              "intro": "In C and C++, any zero value (`0`, `0.0`, `'\\0'`, `NULL`) evaluates to FALSE, and ANY non-zero value (including `-1`, `-100`, `0.5`, `'0'`) evaluates to TRUE. Know the classic syntax traps in `if-else` and the strict compile-time rules of `switch-case`!",
              "bullets": [
                "Assignment in Condition Trap: `if (x = 5)` does NOT compare `x` with `5` — it assigns `5` to `x`, evaluates to `5` (non-zero = TRUE), and ALWAYS enters the `if` body! Defensive tip (Yoda condition): write `if (5 == x)` so accidentally typing `=` becomes a compile error.",
                "Stray Semicolon Trap: `if (a > 10); { printf(\"Hi\"); }` has an empty statement terminated by `;`. The `{ ... }` block is completely detached from `if` and executes UNCONDITIONALLY every time!",
                "Dangling-Else Rule: Indentation means NOTHING to the compiler! An `else` ALWAYS binds to the nearest unmatched `if` in the same block. Use `{ }` braces whenever nesting `if` inside `if`.",
                "Floating-Point Equality Trap: `if (0.1 + 0.2 == 0.3)` is FALSE in IEEE 754 binary floating-point! Compare floats using an epsilon tolerance: `if (fabs(a - b) < 1e-9)`.",
                "switch Expression Rule: Only integral types (`int`, `char`, `short`, `long`, `enum`, `bool`) are allowed in `switch(expr)`. Using `float`, `double`, or strings (`char*` / `std::string`) is a COMPILE ERROR!",
                "case Label Rules: Every `case` value must be a unique compile-time integer constant (e.g., `case 1:`, `case 'A':`, `case 1+2:`). Variables (`case x:`) and duplicate values cause compile errors.",
                "Fall-Through & default Position: Missing `break;` causes execution to fall straight into the next `case` body (ignoring its label!). `default:` is optional and can appear ANYWHERE (top, middle, or bottom) — it only jumps in if NO `case` matches, and still falls through downward unless stopped by `break;`.",
                "continue Inside switch: Using `continue;` inside a `switch` that is NOT enclosed in a loop is a compile error (if inside a loop, `continue` skips to the next iteration of that enclosing loop)."
              ],
              "code": "// Dangling-Else Trap (Indentation lies!):\nint a = 0, b = 1;\nif (a == 1)\n    if (b == 1) printf(\"X\");\nelse                  // Binds to INNER 'if (b == 1)', NOT outer 'if (a == 1)'!\n    printf(\"Y\");\n// Output: (NOTHING printed because outer if (a == 1) is FALSE!)\n\n// switch fall-through with default in middle:\nint k = 5;\nswitch (k) {\n    case 1:  printf(\"A\"); break;\n    default: printf(\"D\");          // Matches k=5, NO break -> falls through!\n    case 2:  printf(\"B\");          // Runs even though k != 2!\n    case 3:  printf(\"C\"); break;   // Runs, then break exits switch\n}\n// Output: DBC"
            },
            {
              "heading": "10. Loops (for, while, do-while), break, continue & Iteration Counting",
              "intro": "Loops are split into Entry-Controlled (`for`, `while` — condition tested BEFORE body, may execute `0` times) and Exit-Controlled (`do-while` — condition tested AFTER body, guaranteed to execute at least `1` time, and MUST end with a semicolon `;`!).",
              "bullets": [
                "for-Loop Semicolon Trap: `for (i = 0; i < 5; i++);` has an empty body. The loop runs silently until `i == 5` breaks the condition, and any statement after `;` executes only ONCE with `i == 5`!",
                "continue Difference (for vs while): In a `for` loop, `continue` jumps to the UPDATE expression (`i++`) and then checks the condition. In a `while` / `do-while` loop, `continue` jumps straight to the CONDITION — if your increment sits AFTER `continue`, you get an INFINITE LOOP!",
                "break Scope: `break` terminates ONLY the innermost enclosing loop or `switch`, never an outer loop. To break out of nested loops cleanly, use a boolean flag (or return from a helper function / `goto` in C).",
                "Infinite Loop Forms: Standard idioms are `for (;;)` (middle empty condition defaults to true!) and `while (1)`. Watch out for the accidental unsigned infinite loop: `for (unsigned int i = 5; i >= 0; i--)` NEVER ends because after `0`, `i--` wraps to `UINT_MAX >= 0`!",
                "Nested Loop Order: Outer loop runs `n` times; inner loop runs fully for each outer step. Keep independent checks inside the inner loop when counting exact executions."
              ],
              "table": {
                "headers": [
                  "Loop Pattern",
                  "Exact Iteration Count (n >= 1)",
                  "Time Complexity",
                  "Worked Example (n = 16)"
                ],
                "rows": [
                  [
                    "for (i = 0; i < n; i++)",
                    "n",
                    "O(n)",
                    "16 iterations (0..15)"
                  ],
                  [
                    "for (i = 0; i < n; i += k)",
                    "ceil(n / k)",
                    "O(n / k) = O(n)",
                    "k=3, n=10 -> 4 (0,3,6,9)"
                  ],
                  [
                    "for (i = n; i > 0; i /= 2)",
                    "floor(log2(n)) + 1",
                    "O(log n)",
                    "5 (16, 8, 4, 2, 1)"
                  ],
                  [
                    "for (i = 1; i <= n; i *= 2)",
                    "floor(log2(n)) + 1",
                    "O(log n)",
                    "5 (1, 2, 4, 8, 16)"
                  ],
                  [
                    "for i=0..n-1: for j=i+1..n-1",
                    "n * (n - 1) / 2",
                    "O(n^2)",
                    "16 * 15 / 2 = 120"
                  ],
                  [
                    "for i=0..n-1: for j=0..m-1",
                    "n * m",
                    "O(n * m)",
                    "n=4, m=5 -> 20"
                  ]
                ]
              },
              "code": "// Classic continue Infinite Loop Trap in while:\nint i = 0;\nwhile (i < 5) {\n    if (i == 2) continue;   // JUMPS straight to (i < 5) skipping i++!\n    printf(\"%d \", i);\n    i++;                    // Never reached once i == 2 -> INFINITE LOOP!\n}\n// Prints: 0 1  then hangs forever!"
            },
            {
              "heading": "11. Scope, Lifetime, Linkage & Storage Classes (auto, static, extern, register)",
              "intro": "Storage classes define five properties: WHERE a variable lives in RAM, its DEFAULT initial value, WHERE it is visible (Scope), HOW LONG it survives (Lifetime), and whether other `.c`/`.cpp` files can see it (Linkage). This table appears almost every year in BB AD ICT and BPSC AP exams!",
              "table": {
                "headers": [
                  "Storage Class",
                  "Memory",
                  "Default Value",
                  "Scope",
                  "Lifetime",
                  "Linkage"
                ],
                "rows": [
                  [
                    "auto (default local)",
                    "Stack",
                    "Garbage",
                    "Block {}",
                    "Until block exits",
                    "None"
                  ],
                  [
                    "register",
                    "CPU Reg (hint)",
                    "Garbage",
                    "Block {}",
                    "Until block exits",
                    "None"
                  ],
                  [
                    "static (local)",
                    "Data / BSS",
                    "0",
                    "Block {}",
                    "Entire program run",
                    "None"
                  ],
                  [
                    "static (global)",
                    "Data / BSS",
                    "0",
                    "Current file only",
                    "Entire program run",
                    "Internal"
                  ],
                  [
                    "extern (global)",
                    "Data / BSS",
                    "0",
                    "All project files",
                    "Entire program run",
                    "External"
                  ]
                ]
              },
              "bullets": [
                "static Local Variable: Initialized to `0` (or a constant expression in C) EXACTLY ONCE — NOT every time the function runs! It preserves its modified value across calls while staying invisible outside its block.",
                "static Global Variable & Function: Restricts visibility to the current source file (Internal Linkage). Prevents name clashes when linking multiple `.c` files together — crucial for modular software.",
                "extern Declaration vs Definition: `extern int g;` is a DECLARATION (tells the compiler `g` exists elsewhere, allocates NO memory). `int g = 10;` is a DEFINITION (allocates RAM). Note: writing `extern int g = 10;` at global scope turns it back into a definition!",
                "register Rules: Hints the compiler to store a frequently used variable in a CPU register. In C, taking its address (`&r`) is a COMPILE ERROR because CPU registers have no RAM address! Note: in C++11 `register` was deprecated and in C++17 it was removed as a storage class specifier.",
                "const Qualifier (Read-Only): Prevents modification through that name. Quick pointer rule: `const int *p` means pointer to constant data (can't do `*p = 5`, CAN do `p++`), while `int *const p` means constant pointer to mutable data (CAN do `*p = 5`, can't do `p++`).",
                "volatile Qualifier: Tells the compiler 'DO NOT optimize away or cache this variable in a CPU register — its value can change unexpectedly outside program flow!' Essential for memory-mapped hardware registers, Interrupt Service Routines (ISRs), and signal handlers (`sig_atomic_t`).",
                "Scope Shadowing: A local variable with the same name hides (shadows) an outer or global variable inside its block. In C++, use the scope resolution operator `::g` to reach the shadowed global variable."
              ],
              "code": "#include <stdio.h>\nint counter() {\n    static int count = 0;   // Lives in BSS/Data; initialized ONCE!\n    count++;\n    return count;\n}\nint main() {\n    int a = counter(), b = counter(), c = counter();\n    printf(\"%d %d %d\\n\", a, b, c);\n    // Output: 1 2 3   (if count were 'auto', it would print 1 1 1!)\n    return 0;\n}"
            },
            {
              "heading": "12. C/C++ Program Memory Layout (Text, Data, BSS, Heap & Stack)",
              "intro": "When the OS Loader starts an executable, it allocates a neat virtual address space split into 5 classic segments. Memorize the exact Low-to-High order (`Text -> Data -> BSS -> Heap -> Stack`) and which direction Heap and Stack grow — this is a top BUET & BB AD ICT written/MCQ question!",
              "code": "High Virtual Address (e.g., 0xFFFF / 0x7FFFFFFF)\n+--------------------------------------------------------------+\n|  STACK Segment  (grows DOWNWARD toward low addresses)   |    |\n|  - Local (auto) variables, function params, return addrs|    v\n|  - Managed automatically (LIFO frames on call/return)   |\n+--------------------------------------------------------------+\n|                v     Free Virtual Memory     ^               |\n+--------------------------------------------------------------+\n|  HEAP Segment   (grows UPWARD toward high addresses)    |    ^\n|  - Dynamic memory: malloc(), calloc(), realloc(), new   |    |\n|  - Managed manually (must free() / delete to avoid leak)|\n+--------------------------------------------------------------+\n|  BSS Segment  (Block Started by Symbol)                      |\n|  - Uninitialized / zero-init global & static variables       |\n|  - Saves disk space: executable stores size, not actual 0s   |\n+--------------------------------------------------------------+\n|  Initialized Data Segment  (.data)                           |\n|  - Non-zero initialized global & static variables            |\n+--------------------------------------------------------------+\n|  TEXT / CODE Segment  (.text + .rodata, Read-Only!)          |\n|  - Compiled CPU machine instructions & string literals       |\n+--------------------------------------------------------------+\nLow Virtual Address (e.g., 0x0000 / 0x00400000)",
              "table": {
                "headers": [
                  "Code Construct Example",
                  "Memory Segment",
                  "Access / Lifetime"
                ],
                "rows": [
                  [
                    "Compiled functions (main, foo)",
                    "Text / Code (Read-Only)",
                    "Shared across processes; entire run"
                  ],
                  [
                    "char *s = \"BB\"; (literal \"BB\")",
                    "Text / Rodata (Read-Only)",
                    "Modifying s[0] causes Segfault!"
                  ],
                  [
                    "int g = 5;  /  static int s = 7;",
                    "Initialized Data (.data)",
                    "Read-Write; entire program run"
                  ],
                  [
                    "int g;  /  static int s;",
                    "BSS (auto zero-initialized)",
                    "Read-Write; entire program run"
                  ],
                  [
                    "malloc(40)  /  new int[10]",
                    "Heap (dynamic)",
                    "Read-Write; until free() / delete"
                  ],
                  [
                    "Local int x;  /  func params",
                    "Stack (LIFO frame)",
                    "Read-Write; until function returns"
                  ],
                  [
                    "char *s = \"BB\"; (pointer s itself)",
                    "Stack (if local) / Data (if global)",
                    "s holds address pointing to Rodata"
                  ]
                ]
              },
              "bullets": [
                "Stack Overflow: Occurs when the Stack runs out of space — most commonly from infinite recursion (missing base case) or declaring massive local arrays like `int arr[10000000];` inside a function.",
                "Memory Leak: Occurs on the Heap when you allocate via `malloc()`/`new` and lose the pointer without calling `free()`/`delete`. Memory remains locked until the process terminates.",
                "Segmentation Fault (SIGSEGV): OS kills the program when it touches invalid or protected memory — e.g., dereferencing a `NULL` or dangling pointer, writing to a read-only string literal in Text/Rodata, or extreme out-of-bounds access.",
                "Dangling Pointer & Buffer Overflow: A dangling pointer still points to freed Heap RAM (fix: set `p = NULL;` after `free(p)`). A buffer overflow writes past array bounds, corrupting adjacent Stack frames or return addresses (classic security exploit!).",
                "Why BSS Saves Disk Space: If you declare `int big[1000000];` globally (uninitialized), it lives in BSS — the `.exe` file only records 'reserve 4 MB of zeros' rather than storing 4 MB of zero bytes on disk!"
              ]
            },
            {
              "heading": "13. C vs C++ Key Differences for BD Govt IT Exams",
              "intro": "C++ is largely backward-compatible with C, yet exams frequently ask 'Which feature exists in C++ but NOT in C?' or test subtle behavioral differences between compiling the exact same snippet as `.c` vs `.cpp`.",
              "table": {
                "headers": [
                  "Feature",
                  "C (Procedural)",
                  "C++ (Multi-Paradigm / OOP)"
                ],
                "rows": [
                  [
                    "Programming Paradigm",
                    "Procedural (top-down)",
                    "Procedural + OOP + Generic (templates)"
                  ],
                  [
                    "struct Capabilities",
                    "Data only (no member funcs); all public",
                    "Supports methods/ctors; default access: public"
                  ],
                  [
                    "class Keyword",
                    "Does not exist",
                    "Exists; default member access is private"
                  ],
                  [
                    "Boolean Type",
                    "_Bool (C99) or <stdbool.h> bool",
                    "Built-in keyword: bool (true/false, 1 byte)"
                  ],
                  [
                    "References (&)",
                    "Not supported (use pointers only)",
                    "Supported (int &ref = x; alias, non-null)"
                  ],
                  [
                    "Dynamic Memory",
                    "malloc() / calloc() / free() (functions)",
                    "new / delete (operators; call ctor/dtor!)"
                  ],
                  [
                    "Function/Op Overloading",
                    "Not supported (unique names required)",
                    "Fully supported (via name mangling)"
                  ],
                  [
                    "Default Arguments",
                    "Not supported",
                    "Supported (must be trailing parameters)"
                  ],
                  [
                    "Null Pointer Constant",
                    "NULL (usually (void*)0 or 0)",
                    "nullptr (C++11, strongly typed null ptr)"
                  ],
                  [
                    "Namespaces & Strings",
                    "No namespaces; null-terminated char[]",
                    "namespace std; built-in std::string"
                  ],
                  [
                    "Standard I/O",
                    "printf() / scanf() (<stdio.h>)",
                    "cout / cin streams (<iostream>, type-safe)"
                  ],
                  [
                    "Exception Handling",
                    "Not built-in (return codes / errno)",
                    "try / catch / throw built into language"
                  ],
                  [
                    "Empty Params void f()",
                    "Unspecified params (before C23)",
                    "Strictly zero parameters (same as f(void))"
                  ],
                  [
                    "Size of char literal 'A'",
                    "sizeof('A') == sizeof(int) (4 bytes)",
                    "sizeof('A') == sizeof(char) (1 byte)"
                  ]
                ]
              },
              "bullets": [
                "malloc vs new Quick Trap: `malloc` only allocates raw bytes (does NOT call constructors) and returns `NULL` on failure. `new` allocates AND calls the constructor, is type-safe (no cast needed), and throws `std::bad_alloc` on failure.",
                "Reference vs Pointer: A C++ reference (`int &r = x;`) must be initialized at declaration, cannot be reseated to another variable, and has no separate NULL state — ideal for clean pass-by-reference.",
                "C23 Modern Note: In C23, `void f()` finally means zero parameters (matching C++), and `true`/`false`/`bool`/`nullptr` become keywords — though most BD Govt IT exams still follow C89/C99 conventions!"
              ]
            },
            {
              "heading": "14. BD Govt IT Exam Output-Tracing Drill (10 Classic Exam Patterns, Fully Traced)",
              "intro": "Practice these 10 verified mini-snippets — each one represents a real recurring pattern from Bangladesh Bank AD (ICT), Combined Bank IT, BPSC Assistant Programmer, and BUET/DU CSE exams. Cover the Output comment and trace every step yourself first!",
              "code": "// [Pattern 1] Octal & Hex Literal Addition\nint a = 010 + 0x10;\nprintf(\"%d\", a);\n// Trace: 010 (octal) = 8;  0x10 (hex) = 16;  8 + 16 = 24.\n// OUTPUT: 24\n\n// [Pattern 2] Nested printf() Return Value\nprintf(\"%d\", printf(\"BB\"));\n// Trace: Inner prints \"BB\" (2 chars) and returns 2. Outer prints 2.\n// OUTPUT: BB2\n\n// [Pattern 3] Short-Circuit && and || Side Effect\nint p = 0, q = 1, r = 5;\nif ((p && ++r > 0) || (q && (r += 10) > 0)) { }\nprintf(\"%d\", r);\n// Trace: p is 0 -> ++r SKIPPED (r=5). q is 1 -> r+=10 runs (r=15).\n// OUTPUT: 15\n\n// [Pattern 4] Bitwise NOT, XOR & Left Shift\nprintf(\"%d %d %d\", ~5, 5 ^ 3, 1 << 3);\n// Trace: ~5 = -(5+1) = -6;  5^3 = 0101^0011 = 0110 = 6;  1<<3 = 8.\n// OUTPUT: -6 6 8\n\n// [Pattern 5] switch Fall-Through with default in Middle\nint k = 5;\nswitch (k) {\n    case 1:  printf(\"A\"); break;\n    default: printf(\"D\");\n    case 2:  printf(\"B\");\n    case 3:  printf(\"C\"); break;\n}\n// Trace: k=5 matches default -> prints D, no break -> falls into B, C -> stops.\n// OUTPUT: DBC",
              "bullets": [
                "Pattern 6 (for-loop semicolon): `int i; for (i = 0; i < 5; i++); printf(\"%d\", i);` -> Empty loop finishes when `i` reaches `5`. OUTPUT: `5`.",
                "Pattern 7 (static local retention): `int f() { static int s = 1; s += 2; return s; }` called 3 times in `printf(\"%d %d %d\", f(), f(), f());` (assuming sequential calls `x=f(); y=f(); z=f();`) -> `s` persists across calls: `3`, `5`, `7`. Note: avoid relying on argument evaluation order inside one `printf` in real code!",
                "Pattern 8 (8-bit overflow wrap): `signed char sc = 127; sc += 1; unsigned char uc = 0; uc -= 1; printf(\"%d %u\", sc, uc);` -> Two's complement `127+1` wraps to `-128` (narrowing impl-defined; standard hardware result); unsigned `0-1` wraps mod 256 to `255`. OUTPUT: `-128 255`.",
                "Pattern 9 (comma operator precedence): `int x, y; x = 2, 5, 9; y = (2, 5, 9); printf(\"%d %d\", x, y);` -> `=` binds tighter than `,`, so `(x = 2), 5, 9` sets `x = 2`. Parentheses return the rightmost operand, so `y = 9`. OUTPUT: `2 9`.",
                "Pattern 10 (signed-unsigned & sizeof): `int x = 5; printf(\"%d %zu %d\", -1 < 1U, sizeof(x++), x);` -> `-1` converts to `UINT_MAX` so `-1 < 1U` is `0` (FALSE); `sizeof(x++)` is compile-time `4` and never executes `x++`, so `x` stays `5`. OUTPUT: `0 4 5`."
              ]
            }
          ],
          "exam_traps": [
            "Octal Trap: Leading zero `010` is octal `8` (NOT `10`), and `08` / `09` is a compile-time error because octal digits are only `0` to `7`.",
            "Signed-Unsigned Trap: `-1 < 1U` evaluates to `0` (FALSE) because `-1` is implicitly promoted to `UINT_MAX` (`4294967295` on 32-bit).",
            "Compile-Time sizeof(): `sizeof(x++)` NEVER executes `x++` — it only inspects the expression type at compile time, leaving `x` unchanged.",
            "Bitwise Precedence Trap: `==` binds tighter than `&`, `^`, `|`, so always write `(n & 1) == 0`, NEVER `n & 1 == 0` (which parses as `n & 0 = 0`).",
            "Float Comparison Trap: `float f = 0.7; if (f < 0.7)` is TRUE because `0.7` is a higher-precision `double` (`0.69999999999999996`) while `float(0.7)` truncates to `0.69999998807907104`.",
            "Chained Comparison Trap: `10 > 5 > 2` and `5 == 5 == 5` both evaluate to `0` (FALSE) because relational/equality operators associate Left-to-Right (`1 > 2` and `1 == 5`).",
            "Comma & Assignment Trap: `x = 1, 2, 3;` assigns `1` (because `=` beats `,`), whereas `x = (1, 2, 3);` assigns `3` (comma returns the rightmost value).",
            "Undefined Behavior Alert: Never guess outputs for unsequenced modifications like `i++ + ++i`, `a[i] = i++`, or `printf(\"%d %d\", i, i++)` — they are Undefined Behavior!",
            "Address of register Variable: In C, taking `&r` of a `register` variable is a compile error, and modifying a string literal pointed to by `char *s = \"BB\";` causes a Segmentation Fault (Text/Rodata is read-only!)."
          ],
          "quick_recap": [
            "Pipeline: Source (.c/.cpp) -> Preprocessor (.i) -> Compiler (.s) -> Assembler (.o) -> Linker (.exe) -> Loader (RAM).",
            "C89 Keywords: Exactly 32 (`11` types/qualifiers + `4` storage + `12` control + `5` user-defined/misc); `sizeof('A')` is `4` in C, `1` in C++.",
            "Overflow Rules: Unsigned wraps cleanly mod `2^n` (`0 - 1 = 255` for 8-bit); signed `127 + 1` flips to `-128` in two's complement.",
            "Type Promotion: `char`/`short` promote to `int` first; cast `(double)a / b` (NOT `(double)(a / b)`) to prevent integer truncation.",
            "I/O Return Values: `printf` returns characters printed (`printf(\"%d\", printf(\"BB\"))` -> `BB2`); `scanf` returns items matched.",
            "Right-to-Left Precedence: Only 3 groups — Unary, Ternary (`?:`), and Assignment (`=`). Everything else is Left-to-Right!",
            "Bitwise Toolkit: `~x = -(x + 1)`, power-of-2 `n > 0 && (n & (n - 1)) == 0`, set-bit count `n &= (n - 1)`, XOR cancels pairs (`x ^ x = 0`).",
            "Control Flow: `switch` takes integral/char/enum constants only; `default` can sit anywhere; `do-while` runs at least once; `for(...);` runs empty.",
            "RAM Layout (Low -> High): Text/Code (RO) -> Initialized Data -> BSS (zero-init) -> Heap (grows UP) ... Stack (grows DOWN)."
          ]
        },
        {
          "id": "prog_pointers_arrays",
          "number": 2,
          "subject_id": 1,
          "read_minutes": 35,
          "priority": "Tier 1 — Must-Master (BD Govt IT Core)",
          "title_en": "Pointers, Arrays, Strings & Dynamic Memory (malloc/calloc/new)",
          "title_bn": "পয়েন্টার, অ্যারে, স্ট্রিং ও ডাইনামিক মেমরি অ্যালোকেশন",
          "summary": "This high-yield chapter delivers exam-proof mastery over pointers, pointer arithmetic, multi-dimensional arrays, C-strings, dynamic memory allocation (malloc/calloc/new), pointer bugs, structures with padding, unions, and endianness. Because Bangladesh Bank AD (ICT), Combined Bank IT (AP/AME/SO-IT/Officer-IT), BPSC Assistant Programmer, and Power/Gas/BCC exams (DU CSE, BUET, MIST & BIBM patterns) routinely dedicate 5 to 10 direct MCQs and written output-tracing questions to these exact concepts, mastering this chapter secures top-tier technical marks.",
          "intuition": {
            "title": "Simple Real-World Analogy: The House Address & Ledger Map",
            "text": "Imagine Bangladesh's postal directory mapped onto RAM. Every variable is a house with a numeric street address (e.g., `0x1000`), and its stored value is the resident inside. A pointer is simply a slip of paper holding someone else's house address — no matter whether that house is a tiny 1-byte mailbox (`char`), a 4-byte room (`int`), or an 8-byte vault (`double`), the address slip itself is always the same fixed size (`4` bytes on 32-bit, `8` bytes on 64-bit). An array is a row of identical apartments sitting strictly side by side, so knowing apartment `0`'s address lets you reach apartment `i` instantly by jumping `i * size`. A C-string is a row of letter boxes terminated by a sentinel padlock (`'\\0'`), while Dynamic Memory (`malloc`/`calloc`/`new`) is renting extra warehouse plots from the Heap manager at runtime — plots you must personally return with `free`/`delete` so the city never runs out of land."
          },
          "sections": [
            {
              "heading": "1. Pointer Fundamentals: Addresses, Dereferencing & Pointer Sizes",
              "intro": "A pointer is a variable whose value is the memory address of another variable (or function). Two unary operators drive almost every pointer question: `&` (Address-of) retrieves the RAM address of an object, and `*` (Dereference / Indirection) accesses the value stored at that address.",
              "code": "int x = 42;          // suppose x sits at address 0x1000\nint *p = &x;         // p holds 0x1000 (suppose p sits at 0x2000)\n\nprintf(\"%d\\n\", x);   // 42     (value of x)\nprintf(\"%p\\n\", &x);  // 0x1000 (address of x)\nprintf(\"%p\\n\", p);   // 0x1000 (value stored inside p)\nprintf(\"%d\\n\", *p);  // 42     (value at address 0x1000)\nprintf(\"%p\\n\", &p);  // 0x2000 (address of pointer p itself)\n\n*p = 99;             // modifies x indirectly through p -> x is now 99",
              "bullets": [
                "Declaration Trap: In `int* a, b;`, the `*` binds only to `a` — so `a` is an `int *`, while `b` is a plain `int`! Always write `int *a, *b;` to declare two pointers.",
                "Pointer Size Rule: Every data pointer has the SAME size on a given architecture regardless of target type — `4` bytes on 32-bit systems, `8` bytes on 64-bit systems (because it stores a memory address, not the data!).",
                "Why Type Still Matters: Even though `sizeof(char*) == sizeof(double*)`, the compiler needs the pointed-to type to know how many bytes to read on `*p` and how far to jump on `p + 1`.",
                "Wild Pointer: An uninitialized local pointer (`int *p;`) holds a random garbage address. Dereferencing it causes Undefined Behavior or a crash.",
                "NULL vs nullptr: Always initialize safe empty pointers to `NULL` in C (typically `((void*)0)` or `0`) or `nullptr` in C++11+ (strongly typed `std::nullptr_t`, avoids integer overload ambiguity)."
              ],
              "table": {
                "headers": [
                  "Expression / Type",
                  "Meaning",
                  "32-bit Size",
                  "64-bit Size"
                ],
                "rows": [
                  [
                    "char *cp",
                    "Pointer to 1-byte char",
                    "4 bytes",
                    "8 bytes"
                  ],
                  [
                    "int *ip",
                    "Pointer to 4-byte int",
                    "4 bytes",
                    "8 bytes"
                  ],
                  [
                    "double *dp",
                    "Pointer to 8-byte double",
                    "4 bytes",
                    "8 bytes"
                  ],
                  [
                    "void *vp",
                    "Generic untyped address pointer",
                    "4 bytes",
                    "8 bytes"
                  ],
                  [
                    "int **pp",
                    "Pointer to an int* pointer",
                    "4 bytes",
                    "8 bytes"
                  ],
                  [
                    "*(&x) and &(*p)",
                    "Inverse operations cancel out",
                    "Value of x",
                    "Address in p"
                  ]
                ]
              }
            },
            {
              "heading": "2. Pointer Arithmetic, Increment Precedence & Comparison Traps",
              "intro": "Adding `k` to a pointer never adds `k` raw bytes — it scales by `sizeof(*p)`. That single scaling rule explains array traversal, pointer subtraction, and nearly half of all BUET/DU CSE pointer MCQs.",
              "code": "// Assume 4-byte int, base address of a[0] = 1000\nint a[4] = {10, 20, 30, 40};\nint *p = a;             // p = 1000 (*p = 10)\n\nint v1 = *p++;          // *(p++): returns 10, then p becomes 1004 (a[1])\nint v2 = (*p)++;        // returns 20, then a[1] becomes 21 (p stays 1004)\nint v3 = *++p;          // *(++p): p becomes 1008 (a[2]), then returns 30\nint v4 = ++*p;          // ++(*p): a[2] becomes 31, returns 31 (p stays 1008)\n// Result: v1=10, v2=20, v3=30, v4=31; a = {10, 21, 31, 40}",
              "table": {
                "headers": [
                  "Expression",
                  "Parsed As (Precedence)",
                  "Changes Pointer p?",
                  "Changes Value *p?",
                  "Value Returned"
                ],
                "rows": [
                  [
                    "*p++",
                    "*(p++) (postfix > unary)",
                    "Yes (p = p + 1)",
                    "No",
                    "Old *p"
                  ],
                  [
                    "(*p)++",
                    "(*p)++ (parens first)",
                    "No",
                    "Yes (*p = *p + 1)",
                    "Old *p"
                  ],
                  [
                    "*++p",
                    "*(++p) (R-to-L unary)",
                    "Yes (p = p + 1)",
                    "No",
                    "New *p"
                  ],
                  [
                    "++*p",
                    "++(*p) (R-to-L unary)",
                    "No",
                    "Yes (*p = *p + 1)",
                    "New *p"
                  ],
                  [
                    "*p + 1",
                    "(*p) + 1 (unary > +)",
                    "No",
                    "No",
                    "Old *p plus 1"
                  ],
                  [
                    "*(p + 1)",
                    "*(p + 1)",
                    "No",
                    "No",
                    "Next element"
                  ]
                ]
              },
              "bullets": [
                "Scaling Formula: `p + k` computes `address(p) + k * sizeof(*p)`. If `double *d = 2000;`, then `d + 3 = 2000 + 3 * 8 = 2024` (NOT `2003`).",
                "Pointer Subtraction: `q - p` (for pointers into the SAME array) equals `(addr(q) - addr(p)) / sizeof(*p)` — it returns the count of ELEMENTS, not bytes!",
                "Illegal Operations: You CANNOT add two pointers (`p + q`), multiply (`p * 2`), divide (`p / 2`), apply bitwise operators, or subtract pointers of different types.",
                "One-Past-the-End Rule: Pointing to `&a[n]` (one past the last element) is legal for comparison (`p < a + n`), but dereferencing `*(a + n)` is Undefined Behavior.",
                "Valid Comparisons: `==`, `!=`, `<`, `<=`, `>`, `>=` are meaningful between pointers into the same array (or comparing any pointer to `NULL`/`nullptr`)."
              ]
            },
            {
              "heading": "3. Double Pointers, Void Pointers & Const-Pointer Combinations",
              "intro": "Multi-level indirection (`int **pp`), generic pointers (`void *`), and `const` placement are favorite BIBM/DU CSE theory-and-trace topics. For `const` declarations, always read from RIGHT to LEFT starting from the variable name.",
              "code": "int x = 10, y = 20;\nint *p = &x;         // p holds &x\nint **pp = &p;       // pp holds &p (pointer to pointer to int)\n\n**pp = 50;           // follows pp -> p -> x, sets x = 50\n*pp = &y;            // follows pp -> p, redirects p to point to y!\nprintf(\"%d %d %d\\n\", x, y, *p);  // 50 20 20\n\n// void* generic pointer usage:\nint n = 7;\nvoid *vp = &n;                   // OK: any object pointer -> void*\n// printf(\"%d\", *vp);            // ERROR: cannot dereference void* directly\nprintf(\"%d\\n\", *(int *)vp);      // OK: cast to int* first -> 7",
              "table": {
                "headers": [
                  "Declaration",
                  "Read Right-to-Left As",
                  "Change *p (Data)?",
                  "Change p (Address)?",
                  "Classic Use Case"
                ],
                "rows": [
                  [
                    "const int *p",
                    "Pointer to const int",
                    "No (compile error)",
                    "Yes",
                    "Read-only array/string param"
                  ],
                  [
                    "int const *p",
                    "Same as const int *p",
                    "No (compile error)",
                    "Yes",
                    "East-const style (identical)"
                  ],
                  [
                    "int *const p",
                    "Const pointer to int",
                    "Yes",
                    "No (compile error)",
                    "Fixed hardware register ptr"
                  ],
                  [
                    "const int *const p",
                    "Const ptr to const int",
                    "No (compile error)",
                    "No (compile error)",
                    "Fixed read-only table base"
                  ]
                ]
              },
              "bullets": [
                "Double Pointer Uses: Updating a caller's pointer inside a function, building dynamic 2D arrays (`int **mat`), and receiving CLI args (`char **argv`, same as `char *argv[]`).",
                "Void Pointer Cast Rule: In C, `void *` converts implicitly to/from any object pointer (so `malloc` needs no cast in C). In C++, assigning `void *` to `int *` requires an explicit cast.",
                "Void Pointer Arithmetic: Standard ISO C forbids `vp++` or `vp + 1` because `void` has no size (GCC allows it as a 1-byte non-standard extension — avoid relying on it in exams!).",
                "Null Conversion Note: `const int *p` promises not to modify data THROUGH `p`, even if the underlying variable `x` itself is non-const and modifiable directly."
              ]
            },
            {
              "heading": "4. Pass-by-Value vs Pass-by-Reference (Pointers & C++ References)",
              "intro": "Bangladesh Bank AD (ICT) 2025 famously asked a direct `fun(&x)` output-tracing question — proving why parameter passing is a must-master skill. C strictly supports ONLY pass-by-value; you simulate pass-by-reference by passing a pointer (a copy of the address). C++ adds native reference parameters (`&`).",
              "code": "// [Classic BB AD ICT Pattern] Updating caller variable via pointer\nint fun(int *ptr) {\n    *ptr = 30;            // modifies caller's x directly through its address\n    return *ptr;\n}\nint main(void) {\n    int x = 20;\n    x = fun(&x);          // x becomes 30\n    printf(\"%d\\n\", x);    // OUTPUT: 30\n}\n\n// [Trap] Swapping/re-pointing a caller's pointer needs int **!\nvoid badReset(int *p)   { p = NULL; }   // ONLY clears local copy of p!\nvoid goodReset(int **p) { *p = NULL; }  // clears caller's actual pointer!",
              "table": {
                "headers": [
                  "Feature",
                  "Pointer (int *p)",
                  "C++ Reference (int &r)"
                ],
                "rows": [
                  [
                    "Language Support",
                    "C and C++",
                    "C++ only (not in C)"
                  ],
                  [
                    "Must Initialize at Declaration?",
                    "No (though uninitialized is wild)",
                    "Yes (compile error otherwise)"
                  ],
                  [
                    "Can Be NULL / Empty?",
                    "Yes (NULL or nullptr)",
                    "No (must alias a valid object)"
                  ],
                  [
                    "Can Be Re-seated Later?",
                    "Yes (p = &other;)",
                    "No (permanently bound to initial object)"
                  ],
                  [
                    "Syntax to Access / Modify",
                    "Needs *p and ->",
                    "Direct name r and . (cleaner)"
                  ],
                  [
                    "Own Memory Address / Arith.",
                    "Yes (supports p++, &p != p)",
                    "Alias (&r == &x; no ref arithmetic)"
                  ],
                  [
                    "Multi-level Indirection",
                    "Allowed (int **pp)",
                    "No reference-to-reference (int && is rvalue)"
                  ]
                ]
              },
              "bullets": [
                "Pass-by-Value Reality: Writing `void inc(int x) { x++; }` copies the caller's value into a separate stack frame — the caller's variable NEVER changes.",
                "Pointer Return Pitfall: In `void bad(int *p) { int local = 5; p = &local; }`, assigning to `p` only changes the local parameter copy; the caller's pointer stays untouched.",
                "C++ Reference Swap: `void swap(int &a, int &b)` mutates the caller's variables directly without needing `&x, &y` at the call site or `*a, *b` inside the body.",
                "Const Reference Optimization: In C++, pass large objects as `const MyStruct &s` to avoid expensive full-struct copying while preventing accidental modification."
              ]
            },
            {
              "heading": "5. 1D Arrays, Array-Pointer Decay & Subscript Equivalences",
              "intro": "An array stores elements in strictly contiguous RAM. In almost every expression, an array name `a` decays to a pointer to its first element (`&a[0]`), of type `T *`. Knowing the exact THREE exceptions where array decay does NOT happen wins instant exam marks.",
              "code": "int a[5] = {10, 20, 30, 40, 50};\nint *p = a;                     // a decays to &a[0] (type int*)\n\n// Subscript equivalence (commutativity trap!):\n// a[2] == *(a + 2) == *(2 + a) == 2[a] == 30\nprintf(\"%d %d\\n\", a[2], 2[a]);  // 30 30\n\n// sizeof(array) vs sizeof(pointer) on 64-bit:\nprintf(\"%zu %zu\\n\", sizeof(a), sizeof(p));  // 20 8  (5*4 vs ptr size)\n\n// &a + 1 jumps the ENTIRE array (5 * 4 = 20 bytes), NOT 4 bytes!\nint *last = (int *)(&a + 1) - 1;            // points to a[4]\nprintf(\"%d\\n\", *last);                       // 50",
              "bullets": [
                "Array-to-Pointer Decay Exceptions: An array name `a` does NOT decay in exactly 3 situations — `sizeof(a)`, unary `&a`, and when initializing a string literal array (`char s[] = \"BB\";`).",
                "Commutative Subscript Trick: Because `a[i]` is strictly defined as `*(a + i)`, writing `2[a]` evaluates to `*(2 + a)` = `a[2]` and compiles cleanly with zero warnings in C/C++!",
                "Address Type Difference: `a` and `&a` print the SAME numeric address, yet their types differ — `a` is `int *` (`a + 1` jumps `4` bytes), while `&a` is `int (*)[5]` (`&a + 1` jumps `20` bytes).",
                "Function Parameter Decay: Declaring `void f(int a[10])` or `void f(int a[])` is IDENTICAL to `void f(int *a)`. Inside `f()`, `sizeof(a)` returns pointer size (`4`/`8`), NOT `40`!",
                "Non-Modifiable Lvalue: An array name is NOT a pointer variable, so `a++`, `a--`, or `a = b;` are all compile-time errors!"
              ],
              "table": {
                "headers": [
                  "Expression (int a[5] at 1000)",
                  "Resulting Type",
                  "Address / Value",
                  "Step on + 1"
                ],
                "rows": [
                  [
                    "a",
                    "int * (decayed)",
                    "1000",
                    "1004 (+4 bytes)"
                  ],
                  [
                    "&a[0]",
                    "int *",
                    "1000",
                    "1004 (+4 bytes)"
                  ],
                  [
                    "&a",
                    "int (*)[5]",
                    "1000",
                    "1020 (+20 bytes)"
                  ],
                  [
                    "*a",
                    "int",
                    "10 (value of a[0])",
                    "11 (value + 1)"
                  ],
                  [
                    "sizeof(a)",
                    "size_t",
                    "20 (5 * 4 bytes)",
                    "N/A (compile-time)"
                  ],
                  [
                    "sizeof(p) (where int *p = a)",
                    "size_t",
                    "4 (32-bit) / 8 (64-bit)",
                    "N/A (compile-time)"
                  ]
                ]
              }
            },
            {
              "heading": "6. 2D Arrays, Row-Major vs Column-Major Address Formulas & Array of Pointers",
              "intro": "A 2D array `A[R][C]` is logically a grid but physically a single flat 1D block in RAM. C, C++, Java, and Python store 2D arrays in Row-Major order; Fortran and MATLAB use Column-Major order. Expect at least one direct numerical address calculation in almost every BPSC AP or Combined Bank IT paper!",
              "code": "// Worked Numerical 1 (0-based): int A[4][5], Base = 1000, w = 4 bytes\n// Find address of A[2][3]:\n// Row-Major   = 1000 + (2 * 5 + 3) * 4 = 1000 + 13 * 4 = 1052\n// Col-Major   = 1000 + (3 * 4 + 2) * 4 = 1000 + 14 * 4 = 1056\n\n// Worked Numerical 2 (1-based): short B[1..10][1..8], Base = 2000, w = 2\n// Rows = 10-1+1 = 10, Cols = 8-1+1 = 8.  Find address of B[4][6]:\n// Row-Major   = 2000 + ((4-1)*8 + (6-1)) * 2 = 2000 + 29*2 = 2058\n// Col-Major   = 2000 + ((6-1)*10 + (4-1)) * 2 = 2000 + 53*2 = 2106\n\n// Pointer equivalence for int A[3][4]:\n// A[i][j] == *(A[i] + j) == *(*(A + i) + j) == (&A[0][0])[i*4 + j]",
              "table": {
                "headers": [
                  "Declaration / Concept",
                  "Exact Meaning",
                  "sizeof (64-bit)",
                  "Key Exam Distinction"
                ],
                "rows": [
                  [
                    "int (*p)[4]",
                    "Pointer to an array of 4 ints",
                    "8 bytes (1 ptr)",
                    "p + 1 jumps 16 bytes (1 full row)"
                  ],
                  [
                    "int *p[4]",
                    "Array of 4 int* pointers",
                    "32 bytes (4 ptrs)",
                    "[] binds tighter than *; jagged rows OK"
                  ],
                  [
                    "Row-Major Formula",
                    "B + ((i-lr)*C + (j-lc)) * w",
                    "General",
                    "Used by C/C++, Java, Python"
                  ],
                  [
                    "Col-Major Formula",
                    "B + ((j-lc)*R + (i-lr)) * w",
                    "General",
                    "Used by Fortran, MATLAB, R"
                  ],
                  [
                    "void f(int a[][4])",
                    "Valid 2D array param",
                    "8B inside f()",
                    "Column size 4 is MANDATORY"
                  ]
                ]
              },
              "bullets": [
                "Count Rows & Cols Carefully: For arbitrary bounds `[lr..ur][lc..uc]`, always compute `R = ur - lr + 1` and `C = uc - lc + 1` (never forget the `+ 1`!).",
                "Row-Major Uses C, Col-Major Uses R: Memory shortcut — Row-Major multiplies `(i - lr)` by total COLUMNS `C`; Column-Major multiplies `(j - lc)` by total ROWS `R`.",
                "Subscript Precedence Rule: `[]` binds tighter than `*`, so `int *p[4]` parses as `int *(p[4])` (array of pointers), whereas parentheses force `int (*p)[4]` (pointer to array).",
                "Why Column Size Is Required: In `void f(int a[][4])`, the compiler can omit the row count `R`, but MUST know `C = 4` to compute row stride `i * 4 * sizeof(int)` for `a[i][j]`.",
                "Pointer-to-Row Stepping: For `int a[3][4]`, `a` has type `int (*)[4]` (NOT `int **`!). Assigning `int **pp = a;` is a type error!"
              ]
            },
            {
              "heading": "7. C-Strings: Null Terminator, char[] vs char* & Read-Only Memory",
              "intro": "C has no built-in string keyword — a C-string is simply a 1D `char` array ending with the null terminator byte `'\\0'` (ASCII value `0`, NOT the digit `'0'` whose ASCII is `48`!). Confusing `'A'` vs `\"A\"` or modifying a string literal causes instant exam errors and runtime crashes.",
              "code": "char s1[] = \"BANK\";           // stack array: {'B','A','N','K','\\0'} -> 5 bytes\nchar *s2  = \"BANK\";           // ptr to read-only literal in .rodata segment\n\ns1[0] = 'T';                  // OK -> s1 becomes \"TANK\"\n// s2[0] = 'T';               // SEGMENTATION FAULT! (string literal is RO)\n\nprintf(\"%zu %zu\\n\", sizeof(s1), strlen(s1));  // 5 4  (includes '\\0' vs excludes)\nprintf(\"%zu %zu\\n\", sizeof(s2), strlen(s2));  // 8 4  (64-bit ptr vs chars)\n\n// Missing '\\0' pitfall:\nchar bad[3] = {'B', 'B', '!'};  // NOT a valid C-string! strlen(bad) is UB!",
              "table": {
                "headers": [
                  "Comparison",
                  "char s[] = \"BANK\"",
                  "char *s = \"BANK\""
                ],
                "rows": [
                  [
                    "Memory Segment",
                    "Stack (local copy of literal)",
                    "Pointer on stack; literal in .rodata"
                  ],
                  [
                    "Mutable Characters?",
                    "Yes (s[0] = 'T' is safe)",
                    "No (modifying causes Segfault / UB)"
                  ],
                  [
                    "Can Reassign s = \"IT\"?",
                    "No (array name is non-modifiable)",
                    "Yes (re-points s to another literal)"
                  ],
                  [
                    "sizeof(s) on 64-bit",
                    "5 bytes (chars + '\\0')",
                    "8 bytes (size of char* pointer)"
                  ],
                  [
                    "strlen(s)",
                    "4 (counts chars before '\\0')",
                    "4 (counts chars before '\\0')"
                  ],
                  [
                    "Best Safe C++ Declaration",
                    "char s[] = \"BANK\";",
                    "const char *s = \"BANK\";"
                  ]
                ]
              },
              "bullets": [
                "Character vs String Literal: `'A'` is a single character (`sizeof('A')` = `4` in C, `1` in C++), while `\"A\"` is a string literal `{'A', '\\0'}` (`sizeof(\"A\")` = `2` in both C and C++).",
                "ASCII Null Trap: `'\\0'` has integer value `0`, `' '` (space) is `32`, `'0'` (digit zero) is `48`, `'A'` is `65`, and `'a'` is `97` (`'a' - 'A' = 32`).",
                "Scanf & Whitespace: `scanf(\"%s\", s)` stops at the first whitespace and has NO bounds check (risk of buffer overflow). Prefer `fgets(s, sizeof(s), stdin)` for multi-word lines.",
                "Always Reserve +1 Byte: A 10-character C-string requires a buffer of at least `11` bytes to store the mandatory trailing `'\\0'`."
              ]
            },
            {
              "heading": "8. Essential <string.h> & C++ std::string Functions + Pitfalls",
              "intro": "Every BD Govt IT paper tests standard `<string.h>` library semantics — especially `strcmp` sign rules, `memcpy` vs `memmove` overlap safety, `strncpy` missing null-terminator traps, and why `gets()` was completely removed in C11.",
              "table": {
                "headers": [
                  "Function",
                  "Purpose / Return Value",
                  "Time",
                  "Exam Trap / Pitfall"
                ],
                "rows": [
                  [
                    "strlen(s)",
                    "Length excluding '\\0' (size_t)",
                    "O(n)",
                    "Unsigned! strlen(a)-strlen(b) never < 0"
                  ],
                  [
                    "strcpy(dst, src)",
                    "Copies src + '\\0' into dst",
                    "O(n)",
                    "No bounds check -> buffer overflow risk"
                  ],
                  [
                    "strncpy(dst, src, n)",
                    "Copies at most n bytes",
                    "O(n)",
                    "Does NOT append '\\0' if len(src) >= n"
                  ],
                  [
                    "strcat(dst, src)",
                    "Appends src to end of dst",
                    "O(n+m)",
                    "dst must hold len(dst)+len(src)+1 bytes"
                  ],
                  [
                    "strcmp(s1, s2)",
                    "<0 if s1<s2, 0 if equal, >0 if s1>s2",
                    "O(min)",
                    "Returns 0 for EQUAL (if(!strcmp(a,b)))"
                  ],
                  [
                    "strchr(s, ch)",
                    "Ptr to first ch in s (or NULL)",
                    "O(n)",
                    "Searches including trailing '\\0'"
                  ],
                  [
                    "strstr(hay, ndl)",
                    "Ptr to first substring (or NULL)",
                    "O(nm)",
                    "Returns hay if ndl is \"\""
                  ],
                  [
                    "memcpy(d, s, n)",
                    "Fast raw copy of n bytes",
                    "O(n)",
                    "UB if source and dest regions OVERLAP"
                  ],
                  [
                    "memmove(d, s, n)",
                    "Safe raw copy of n bytes",
                    "O(n)",
                    "Handles OVERLAPPING buffers correctly"
                  ],
                  [
                    "memset(p, val, n)",
                    "Fills n BYTES with (unsigned char)val",
                    "O(n)",
                    "Use only for 0 or -1 on int arrays!"
                  ]
                ]
              },
              "bullets": [
                "strcmp Equality Trap: Beginners write `if (strcmp(a, b))` expecting true on match — WRONG! `strcmp` returns `0` (false) when strings match, so write `if (strcmp(a, b) == 0)`.",
                "Exact strcmp Difference: On ASCII mismatch, `strcmp(\"Bank\", \"Band\")` returns `'k' - 'd' = 107 - 100 = 7` (positive), because comparison uses unsigned char values.",
                "Why gets() Is Banned: `gets(buf)` never checks buffer size, enabling classic stack buffer overflow attacks; it was officially removed from the C11 standard — use `fgets()` instead.",
                "memset Integer Trap: `memset(arr, 1, sizeof(arr))` sets every BYTE to `0x01`, turning each 4-byte `int` into `0x01010101` (`16843009`), NOT `1`! Only `0` and `-1` (`0xFF`) work reliably.",
                "C++ std::string Advantage: Automatically manages heap memory, supports `==`, `+`, `.size()` in `O(1)`, `.substr()`, `.find()`, and `.c_str()` for C interoperability."
              ]
            },
            {
              "heading": "9. Dynamic Memory Allocation in C: malloc, calloc, realloc & free",
              "intro": "Stack arrays require compile-time (or scoped VLA) sizes and vanish when a function returns. Dynamic memory functions from `<stdlib.h>` allocate persistent blocks on the Heap at runtime — returning `NULL` if allocation fails. Always check for `NULL` and always call `free()` once done.",
              "code": "#include <stdlib.h>\nint *a = (int *)malloc(5 * sizeof(int));   // 20 bytes, GARBAGE values\nint *b = (int *)calloc(5, sizeof(int));    // 20 bytes, ALL ZERO-INITIALIZED\n\nif (a == NULL || b == NULL) return 1;      // always check allocation failure\n\n// Expand b from 5 ints to 10 ints safely (use temp ptr to prevent leak!):\nint *tmp = (int *)realloc(b, 10 * sizeof(int));\nif (tmp != NULL) b = tmp;                  // old bytes kept; new 5 are garbage\n\nfree(a); a = NULL;                         // nullify to prevent dangling ptr!\nfree(b); b = NULL;",
              "table": {
                "headers": [
                  "Function",
                  "Signature / Args",
                  "Initial Contents",
                  "Key Behavior / Exam Note"
                ],
                "rows": [
                  [
                    "malloc",
                    "void *malloc(size_t bytes)",
                    "Garbage (uninitialized)",
                    "1 arg (total bytes); faster than calloc"
                  ],
                  [
                    "calloc",
                    "void *calloc(size_t n, size_t sz)",
                    "All bits zero (0)",
                    "2 args (count, elem size); overflow-safe"
                  ],
                  [
                    "realloc",
                    "void *realloc(void *ptr, size_t new_b)",
                    "Old kept; extra garbage",
                    "May grow in-place OR move+copy+free old"
                  ],
                  [
                    "free",
                    "void free(void *ptr)",
                    "Releases heap block",
                    "Does NOT set ptr = NULL; free(NULL) safe"
                  ]
                ]
              },
              "bullets": [
                "Realloc Edge Cases: `realloc(NULL, n)` behaves identically to `malloc(n)`. Never write `p = realloc(p, n);` directly — if it returns `NULL`, you lose the original `p` (instant memory leak!).",
                "Zero-Byte Allocation: Calling `malloc(0)` is implementation-defined — it may return either `NULL` or a unique non-dereferenceable pointer safe to pass to `free()`.",
                "Free Does Not Nullify: After `free(p)`, `p` still holds the old heap address (now a dangling pointer). Setting `p = NULL;` right afterward prevents accidental reuse or double free.",
                "Heap vs Stack Speed: Stack allocation just moves the stack pointer (`O(1)`, automatic cleanup); Heap allocation searches a free-list allocator (slower, manual cleanup, much larger size)."
              ]
            },
            {
              "heading": "10. Dynamic Memory in C++: new, delete, new[] & delete[]",
              "intro": "C++ replaces raw byte-oriented `malloc`/`free` with type-safe operators `new` and `delete`. The single most tested exam fact: `new` allocates memory AND calls the constructor; `delete` calls the destructor AND frees memory. Never mix `malloc` with `delete` or `new[]` with plain `delete`!",
              "code": "// Single object & array allocation in C++:\nint *p = new int(42);          // allocates 1 int initialized to 42\nint *arr = new int[5]{1, 2};   // {1, 2, 0, 0, 0}\ndelete p;                      // matches new\ndelete[] arr;                  // MUST use delete[] to match new[]!\n\n// Dynamic 2D Matrix (R rows x C cols):\nint R = 3, C = 4;\nint **mat = new int*[R];\nfor (int i = 0; i < R; i++) mat[i] = new int[C]();\n// Clean up in REVERSE order:\nfor (int i = 0; i < R; i++) delete[] mat[i];\ndelete[] mat;",
              "table": {
                "headers": [
                  "Feature",
                  "malloc() / free() (C & C++)",
                  "new / delete (C++ Only)"
                ],
                "rows": [
                  [
                    "Kind",
                    "Standard library functions",
                    "Built-in language operators"
                  ],
                  [
                    "Header Required",
                    "<stdlib.h> / <cstdlib>",
                    "None needed"
                  ],
                  [
                    "Constructors / Destructors",
                    "NOT called (raw bytes only)",
                    "Called automatically!"
                  ],
                  [
                    "Size Specification",
                    "Manual (n * sizeof(T))",
                    "Auto-computed by compiler"
                  ],
                  [
                    "Return Type / Cast",
                    "void* (cast needed in C++)",
                    "Exact T* (type-safe, no cast)"
                  ],
                  [
                    "On Allocation Failure",
                    "Returns NULL",
                    "Throws std::bad_alloc exception"
                  ],
                  [
                    "Resize Support",
                    "Yes (realloc())",
                    "No built-in renew (use std::vector)"
                  ],
                  [
                    "Can Be Overloaded?",
                    "No",
                    "Yes (operator new / delete)"
                  ]
                ]
              },
              "bullets": [
                "Mismatched Deallocation: Pairing `new[]` with `delete` (instead of `delete[]`) causes Undefined Behavior and leaks/skips destructors on class arrays.",
                "Nothrow Variant: Writing `new(std::nothrow) int[n]` suppresses the `std::bad_alloc` exception and returns `nullptr` on failure (similar to `malloc`).",
                "Safe Delete on Null: Calling `delete nullptr;` or `delete[] nullptr;` is guaranteed safe and does nothing — just like `free(NULL)` in C.",
                "Prefer std::vector: In modern C++, `std::vector<int>` manages dynamic resizing, bounds-checked `.at()`, and automatic destructor cleanup with zero leak risk."
              ]
            },
            {
              "heading": "11. Pointer Bugs: Dangling, Wild, Null Dereference, Memory Leak & Double Free",
              "intro": "Pointers give C/C++ raw speed and direct hardware access — and create the five classic memory bugs tested in every BCS/Bank IT security and programming MCQ.",
              "code": "// Classic Dangling Pointer Bug: returning address of a local stack variable!\nint *badFunc(void) {\n    int local = 100;      // lives on badFunc's stack frame\n    return &local;        // BUG! stack frame is destroyed upon return!\n}\n// Fix: allocate on heap (malloc/new), pass an output buffer, or use static.\n\n// Modern C++ RAII Smart Pointers (<memory>):\n// std::unique_ptr<int> u = std::make_unique<int>(10); // exclusive owner\n// std::shared_ptr<int> s = std::make_shared<int>(20); // ref-counted shared\n// std::weak_ptr<int>   w = s;  // non-owning observer (breaks cycles!)",
              "table": {
                "headers": [
                  "Bug Name",
                  "Root Cause",
                  "Typical Symptom",
                  "Standard Fix"
                ],
                "rows": [
                  [
                    "Wild Pointer",
                    "Declared without initialization",
                    "Random corruption / crash",
                    "Init to NULL / nullptr"
                  ],
                  [
                    "Dangling Pointer",
                    "Points to freed/out-of-scope RAM",
                    "Stale data / use-after-free",
                    "Set p = NULL; never return &local"
                  ],
                  [
                    "NULL Dereference",
                    "Accessing *p when p == NULL",
                    "Segmentation Fault (SIGSEGV)",
                    "Check if (p != NULL) first"
                  ],
                  [
                    "Memory Leak",
                    "Heap lost without free/delete",
                    "RAM usage grows until OOM",
                    "Pair every alloc with free/delete"
                  ],
                  [
                    "Double Free",
                    "Calling free(p) twice on same ptr",
                    "Heap corruption / abort",
                    "Set p = NULL after first free"
                  ],
                  [
                    "Buffer Overflow",
                    "Writing past allocated array end",
                    "Stack smash / exploit CVE",
                    "Use fgets, snprintf, std::vector"
                  ]
                ]
              },
              "bullets": [
                "Use-After-Free Security Risk: Dereferencing a dangling pointer is a severe security vulnerability — attackers can overwrite the recycled heap slot with malicious payloads.",
                "Memory Leak Example: Writing `int *p = malloc(40); p = NULL;` without calling `free(p)` permanently orphans those 40 bytes until the process exits.",
                "RAII Principle: Resource Acquisition Is Initialization ties heap lifetime to a stack object's scope — when the smart pointer exits scope, its destructor frees memory automatically.",
                "Smart Pointer Comparison: `unique_ptr` has zero overhead (cannot be copied, only moved); `shared_ptr` uses an atomic reference count; `weak_ptr` prevents circular-reference leaks."
              ]
            },
            {
              "heading": "12. Structures (struct), Bit-Fields, Memory Alignment & Padding",
              "intro": "A `struct` groups heterogeneous fields under one name, laid out sequentially in memory. CPUs read aligned addresses fastest, so the compiler inserts invisible padding bytes between fields and at the tail — a huge favorite for DU CSE/BUET `sizeof(struct)` questions!",
              "code": "// Verified via Python ctypes (standard 32/64-bit alignment: char=1, int=4, double=8)\nstruct Bad  { char a; int b; char c; };\n// Layout: [a:0][pad:1-3][b:4-7][c:8][pad:9-11]  -> sizeof = 12 bytes!\n\nstruct Good { int b; char a; char c; };\n// Layout: [b:0-3][a:4][c:5][pad:6-7]           -> sizeof = 8 bytes! (33% saved)\n\nstruct DBad  { char c; double d; int i; };      // 1+7pad+8+4+4pad = 24 bytes\nstruct DGood { double d; int i; char c; };      // 8+4+1+3pad      = 16 bytes\n\n// Bit-field struct (packs flags inside 1 unsigned int unit = 4 bytes):\nstruct Flags { unsigned active:1; unsigned role:3; unsigned branch:10; };",
              "table": {
                "headers": [
                  "Struct Definition",
                  "Field Offsets (bytes)",
                  "Alignment",
                  "Verified sizeof"
                ],
                "rows": [
                  [
                    "struct { char a; int b; char c; }",
                    "a:0, b:4, c:8 (+3 tail)",
                    "4 bytes",
                    "12 bytes"
                  ],
                  [
                    "struct { int b; char a; char c; }",
                    "b:0, a:4, c:5 (+2 tail)",
                    "4 bytes",
                    "8 bytes"
                  ],
                  [
                    "#pragma pack(1) { char a; int b; char c; }",
                    "a:0, b:1, c:5 (no pad)",
                    "1 byte",
                    "6 bytes"
                  ],
                  [
                    "struct { char c; double d; int i; }",
                    "c:0, d:8, i:16 (+4 tail)",
                    "8 bytes",
                    "24 bytes"
                  ],
                  [
                    "struct { double d; int i; char c; }",
                    "d:0, i:8, c:12 (+3 tail)",
                    "8 bytes",
                    "16 bytes"
                  ],
                  [
                    "struct { uint:1; uint:3; uint:10; }",
                    "Packed in 14 bits",
                    "4 bytes",
                    "4 bytes"
                  ]
                ]
              },
              "bullets": [
                "Two Alignment Rules: Every member starts at an offset divisible by its own alignment (typically `sizeof(member)`). Total `sizeof(struct)` is padded up to a multiple of the LARGEST member alignment.",
                "Member Reordering Trick: Always declare struct members from LARGEST alignment to SMALLEST (`double` -> `int` -> `short` -> `char`) to minimize wasted padding bytes!",
                "Dot vs Arrow Operator: Use `s.x` for a struct variable, and `p->x` (equivalent to `(*p).x`) for a struct pointer. Note `.` and `->` have higher precedence than `*`.",
                "Self-Referential Struct: A struct cannot contain itself directly (`struct Node next;` is infinite size!), but it CAN contain a pointer to itself (`struct Node *next;`) — the basis of linked lists and trees.",
                "Bit-Field Restriction: You CANNOT take the address (`&f.active`) or create arrays of bit-fields because they do not start on byte boundaries. In C, empty structs are disallowed; in C++, `sizeof(empty) == 1`."
              ]
            },
            {
              "heading": "13. Unions, Nested Structs, Enums & Endianness (Little vs Big Endian)",
              "intro": "Unlike a `struct` where every member gets separate storage, all members of a `union` overlap at offset `0`. Unions make checking CPU Endianness (byte order) a classic 5-line BUET/BPSC exam question!",
              "code": "// Endianness Check using Union (verified for 0x01020304):\nunion Check {\n    unsigned int val;\n    unsigned char byte[4];\n} u;\nu.val = 0x01020304;\n\n// Little Endian (x86/x64, most ARM): LSB stored at LOWEST address\n// byte[0]=0x04, byte[1]=0x03, byte[2]=0x02, byte[3]=0x01  -> prints 4\n\n// Big Endian (Network byte order / TCP/IP): MSB stored at LOWEST address\n// byte[0]=0x01, byte[1]=0x02, byte[2]=0x03, byte[3]=0x04  -> prints 1\n\n// Union padding rule:\nunion U { int x; char buf[5]; }; // raw max=5, align=4 -> sizeof(U) = 8!\n\n// Enum auto-numbering:\nenum Status { OK, WARN = 5, ERR, CRIT = 2 }; // OK=0, WARN=5, ERR=6, CRIT=2",
              "table": {
                "headers": [
                  "Feature",
                  "struct",
                  "union"
                ],
                "rows": [
                  [
                    "Memory Allocation",
                    "Separate slot for every member",
                    "Single shared slot (all at offset 0)"
                  ],
                  [
                    "sizeof Rule",
                    "Sum of fields + alignment padding",
                    "Largest member padded to max align"
                  ],
                  [
                    "Active Members at Once",
                    "All members valid simultaneously",
                    "Only the last-written member is valid"
                  ],
                  [
                    "Primary Use Case",
                    "Records (Employee, Node, Date)",
                    "Memory saving, tagged variants, byte view"
                  ],
                  [
                    "Example { int i; char c[5]; }",
                    "4 + 5 + 3 tail = 12 bytes",
                    "max(4,5)=5 rounded to 4 = 8 bytes"
                  ]
                ]
              },
              "bullets": [
                "Little Endian vs Big Endian: Little Endian puts the Least Significant Byte first (`x86/x64` Intel/AMD CPUs); Big Endian puts the Most Significant Byte first (network protocols like TCP/IP — converted via `htonl`/`ntohl`).",
                "Union Alignment Trap: `union U { int x; char buf[5]; };` is NOT `5` bytes — its alignment is `4` (from `int`), so total size rounds up to `8` bytes!",
                "Nested Struct Access: Given `struct Emp { int id; struct Date dob; } e;`, access nested fields via `e.dob.year` (or `ep->dob.year` through pointer `ep`).",
                "Enum Rules: Unspecified `enum` enumerators start at `0` and increment by `1` from the previous constant. Duplicate integer values are legal; enumerators are compile-time `int` constants.",
                "typedef Shortcut: `typedef struct Node Node;` lets you write `Node *head;` instead of repeating `struct Node *head;` everywhere in C."
              ]
            },
            {
              "heading": "14. BD Govt IT Exam Output-Tracing Drill (10 Classic Pointer/Array/Struct Patterns)",
              "intro": "Every snippet below mirrors a real recurring pattern from Bangladesh Bank AD (ICT), Combined Bank IT, BPSC Assistant Programmer, and DU CSE/BUET exams. Cover the OUTPUT line and trace each step carefully on paper first!",
              "code": "// [Pattern 1] Pass-by-Reference (BB AD ICT 2025 style)\nint fun(int *p) { *p += 5; return *p * 2; }\nint x = 10; int r = fun(&x);\nprintf(\"%d %d\", x, r);\n// Trace: *p=10+5=15 modifies caller's x; returns 15*2=30.\n// OUTPUT: 15 30\n\n// [Pattern 2] Increment Precedence (separate statements — no UB!)\nint a[4] = {5, 10, 15, 20}, *p = a;\nint r1 = *p++, r2 = (*p)++, r3 = *++p, r4 = ++*p;\nprintf(\"%d %d %d %d\", r1, r2, r3, r4);\n// Trace: r1=5(p->a[1]); r2=10(a[1]=11); r3=15(p->a[2]); r4=16(a[2]=16).\n// OUTPUT: 5 10 15 16\n\n// [Pattern 3] Pointer Subtraction (Elements vs Bytes)\nint arr[6] = {0}; int *p3 = &arr[1], *q3 = &arr[5];\nprintf(\"%td %td\", q3 - p3, (char*)q3 - (char*)p3);\n// Trace: int* diff = 4 elements; char* diff = 4 * 4 = 16 bytes.\n// OUTPUT: 4 16\n\n// [Pattern 4] Commutative i[a] and &a + 1\nint a4[5] = {10, 20, 30, 40, 50};\nint *endp = (int *)(&a4 + 1);\nprintf(\"%d %d\", 2[a4], *(endp - 1));\n// Trace: 2[a4] == a4[2] = 30; &a4+1 jumps past a4[4], so *(endp-1) = 50.\n// OUTPUT: 30 50\n\n// [Pattern 5] 2D Address Numerical (double M[3][5], Base=4000, w=8)\n// Find M[2][1]:\n// Row-Major = 4000 + (2 * 5 + 1) * 8 = 4000 + 88 = 4088\n// Col-Major = 4000 + (1 * 3 + 2) * 8 = 4000 + 40 = 4040",
              "bullets": [
                "Pattern 6 (sizeof vs strlen + offset): `char s[] = \"BANKIT\"; printf(\"%zu %zu %s\", sizeof(s), strlen(s), s + 2);` -> `sizeof` includes `'\\0'` (`7`), `strlen` excludes it (`6`), `s + 2` starts at index 2 (`\"NKIT\"`). OUTPUT: `7 6 NKIT`.",
                "Pattern 7 (strcmp & memmove overlap): `strcmp(\"Bank\", \"Band\")` returns `'k' - 'd' = 7` (> 0). On `char b[] = \"ABCDEF\";`, `memmove(b + 2, b, 4);` safely shifts `\"ABCD\"` right even with overlap -> `\"ABABCD\"`. OUTPUT: `7 ABABCD`.",
                "Pattern 8 (Double Pointer Redirection): `int x=10, y=20, *p=&x, **pp=&p; **pp += 5; *pp = &y; **pp *= 2; printf(\"%d %d %d\", x, y, *p);` -> `x` becomes `15`, then `p` repoints to `y`, then `y` becomes `40`. OUTPUT: `15 40 40`.",
                "Pattern 9 (Struct Padding vs Union Size): `struct S { char c; int i; short s; };` has layout `c(0)+3pad+i(4..7)+s(8..9)+2pad = 12` bytes. `union U { int i; char c[5]; };` has `max(4,5)=5` padded to align `4` -> `8` bytes. OUTPUT: `12 8`.",
                "Pattern 10 (calloc & Safe Free): `int *p = calloc(4, sizeof(int)); p[0] = 7; printf(\"%d %d\", p[0], p[2]); free(p); p = NULL;` -> `calloc` zero-initializes all 4 ints, so `p[2]` is `0`. Setting `p = NULL` prevents a dangling pointer. OUTPUT: `7 0`."
              ]
            }
          ],
          "exam_traps": [
            "Pointer Declaration Trap: In `int* a, b;`, only `a` is a pointer — `b` is a plain `int`. Always write `int *a, *b;`.",
            "Pointer Size Trap: `sizeof(char*) == sizeof(int*) == sizeof(double*)` (`4` bytes on 32-bit, `8` bytes on 64-bit) — pointer size depends on CPU architecture, NOT pointed-to type.",
            "Pointer Arithmetic Trap: `q - p` returns the number of ELEMENTS, not bytes — divide raw byte difference by `sizeof(*p)`.",
            "Array Decay Exception: `sizeof(a)` returns full array bytes ONLY in the declaring scope; once passed to `void f(int a[10])`, it decays to `int *` and `sizeof(a)` returns pointer size!",
            "Read-Only String Trap: Modifying `char *s = \"BB\"; s[0] = 'X';` causes a Segmentation Fault (string literal sits in read-only `.rodata`), whereas `char s[] = \"BB\";` copies to writable stack memory.",
            "strcmp Zero Trap: `strcmp(a, b)` returns `0` when strings are EQUAL — never write `if (strcmp(a, b))` to test equality; write `if (strcmp(a, b) == 0)`.",
            "memset Non-Zero Trap: `memset(arr, 1, sizeof(arr))` fills each BYTE with `0x01`, producing `0x01010101` (`16843009`) per 4-byte `int`, NOT `1`!",
            "Mismatch Dealloc Trap: Always pair `malloc`/`calloc`/`realloc` with `free`, `new` with `delete`, and `new[]` with `delete[]` — mixing them is Undefined Behavior.",
            "Local Address Trap: Returning `&localVar` from a function creates a dangling pointer because its stack frame is popped on return; and `free(p)` never sets `p = NULL` automatically!"
          ],
          "quick_recap": [
            "Core Operators: `&` gets address, `*` dereferences; `*(&x) == x`; pointer size is fixed (`4B` 32-bit, `8B` 64-bit) regardless of target type.",
            "Precedence Map: `*p++` advances ptr (returns old `*p`), `(*p)++` increments value, `*++p` advances first, `++*p` increments value first.",
            "Const Rule (Right-to-Left): `const int *p` locks data; `int *const p` locks address; `const int *const p` locks both.",
            "Array Identities: `a[i] == *(a+i) == i[a]`; `a + 1` steps one element, `&a + 1` steps the ENTIRE array; `int (*p)[4]` = ptr to row vs `int *p[4]` = array of ptrs.",
            "2D Address Formulas: Row-Major = `B + ((i-lr)*C + (j-lc))*w` (C/C++); Col-Major = `B + ((j-lc)*R + (i-lr))*w` (Fortran/MATLAB).",
            "C-Strings: End with `'\\0'` (ASCII `0`); `'A'` is char (`4B` C / `1B` C++), `\"A\"` is `2B`; `memmove` handles overlap while `memcpy` does not.",
            "Heap Allocation: `malloc` = garbage (1 arg), `calloc` = zeroed (2 args), `realloc` = resize (use temp ptr!); C++ `new`/`delete` call constructors/destructors and throw `std::bad_alloc`.",
            "Memory Bugs: Wild (uninitialized), Dangling (freed/local), Leak (lost heap), Double Free (twice freed); prevent in C++ with RAII (`unique_ptr`, `shared_ptr`, `std::vector`).",
            "Struct, Union & Endianness: Align fields largest-to-smallest to cut padding; `union` shares offset `0` padded to max align; `0x01020304` starts with `0x04` (Little) or `0x01` (Big)."
          ]
        },
        {
          "id": "prog_functions_recursion",
          "number": 3,
          "subject_id": 1,
          "read_minutes": 35,
          "priority": "Tier 1 — Must-Master (BD Govt IT Core)",
          "title_en": "Functions, Recursion, Scope, Preprocessor & Code Output Tracing",
          "title_bn": "ফাংশন, রিকার্শন, স্কোপ ও কোড আউটপুট ট্রেসিং",
          "summary": "This high-yield chapter delivers exam-proof mastery over C/C++ functions, call-stack activation records, scoping and static lifetime traps, recursion trace trees, tail recursion, preprocessor macros, function pointers, C++ overloading/references, variadic arguments, and sequence-point undefined behavior. Because Bangladesh Bank AD (ICT), Combined Bank IT (AP/AME/SO-IT/Officer-IT), BPSC Assistant Programmer, and Power/Gas/BCC exams (DU CSE, BUET, MIST & BIBM patterns) routinely pack 5 to 8 MCQs and written output-tracing questions from these exact mechanics, mastering Chapter 3 turns trick questions into guaranteed full marks.",
          "intuition": {
            "title": "Simple Real-World Analogy: The Stacked Desk Trays & Stamp Machine",
            "text": "Think of a C/C++ program as a busy Bangladesh Bank branch office. Whenever a senior officer delegates a task to a function, they place a fresh desk tray (Stack Frame / Activation Record) ON TOP of their current tray holding only the task papers (parameters), scratchpad (local variables), and a sticky note saying which line to resume after finishing (return address). Recursion is simply the same officer calling a junior desk to solve a slightly smaller copy of the exact same file until it reaches the simplest one-page case (Base Case); trays pile up during the winding phase and get cleared strictly LIFO during the unwinding phase. A `static` local variable is like a permanent wall counter shared by every tray of that desk — it is initialized ONCE and never wiped when a tray is removed! Meanwhile, the `#define` Preprocessor is a blind rubber stamp machine: it stamps raw text onto the paper BEFORE anyone checks spelling, math grouping, or types — which is why forgetting parentheses around a stamp ruins the whole formula."
          },
          "sections": [
            {
              "heading": "1. Function Anatomy: Declaration, Prototype, Definition & Return Mechanics",
              "intro": "A function splits a large program into reusable, testable modules with a strict contract: its name, parameter types, and return type. BD Govt IT exams frequently test the subtle differences between a declaration/prototype and a definition, formal vs actual parameters, and C vs C++ empty parameter lists.",
              "code": "// 1. Function Prototype (Declaration) — ends with semicolon; NO body\nint add(int, int);               // parameter names optional in prototype\n// Note: Allocates NO code memory; only promises the compiler the signature.\n\n// 2. Function Definition — provides the actual executable body\nint add(int a, int b) {          // a, b are FORMAL parameters (copies)\n    return a + b;                // returns computed int value by copy\n}\n\nint main(void) {\n    int x = 10, y = 20;\n    int sum = add(x, y);         // x, y are ACTUAL arguments\n    printf(\"%d\", sum);           // prints 30\n    return 0;                    // 0 signals successful termination to OS\n}",
              "bullets": [
                "Declaration vs Definition: A prototype (`int f(int);`) informs the compiler of return type and parameter types so calls can be type-checked BEFORE the body appears; the definition provides the body and allocates machine code in the Text segment.",
                "Implicit int Trap (Legacy C89): Before C99, calling an undeclared function caused C89 to assume it returned `int`. C99, C11, C23, and ALL versions of C++ reject calling a function without a prior declaration/prototype.",
                "Empty Parameter List Trap: In C (prior to C23), `void f()` means an UNSPECIFIED number of parameters, whereas `void f(void)` strictly means ZERO parameters. In C++ (and C23), both `void f()` and `void f(void)` mean zero parameters.",
                "Formal vs Actual Parameters: Formal parameters live in the callee's signature (`int a, int b`), while actual arguments are the expressions passed at the call site (`add(x + 1, 20)`).",
                "Pass-by-Value Isolation: C supports ONLY pass-by-value natively — the callee receives independent COPIES of arguments. Modifying a parameter inside `swap(a, b)` does NOT change caller variables; to mutate caller data in C, pass a pointer (pass-by-address).",
                "Return Type Mechanics: A `void` function may use bare `return;` to exit early, never `return value;`. A non-`void` function MUST return a value on every reachable path (falling off the end in C++ is Undefined Behavior!).",
                "Returning Local Address Trap: Never return a pointer to a non-static local variable (`int x = 5; return &x;`). Once the function returns, its stack frame is popped, leaving a dangling pointer! Returning a `static` local or heap (`malloc`) pointer is valid.",
                "Single Return Value Rule: C/C++ functions return at most ONE value directly. To send back multiple values, use output pointer parameters (`void divmod(int a, int b, int *q, int *r)`), return a `struct`, or in C++ return a `std::pair`/`std::tuple`."
              ],
              "table": {
                "headers": [
                  "Concept",
                  "Prototype / Declaration",
                  "Function Definition",
                  "Exam Note"
                ],
                "rows": [
                  [
                    "Contains body { }?",
                    "No (ends with ;)",
                    "Yes (executable code)",
                    "Multiple identical prototypes allowed; only 1 definition"
                  ],
                  [
                    "Parameter names",
                    "Optional (types required)",
                    "Required (used in body)",
                    "int foo(int, double); is valid prototype"
                  ],
                  [
                    "Stage that checks mismatch",
                    "Compiler (arg count/type)",
                    "Linker (missing body)",
                    "Prototype without body gives undefined reference"
                  ],
                  [
                    "Default return (C89 vs C99+)",
                    "C89 assumed int; C99+ error",
                    "Explicit return type required",
                    "C++ always requires explicit return type"
                  ]
                ]
              }
            },
            {
              "heading": "2. The Call Stack & Activation Records (Stack Frames)",
              "intro": "Every time a function is invoked, the runtime allocates a fresh Activation Record (also called a Stack Frame) on the process Call Stack. On x86/x86-64 architectures, the Call Stack typically grows DOWNWARD from high memory addresses toward low memory addresses — straight toward the Heap.",
              "code": "Call Stack Growth When main() -> outer(5) -> inner(4) Executes:\n\n  HIGH MEMORY ADDRESS (e.g., 0x7FFF_F000)\n  +----------------------------------------+\n  |  Frame 1: main()                       |\n  |  - Local variables of main()           |\n  |  - Saved BP / Return Addr (to _start)  |\n  +----------------------------------------+\n  |  Frame 2: outer(int n = 5)             |\n  |  - Parameters: n = 5                   |\n  |  - Return Address -> inside main()     |\n  |  - Saved Frame Pointer (caller's BP)   |\n  |  - Local variables of outer()          |\n  +----------------------------------------+\n  |  Frame 3: inner(int k = 4)  <-- TOP    |\n  |  - Parameters: k = 4                   |\n  |  - Return Address -> inside outer()    |\n  |  - Saved Frame Pointer (outer's BP)    |\n  |  - Local variables / temp regs         |\n  +----------------------------------------+\n  |            |  Stack grows DOWN         |\n  |            v                           |\n  LOW MEMORY ADDRESS (Heap grows UP ^)\n\n  LIFO Order: inner() returns FIRST -> pops Frame 3 -> resumes outer().",
              "bullets": [
                "Stack Frame Contents: Each activation record stores (1) incoming arguments/parameters (or passed via CPU registers on x86-64 SysV ABI), (2) return address (next instruction PC in caller), (3) saved frame/base pointer (FP/BP/RBP), (4) local non-static variables, and (5) saved callee-saved registers / temporaries.",
                "LIFO Discipline: Because the most recently called function always returns first, the Call Stack strictly obeys Last-In, First-Out (LIFO). That is why recursion maps naturally onto an explicit Stack data structure.",
                "Recursion Space Complexity: Every active (not-yet-returned) recursive call consumes one stack frame of `O(1)` size (ignoring huge local arrays). Thus stack space equals `O(max recursion depth)` — NOT necessarily `O(total number of calls)`!",
                "Depth vs Total Calls Trap: For naive `fib(5)`, total calls = `15`, yet maximum stack depth is only `5` recursive frames (`fib(5)->fib(4)->fib(3)->fib(2)->fib(1)`), giving `O(n)` space despite `O(2^n)` time!",
                "Stack Overflow Cause: Missing base case (infinite recursion), excessively deep recursion (`n = 10^6` on a typical 1 MB to 8 MB default OS stack), or declaring a giant local array inside a function (`int a[10000000];`) crashes with Stack Overflow / Segmentation Fault.",
                "Stack vs Static Storage: Non-static local variables live inside the stack frame and vanish when the frame pops. `static` locals and globals live in Data/BSS segments, so they are NOT duplicated inside each recursive frame."
              ],
              "table": {
                "headers": [
                  "Stack Frame Component",
                  "Purpose",
                  "Who Sets It / Restores It"
                ],
                "rows": [
                  [
                    "Actual Arguments / Params",
                    "Passes input values to callee",
                    "Caller places in registers or pushes to stack"
                  ],
                  [
                    "Return Address (Saved PC/IP)",
                    "Marks exact line to resume in caller",
                    "CPU call instruction pushes; ret instruction pops"
                  ],
                  [
                    "Saved Frame Pointer (BP/FP)",
                    "Restores caller's frame anchor",
                    "Callee prologue saves; epilogue restores"
                  ],
                  [
                    "Local Variables (auto)",
                    "Stores function-private state",
                    "Callee subtracts from SP; freed on return"
                  ],
                  [
                    "Return Value",
                    "Sends result back to caller",
                    "Callee writes to register (e.g., EAX/RAX) or hidden ptr"
                  ]
                ]
              }
            },
            {
              "heading": "3. Scope, Shadowing, Block Visibility & Storage Retention in Functions",
              "intro": "Scope answers 'WHERE can this identifier be seen?' (a compile-time property), while Lifetime answers 'HOW LONG does its memory exist?' (a runtime property). Mixing these two up — or ignoring variable shadowing across global, file-static, parameter, and inner-block scopes — causes classic exam tracing mistakes.",
              "code": "#include <stdio.h>\n\nint x = 100;             // Global scope, external linkage, program lifetime\nstatic int secret = 7;   // File scope, INTERNAL linkage (this .c file only)\n\nvoid demo(void) {\n    static int s = 1;    // Block scope, PROGRAM lifetime; initialized ONCE!\n    int x = 20;          // Local x SHADOWS global x (100)\n    {\n        int x = 5;       // Inner block x SHADOWS local x (20)\n        s += x;          // Call 1: s = 1+5 = 6 | Call 2: s = 6+5 = 11\n        printf(\"%d \", x);\n    }\n    printf(\"%d %d | \", x, s); // sees local x (20), NOT inner x (5)!\n}\n\nint main(void) {\n    demo();              // prints: 5 20 6 |\n    demo();              // prints: 5 20 11 |\n    printf(\"%d\", x);     // prints: 100 (global x untouched!)\n    return 0;\n}\n// EXACT OUTPUT: 5 20 6 | 5 20 11 | 100",
              "bullets": [
                "Four Scope Kinds in C: Block scope (inside `{}` including function params), Function scope (ONLY `goto` labels!), Function-prototype scope (names inside prototype `int f(int a)`), and File scope (globals declared outside all functions).",
                "Lexical Shadowing Rule: When an inner scope declares a variable with the same name as an outer scope, the inner declaration hides (shadows) the outer one until the inner block closes. In C++, the unary scope-resolution operator `::x` accesses global `x` even when shadowed!",
                "Static Local Retention: A `static` local variable is initialized ONCE (before execution enters the block / at compile time in Data/BSS, defaulting to `0` if uninitialized) — NEVER re-initialized on subsequent calls — and keeps its value until program termination.",
                "Constant Initializer Rule in C: In C (unlike C++), a `static` local variable must be initialized with a compile-time constant expression (`static int s = x;` where `x` is non-const is a COMPILE ERROR in C, though legal in C++!).",
                "File-Static Meaning: Placing `static` on a global variable or function restricts its linkage to INTERNAL (visible only inside the current `.c` translation unit), preventing naming collisions across files.",
                "Uninitialized Default Values: Uninitialized globals and `static` variables (Data/BSS) are guaranteed zero-initialized (`0` / `NULL`). Uninitialized `auto` local variables on the Stack contain unpredictable GARBAGE values."
              ],
              "table": {
                "headers": [
                  "Declaration Place & Class",
                  "Scope (Visibility)",
                  "Lifetime",
                  "RAM Segment",
                  "Default Init"
                ],
                "rows": [
                  [
                    "Local auto (default)",
                    "Block ({ })",
                    "Until block/func exits",
                    "Stack",
                    "Garbage"
                  ],
                  [
                    "Local static",
                    "Block ({ })",
                    "Entire program",
                    "Data / BSS",
                    "0 / NULL"
                  ],
                  [
                    "Global (no static)",
                    "File (+ extern elsewhere)",
                    "Entire program",
                    "Data / BSS",
                    "0 / NULL"
                  ],
                  [
                    "Global static / static func",
                    "Current .c file only",
                    "Entire program",
                    "Data / BSS / Text",
                    "0 / NULL"
                  ],
                  [
                    "Local register",
                    "Block ({ })",
                    "Until block/func exits",
                    "CPU Reg or Stack",
                    "Garbage"
                  ]
                ]
              }
            },
            {
              "heading": "4. Recursion Fundamentals: Base Case, Recursive Step & Trace Trees",
              "intro": "Recursion solves a problem by reducing it to smaller identical subproblems until a trivial stopping condition is hit. Every valid recursive function has two mandatory parts: a Base Case (stops recursion) and a Recursive Step (strictly moves input closer to the base case). Questions frequently ask you to distinguish pre-order (winding) printing from post-order (unwinding) printing!",
              "code": "void printDownUp(int n) {\n    if (n == 0) return;          // Base Case (terminates recursion)\n    printf(\"%d \", n);            // WINDING phase (runs going DOWN the stack)\n    printDownUp(n - 1);          // Recursive Step (shrinks n -> n-1)\n    printf(\"%d \", n);            // UNWINDING phase (runs coming UP the stack)\n}\n\nCall Trace Tree for printDownUp(3) — Total calls = 4 (incl. base n=0):\n\n  printDownUp(3) --> prints 3  [push]\n      |\n      v\n  printDownUp(2) --> prints 2  [push]\n      |\n      v\n  printDownUp(1) --> prints 1  [push]\n      |\n      v\n  printDownUp(0) --> returns immediately (Base Case)\n      |\n  resumes (1)    --> prints 1  [pop]\n  resumes (2)    --> prints 2  [pop]\n  resumes (3)    --> prints 3  [pop]\n\n  EXACT OUTPUT: 3 2 1 1 2 3",
              "bullets": [
                "Winding vs Unwinding Phase: Statements BEFORE the recursive call execute during Winding (top-down, as frames are pushed: `3 2 1`). Statements AFTER the recursive call execute during Unwinding (bottom-up, as frames pop: `1 2 3`).",
                "Head vs Tail Placement: Placing `printf` before recursion gives descending order (`3 2 1`); placing it after recursion gives ascending order (`1 2 3`); placing it both before and after produces the symmetric mirror (`3 2 1 1 2 3`).",
                "Direct vs Indirect Recursion: Direct recursion occurs when `f()` calls `f()` directly. Indirect (mutual) recursion occurs in a cycle such as `A()` calling `B()` and `B()` calling `A()` (requires a forward prototype for `B`!).",
                "Linear vs Binary/Tree Recursion: Linear recursion makes at most ONE recursive call per activation (e.g., `fact(n)`, `gcd(a,b)`). Binary/Tree recursion makes TWO or more calls per activation (e.g., `fib(n)`, Tower of Hanoi, tree traversals).",
                "Nested Recursion: A recursive call whose ARGUMENT is itself a recursive call, e.g., McCarthy 91 or Ackermann's function `A(m-1, A(m, n-1))` — grows extraordinarily fast (`A(1, 2) = 4`, `A(2, 2) = 7`).",
                "Missing Base Case Penalty: If the base case is omitted or unreachable (e.g., calling `fact(-1)` when base case checks only `n == 0`), the call stack grows endlessly until a runtime Stack Overflow crash."
              ],
              "table": {
                "headers": [
                  "Recursion Type",
                  "Calls per Frame",
                  "Classic Example",
                  "Typical Time / Stack"
                ],
                "rows": [
                  [
                    "Linear (Single)",
                    "1",
                    "fact(n), decToBin(n), gcd(a,b)",
                    "O(n) or O(log n) time & stack"
                  ],
                  [
                    "Tail Recursion",
                    "1 (very last op)",
                    "gcd(a,b), tailFact(n, acc)",
                    "O(n) or O(log n) time; O(1) w/ TCO"
                  ],
                  [
                    "Head Recursion",
                    "1 (very first op)",
                    "decToBin(n), reverse print",
                    "Work done during unwinding"
                  ],
                  [
                    "Binary / Tree",
                    "2 or more",
                    "naive fib(n), Tower of Hanoi",
                    "O(2^n) time; O(n) stack depth"
                  ],
                  [
                    "Indirect (Mutual)",
                    "Cycle A -> B -> A",
                    "isEven(n) <-> isOdd(n)",
                    "O(n) time & stack"
                  ],
                  [
                    "Nested",
                    "Arg is recursive",
                    "Ackermann(m, n), McCarthy 91",
                    "Non-primitive recursive growth"
                  ]
                ]
              }
            },
            {
              "heading": "5. Classic Exam Recursions: Factorial, Fibonacci, GCD, Power & Decimal-to-Binary",
              "intro": "Five textbook recursive functions dominate Bangladesh Bank AD ICT, BPSC AP, and DU/BUET written and MCQ papers. Memorize not just their output, but also their exact recurrence relation, TOTAL call count, leaf count, and Big-O time/space complexity!",
              "code": "// 1. Factorial: fact(5) = 120 | Total calls = n + 1 = 6 (n=5,4,3,2,1,0)\nint fact(int n) {\n    if (n == 0) return 1;\n    return n * fact(n - 1);\n}\n\n// 2. Naive Fibonacci: fib(5) = 5 | Total calls = 2*fib(6) - 1 = 15\nint fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}\n\n// 3. Euclid's GCD: gcd(48, 18) = 6 | 4 calls: (48,18)->(18,12)->(12,6)->(6,0)\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n\n// 4. Binary Exponentiation: power(2, 10) = 1024 | 5 calls: n = 10,5,2,1,0\nlong long power(long long x, int n) {\n    if (n == 0) return 1;\n    long long half = power(x, n / 2);\n    return (n % 2 == 0) ? (half * half) : (x * half * half);\n}\n\n// 5. Decimal to Binary: decToBin(13) -> prints 1101 | 5 calls (incl. n=0)\nvoid decToBin(int n) {\n    if (n == 0) return;\n    decToBin(n / 2);\n    printf(\"%d\", n % 2);        // post-order prints MSB first!\n}",
              "bullets": [
                "Fibonacci Call Count Formula: For naive `fib(n)` with base `n <= 1`, EXACT total calls = `2 * fib(n + 1) - 1` and exact base-case leaf calls = `fib(n + 1)`. Check `n = 5`: `fib(5) = 5`, `fib(6) = 8`, total calls = `2*8 - 1 = 15` (5 calls to `fib(1)` + 3 calls to `fib(0)` + 7 internal calls)!",
                "Fibonacci Complexity: Naive recursion takes `O(2^n)` (tight bound `O(1.618^n)` — golden ratio!) time due to overlapping subproblems, while stack space is only `O(n)`. Memoization/DP slashes time to `O(n)`.",
                "Euclid GCD Speed: Trace `gcd(48, 18)` -> `gcd(18, 12)` -> `gcd(12, 6)` -> `gcd(6, 0)` -> returns `6` (4 calls, 3 modulo ops). Even if `a < b`, the first call swaps them automatically (`gcd(18, 48)` -> `gcd(48, 18)`). Time is `O(log min(a, b))`!",
                "Fast Power vs Naive Power: Naive `x * power(x, n - 1)` takes `O(n)` calls. Binary exponentiation halves `n` every step (`n/2`), taking only `O(log n)` calls — `power(2, 10)` runs `10 -> 5 -> 2 -> 1 -> 0` (5 calls) returning `1 -> 2 -> 4 -> 32 -> 1024`. Trap: calling `power(x, n/2) * power(x, n/2)` twice ruins it back to `O(n)`!",
                "Decimal-to-Binary Trace: For `decToBin(13)`: winding pushes frames `13, 6, 3, 1, 0`; unwinding prints `1%2=1`, `3%2=1`, `6%2=0`, `13%2=1` -> `1101` (MSB first!). Edge case: `decToBin(0)` prints nothing unless handled before calling.",
                "Tower of Hanoi Formula: Moving `n` disks requires exactly `2^n - 1` moves (`n = 3` -> `7` moves, `n = 4` -> `15` moves). Recurrence: `T(n) = 2*T(n - 1) + 1`, time `O(2^n)`, stack space `O(n)`.",
                "Sum of Digits Shortcut: `sumDigits(n) = (n == 0) ? 0 : (n % 10) + sumDigits(n / 10)` -> `sumDigits(4729) = 22` in `O(log10 n)` calls."
              ],
              "table": {
                "headers": [
                  "Algorithm (Input)",
                  "Result",
                  "Total Calls",
                  "Time Complexity",
                  "Stack Space"
                ],
                "rows": [
                  [
                    "fact(5) [base n==0]",
                    "120",
                    "6",
                    "O(n)",
                    "O(n)"
                  ],
                  [
                    "fib(4) [naive, n<=1]",
                    "3",
                    "9",
                    "O(2^n) / Theta(phi^n)",
                    "O(n)"
                  ],
                  [
                    "fib(5) [naive, n<=1]",
                    "5",
                    "15",
                    "O(2^n) / Theta(phi^n)",
                    "O(n)"
                  ],
                  [
                    "fib(6) [naive, n<=1]",
                    "8",
                    "25",
                    "O(2^n) / Theta(phi^n)",
                    "O(n)"
                  ],
                  [
                    "gcd(48, 18) [Euclid]",
                    "6",
                    "4",
                    "O(log min(a, b))",
                    "O(log min(a, b))"
                  ],
                  [
                    "power(2, 10) [binary]",
                    "1024",
                    "5",
                    "O(log n)",
                    "O(log n)"
                  ],
                  [
                    "decToBin(13) [base n==0]",
                    "1101",
                    "5",
                    "O(log n)",
                    "O(log n)"
                  ],
                  [
                    "Hanoi(3) [moves]",
                    "7 moves",
                    "7 moves (15 calls w/ n=0)",
                    "O(2^n)",
                    "O(n)"
                  ]
                ]
              }
            },
            {
              "heading": "6. Tail Recursion, Recursion vs Iteration & Stack-Space Optimization",
              "intro": "A function is Tail Recursive ONLY when the recursive call is literally the VERY LAST action before returning — with NO pending multiplication, addition, or printing left to execute after it returns. Compilers can convert tail recursion into a simple loop via Tail Call Optimization (TCO), shrinking stack space from `O(n)` to `O(1)`!",
              "code": "// NON-TAIL recursive factorial: multiplication 'n * ...' waits on stack!\nint factNonTail(int n) {\n    if (n == 0) return 1;\n    return n * factNonTail(n - 1);   // NOT tail: '* n' runs AFTER return!\n}\n\n// TAIL recursive factorial: accumulator 'acc' carries partial result forward\nint factTail(int n, int acc) {\n    if (n == 0) return acc;\n    return factTail(n - 1, n * acc); // PURE tail call: nothing waits after!\n}\n// Call: factTail(5, 1) -> (4, 5) -> (3, 20) -> (2, 60) -> (1, 120) -> (0, 120)\n\n// What GCC -O2 generates conceptually (O(1) stack!):\nint factIter(int n) {\n    int acc = 1;\n    while (n > 0) { acc *= n; n--; }\n    return acc;\n}",
              "bullets": [
                "Spot the Non-Tail Trap: `return n * f(n - 1);`, `return 1 + f(n - 1);`, and `return f(n - 1) + f(n - 2);` are ALL NON-tail recursive because work remains after the recursive call returns!",
                "Tail Call Optimization (TCO): When compiling with optimizations (`gcc -O2`), the compiler reuses the CURRENT stack frame instead of pushing a new one (turning the tail call into a jump), cutting auxiliary space to `O(1)` and eliminating Stack Overflow risk.",
                "Language Guarantee Note: C/C++ compilers MAY perform TCO as an optimization (not strictly mandated by the standard), whereas Scheme/functional languages mandate it. Python intentionally does NOT perform TCO.",
                "Can Every Recursion Be Iterative: Yes! Any recursive algorithm can be rewritten iteratively using loops and (for tree/branching problems like DFS or Quicksort) an explicit programmer-managed stack on the Heap.",
                "When Recursion Wins: Trees (inorder/preorder/postorder), graphs (DFS), Divide & Conquer (Merge Sort, Quick Sort), Backtracking (N-Queens, Sudoku), and parser grammars are drastically cleaner and less error-prone recursively."
              ],
              "table": {
                "headers": [
                  "Dimension",
                  "Recursion",
                  "Iteration (Loop)"
                ],
                "rows": [
                  [
                    "Termination condition",
                    "Base case (if omitted -> Stack Overflow)",
                    "Loop condition (if always true -> infinite loop)"
                  ],
                  [
                    "Memory / Stack overhead",
                    "O(depth) stack frames (O(1) only w/ TCO)",
                    "O(1) constant auxiliary space"
                  ],
                  [
                    "Execution speed",
                    "Slower (call/return frame overhead)",
                    "Faster (simple branch/jump instruction)"
                  ],
                  [
                    "Code readability",
                    "Very high for trees, graphs, backtracking",
                    "Very high for linear scans & DP tables"
                  ],
                  [
                    "Crash failure mode",
                    "Stack Overflow (Segmentation Fault)",
                    "Hangs forever (CPU timeout / TLE)"
                  ],
                  [
                    "Data structure used",
                    "Implicit Call Stack (OS-managed)",
                    "No stack (unless explicitly allocated)"
                  ]
                ]
              }
            },
            {
              "heading": "7. Static Local Variables Inside Recursive Functions (High-Yield BUET/DU Trap!)",
              "intro": "If you remember only ONE exam trick from this entire chapter, remember this: a `static` local variable inside a recursive function has ONLY ONE shared memory location in Data/BSS across ALL recursive frames — it is NOT copied onto each stack frame like `n`! During winding it mutates in place; during unwinding every frame reads its FINAL mutated value.",
              "code": "// [TRAP A] Classic DU CSE / BUET / GATE Question: Added AFTER recursive call\nint fun(int n) {\n    static int x = 0;            // ONE shared box across ALL frames!\n    if (n > 0) {\n        x++;\n        return fun(n - 1) + x;   // 'x' is read during UNWINDING (final x = 5!)\n    }\n    return 0;\n}\n// 1st call fun(5):\n//   Winding: x becomes 1 -> 2 -> 3 -> 4 -> 5; base fun(0) returns 0.\n//   Unwinding: EVERY frame adds current x = 5!\n//   Result: 0 + 5 + 5 + 5 + 5 + 5 = 25   (NOT 1+2+3+4+5 = 15!)\n// 2nd call fun(5) in same run:\n//   x starts at 5, increments to 10 -> returns 10 + 10 + 10 + 10 + 10 = 50!\n\n// [TRAP B] Print BEFORE and AFTER recursive call\nvoid trace(int n) {\n    static int c = 0;\n    if (n <= 0) return;\n    c++;\n    printf(\"%d \", c);            // Winding: 1 2 3\n    trace(n - 1);\n    printf(\"%d \", c);            // Unwinding: 3 3 3\n}\n// trace(3) OUTPUT: 1 2 3 3 3 3\n\n// [TRAP C] Static counter modifying parameter BEFORE recursing\nint f(int n) {\n    static int i = 1;\n    if (n >= 5) return n;\n    n = n + i;\n    i++;\n    return f(n);\n}\n// f(1): (n=1,i=1)->n=2,i=2 -> (n=2,i=2)->n=4,i=3 -> (n=4,i=3)->n=7,i=4 -> returns 7!",
              "bullets": [
                "Why Trap A Returns 25: Because `fun(n - 1) + x` cannot add `x` until `fun(n - 1)` returns, by the time unwinding begins `x` has already reached `5` in its single shared static slot. Thus all 5 waiting frames read `5`, giving `5 * 5 = 25`!",
                "If x Were Automatic (Non-Static): Changing `static int x = 0;` to `int x = 0;` gives each frame its own fresh `x = 1`, so `fun(5)` would return `1+1+1+1+1 = 5`. Compare static (`25`) vs global (`25`) vs local auto (`5`)!",
                "Second-Call Persistence Trap: Calling `fun(5)` twice inside `main()` does NOT print `25 25`. Because `static int x` is NOT reset to `0`, the second call increments `x` from `5` to `10` and returns `50`!",
                "Trap C Mental Rule: When the static variable is updated and consumed BEFORE the recursive call (as in `n = n + i; i++; return f(n);`), trace step-by-step forward as a simple table of `(n, i)` pairs — here `(1,1) -> (2,2) -> (4,3) -> (7,4)` -> returns `7`."
              ],
              "table": {
                "headers": [
                  "Variable Kind in fun(5)",
                  "1st Call Return",
                  "2nd Call Return",
                  "Memory Location"
                ],
                "rows": [
                  [
                    "static int x = 0; (shared)",
                    "25",
                    "50",
                    "BSS/Data (1 copy total)"
                  ],
                  [
                    "global int x = 0; (shared)",
                    "25",
                    "50",
                    "BSS/Data (1 copy total)"
                  ],
                  [
                    "local int x = 0; (auto)",
                    "5",
                    "5",
                    "Stack (5 separate copies)"
                  ]
                ]
              }
            },
            {
              "heading": "8. C Preprocessor Directives & #define Macro Pitfalls",
              "intro": "The C Preprocessor (`gcc -E`) runs BEFORE compilation and performs pure textual substitution on lines starting with `#` (no trailing semicolon!). Almost every BD Govt IT C exam includes at least one `#define` macro expansion trap — solving them accurately is easy if you ALWAYS expand text literally without adding imaginary parentheses.",
              "code": "#include <stdio.h>              // System header dirs first\n#include \"my_utils.h\"           // Current project dir first, then system dirs\n\n// [Pitfall 1] Missing parentheses around parameter\n#define SQ(x) x*x\n// SQ(2+3)  -->  2+3*2+3  =  2 + 6 + 3  =  11   (NOT 25!)\n\n#define CUBE(x) x*x*x\n// CUBE(1+2) --> 1+2*1+2*1+2 = 1 + 2 + 2 + 2 = 7 (NOT 27!)\n\n// [Pitfall 2] Missing OUTER parentheses around whole macro body\n#define SQ_HALF(x) (x)*(x)\n// 100 / SQ_HALF(5) --> 100 / (5)*(5) = 20 * 5 = 100   (NOT 4!)\n\n// [SAFE arithmetic macro] Parenthesize BOTH every param AND whole body\n#define SQ_SAFE(x) ((x)*(x))\n// SQ_SAFE(2+3)      --> ((2+3)*(2+3)) = 25\n// 100 / SQ_SAFE(5)  --> 100 / ((5)*(5)) = 4\n\n// [Pitfall 3] Double Evaluation side-effect trap\n#define MAX(a, b) ((a) > (b) ? (a) : (b))\nint x = 3, y = 5;\nint m = MAX(x++, y++);\n// Expands to: ((x++) > (y++) ? (x++) : (y++))\n// Cond: 3 > 5 (FALSE); now x=4, y=6.\n// False branch evaluates y++ -> returns 6; now y=7!\n// Result: m = 6, x = 4, y = 7   (y incremented TWICE!)\n\n// [Pitfall 4] Multi-statement macro & do { ... } while (0) idiom\n#define SWAP_INT(a, b) do { int _t = (a); (a) = (b); (b) = _t; } while (0)\n\n// [Special operators] Stringizing (#) and Token Pasting (##)\n#define STR(s) #s               // STR(BB_IT) -> \"BB_IT\"\n#define CAT(a, b) a##b          // CAT(var, 1) -> var1",
              "bullets": [
                "No Semicolon Trap: Writing `#define MAX 100;` substitutes `100;` everywhere — causing syntax errors inside `int a[MAX];` (`int a[100;];`) or `if (x < MAX)`!",
                "String Literal Rule: Macros are NOT expanded inside quoted strings (`\"SQ(5)\"` stays literal `\"SQ(5)\"`). Use the stringizing operator `#` if you need macro text converted to a string literal.",
                "Multi-Statement Safe Guard: Wrapping multi-statement macros inside `do { ... } while (0)` (NO trailing semicolon!) makes `if (cond) SWAP_INT(x, y); else ...` safe — otherwise a plain `{ ... };` breaks the `else` attachment!",
                "Include Guards: Prevent double-inclusion compile errors using either standard `#ifndef HEADER_H` / `#define HEADER_H` / `#endif` or the widely supported `#pragma once`.",
                "Conditional Compilation: `#if`, `#ifdef`, `#ifndef`, `#elif`, `#else`, `#endif`, and `#undef` control which code reaches the compiler (e.g., `#ifdef DEBUG` logging or OS-specific branches).",
                "Predefined Standard Macros: Know `__FILE__` (source filename string), `__LINE__` (current line int), `__DATE__`, `__TIME__`, `__func__` (C99 function name identifier), and `__STDC__` (1 for standard C)."
              ],
              "table": {
                "headers": [
                  "Directive / Operator",
                  "Purpose",
                  "Classic Exam Trap"
                ],
                "rows": [
                  [
                    "#include <h> vs \"h\"",
                    "Inserts header contents",
                    "< > searches system dirs; \" \" searches local dir first"
                  ],
                  [
                    "#define NAME val",
                    "Object-like text macro",
                    "Trailing semicolon breaks array sizes & conditions"
                  ],
                  [
                    "#define F(x) ((x)*(x))",
                    "Function-like macro",
                    "Omit outer or inner parens -> wrong precedence!"
                  ],
                  [
                    "#undef NAME",
                    "Cancels previous macro",
                    "Allows redefining NAME safely later in file"
                  ],
                  [
                    "#x (Stringizing)",
                    "Turns arg token into string",
                    "Works only inside function-like macros"
                  ],
                  [
                    "a##b (Token Pasting)",
                    "Concatenates two tokens",
                    "Builds identifiers like var1, func_int"
                  ],
                  [
                    "#pragma once / #ifndef",
                    "Header include guard",
                    "Prevents duplicate struct/typedef errors"
                  ]
                ]
              }
            },
            {
              "heading": "9. Macro vs Inline Function vs Normal Function (Comparison Table)",
              "intro": "A favorite BIBM/BPSC/Bank IT theory question asks you to compare `#define` macros, `inline` functions, and regular functions across compilation phase, type checking, side effects, debugging, and speed. Memorize this table cold!",
              "table": {
                "headers": [
                  "Feature",
                  "#define Macro",
                  "inline Function",
                  "Normal Function"
                ],
                "rows": [
                  [
                    "Processed / Resolved By",
                    "Preprocessor (before compile)",
                    "Compiler (optimization hint)",
                    "Compiler + Linker"
                  ],
                  [
                    "Type Checking",
                    "None (blind text paste)",
                    "Full strict type checking",
                    "Full strict type checking"
                  ],
                  [
                    "Argument Evaluation",
                    "Textual; may eval 2+ times",
                    "Evaluated strictly ONCE",
                    "Evaluated strictly ONCE"
                  ],
                  [
                    "Side-Effect Safety (x++)",
                    "Unsafe (MAX(x++, y++) bug)",
                    "Safe (standard call semantics)",
                    "Safe (standard call semantics)"
                  ],
                  [
                    "Runtime Call Overhead",
                    "Zero (expanded inline)",
                    "Usually zero (if inlined)",
                    "Stack frame push/pop cost"
                  ],
                  [
                    "Code Size Impact",
                    "Increases (code bloat)",
                    "May increase if large/hot",
                    "Smallest (1 copy in Text)"
                  ],
                  [
                    "Debugging & Stack Trace",
                    "Hard (gone after -E stage)",
                    "Easier (symbol preserved)",
                    "Easiest (clean breakpoints)"
                  ],
                  [
                    "Recursion Allowed?",
                    "No (macro cannot self-expand)",
                    "Allowed (compiler skips inline)",
                    "Yes (standard recursion)"
                  ],
                  [
                    "Addressable (Func Ptr)?",
                    "No (has no address in Text)",
                    "Yes (compiler emits body)",
                    "Yes (stored in Text segment)"
                  ]
                ]
              },
              "bullets": [
                "Inline Is Only a Hint: The `inline` keyword (C99 / C++) politely REQUESTS the compiler to substitute the function body at call sites; the compiler may IGNORE it for recursive functions, large bodies, or virtual calls.",
                "Modern C++ Best Practice: Prefer `constexpr` / `const` constants over `#define PI 3.14`, and `inline` / template functions over `#define MAX(a, b)` — you get zero runtime overhead WITH full type safety and zero double-evaluation bugs!",
                "Linkage Difference (C99 vs C++): In C++, an `inline` function may be defined in a header included by many `.cpp` files without One-Definition-Rule (ODR) linker errors. In C, `inline` works differently (`static inline` is typically used in C headers)."
              ]
            },
            {
              "heading": "10. Function Pointers, Callbacks & qsort/Dispatcher Patterns",
              "intro": "Every compiled function resides at an address in the Text (Code) segment — so a pointer can store a function's entry address and invoke it dynamically! Exams LOVE testing the operator-precedence difference between `int (*fp)(int, int)` and `int *fp(int, int)`, plus jump-table dispatchers and `qsort()` comparators.",
              "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint add(int a, int b) { return a + b; }\nint sub(int a, int b) { return a - b; }\nint mul(int a, int b) { return a * b; }\n\n// Comparator callback for C library qsort (ascending order)\nint cmpAsc(const void *p, const void *q) {\n    int a = *(const int *)p;\n    int b = *(const int *)q;\n    return (a > b) - (a < b);    // overflow-safe! (avoids a - b int overflow)\n}\n\nint main(void) {\n    // 1. Single function pointer (parentheses around *fp are MANDATORY!)\n    int (*fp)(int, int) = add;   // '&add' and 'add' both work\n    printf(\"%d %d\\n\", fp(6, 4), (*fp)(6, 4));  // prints: 10 10\n\n    // 2. Array of function pointers (dispatch / jump table)\n    int (*ops[3])(int, int) = {add, sub, mul};\n    printf(\"%d %d %d\\n\", ops[0](10, 4), ops[1](10, 4), ops[2](10, 4));\n    // prints: 14 6 40\n\n    // 3. Callback passed to qsort\n    int arr[] = {30, 5, 20, 10};\n    qsort(arr, 4, sizeof(int), cmpAsc);\n    // arr is now: {5, 10, 20, 30}\n    return 0;\n}",
              "bullets": [
                "Critical Declaration Precedence: `()` binds tighter than `*`! So `int (*fp)(int, int);` is a POINTER to a function returning `int`, whereas `int *fp(int, int);` declares a FUNCTION returning an `int*` pointer!",
                "Readable typedef Idiom: `typedef int (*BinOp)(int, int);` lets you write clean declarations like `BinOp ops[3] = {add, sub, mul};` and accept callbacks as `int compute(int x, int y, BinOp op)`.",
                "Calling Convention: Both `fp(6, 4)` and `(*fp)(6, 4)` are completely valid and identical in C/C++; likewise both `fp = add;` and `fp = &add;` decay identically to the function's entry address.",
                "No Pointer Arithmetic: Unlike data pointers, you cannot do `fp++`, `fp + 1`, or `sizeof(*fp)` on a function pointer — functions do not form contiguous indexable arrays in memory.",
                "qsort Overflow Trap: Textbook comparators write `return *(int*)p - *(int*)q;`, which can OVERFLOW signed `int` for extreme values like `INT_MAX - (-1)`! Writing `(a > b) - (a < b)` returns `-1`, `0`, or `+1` safely.",
                "What Is a Callback: A callback is a function pointer passed as an argument to another function (like `qsort`, `bsearch`, OS signal handlers, or GUI event hooks) so the receiver can invoke your custom logic later."
              ],
              "table": {
                "headers": [
                  "Declaration Syntax",
                  "Exact Meaning (Right-Left Rule)"
                ],
                "rows": [
                  [
                    "int (*fp)(int, int);",
                    "Pointer to a function taking (int, int) and returning int"
                  ],
                  [
                    "int *fp(int, int);",
                    "Function taking (int, int) and returning pointer to int"
                  ],
                  [
                    "int (*ops[3])(int, int);",
                    "Array of 3 pointers to functions (int, int) -> int"
                  ],
                  [
                    "void (*signal(int, void (*)(int)))(int);",
                    "Function returning a void(*)(int) pointer (classic C!)"
                  ],
                  [
                    "void *(*pf)(void *);",
                    "Pointer to function taking void* and returning void* (pthread)"
                  ]
                ]
              }
            },
            {
              "heading": "11. C++ Function Features: Default Arguments, Overloading & Pass-by-Reference",
              "intro": "C++ upgrades C functions with compile-time polymorphism (overloading via name mangling), trailing default arguments, true pass-by-reference, `constexpr` compile-time evaluation, and inline anonymous lambdas. Note carefully which features exist ONLY in C++ and fail to compile in pure C!",
              "code": "#include <iostream>\nusing namespace std;\n\n// 1. Default arguments — MUST be trailing (right-to-left)!\nint total(int a, int b = 5, int c = 2) { return a + b + c; }\n// Valid:   total(10) -> 17 | total(10, 20) -> 32 | total(10, 20, 30) -> 60\n// INVALID: int bad(int a = 1, int b);  // COMPILE ERROR!\n\n// 2. Function Overloading — differs by parameter count, types, or order\nint area(int s)           { return s * s; }   // 1 int\nint area(int l, int w)    { return l * w; }   // 2 ints\n// INVALID overload: double area(int s);      // return type alone NOT allowed!\n\n// 3. Pass-by-Reference (modifies caller variable directly, no pointer syntax)\nvoid swapRef(int &x, int &y) {\n    int t = x; x = y; y = t;\n}\n\n// 4. constexpr (evaluates at compile time when given constant args)\nconstexpr int sq(int n) { return n * n; }\nint fixedArr[sq(4)];                          // size = 16 known at compile time!\n\n// 5. C++11 Lambda expression (anonymous inline function)\nauto addLambda = [](int a, int b) -> int { return a + b; };\n// addLambda(3, 7) -> 10",
              "bullets": [
                "Trailing Default Args Rule: Default parameter values MUST be supplied strictly from RIGHT to LEFT with NO gaps. Putting defaults in both prototype AND definition causes a compile error — put them ONLY in the declaration/prototype!",
                "Overloading Resolution Rules: Two functions can share a name if they differ in parameter COUNT, TYPES, or ORDER (or `const` qualifier on member/ref/ptr params). Differing by RETURN TYPE ALONE is a compile-time error!",
                "Name Mangling (Decorated Names): C++ achieves overloading by encoding parameter types into internal linker symbol names (e.g., `_Z4areai` vs `_Z4areaii`). Use `extern \"C\"` when calling C libraries from C++ to disable mangling.",
                "Ambiguity Trap with Defaults & Casts: Defining both `void f(int x)` and `void f(int x, int y = 0)` compiles, but calling `f(5)` causes an AMBIGUOUS call error! Similarly, calling `void g(float)` vs `void g(double)` with `g(3)` is ambiguous.",
                "Pass-by-Const-Reference: For large objects (`std::string`, `std::vector`), pass `const std::string &s` — zero copy overhead AND guaranteed not to mutate the caller's argument, unlike pass-by-value.",
                "Lambda Capture Clause: In `[capture](params){ body }`, `[]` captures nothing, `[=]` captures locals by value, `[&]` captures locals by reference, and `[x, &y]` mixes both (note C++ lambdas are actually compiler-generated functor objects)."
              ],
              "table": {
                "headers": [
                  "Feature",
                  "Pure C (C99/C11)",
                  "C++ (C++11/17/20)"
                ],
                "rows": [
                  [
                    "Function overloading",
                    "Not supported",
                    "Supported (via name mangling)"
                  ],
                  [
                    "Default arguments",
                    "Not supported",
                    "Supported (right-to-left only)"
                  ],
                  [
                    "Pass-by-reference (int &r)",
                    "Not supported (use ptr)",
                    "Supported natively"
                  ],
                  [
                    "constexpr functions",
                    "Not supported",
                    "Supported (compile-time eval)"
                  ],
                  [
                    "Lambda expressions [](){}",
                    "Not supported",
                    "Supported (since C++11)"
                  ],
                  [
                    "Overload by return type alone",
                    "N/A",
                    "Compile error in C++ too!"
                  ]
                ]
              }
            },
            {
              "heading": "12. Variadic Functions, Command-Line Arguments (argc/argv) & main() Rules",
              "intro": "Programs communicate with the OS shell through `main(int argc, char *argv[])` and accept variable numbers of arguments via `<stdarg.h>` (the engine behind `printf` and `scanf`). Check these exact rules — exams love asking what `argc`, `argv[0]`, and `argv[argc]` hold!",
              "code": "#include <stdio.h>\n#include <stdarg.h>\n#include <stdlib.h>\n\n// Variadic function: must have at least ONE named parameter before '...'\nint sumAll(int count, ...) {\n    va_list args;\n    va_start(args, count);            // initialize cursor right after 'count'\n    int total = 0;\n    for (int i = 0; i < count; i++) {\n        total += va_arg(args, int);   // fetch next arg as int\n    }\n    va_end(args);                     // required cleanup before returning!\n    return total;\n}\n\n// Command invocation:  ./app 48 18\n// argc = 3 | argv[0] = \"./app\" | argv[1] = \"48\" | argv[2] = \"18\" | argv[3] = NULL\nint main(int argc, char *argv[]) {\n    printf(\"Count=%d Prog=%s Sum=%d\\n\", argc, argv[0], sumAll(3, 10, 20, 30));\n    if (argc == 3) {\n        printf(\"Args sum = %d\\n\", atoi(argv[1]) + atoi(argv[2])); // 48+18 = 66\n    }\n    return 0;                         // same exit status as exit(0)\n}",
              "bullets": [
                "argc & argv Guarantee: `argc` is always `>= 1` on hosted systems because `argv[0]` holds the program invocation name (or empty string if unavailable). Every `argv[i]` is a null-terminated `char*` string — numeric args must be converted using `atoi()` / `strtol()`.",
                "Sentinel Guarantee: The C/C++ standard strictly guarantees `argv[argc] == NULL` (null pointer sentinel), so `for (int i = 0; argv[i] != NULL; i++)` is valid.",
                "Signature Rules for main(): Standard hosted signatures are `int main(void)` and `int main(int argc, char *argv[])` (where `argv` decays to a pointer-to-pointer to `char`). `void main()` is NON-STANDARD (rejected by strict ISO C/C++ compilers, though old Turbo C accepted it!).",
                "Implicit Return 0 from main(): Since C99 and C++, reaching the closing `}` of `main()` without a `return` statement implicitly behaves like `return 0;` (does NOT apply to other non-`void` functions!).",
                "return 0 vs exit(0): Inside `main()`, both terminate normally, flush stdio buffers, and call `atexit()` handlers. Inside a helper function, `return` only exits that function whereas `exit(0)` terminates the ENTIRE process immediately (and in C++, `exit()` does NOT destroy local stack objects' destructors!).",
                "Variadic Macro Rules: `<stdarg.h>` provides `va_list`, `va_start(ap, last_named)`, `va_arg(ap, type)`, and `va_end(ap)`. Default argument promotions apply to `...` arguments: `char`/`short` promote to `int`, and `float` promotes to `double` — so calling `va_arg(ap, float)` is Undefined Behavior!"
              ],
              "table": {
                "headers": [
                  "Shell Command",
                  "argc",
                  "argv[0]",
                  "argv[1] / argv[2]",
                  "argv[argc]"
                ],
                "rows": [
                  [
                    "./calc",
                    "1",
                    "\"./calc\"",
                    "argv[1] is NULL",
                    "NULL"
                  ],
                  [
                    "./calc 48 18",
                    "3",
                    "\"./calc\"",
                    "\"48\" / \"18\"",
                    "NULL"
                  ],
                  [
                    "./calc \"BB ICT\" 2026",
                    "3",
                    "\"./calc\"",
                    "\"BB ICT\" / \"2026\"",
                    "NULL"
                  ]
                ]
              }
            },
            {
              "heading": "13. Evaluation Order, Sequence Points & Undefined Behavior in Function Calls",
              "intro": "One of the biggest traps in Bangladesh IT exams comes from Turbo C / old textbook claims that `printf(\"%d %d\", i++, ++i)` has a 'fixed right-to-left output'. In reality, ISO C/C++ does NOT specify the order in which function arguments are evaluated — and modifying a variable twice without a sequence point between them is straight-up Undefined Behavior (UB)!",
              "code": "int i = 5;\n\n// [UB] Unsequenced modifications inside one function call!\nprintf(\"%d %d\", i++, ++i);   // UNDEFINED BEHAVIOR (NOT guaranteed '6 6' or '5 7'!)\n                             // GCC, Clang, MSVC, Turbo C can all print different outputs!\n\n// [UNSPECIFIED] Distinct side effects (different vars) in one call:\nint a = 1;\nint f(void) { a += 10; return a; }\nint g(void) { a *= 2;  return a; }\nprintf(\"%d %d\", f(), g());   // UNSPECIFIED order: f() then g() -> '11 22'\n                             //                 OR g() then f() -> '12 2'\n\n// [WELL-DEFINED] Explicit sequence point via separate statements:\nint p = i++;                 // p = 5, i = 6 (semicolon is a sequence point)\nint q = ++i;                 // i = 7, q = 7\nprintf(\"%d %d\", p, q);       // GUARANTEED OUTPUT: 5 7",
              "bullets": [
                "Why Turbo C Myth Persists: Old 16-bit `cdecl` compilers happened to push function arguments right-to-left onto the stack, leading students to assume `printf` always evaluates right-to-left. In ISO C/C++, argument evaluation order is UNSPECIFIED (even though the compiler guarantees a sequence point right BEFORE entering the callee body).",
                "Standard Sequence Points (C99): There IS a sequence point at: `;` (end of full expression), `&&`, `||`, `?:` (after condition), `,` (comma operator, NOT function argument commas!), and right before a function call enters (after all arguments are evaluated).",
                "Comma Operator vs Arg Comma: `(a = 1, a + 2)` uses the comma OPERATOR (left-to-right, sequenced -> guaranteed `3`). `f(a++, a)` uses argument SEPARATOR commas (NOT sequenced -> UB!).",
                "Three Behavior Classes: Unspecified means multiple valid choices without documentation required (e.g., `f() + g()` order). Implementation-Defined means the compiler picks ONE choice and documents it (e.g., `sizeof(int)` = 4, right-shift of negative int). Undefined Behavior (UB) means ANYTHING can happen — wrong output, crash, or optimizer deleting code!",
                "Safe Exam Strategy: If an MCQ asks for the output of `printf(\"%d %d\", i++, ++i)` and 'Undefined Behavior / Compiler dependent' is an option, ALWAYS choose that option! Only if all options are numbers should you recognize the examiner's legacy right-to-left cdecl assumption."
              ],
              "table": {
                "headers": [
                  "Behavior Category",
                  "Standard Guarantee",
                  "Classic Example"
                ],
                "rows": [
                  [
                    "Unspecified Behavior",
                    "Valid choices; need not be documented",
                    "Order of f() and g() in f() + g() or printf(f(), g())"
                  ],
                  [
                    "Implementation-Defined",
                    "Single documented choice per compiler/CPU",
                    "sizeof(long), signed char range, >> on negative int"
                  ],
                  [
                    "Undefined Behavior (UB)",
                    "NO guarantee; crash / garbage / nasal demons",
                    "printf(i++, ++i), a[i] = i++, div by 0, NULL deref"
                  ],
                  [
                    "Well-Defined Behavior",
                    "Identical result across ALL ISO compilers",
                    "p = i++; q = ++i; or (x && ++y) short-circuit"
                  ]
                ]
              }
            },
            {
              "heading": "14. BD Govt IT Exam Output-Tracing Drill (10 Classic Function/Recursion/Macro Patterns)",
              "intro": "Every single snippet below is programmatically verified and modeled directly after recurring Bangladesh Bank AD (ICT), Combined Bank IT, BPSC Assistant Programmer, and BUET/DU CSE exam questions. Hide the OUTPUT comments, trace each frame or macro expansion on paper first, and verify!",
              "code": "// [Pattern 1] Static Local Variable Across 3 Separate Calls\nint counter(void) { static int s = 0; s += 3; return s; }\n// int a = counter(), b = counter(), c = counter();\n// Trace: s persists in Data/BSS -> 0+3=3, 3+3=6, 6+3=9.\n// OUTPUT (a, b, c): 3 6 9\n\n// [Pattern 2] Winding + Unwinding Recursion Trace\nvoid printDownUp(int n) {\n    if (n == 0) return;\n    printf(\"%d \", n); printDownUp(n - 1); printf(\"%d \", n);\n}\n// printDownUp(3): winding prints 3 2 1; unwinding prints 1 2 3.\n// OUTPUT: 3 2 1 1 2 3\n\n// [Pattern 3] Static Local Inside Recursion (BUET/DU Classic!)\nint fun(int n) {\n    static int x = 0;\n    if (n > 0) { x++; return fun(n - 1) + x; }\n    return 0;\n}\n// 1st call fun(5): x climbs to 5, unwinding adds 5 five times = 25.\n// 2nd call fun(5): x climbs 5->10, unwinding adds 10 five times = 50.\n// OUTPUT: 25 (1st call), 50 (2nd call)\n\n// [Pattern 4] Recursive Decimal to Binary\nvoid decToBin(int n) {\n    if (n == 0) return;\n    decToBin(n / 2); printf(\"%d\", n % 2);\n}\n// decToBin(13): frames 13->6->3->1->0; unwinds 1%2=1, 3%2=1, 6%2=0, 13%2=1.\n// OUTPUT: 1101\n\n// [Pattern 5] Naive Fibonacci Value & Exact Total Call Count\nint fib(int n) { return (n <= 1) ? n : fib(n - 1) + fib(n - 2); }\n// fib(5) = 5; total calls = 2 * fib(6) - 1 = 2 * 8 - 1 = 15 (8 leaf + 7 internal).\n// OUTPUT: value = 5, total calls = 15",
              "bullets": [
                "Pattern 6 (CUBE macro trap): `#define CUBE(x) x*x*x` called as `CUBE(1+2)` expands literally to `1+2*1+2*1+2 = 1 + 2 + 2 + 2`. OUTPUT: `7` (NOT `27`!).",
                "Pattern 7 (MAX double increment): `#define MAX(a,b) ((a)>(b)?(a):(b))` with `int x=3, y=5; int m = MAX(x++, y++);` -> condition evaluates `3 > 5` (FALSE, leaving `x=4, y=6`); false branch runs `y++` (returns `6`, leaving `y=7`). OUTPUT: `m=6 x=4 y=7`.",
                "Pattern 8 (variable shadowing): Global `x=100`, function local `x=20`, inner block `x=5` -> prints inner `5`, exits block to print local `20`, returns to `main()` and prints global `100`. OUTPUT: `5 20 100`.",
                "Pattern 9 (function pointer dispatch): `int (*ops[3])(int,int) = {add, sub, mul};` calling `ops[0](10,4), ops[1](10,4), ops[2](10,4)` invokes `add`, `sub`, `mul` dynamically. OUTPUT: `14 6 40`.",
                "Pattern 10 (argc/argv & Euclid GCD): Running `./app 48 18` gives `argc = 3`, `argv[0] = \"./app\"`, `argv[3] = NULL`, and `gcd(atoi(argv[1]), atoi(argv[2]))` traces `(48,18) -> (18,12) -> (12,6) -> (6,0)` in `4` calls. OUTPUT: `argc=3 gcd=6`."
              ]
            }
          ],
          "exam_traps": [
            "Static Inside Recursion Trap: A `static` local variable is NOT copied per stack frame — during unwinding, every waiting frame reads its FINAL mutated value (`fun(5)` returns `25`, and a second `fun(5)` call returns `50`!).",
            "Missing Macro Parentheses: `#define SQ(x) x*x` turns `SQ(2+3)` into `11` and `#define CUBE(x) x*x*x` turns `CUBE(1+2)` into `7`; omitting outer parens turns `100 / SQ_HALF(5)` into `100 / (5)*(5) = 100` instead of `4`.",
            "Macro Double Evaluation: `MAX(x++, y++)` increments the winning operand TWICE (`x=3, y=5` gives `m=6, x=4, y=7`). Never pass `++` or function calls into macros.",
            "Function Pointer Precedence: `int (*fp)(int, int);` is a pointer to a function, whereas `int *fp(int, int);` is a function returning an `int*` pointer because `()` binds tighter than `*`.",
            "Returning Local Variable Address: Returning `&localVar` produces a dangling pointer because its stack frame is popped on return; only return addresses of `static`, global, caller-owned, or heap memory.",
            "Fibonacci Call Count Confusion: For naive `fib(5)` (`n <= 1` base), the return value is `5`, max stack depth is `5` recursive frames (`O(n)` space), yet TOTAL calls = `2*fib(6) - 1 = 15` (`O(2^n)` time).",
            "C++ Overloading Return-Type Myth: Functions CANNOT be overloaded by return type alone (`int f(int)` and `double f(int)` is a compile error); default args must also be strictly trailing right-to-left.",
            "Printf Unsequenced UB Myth: `printf(\"%d %d\", i++, ++i)` is Undefined Behavior in ISO C/C++ — function argument evaluation order is UNSPECIFIED, never rely on old Turbo C right-to-left myths.",
            "Empty Parameter List & main(): In C (pre-C23), `void f()` accepts unspecified args while `void f(void)` means zero args; `void main()` is non-standard (always use `int main(...)`), and `argv[argc]` is guaranteed `NULL`."
          ],
          "quick_recap": [
            "Pass-by-Value Default: C copies arguments into the callee's frame; use pointers (`*`) in C or references (`&`) in C++ to mutate caller variables.",
            "Stack Frame Lifecycle: Each call pushes Params, Return Addr, Saved FP, and Locals (LIFO); stack space is `O(max depth)`, not `O(total calls)`.",
            "Scope vs Lifetime: Scope is compile-time visibility; `static` locals have block scope, program lifetime, Data/BSS storage, and once-only init (default `0`).",
            "Winding vs Unwinding: Code before the recursive call runs top-down (winding); code after runs bottom-up (unwinding) — `printDownUp(3)` -> `3 2 1 1 2 3`.",
            "Key Recursion Numbers: `fib(5) = 5` (`15` calls = `2*fib(6)-1`); `gcd(48,18) = 6` (`4` calls); `power(2,10) = 1024` (`5` calls); `decToBin(13)` -> `1101`.",
            "Tail Recursion Rule: Recursive call must be the absolute last op (no pending `*`, `+`, or print) for Tail Call Optimization to drop stack space to `O(1)`.",
            "Safe Macro Recipe: Wrap every parameter AND the whole body `((x)*(x))`; wrap multi-statement macros in `do { ... } while (0)` with no trailing semicolon.",
            "C++ Extras Only: Overloading (name mangling), trailing default args, pass-by-reference, `constexpr`, and lambdas exist in C++, NOT pure C.",
            "CLI & UB Rules: `argc >= 1`, `argv[0]` is program name, `argv[argc] == NULL`; avoid `printf(i++, ++i)` — unsequenced modifications are Undefined Behavior."
          ]
        },
        {
          "id": "prog_oop_concepts",
          "number": 4,
          "subject_id": 1,
          "read_minutes": 9,
          "priority": "Tier 1 — Must-Master",
          "title_en": "OOP Pillars: Classes, Inheritance, Polymorphism & Abstraction",
          "title_bn": "অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং (OOP)",
          "summary": "Master the 4 pillars of OOP, compile-time vs run-time polymorphism (vtable/vptr), constructor/destructor lifecycle, abstract classes vs interfaces, and SOLID design principles.",
          "intuition": {
            "title": "Simple Real-World Analogy: A Bank Account System",
            "text": "All 4 OOP pillars come alive inside a single Bank Account! (1) Encapsulation: Your `balance` is locked inside a `private` vault — outside code cannot set `balance = -9999` directly; it must go through validated `deposit()` and `withdraw()` methods. (2) Abstraction: At an ATM, you only press 'Withdraw Cash' — the complex database locks and NPSB/core-banking checks stay hidden. (3) Inheritance: `SavingsAccount` and `CurrentAccount` reuse common fields (`accountNo`, `balance`) from a parent `Account` class. (4) Polymorphism: Calling `calculateInterest()` on any `Account` automatically applies the Savings rate for savings accounts and the FDR rate for fixed deposits!"
          },
          "sections": [
            {
              "heading": "1. The 4 OOP Pillars & Access Specifiers",
              "table": {
                "headers": [
                  "Access Specifier",
                  "Same Class",
                  "Derived (Child) Class",
                  "Outside Code (main)"
                ],
                "rows": [
                  [
                    "public",
                    "Yes",
                    "Yes",
                    "Yes"
                  ],
                  [
                    "protected",
                    "Yes",
                    "Yes",
                    "No"
                  ],
                  [
                    "private (default in C++ class)",
                    "Yes",
                    "No (except friend!)",
                    "No"
                  ]
                ]
              },
              "bullets": [
                "Encapsulation vs Abstraction: Encapsulation is the implementation mechanism (bundling data + methods and hiding state using `private`). Abstraction is the design level (exposing ONLY essential operations via abstract classes/interfaces while hiding internal complexity).",
                "C++ `class` vs `struct`: There is ONLY ONE technical difference — default member and inheritance access in `class` is `private`, whereas in `struct` it is `public`!",
                "`friend` Functions & Classes: A C++ `friend` function is NOT a member of the class, yet is granted access to its `private` and `protected` members. Friendship is neither inherited nor mutual."
              ]
            },
            {
              "heading": "2. Compile-Time vs Run-Time Polymorphism (vtable & vptr)",
              "table": {
                "headers": [
                  "Feature",
                  "Compile-Time (Static / Early Binding)",
                  "Run-Time (Dynamic / Late Binding)"
                ],
                "rows": [
                  [
                    "Mechanism",
                    "Function Overloading, Operator Overloading, Templates",
                    "Function Overriding with `virtual` keyword"
                  ],
                  [
                    "When Resolved",
                    "At Compile Time",
                    "At Run Time via `vtable` & `vptr`"
                  ],
                  [
                    "Signature Rule",
                    "Same name, DIFFERENT parameter list (return type alone cannot overload)",
                    "EXACT same name and parameters in Base & Derived"
                  ],
                  [
                    "Overhead",
                    "None (fastest)",
                    "1 hidden `vptr` per object + 1 `vtable` lookup per call"
                  ]
                ]
              },
              "code": "// Classic C++ Exam Output Trace: Base *ptr = new Derived()\n#include <iostream>\nusing namespace std;\n\nclass Base {\npublic:\n    Base()              { cout << \"Base ctor\\n\"; }\n    void show()         { cout << \"Base show\\n\"; }      // Non-virtual (Static)\n    virtual void draw() { cout << \"Base draw\\n\"; }      // Virtual (Dynamic)\n    virtual ~Base()     { cout << \"Base dtor\\n\"; }      // Virtual destructor!\n};\nclass Derived : public Base {\npublic:\n    Derived()            { cout << \"Derived ctor\\n\"; }\n    void show()          { cout << \"Derived show\\n\"; }\n    void draw() override { cout << \"Derived draw\\n\"; }\n    ~Derived()           { cout << \"Derived dtor\\n\"; }\n};\nint main() {\n    Base *ptr = new Derived();\n    ptr->show();   // Non-virtual -> binds by POINTER type (Base)    => \"Base show\"\n    ptr->draw();   // Virtual     -> binds by OBJECT type (Derived)  => \"Derived draw\"\n    delete ptr;    // Virtual dtor -> Derived dtor runs FIRST, then Base dtor!\n}\n// EXACT OUTPUT:\n// Base ctor\n// Derived ctor\n// Base show\n// Derived draw\n// Derived dtor\n// Base dtor"
            },
            {
              "heading": "3. Constructors, Destructors, Shallow/Deep Copy & Diamond Problem",
              "bullets": [
                "Inheritance Lifecycle Order: Constructors run TOP-DOWN (`Base ctor → Derived ctor`), while Destructors run BOTTOM-UP (`Derived dtor → Base dtor`) — reverse order, like putting on a shirt then a jacket, and taking off the jacket first!",
                "Why Virtual Destructor Matters: If `~Base()` is NOT `virtual`, executing `delete ptr;` (where `Base *ptr = new Derived()`) calls ONLY `~Base()` and SKIPS `~Derived()`, leaking any resources held by `Derived`!",
                "Shallow Copy vs Deep Copy: The default Copy Constructor does a Shallow Copy (copies pointer addresses, so two objects share the same Heap block → double-free crash!). Write a custom Copy Constructor (`MyClass(const MyClass &obj)`) for a Deep Copy that allocates independent Heap memory.",
                "The Diamond Problem: When `B` and `C` both inherit from `A`, and `D` inherits from both `B` and `C`, `D` receives TWO ambiguous copies of `A`. C++ fixes this with Virtual Inheritance (`class B : virtual public A`, `class C : virtual public A`), giving `D` a single shared `A`. Java avoids it by disallowing multiple class inheritance and using Interfaces."
              ]
            },
            {
              "heading": "4. Abstract Class vs Interface (Must-Know Comparison)",
              "table": {
                "headers": [
                  "Feature",
                  "Abstract Class",
                  "Interface (Java / C#; Pure Abstract in C++)"
                ],
                "rows": [
                  [
                    "Methods",
                    "Can mix abstract (`= 0`) and concrete methods",
                    "Abstract by default (Java 8+ adds `default`/`static`)"
                  ],
                  [
                    "Fields & Constructors",
                    "Can have mutable fields and constructors",
                    "Only `public static final` constants; NO constructors"
                  ],
                  [
                    "Multiple Inheritance",
                    "A class extends only ONE abstract class (Java)",
                    "A class can `implement` MULTIPLE interfaces"
                  ],
                  [
                    "Instantiation",
                    "Cannot be instantiated (`new` is compile error)",
                    "Cannot be instantiated directly"
                  ],
                  [
                    "Design Intent",
                    "\"IS-A\" with shared base code (`Savings IS-A Account`)",
                    "\"CAN-DO\" capability contract (`Card CAN-DO Refundable`)"
                  ]
                ]
              }
            },
            {
              "heading": "5. SOLID Design Principles in 5 One-Liners",
              "bullets": [
                "S — Single Responsibility Principle (SRP): Every class should have only ONE job and one reason to change (e.g., separate `InterestCalculator` from `StatementPrinter`).",
                "O — Open/Closed Principle (OCP): Software should be OPEN for extension (adding new subclasses), but CLOSED for modifying existing tested code.",
                "L — Liskov Substitution Principle (LSP): Any subclass object must work safely wherever its parent class is expected without breaking behavior.",
                "I — Interface Segregation Principle (ISP): Prefer several small, focused interfaces over one bloated interface so classes aren't forced to implement unused methods.",
                "D — Dependency Inversion Principle (DIP): High-level business modules should depend on abstractions (interfaces), NOT directly on low-level concrete classes."
              ]
            }
          ],
          "exam_traps": [
            "Functions that differ ONLY in return type (`int f(int)` vs `double f(int)`) CANNOT be overloaded — parameters must differ in count, type, or order!",
            "In C++, a pure virtual function is declared as `virtual void area() = 0;`. Any class with at least one pure virtual function is an Abstract Class and CANNOT be instantiated.",
            "Constructors CANNOT be `virtual` (the object's `vptr` is not yet initialized!), and `static` member functions cannot be `virtual` (they belong to the class and have no `this` pointer).",
            "Operators that CANNOT be overloaded in C++: `.` (dot), `.*`, `::` (scope resolution), `?:` (ternary), and `sizeof`."
          ],
          "quick_recap": [
            "4 OOP Pillars: Encapsulation (protect state), Abstraction (hide complexity), Inheritance (reuse), Polymorphism (one interface, many behaviors).",
            "Non-virtual method = resolved by pointer type at compile time; `virtual` method = resolved by real object type at runtime via `vtable`/`vptr`.",
            "Order in inheritance: `Base Ctor → Derived Ctor → Derived Dtor → Base Dtor`; always declare base destructor `virtual`.",
            "Diamond problem → `virtual` inheritance in C++; Interfaces in Java. SOLID = SRP, OCP, LSP, ISP, DIP."
          ]
        },
        {
          "id": "prog_java_python_stl",
          "number": 5,
          "subject_id": 1,
          "read_minutes": 9,
          "priority": "High Importance",
          "title_en": "Java, Python, C++ STL, Exceptions & Generics",
          "title_bn": "Java, Python, C++ STL, এক্সেপশন ও জেনেরিক্স",
          "summary": "Score fast marks on Java JVM & String Pool rules, Python mutability & slicing traps, C++ STL Big-O complexities, Generics, and Exception Handling.",
          "intuition": {
            "title": "Simple Real-World Analogy: Universal Power Adapter (JVM) & Pro Toolbox (STL)",
            "text": "How can one compiled Java `.class` file run on Windows, Linux, and macOS without recompiling? Because Java compiles source code into universal Bytecode, and the JVM works like a country-specific power adapter translating Bytecode to the local CPU! Meanwhile, C++ STL is a ready-made engineering toolbox: instead of coding a balanced tree or hash table from scratch, you grab `std::map` (`O(log n)` sorted) or `std::unordered_map` (`O(1)` average lookup) off the shelf."
          },
          "sections": [
            {
              "heading": "1. Java Architecture (JDK vs JRE vs JVM), String Pool & final/finally/finalize",
              "code": "+----------------------------------------------------------+\n|  JDK (Java Development Kit)                              |\n|    = JRE + Dev Tools (javac compiler, debugger, javadoc) |\n|  +----------------------------------------------------+  |\n|  |  JRE (Java Runtime Environment)                    |  |\n|  |    = JVM + Core Class Libraries (java.lang, util)  |  |\n|  |  +----------------------------------------------+  |  |\n|  |  |  JVM (Java Virtual Machine)                  |  |  |\n|  |  |  Executes Bytecode (.class) + Garbage Collect|  |  |\n|  |  +----------------------------------------------+  |  |\n|  +----------------------------------------------------+  |\n+----------------------------------------------------------+\nFlow: App.java --(javac)--> App.class (Bytecode) --(JVM/JIT)--> Native Machine Code",
              "bullets": [
                "Java String Pool & Immutability: Java `String` objects are IMMUTABLE. Literals like `String a = \"BB\"; String b = \"BB\";` share the exact same object in the String Constant Pool, so `a == b` is `true`!",
                "`==` vs `.equals()` Trap: `String c = new String(\"BB\");` forces a brand-new Heap object. Thus `a == c` is `false` (compares memory references), while `a.equals(c)` is `true` (compares text characters)! For mutable strings, use `StringBuilder` (fast, non-synchronized) or `StringBuffer` (thread-safe).",
                "Generics (Java) vs Templates (C++): Both enable type-safe generic code (`List<Integer>`, `template <typename T>`). C++ templates generate specialized machine code at compile time; Java Generics use Type Erasure (replaced with `Object`/bounds at compile time, and primitives like `List<int>` are invalid — use wrapper `List<Integer>`)."
              ],
              "table": {
                "headers": [
                  "Keyword",
                  "Kind",
                  "Exact Role in Java"
                ],
                "rows": [
                  [
                    "final",
                    "Modifier",
                    "`final` var = constant; `final` method = no override; `final` class = no inheritance (e.g. `String`)"
                  ],
                  [
                    "finally",
                    "Exception Block",
                    "ALWAYS runs after `try`/`catch` (even on exception or `return`) — ideal for closing files/DB"
                  ],
                  [
                    "finalize()",
                    "Object Method",
                    "Called by Garbage Collector before reclaiming an object (deprecated since Java 9 — unreliable!)"
                  ]
                ]
              }
            },
            {
              "heading": "2. Python Essentials: Mutable vs Immutable, Slicing & Generators",
              "table": {
                "headers": [
                  "Category",
                  "Python Built-in Types",
                  "Key Exam Behavior"
                ],
                "rows": [
                  [
                    "Immutable (Read-Only)",
                    "int, float, bool, str, tuple, frozenset",
                    "Hashable (valid as `dict` keys / `set` items); modifying creates a new object"
                  ],
                  [
                    "Mutable (In-Place)",
                    "list, dict, set, bytearray",
                    "NOT hashable (cannot be `dict` keys); aliasing (`b = a`) shares the SAME object!"
                  ]
                ]
              },
              "code": "# 1) Slicing: s[start : stop : step]  (stop index is EXCLUSIVE!)\ns = \"BANGLADESH\"\ns[0:6]      # 'BANGLA'\ns[-4:]      # 'DESH'\ns[::-1]     # 'HSEDALGNAB'  (instant string reverse!)\ns[::2]      # 'BNLDS'       (indices 0, 2, 4, 6, 8)\n\n# 2) Mutable Aliasing Trap:\na = [1, 2, 3]\nb = a            # Alias! Both point to the SAME list in memory\nb.append(4)\nprint(a)         # Output: [1, 2, 3, 4]  (use a.copy() or a[:] to clone!)\n\n# 3) List Comprehension vs Generator (yield):\nsq_list = [x * x for x in range(5)]  # Eager: stores full [0, 1, 4, 9, 16] in RAM\nsq_gen  = (x * x for x in range(5))  # Lazy Generator: yields 1 item at a time -> O(1) RAM!",
              "bullets": [
                "`==` vs `is` in Python: `==` compares VALUES (`[1, 2] == [1, 2]` is `True`), whereas `is` compares OBJECT IDENTITY / same memory address (`[1, 2] is [1, 2]` is `False`).",
                "Generators & `yield`: A function using `yield` instead of `return` becomes a Generator that pauses its state between `next()` calls — ideal for streaming huge banking logs without exhausting RAM.",
                "Mutable Default Argument Trap: Writing `def add(x, lst=[]):` creates `lst` ONCE at function definition, so later calls keep appending to the same list! Always default to `lst=None`."
              ]
            },
            {
              "heading": "3. C++ STL Containers Big-O Cheat Sheet (High-Yield Table)",
              "table": {
                "headers": [
                  "STL Container",
                  "Underlying Data Structure",
                  "Random Access",
                  "Insert / Delete",
                  "Lookup / Search"
                ],
                "rows": [
                  [
                    "vector",
                    "Dynamic contiguous array",
                    "O(1)",
                    "End: Amortized O(1); Middle: O(n)",
                    "O(n) (O(log n) if sorted)"
                  ],
                  [
                    "list",
                    "Doubly Linked List",
                    "O(n) (no [])",
                    "Anywhere (with iterator): O(1)",
                    "O(n)"
                  ],
                  [
                    "deque",
                    "Chunked dynamic array",
                    "O(1)",
                    "Front & Back: O(1); Middle: O(n)",
                    "O(n)"
                  ],
                  [
                    "stack / queue",
                    "Adapter (default: deque)",
                    "N/A",
                    "Push / Pop: O(1) (LIFO / FIFO)",
                    "Top / Front: O(1)"
                  ],
                  [
                    "priority_queue",
                    "Binary Heap (Max-Heap default)",
                    "N/A",
                    "Push / Pop: O(log n)",
                    "Top (Max): O(1)"
                  ],
                  [
                    "map / set",
                    "Red-Black Tree (Balanced BST)",
                    "N/A",
                    "O(log n) (always SORTED!)",
                    "O(log n)"
                  ],
                  [
                    "unordered_map / set",
                    "Hash Table",
                    "N/A",
                    "Avg O(1), Worst O(n)",
                    "Avg O(1), Worst O(n)"
                  ]
                ]
              }
            },
            {
              "heading": "4. Exception Handling (try / catch / finally / throw)",
              "bullets": [
                "Core Flow: Wrap risky code in `try`, handle errors in `catch` (C++/Java) or `except` (Python), signal errors manually with `throw` (C++/Java) or `raise` (Python), and run guaranteed cleanup in `finally` (Java/Python).",
                "Specific Before General Rule: Always place derived/specific `catch` blocks BEFORE base/general ones (e.g., `catch (ArithmeticException e)` before `catch (Exception e)`), otherwise the specific handler is unreachable!",
                "Java Checked vs Unchecked Exceptions: Checked exceptions (`IOException`, `SQLException`) MUST be caught or declared with `throws` at compile time. Unchecked exceptions (`NullPointerException`, `ArithmeticException` — under `RuntimeException`) occur at runtime.",
                "`throw` vs `throws` in Java: `throw` explicitly throws an exception object inside a method body (`throw new IOException();`), whereas `throws` is placed in the method signature to declare exceptions it may pass up to its caller."
              ]
            }
          ],
          "exam_traps": [
            "In Java, `==` compares object references while `.equals()` compares String contents! `new String(\"A\") == new String(\"A\")` is `false`, while `.equals()` is `true`.",
            "C++ `std::map` and `std::set` are implemented as Red-Black Trees (`O(log n)`, sorted) — NOT Hash Tables! Only `unordered_map` and `unordered_set` use Hash Tables (average `O(1)`).",
            "In Python, a 1-element tuple MUST include a trailing comma: `(5,)` is a `tuple`, whereas `(5)` is just an `int`!",
            "C++ has NO `finally` keyword — instead it uses RAII (stack objects' destructors automatically release locks/files during stack unwinding). Java and Python DO support `finally`."
          ],
          "quick_recap": [
            "Java: `JDK = JRE + tools`, `JRE = JVM + libraries`; `final` = constant/no-override, `finally` = always runs.",
            "Python: Mutable = `list, dict, set`; Immutable = `int, str, tuple`; Reverse = `s[::-1]`; Generators (`yield`) use `O(1)` RAM.",
            "C++ STL: `priority_queue` = Max-Heap (`O(log n)` push/pop, `O(1)` top); `map`/`set` = Red-Black Tree (`O(log n)`); `unordered_map` = Hash Table (avg `O(1)`).",
            "Exception rule: Always catch specific (child) exceptions before general (parent) exceptions."
          ]
        }
      ]
    },
    {
      "subject_id": 2,
      "title_en": "Data Structures & Algorithms",
      "title_bn": "ডেটা স্ট্রাকচার ও অ্যালগরিদম",
      "short_label": "DSA",
      "chapters": [
        {
          "id": "dsa_complexity",
          "number": 1,
          "subject_id": 2,
          "read_minutes": 9,
          "priority": "Tier 1 — Must-Master",
          "title_en": "Asymptotic Analysis, Big-O/Θ/Ω & Recurrence Relations",
          "title_bn": "অ্যাসিম্পটোটিক অ্যানালাইসিস, Big-O/Θ/Ω ও রিকারেন্স রিলেশন",
          "summary": "Learn how to judge any algorithm's speed in seconds using Big-O/Θ/Ω, decode loop complexities on sight, solve recurrences with the Master Theorem, and demystify P vs NP.",
          "intuition": {
            "title": "Simple Real-World Analogy",
            "text": "Imagine looking up a customer's NID in a Bangladesh Bank database. Checking the first record takes 1 step (`O(1)`), no matter how big the database is. Flipping through a sorted register by halving pages each time takes ~20 steps even for 1 million records (`O(log n)`). Scanning every row one by one takes 1 million steps (`O(n)`). Comparing every customer against every other customer takes 1 trillion steps (`O(n²)`). Asymptotic analysis ignores hardware speed and constant factors — it tells you how badly your work explodes as input size `n` grows."
          },
          "sections": [
            {
              "heading": "1. The Growth-Rate Ladder (Fastest → Slowest)",
              "intro": "Memorize this strict ranking — exam MCQs frequently ask you to sort functions from fastest to slowest growth:",
              "table": {
                "headers": [
                  "Complexity",
                  "Name",
                  "Ops at n = 1,000",
                  "Classic Example"
                ],
                "rows": [
                  [
                    "O(1)",
                    "Constant",
                    "1",
                    "Array index access, Hash lookup (avg), Stack push/pop"
                  ],
                  [
                    "O(log n)",
                    "Logarithmic",
                    "~10",
                    "Binary Search, Balanced BST (AVL) search"
                  ],
                  [
                    "O(√n)",
                    "Square Root",
                    "~32",
                    "Primality check up to √n"
                  ],
                  [
                    "O(n)",
                    "Linear",
                    "1,000",
                    "Linear search, Finding min/max, Build-Heap"
                  ],
                  [
                    "O(n log n)",
                    "Linearithmic",
                    "~9,966",
                    "Merge Sort, Heap Sort, Quick Sort (avg)"
                  ],
                  [
                    "O(n²)",
                    "Quadratic",
                    "1,000,000",
                    "Bubble / Insertion / Selection Sort, Nested loops"
                  ],
                  [
                    "O(n³)",
                    "Cubic",
                    "1,000,000,000",
                    "Naive Matrix Multiplication, Floyd-Warshall"
                  ],
                  [
                    "O(2^n)",
                    "Exponential",
                    "10^301 (at n=20: 1,048,576)",
                    "Naive recursive Fibonacci, Subset Sum brute force"
                  ],
                  [
                    "O(n!)",
                    "Factorial",
                    "At n=20: 2.43 × 10^18",
                    "Brute-force Traveling Salesperson (TSP) permutations"
                  ]
                ]
              }
            },
            {
              "heading": "2. Big-O vs Big-Ω vs Big-Θ (Don't Confuse Bounds & Cases!)",
              "table": {
                "headers": [
                  "Notation",
                  "Meaning",
                  "Math Condition (for n ≥ n₀)",
                  "Intuition"
                ],
                "rows": [
                  [
                    "O(g(n)) — Big-O",
                    "Asymptotic Upper Bound",
                    "`0 ≤ f(n) ≤ c · g(n)`",
                    "At most this fast (ceiling / worst-case guarantee)"
                  ],
                  [
                    "Ω(g(n)) — Big-Omega",
                    "Asymptotic Lower Bound",
                    "`0 ≤ c · g(n) ≤ f(n)`",
                    "At least this slow (floor / best-case minimum)"
                  ],
                  [
                    "Θ(g(n)) — Big-Theta",
                    "Asymptotic Tight Bound",
                    "`c₁ · g(n) ≤ f(n) ≤ c₂ · g(n)`",
                    "Exact growth rate (both O and Ω match!)"
                  ],
                  [
                    "o(g(n)) / ω(g(n))",
                    "Strict Upper / Lower",
                    "`lim f(n)/g(n) = 0` (or `∞`)",
                    "Strictly smaller / strictly larger (no equality)"
                  ]
                ]
              },
              "bullets": [
                "Drop Constants & Lower-Order Terms: `5n² + 100n + 999` simplifies to `Θ(n²)`. Logarithmic bases don't matter inside Big-O because `log₂ n` and `log₁₀ n` differ only by a constant factor.",
                "Bounds vs Cases Distinction: Big-O does NOT always mean worst case — you can describe best-case time with Big-O or worst-case time with Big-Ω. Exams default to worst-case Big-O unless stated otherwise."
              ]
            },
            {
              "heading": "3. Instant Loop Complexity Cheat Sheet (Worked Patterns)",
              "intro": "Spot the loop pattern immediately in C/C++ output and complexity MCQs:",
              "code": "// 1) Single linear loop  -->  O(n)\nfor (int i = 0; i < n; i++) { ... }\n\n// 2) Halving / Doubling loop  -->  O(log n)\n//    i takes values: 1, 2, 4, 8, ..., 2^k <= n  =>  k = log2(n)\nfor (int i = 1; i < n; i *= 2) { ... }\n\n// 3) Dependent nested loop  -->  O(n^2)\n//    Total runs = 0 + 1 + 2 + ... + (n-1) = n(n-1)/2\nfor (int i = 0; i < n; i++)\n    for (int j = 0; j < i; j++) { ... }\n\n// 4) Outer linear + Inner doubling  -->  O(n log n)\nfor (int i = 0; i < n; i++)\n    for (int j = 1; j < n; j *= 2) { ... }\n\n// 5) EXAM TRAP! Inner shrinks geometrically  -->  O(n), NOT O(n log n)!\n//    Total work = n + n/2 + n/4 + ... < 2n  =>  O(n)\nfor (int i = n; i > 0; i /= 2)\n    for (int j = 0; j < i; j++) { ... }"
            },
            {
              "heading": "4. Master Theorem for Recurrences: T(n) = aT(n/b) + f(n)",
              "intro": "Valid when `a ≥ 1` (subproblems) and `b > 1` (shrink factor). Step 1: Compute critical exponent `c = log_b(a)` and compare `f(n)` against `n^c`:",
              "table": {
                "headers": [
                  "Case",
                  "Condition (Compare f(n) vs n^c)",
                  "Solution T(n)",
                  "Exam-Favorite Examples"
                ],
                "rows": [
                  [
                    "Case 1 (Leaf-Heavy)",
                    "`f(n) = O(n^(c − ε))` (polynomially smaller)",
                    "`Θ(n^c)`",
                    "Karatsuba `3T(n/2)+n` → `Θ(n^1.585)`; Strassen `7T(n/2)+n²` → `Θ(n^2.807)`"
                  ],
                  [
                    "Case 2 (Balanced)",
                    "`f(n) = Θ(n^c · log^k n)` for `k ≥ 0`",
                    "`Θ(n^c · log^(k+1) n)`",
                    "Binary Search `T(n/2)+1` → `Θ(log n)`; Merge Sort `2T(n/2)+n` → `Θ(n log n)`"
                  ],
                  [
                    "Case 3 (Root-Heavy)",
                    "`f(n) = Ω(n^(c + ε))` + regularity `af(n/b) ≤ kf(n)`",
                    "`Θ(f(n))`",
                    "`T(n) = 2T(n/2) + n²` → `c = 1`, `n²` dominates → `Θ(n²)`"
                  ]
                ]
              },
              "bullets": [
                "Subtraction Recurrences (No Master Theorem!): Expand directly — `T(n) = T(n−1) + O(1) → Θ(n)`; `T(n) = T(n−1) + O(n) → Θ(n²)` (QuickSort worst case); `T(n) = 2T(n−1) + O(1) → Θ(2^n)` (Tower of Hanoi)."
              ]
            },
            {
              "heading": "5. P, NP, NP-Complete & NP-Hard in Plain English",
              "table": {
                "headers": [
                  "Class",
                  "Plain-English Meaning",
                  "Classic Examples"
                ],
                "rows": [
                  [
                    "P",
                    "Solvable in polynomial time (`O(n^k)`) by a deterministic computer.",
                    "Sorting, Binary Search, Shortest Path (Dijkstra), MST"
                  ],
                  [
                    "NP",
                    "A given solution can be VERIFIED in polynomial time. (`P ⊆ NP`; NP does NOT mean 'Non-Polynomial'!)",
                    "Sudoku, 0/1 Knapsack, SAT, Hamiltonian Cycle, all problems in P"
                  ],
                  [
                    "NP-Hard",
                    "At least as hard as every problem in NP (every NP problem reduces to it). Need NOT be in NP!",
                    "Halting Problem (undecidable!), Optimization TSP, all NP-Complete problems"
                  ],
                  [
                    "NP-Complete (NPC)",
                    "BOTH in NP AND NP-Hard. If ANY ONE NPC problem gets a poly-time algorithm, then `P = NP`!",
                    "SAT (Cook-Levin theorem — 1st NPC), 3-SAT, Clique, Vertex Cover, 0/1 Knapsack (decision), TSP (decision)"
                  ]
                ]
              }
            }
          ],
          "exam_traps": [
            "`NP` stands for Nondeterministic Polynomial time — NEVER 'Non-Polynomial'! Every problem in `P` is automatically inside `NP` (`P ⊆ NP`).",
            "Master Theorem ONLY works for divide-and-conquer recurrences `aT(n/b) + f(n)` where `a ≥ 1, b > 1`. It CANNOT solve `T(n) = 2T(n − 1) + 1` or `T(n) = 2T(n/2) + n / log n` (not a polynomial gap).",
            "Watch out for the geometric loop `for(i=n; i>0; i/=2) for(j=0; j<i; j++)`: total work is `n + n/2 + n/4 + ... = O(n)`, NOT `O(n log n)`!",
            "The Halting Problem is NP-Hard (even undecidable), so it is NOT in `NP` and therefore NOT `NP-Complete`."
          ],
          "quick_recap": [
            "Growth order: `O(1) < O(log n) < O(√n) < O(n) < O(n log n) < O(n²) < O(2^n) < O(n!)`.",
            "Big-O = upper bound (`≤`), Big-Ω = lower bound (`≥`), Big-Θ = tight bound (`=`).",
            "Master Theorem favorites: `T(n/2)+1 → Θ(log n)`, `2T(n/2)+n → Θ(n log n)`, `7T(n/2)+n² → Θ(n^2.807)`.",
            "`NP-Complete = NP ∩ NP-Hard`. SAT was the first proven NP-Complete problem."
          ]
        },
        {
          "id": "dsa_linear",
          "number": 2,
          "subject_id": 2,
          "read_minutes": 9,
          "priority": "Tier 1 — Must-Master",
          "title_en": "Arrays, Linked Lists, Stacks, Queues & Hashing",
          "title_bn": "অ্যারে, লিংকড লিস্ট, স্ট্যাক, কিউ ও হ্যাশিং",
          "summary": "Compare Arrays vs Linked Lists at a glance, master Circular Queue formulas and Infix-to-Postfix stack traces, and nail every Hashing collision-resolution question.",
          "intuition": {
            "title": "Simple Real-World Analogy",
            "text": "An Array is like numbered theater seats in one unbroken row — you jump straight to Seat #42 in `O(1)`, but squeezing a new person into Seat #2 forces everyone else to shift down (`O(n)`). A Linked List is a treasure hunt where each clue holds the address of the next clue — inserting a new clue anywhere is just updating pointers (`O(1)`), but reaching Clue #42 means walking through all 41 clues before it (`O(n)`)."
          },
          "sections": [
            {
              "heading": "1. Array vs Singly Linked List vs Doubly Linked List",
              "table": {
                "headers": [
                  "Operation / Property",
                  "Array (Contiguous)",
                  "Singly Linked List",
                  "Doubly Linked List"
                ],
                "rows": [
                  [
                    "Access i-th element",
                    "`O(1)` — Direct formula",
                    "`O(n)` — Traverse from head",
                    "`O(n)` — Traverse"
                  ],
                  [
                    "Search (Unsorted)",
                    "`O(n)`",
                    "`O(n)`",
                    "`O(n)`"
                  ],
                  [
                    "Binary Search (Sorted)",
                    "`O(log n)`",
                    "`O(n)` (no `O(1)` midpoint!)",
                    "`O(n)`"
                  ],
                  [
                    "Insert / Delete at Head",
                    "`O(n)` (shift all elements)",
                    "`O(1)`",
                    "`O(1)`"
                  ],
                  [
                    "Insert at Tail",
                    "`O(1)` amortized (dynamic)",
                    "`O(1)` with tail ptr (`O(n)` without)",
                    "`O(1)` with tail ptr"
                  ],
                  [
                    "Delete at Tail",
                    "`O(1)`",
                    "`O(n)` (must find prev node!)",
                    "`O(1)` with tail ptr"
                  ],
                  [
                    "Insert/Delete (given ptr)",
                    "`O(n)`",
                    "`O(1)` after node",
                    "`O(1)` before or after"
                  ],
                  [
                    "Memory & Cache Locality",
                    "No pointer overhead; excellent CPU cache locality",
                    "1 extra pointer/node; poor cache locality",
                    "2 extra pointers/node; poor cache locality"
                  ]
                ]
              },
              "bullets": [
                "1D Array Address Formula (0-indexed): `Address(A[i]) = Base + i × element_size`. (Example: `Base = 1000`, 4-byte `int`, `A[5]` is at `1000 + 5 × 4 = 1020`).",
                "2D Array A[R][C] (0-indexed): Row-Major (C/C++/Java/Python) = `Base + (i · C + j) × size`; Column-Major (Fortran/MATLAB) = `Base + (j · R + i) × size`."
              ]
            },
            {
              "heading": "2. Stack (LIFO), Queue (FIFO), Circular Queue & Deque",
              "table": {
                "headers": [
                  "Structure",
                  "Discipline",
                  "Core Ops (Time)",
                  "High-Yield Exam Applications"
                ],
                "rows": [
                  [
                    "Stack",
                    "LIFO (Last-In, First-Out)",
                    "`push`, `pop`, `peek` — all `O(1)`",
                    "Function call stack / recursion, Undo-Redo, Balanced brackets, DFS, Infix→Postfix & Postfix eval"
                  ],
                  [
                    "Queue",
                    "FIFO (First-In, First-Out)",
                    "`enqueue` (rear), `dequeue` (front) — `O(1)`",
                    "CPU/Printer scheduling, BFS traversal, IO buffers, Bank token queue"
                  ],
                  [
                    "Circular Queue",
                    "FIFO in ring buffer of size N",
                    "`enqueue`, `dequeue` — `O(1)`",
                    "Solves linear queue's 'false overflow' by wrapping rear/front using modulo `% N`"
                  ],
                  [
                    "Deque",
                    "Double-Ended Queue",
                    "Insert/delete at BOTH ends — `O(1)`",
                    "Sliding Window Maximum, Browser history, Work-stealing schedulers"
                  ]
                ]
              },
              "bullets": [
                "Circular Queue Indexing (Size N): Advance rear via `rear = (rear + 1) % N`; advance front via `front = (front + 1) % N`.",
                "Circular Queue Empty vs Full: Empty when `front == rear` (or `front == -1`); Full when `(rear + 1) % N == front` (1-empty-slot convention holds `N − 1` items, or `N` items if using a `count` variable)."
              ]
            },
            {
              "heading": "3. Worked Stack Traces: Infix → Postfix & Postfix Evaluation",
              "intro": "Operator Precedence (High → Low): `^` (Right-to-Left) > `* /` (Left-to-Right) > `+ -` (Left-to-Right). Rule: Push `(`; on `)`, pop until `(`; on operator, pop any stack top with higher (or equal, if left-associative) precedence, then push current operator.",
              "code": "EXAMPLE 1: Convert Infix  A + B * C  to Postfix\n  Token | Stack | Output\n  ------+-------+----------\n    A   | empty | A\n    +   | +     | A\n    B   | +     | A B\n    *   | + *   | A B        ('*' > '+', so push '*')\n    C   | + *   | A B C\n   END  | empty | A B C * +  (pop '*' then '+')\n\nEXAMPLE 2: Convert Infix  (A + B) * C - D  to Postfix\n  ( → Stack[(] | A → Out[A] | + → Stack[(+] | B → Out[A B]\n  ) → pop '+' & discard '(' → Out[A B +]\n  * → Stack[*] | C → Out[A B + C]\n  - → '-' < '*', pop '*', push '-' → Out[A B + C *]\n  D → Out[A B + C * D] | END → pop '-' → Result: A B + C * D -\n\nEXAMPLE 3: Evaluate Postfix  5 3 2 * + 4 -\n  Read 5 → Push 5          | Stack: [5]\n  Read 3 → Push 3          | Stack: [5, 3]\n  Read 2 → Push 2          | Stack: [5, 3, 2]\n  Read * → Pop 2,3 → 3*2=6 | Stack: [5, 6]\n  Read + → Pop 6,5 → 5+6=11| Stack: [11]\n  Read 4 → Push 4          | Stack: [11, 4]\n  Read - → Pop 4,11→11-4=7 | Stack: [7]   ==> FINAL ANSWER = 7"
            },
            {
              "heading": "4. Hashing & Collision Resolution Techniques",
              "intro": "A Hash Table maps key `k` to bucket `h(k) = k mod m` (choose prime `m`) for `O(1)` average insert/search/delete (worst case `O(n)` if all keys collide). Load Factor `α = n / m` (items / table size).",
              "table": {
                "headers": [
                  "Method",
                  "How Collisions Are Handled",
                  "Load Factor α",
                  "Clustering Issue"
                ],
                "rows": [
                  [
                    "Separate Chaining",
                    "Each bucket stores a linked list (or balanced tree) of colliding keys",
                    "Can be > 1 (avg chain length = `α`)",
                    "No clustering; needs extra pointer memory"
                  ],
                  [
                    "Linear Probing",
                    "Open Addressing: `h(k, i) = (h(k) + i) mod m` (checks +1, +2, +3...)",
                    "Must have `α ≤ 1` (keep `α < 0.7`)",
                    "Suffers from Primary Clustering (long contiguous filled runs)"
                  ],
                  [
                    "Quadratic Probing",
                    "Open Addressing: `h(k, i) = (h(k) + c₁i + c₂i²) mod m`",
                    "Must have `α ≤ 1` (keep `α ≤ 0.5`)",
                    "Fixes primary clustering; suffers from Secondary Clustering"
                  ],
                  [
                    "Double Hashing",
                    "Open Addressing: `h(k, i) = (h₁(k) + i · h₂(k)) mod m` (`h₂(k) ≠ 0`)",
                    "Must have `α ≤ 1`",
                    "Eliminates BOTH primary and secondary clustering!"
                  ]
                ]
              },
              "code": "WORKED LINEAR PROBING TRACE: Table size m = 7, h(k) = k mod 7\nInsert keys in order: 10, 17, 24, 3\n  1) Insert 10: 10 mod 7 = 3  → empty → place at [3]\n  2) Insert 17: 17 mod 7 = 3  → occupied → probe [4] → place at [4]\n  3) Insert 24: 24 mod 7 = 3  → [3],[4] full → probe [5] → place at [5]\n  4) Insert  3:  3 mod 7 = 3  → [3],[4],[5] full → place at [6]\n  Final Table: [ _, _, _, 10, 17, 24, 3 ]  (Notice Primary Cluster 3..6!)"
            }
          ],
          "exam_traps": [
            "In Postfix Evaluation for non-commutative operators (`-`, `/`, `^`), the FIRST popped value is the RIGHT operand (`b`) and the SECOND popped value is the LEFT operand (`a`): compute `a op b`! For `11, 4, -`, compute `11 − 4 = 7`, NOT `4 − 11`.",
            "Deleting the LAST node of a Singly Linked List takes `O(n)` even with a `tail` pointer, because you must walk from `head` to update the second-to-last node's `next` pointer! Only a Doubly Linked List deletes the tail in `O(1)`.",
            "In Open Addressing, NEVER simply mark a deleted slot as `EMPTY` — doing so breaks future search probe chains! You must place a special `TOMBSTONE / DELETED` marker.",
            "Exponentiation `^` is Right-Associative (`2^3^2 = 2^(3^2) = 512`), whereas `+`, `-`, `*`, `/` are Left-Associative."
          ],
          "quick_recap": [
            "Array = `O(1)` random access, `O(n)` middle insert/delete; Linked List = `O(n)` access, `O(1)` head insert/delete.",
            "Circular Queue of size `N`: `rear = (rear + 1) % N`; full when `(rear + 1) % N == front`.",
            "Stack = LIFO (DFS, recursion, postfix); Queue = FIFO (BFS, scheduling).",
            "Load factor `α = n/m`; Linear Probing → Primary Clustering; Quadratic → Secondary Clustering; Double Hashing → eliminates both."
          ]
        },
        {
          "id": "dsa_trees_heaps",
          "number": 3,
          "subject_id": 2,
          "read_minutes": 10,
          "priority": "Tier 1 — Must-Master",
          "title_en": "Binary Trees, BST, AVL Trees, Binary Heaps & Traversals",
          "title_bn": "বাইনারি ট্রি, BST, AVL, হিপ ও ট্রি ট্রাভার্সাল",
          "summary": "Memorize every binary tree formula, trace all 4 traversals and tree reconstruction rules, master BST deletion and AVL rotations, and ace Binary Heap indexing and O(n) Build-Heap.",
          "intuition": {
            "title": "Simple Real-World Analogy",
            "text": "A Binary Search Tree (BST) is like a hierarchy of bank branches sorted by branch code: every code smaller than HQ sits on the left, every larger code sits on the right, so each comparison cuts the search space in half. An AVL Tree is a strict supervisor who automatically re-balances the tree whenever one side grows more than 1 level taller than the other. A Max-Heap is a priority desk where only one guarantee matters: the largest value is ALWAYS on top (`index 0`)."
          },
          "sections": [
            {
              "heading": "1. Must-Memorize Binary Tree Formulas & Types",
              "intro": "Standard CLRS convention: Root is at level `0`, height `h` = number of edges on the longest root-to-leaf path (single-node tree has `h = 0`, empty tree has `h = −1`).",
              "table": {
                "headers": [
                  "Property / Tree Type",
                  "Exact Formula / Definition",
                  "Quick Check (Example)"
                ],
                "rows": [
                  [
                    "Max nodes at level i (root = 0)",
                    "`2^i`",
                    "Level 3 → max `2^3 = 8` nodes"
                  ],
                  [
                    "Max total nodes of height h",
                    "`2^(h+1) − 1`",
                    "Height `h = 3` → max `15` nodes"
                  ],
                  [
                    "Min height for n nodes",
                    "`⌊log₂ n⌋` (edges)",
                    "`n = 15` → min height `3`"
                  ],
                  [
                    "Max height for n nodes (skewed)",
                    "`n − 1` (edges)",
                    "`n = 15` → max height `14`"
                  ],
                  [
                    "Full (Strict) Binary Tree",
                    "Every node has 0 or 2 children. Leaves `L = I + 1` (`I` = internal nodes).",
                    "If `I = 5` internal nodes → `L = 6` leaves, total `n = 11`"
                  ],
                  [
                    "Complete Binary Tree",
                    "All levels filled EXCEPT possibly the last, filled left-to-right.",
                    "Exact shape used by Binary Heaps!"
                  ],
                  [
                    "Perfect Binary Tree",
                    "All internal nodes have 2 children AND all leaves are at the same level.",
                    "Total nodes = `2^(h+1) − 1` (both Full & Complete)"
                  ]
                ]
              }
            },
            {
              "heading": "2. Tree Traversals & Unique Reconstruction Rule",
              "intro": "The name tells you WHEN the Root is visited: Pre = Root first (`Root-L-R`), In = Root in middle (`L-Root-R`), Post = Root last (`L-R-Root`). Level-order uses a Queue (BFS).",
              "code": "          50\n        /    \\\n      30      70\n     /  \\    /  \\\n   20   40  60   80\n\n  Preorder  (Root-L-R): 50, 30, 20, 40, 70, 60, 80   (Copy tree / Prefix expr)\n  Inorder   (L-Root-R): 20, 30, 40, 50, 60, 70, 80   <-- ALWAYS SORTED in a BST!\n  Postorder (L-R-Root): 20, 40, 30, 60, 80, 70, 50   (Delete tree / Postfix expr)\n  Level-Order (Queue) : 50, 30, 70, 20, 40, 60, 80   (BFS level by level)",
              "bullets": [
                "Unique Tree Reconstruction (Top Exam MCQ!): `Inorder + Preorder` → UNIQUE tree. `Inorder + Postorder` → UNIQUE tree. `Preorder + Postorder` alone → NOT unique for a general binary tree (only unique if guaranteed to be a Full binary tree).",
                "BST Reconstruction Shortcut: For a BST, Preorder alone (or Postorder alone) IS enough to rebuild the unique tree, because sorting the values automatically gives you the Inorder traversal!"
              ]
            },
            {
              "heading": "3. BST Operations, 3 Deletion Cases & AVL Rotations",
              "bullets": [
                "BST Property & Time Complexity: For every node, `Left Subtree < Node < Right Subtree`. Search, Insert, and Delete take `O(h)` — `O(log n)` when balanced, degrading to `O(n)` when skewed (e.g., inserting sorted keys `10, 20, 30, 40`).",
                "BST Deletion — 3 Cases: (1) Leaf (0 children) → simply remove it. (2) 1 Child → link parent directly to that child. (3) 2 Children → replace node value with its Inorder Successor (min node in right subtree) OR Inorder Predecessor (max node in left subtree), then delete that successor/predecessor (which has at most 1 child).",
                "AVL Tree Balance Factor: `BF(node) = height(Left) − height(Right)`. Every node MUST satisfy `BF ∈ {−1, 0, +1}`, i.e., `|h_L − h_R| ≤ 1`. Guarantees `O(log n)` worst-case Search, Insert, and Delete!"
              ],
              "table": {
                "headers": [
                  "AVL Imbalance Case",
                  "Condition",
                  "Rotation Required"
                ],
                "rows": [
                  [
                    "LL (Left-Left)",
                    "Inserted in Left subtree of Left child (`BF = +2`, left `BF ≥ 0`)",
                    "Single Right Rotation at unbalanced node"
                  ],
                  [
                    "RR (Right-Right)",
                    "Inserted in Right subtree of Right child (`BF = −2`, right `BF ≤ 0`)",
                    "Single Left Rotation at unbalanced node"
                  ],
                  [
                    "LR (Left-Right)",
                    "Inserted in Right subtree of Left child (`BF = +2`, left `BF = −1`)",
                    "Left Rotation on left child, then Right Rotation on node"
                  ],
                  [
                    "RL (Right-Left)",
                    "Inserted in Left subtree of Right child (`BF = −2`, right `BF = +1`)",
                    "Right Rotation on right child, then Left Rotation on node"
                  ]
                ]
              }
            },
            {
              "heading": "4. Binary Heap & Worked Build Max-Heap Trace",
              "intro": "A Binary Heap is a Complete Binary Tree stored compactly in an array (no pointers!). For a 0-indexed array: `left(i) = 2i + 1`, `right(i) = 2i + 2`, `parent(i) = (i − 1) // 2`, and last non-leaf index = `(n // 2) − 1`.",
              "table": {
                "headers": [
                  "Heap Operation",
                  "Time Complexity",
                  "How It Works"
                ],
                "rows": [
                  [
                    "Get Max / Min",
                    "`O(1)`",
                    "Simply return `A[0]` (the root)"
                  ],
                  [
                    "Insert Key",
                    "`O(log n)`",
                    "Append at end, then Bubble-Up (Sift-Up) until heap property holds"
                  ],
                  [
                    "Extract Max / Min",
                    "`O(log n)`",
                    "Replace `A[0]` with last element, shrink size, Heapify-Down from root"
                  ],
                  [
                    "Build-Heap (Bottom-Up)",
                    "`O(n)` (NOT `O(n log n)`!)",
                    "Call Heapify-Down from `(n // 2) − 1` down to `0` (most nodes sit near bottom!)"
                  ],
                  [
                    "Search arbitrary key",
                    "`O(n)`",
                    "Heap is NOT fully sorted — must scan array"
                  ]
                ]
              },
              "code": "WORKED BUILD MAX-HEAP TRACE on A = [4, 5, 3, 10, 1]  (n = 5)\n  Indices: 0:4, 1:5, 2:3, 3:10, 4:1\n  Last non-leaf index = (5 // 2) - 1 = 1  --> heapify i = 1, then i = 0\n\n  Step 1 (i = 1, val = 5): children are idx 3 (10) & idx 4 (1)\n    Largest is 10 at idx 3  --> swap(5, 10)  --> [4, 10, 3, 5, 1]\n\n  Step 2 (i = 0, val = 4): children are idx 1 (10) & idx 2 (3)\n    Largest is 10 at idx 1  --> swap(4, 10)  --> [10, 4, 3, 5, 1]\n    Continue sift-down at idx 1 (val = 4): children idx 3 (5), idx 4 (1)\n    Largest is 5 at idx 3   --> swap(4, 5)   --> [10, 5, 3, 4, 1]\n\n  Final Max-Heap Array: [10, 5, 3, 4, 1]  (Root = 10; every parent >= children!)"
            }
          ],
          "exam_traps": [
            "Build-Heap takes `O(n)` time, NOT `O(n log n)`! Inserting `n` items one-by-one takes `O(n log n)`, but Floyd's bottom-up Build-Heap runs in linear `O(n)` time because half the nodes are leaves (0 work) and a quarter move at most 1 step.",
            "`Preorder + Postorder` CANNOT uniquely reconstruct a general binary tree — you MUST have Inorder paired with either Preorder or Postorder.",
            "Watch height conventions in exam questions: if a question defines a single-node tree as height `1` (counting nodes instead of edges), then max nodes = `2^h − 1` instead of `2^(h+1) − 1`. Always check whether root height is `0` or `1`!",
            "In a Max-Heap, the minimum element is NOT guaranteed to be at the last index — it can be ANY leaf node (indices `⌊n/2⌋` to `n − 1`), so finding the min in a Max-Heap takes `O(n)`."
          ],
          "quick_recap": [
            "Full Binary Tree: `L = I + 1`; Height `h` (edges) max nodes = `2^(h+1) − 1`; Min height = `⌊log₂ n⌋`.",
            "BST Inorder traversal ALWAYS produces sorted ascending order; BST 2-child deletion uses Inorder Successor (or Predecessor).",
            "AVL maintains `|h_L − h_R| ≤ 1` via 4 rotations (`LL → R`, `RR → L`, `LR → L then R`, `RL → R then L`).",
            "0-indexed Binary Heap: `left = 2i+1`, `right = 2i+2`, `parent = (i−1)//2`; `Build-Heap = O(n)`, `Insert/Extract = O(log n)`."
          ]
        },
        {
          "id": "dsa_graphs",
          "number": 4,
          "subject_id": 2,
          "read_minutes": 9,
          "priority": "High Importance",
          "title_en": "Graphs: Representations, BFS/DFS, Shortest Path & MST",
          "title_bn": "গ্রাফ থিওরি, BFS/DFS, শর্টেস্ট পাথ ও MST",
          "summary": "Choose the right graph representation, distinguish BFS from DFS instantly, master the Shortest Path comparison matrix (Dijkstra vs Bellman-Ford vs Floyd-Warshall), and build MSTs with Prim's and Kruskal's.",
          "intuition": {
            "title": "Simple Real-World Analogy",
            "text": "Think of Bangladesh's interbank fiber network linking `V` branches with `E` leased lines. BFS spreads like ripples in a pond — reaching all 1-hop neighbors before any 2-hop neighbor (guaranteed fewest hops). DFS explores like a maze solver walking as far down one corridor as possible before backtracking. A Minimum Spanning Tree (MST) connects all `V` branches with the cheapest possible total cable cost using exactly `V − 1` links and zero redundant loops."
          },
          "sections": [
            {
              "heading": "1. Graph Properties & Representations (Matrix vs List)",
              "table": {
                "headers": [
                  "Feature",
                  "Adjacency Matrix (V × V array)",
                  "Adjacency List (Array of lists)"
                ],
                "rows": [
                  [
                    "Space Complexity",
                    "`O(V²)`",
                    "`O(V + E)`"
                  ],
                  [
                    "Check if edge (u, v) exists",
                    "`O(1)` — Instant lookup!",
                    "`O(deg(u))`"
                  ],
                  [
                    "Iterate all neighbors of u",
                    "`O(V)` (must scan whole row)",
                    "`O(deg(u))` — Fast!"
                  ],
                  [
                    "BFS / DFS Total Time",
                    "`O(V²)`",
                    "`O(V + E)`"
                  ],
                  [
                    "Best For",
                    "Dense graphs (`E ≈ V²`)",
                    "Sparse graphs (`E ≪ V²`, most real networks)"
                  ]
                ]
              },
              "bullets": [
                "Handshaking Lemma (Undirected): Sum of degrees of all vertices = `2|E|` (always even!).",
                "Max Edges in Simple Graph: No self-loops or multi-edges — Undirected = `V(V − 1) / 2`; Directed = `V(V − 1)`."
              ]
            },
            {
              "heading": "2. BFS vs DFS Comparison & Worked Trace",
              "table": {
                "headers": [
                  "Feature",
                  "BFS (Breadth-First Search)",
                  "DFS (Depth-First Search)"
                ],
                "rows": [
                  [
                    "Data Structure",
                    "Queue (FIFO)",
                    "Stack (LIFO) / Recursion Call Stack"
                  ],
                  [
                    "Exploration Style",
                    "Level by level (nearest nodes first)",
                    "Deepest branch first, then backtrack"
                  ],
                  [
                    "Time (Adj List)",
                    "`O(V + E)`",
                    "`O(V + E)`"
                  ],
                  [
                    "Space",
                    "`O(V)` (graph width)",
                    "`O(V)` (max recursion depth)"
                  ],
                  [
                    "Key Exam Uses",
                    "Shortest path in unweighted graphs, Bipartite check, Peer-to-peer / Social network hops",
                    "Cycle detection, Topological Sort (DAG only!), Strongly Connected Components (Kosaraju/Tarjan)"
                  ]
                ]
              },
              "code": "Sample Undirected Graph (neighbors visited in alphabetical order):\n    A --- B --- D\n    |     |\n    C --- F --- E   (plus edge B---E)\n\n  BFS from A (Queue):  A → B → C → D → E → F   (Levels: {A}, {B,C}, {D,E,F})\n  DFS from A (Stack):  A → B → D → E → F → C   (Dives deep before backtracking)"
            },
            {
              "heading": "3. Shortest Path Algorithms Comparison Matrix (High-Yield!)",
              "table": {
                "headers": [
                  "Algorithm",
                  "Problem Type",
                  "Negative Weights?",
                  "Paradigm",
                  "Time Complexity"
                ],
                "rows": [
                  [
                    "BFS",
                    "Single-Source (Unweighted)",
                    "N/A (all weights = 1)",
                    "Queue traversal",
                    "`O(V + E)`"
                  ],
                  [
                    "Dijkstra",
                    "Single-Source (Weighted)",
                    "NO — FAILS! (`w ≥ 0` only)",
                    "Greedy (Min-Heap)",
                    "`O((V + E) log V)` with Binary Heap (`O(V²)` array)"
                  ],
                  [
                    "Bellman-Ford",
                    "Single-Source (Weighted)",
                    "YES! Also detects negative cycles",
                    "DP / Edge Relaxation (`V − 1` passes)",
                    "`O(V · E)`"
                  ],
                  [
                    "Floyd-Warshall",
                    "All-Pairs Shortest Path",
                    "YES (no negative cycles)",
                    "Dynamic Programming",
                    "`O(V³)` time, `O(V²)` space"
                  ]
                ]
              },
              "code": "WORKED DIJKSTRA TRACE (Start = A, Directed Weighted Graph):\n  Edges: A→B(4), A→C(2), C→B(1), B→D(5), C→D(8), C→E(10), D→E(2)\n\n  Init:   dist = { A:0, B:∞, C:∞, D:∞, E:∞ }\n  1) Pop A (0): relax B=4, C=2            → { A:0, B:4, C:2, D:∞, E:∞ }\n  2) Pop C (2): B improves 2+1=3! D=10, E=12 → { A:0, B:3, C:2, D:10, E:12 }\n  3) Pop B (3): D improves 3+5=8!         → { A:0, B:3, C:2, D:8, E:12 }\n  4) Pop D (8): E improves 8+2=10!        → { A:0, B:3, C:2, D:8, E:10 }\n  5) Pop E (10): done!\n  Shortest distances from A: A=0, B=3 (A→C→B), C=2, D=8 (A→C→B→D), E=10"
            },
            {
              "heading": "4. Minimum Spanning Tree (MST): Prim's vs Kruskal's",
              "intro": "For a connected, undirected, weighted graph with `V` vertices, any Spanning Tree has `V` vertices, exactly `V − 1` edges, and no cycles. An MST minimizes the sum of edge weights.",
              "table": {
                "headers": [
                  "Feature",
                  "Prim's Algorithm",
                  "Kruskal's Algorithm"
                ],
                "rows": [
                  [
                    "Greedy Strategy",
                    "Vertex-based: Grow one tree from a start node by adding the cheapest crossing edge",
                    "Edge-based: Sort ALL edges ascending; add edge if it doesn't create a cycle"
                  ],
                  [
                    "Core Data Structure",
                    "Priority Queue (Min-Heap)",
                    "Sorting + Disjoint Set Union (Union-Find / DSU)"
                  ],
                  [
                    "Time Complexity",
                    "`O((V + E) log V)` with Binary Heap (`O(V²)` matrix)",
                    "`O(E log E)` (dominated by sorting edges)"
                  ],
                  [
                    "Best For",
                    "Dense graphs",
                    "Sparse graphs"
                  ],
                  [
                    "Negative Edges?",
                    "Yes (works for MST!)",
                    "Yes (works for MST!)"
                  ]
                ]
              },
              "code": "WORKED KRUSKAL'S MST TRACE (4 vertices A, B, C, D → need V - 1 = 3 edges):\n  Sorted Edges: (A-B: 1), (B-C: 2), (A-D: 3), (B-D: 4), (C-D: 5)\n\n  1) A-B (1): different sets → ADD  | MST = {A-B}\n  2) B-C (2): different sets → ADD  | MST = {A-B, B-C}\n  3) A-D (3): different sets → ADD  | MST = {A-B, B-C, A-D}  (3 edges reached!)\n  4) B-D (4): same set (cycle A-B-D) → SKIP\n  5) C-D (5): same set (cycle)       → SKIP\n  Total MST Weight = 1 + 2 + 3 = 6"
            }
          ],
          "exam_traps": [
            "Dijkstra's Algorithm FAILS on negative edge weights because once a vertex is popped from the Min-Heap, Dijkstra assumes its distance is final. Use Bellman-Ford (`O(VE)`) when negative edges exist!",
            "How does Bellman-Ford detect a negative-weight cycle? It relaxes all edges `V − 1` times; if a `V`-th pass still reduces any distance, a negative cycle is reachable!",
            "Topological Sort ONLY exists for a DAG (Directed Acyclic Graph). If a directed graph contains a cycle, no topological ordering exists.",
            "Both Prim's and Kruskal's MST algorithms DO work with negative edge weights (unlike Dijkstra's shortest path!), and if all edge weights are distinct, the MST is unique."
          ],
          "quick_recap": [
            "Adjacency Matrix = `O(V²)` space (dense, `O(1)` edge check); Adjacency List = `O(V + E)` space (sparse).",
            "BFS (Queue) = unweighted shortest path; DFS (Stack) = cycles, Topological Sort (DAG), SCCs. Both run in `O(V + E)`.",
            "Shortest Path: Unweighted → BFS; Non-negative → Dijkstra `O((V+E) log V)`; Negative weights → Bellman-Ford `O(VE)`; All-pairs → Floyd-Warshall `O(V³)`.",
            "MST always has `V − 1` edges: Prim's grows from a vertex (Min-Heap), Kruskal's sorts edges + Union-Find (`O(E log E)`)."
          ]
        },
        {
          "id": "dsa_sort_search_dp",
          "number": 5,
          "subject_id": 2,
          "read_minutes": 10,
          "priority": "High Importance",
          "title_en": "Sorting, Binary Search, Greedy & Dynamic Programming",
          "title_bn": "সর্টিং, বাইনারি সার্চ, গ্রিডি ও ডাইনামিক প্রোগ্রামিং",
          "summary": "Master the #1 Sorting Algorithms comparison table, understand QuickSort's pivot trap and the Ω(n log n) lower bound, trace overflow-safe Binary Search, and know exactly when Greedy fails and DP wins.",
          "intuition": {
            "title": "Simple Real-World Analogy",
            "text": "Greedy is like a cashier making change by always grabbing the biggest banknote first — fast and simple, and it works for standard Taka notes, but fails on weird coin systems (e.g., coins `{1, 3, 4}` for `6`: Greedy grabs `4+1+1` = 3 coins, whereas `3+3` = 2 coins!). Dynamic Programming (DP) is like keeping a smart notebook of solved sub-problems so you never waste time re-solving the same sub-problem twice, guaranteeing the true global optimum."
          },
          "sections": [
            {
              "heading": "1. Master Sorting Algorithms Comparison Table (Memorize!)",
              "intro": "Stable means equal keys keep their original relative order. In-Place means `O(1)` (or `O(log n)` stack) extra memory.",
              "table": {
                "headers": [
                  "Algorithm",
                  "Best",
                  "Average",
                  "Worst",
                  "Extra Space",
                  "Stable?",
                  "In-Place?"
                ],
                "rows": [
                  [
                    "Bubble Sort (opt.)",
                    "`O(n)`",
                    "`O(n²)`",
                    "`O(n²)`",
                    "`O(1)`",
                    "Yes",
                    "Yes"
                  ],
                  [
                    "Selection Sort",
                    "`O(n²)`",
                    "`O(n²)`",
                    "`O(n²)`",
                    "`O(1)`",
                    "No",
                    "Yes"
                  ],
                  [
                    "Insertion Sort",
                    "`O(n)`",
                    "`O(n²)`",
                    "`O(n²)`",
                    "`O(1)`",
                    "Yes",
                    "Yes"
                  ],
                  [
                    "Merge Sort",
                    "`O(n log n)`",
                    "`O(n log n)`",
                    "`O(n log n)`",
                    "`O(n)`",
                    "Yes",
                    "No"
                  ],
                  [
                    "Quick Sort",
                    "`O(n log n)`",
                    "`O(n log n)`",
                    "`O(n²)`",
                    "`O(log n)` avg",
                    "No",
                    "Yes"
                  ],
                  [
                    "Heap Sort",
                    "`O(n log n)`",
                    "`O(n log n)`",
                    "`O(n log n)`",
                    "`O(1)`",
                    "No",
                    "Yes"
                  ],
                  [
                    "Counting Sort",
                    "`O(n + k)`",
                    "`O(n + k)`",
                    "`O(n + k)`",
                    "`O(n + k)`",
                    "Yes",
                    "No"
                  ],
                  [
                    "Radix Sort",
                    "`O(d(n + k))`",
                    "`O(d(n + k))`",
                    "`O(d(n + k))`",
                    "`O(n + k)`",
                    "Yes",
                    "No"
                  ]
                ]
              }
            },
            {
              "heading": "2. QuickSort Worst Case, Lower Bound & Choosing the Right Sort",
              "bullets": [
                "QuickSort O(n²) Worst Case: Picking the first or last element as pivot on an ALREADY SORTED (or reverse-sorted) array creates partitions of size `0` and `n − 1` → `T(n) = T(n − 1) + O(n) = O(n²)`!",
                "How to Fix QuickSort: Use a Randomized Pivot or Median-of-Three Pivot (median of first, middle, last) so expected runtime stays `O(n log n)` (with great CPU cache locality, making QuickSort fastest in practice).",
                "Comparison-Sort Lower Bound Ω(n log n): Any comparison-based sort maps to a binary decision tree with at least `n!` leaves (all permutations). Minimum height = `log₂(n!) = Ω(n log n)`. Counting and Radix Sort beat `O(n log n)` ONLY because they are non-comparison sorts!",
                "Quick Selector Guide: Nearly sorted / tiny array → Insertion Sort (`O(n)` best); Linked Lists → Merge Sort (no random access needed, stable); Guaranteed `O(n log n)` + `O(1)` space → Heap Sort; Small integer range `k` → Counting Sort."
              ]
            },
            {
              "heading": "3. Binary Search (O(log n) & Overflow-Safe Midpoint)",
              "intro": "Precondition: Array MUST be sorted and support `O(1)` random access. Maximum comparisons for `n` items = `⌊log₂ n⌋ + 1` (1,000,000 sorted records take at most 20 comparisons!).",
              "code": "// Overflow-safe Iterative Binary Search (Time: O(log n), Space: O(1))\nint binarySearch(int arr[], int n, int target) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2; // Avoids (low + high) integer overflow!\n        if (arr[mid] == target) return mid;\n        else if (arr[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}\n\nWORKED TRACE: arr = [5, 12, 19, 27, 34, 48, 63], target = 48\n  Step 1: low=0, high=6 → mid = 0 + (6-0)/2 = 3 → arr[3]=27 < 48 → low = 4\n  Step 2: low=4, high=6 → mid = 4 + (6-4)/2 = 5 → arr[5]=48 == 48 → FOUND at index 5!"
            },
            {
              "heading": "4. Greedy vs Dynamic Programming (With Worked Knapsack Proof!)",
              "table": {
                "headers": [
                  "Dimension",
                  "Greedy Algorithm",
                  "Dynamic Programming (DP)"
                ],
                "rows": [
                  [
                    "Core Idea",
                    "Make the best local choice right now; never revisit past decisions",
                    "Break into overlapping subproblems, cache answers, combine for global optimum"
                  ],
                  [
                    "Required Properties",
                    "Greedy-Choice Property + Optimal Substructure",
                    "Overlapping Subproblems + Optimal Substructure"
                  ],
                  [
                    "Implementation Styles",
                    "Usually sort first + single scan (or Min-Heap)",
                    "Memoization (Top-Down recursion + cache) or Tabulation (Bottom-Up loop table)"
                  ],
                  [
                    "Knapsack Verdict",
                    "Fractional Knapsack → Greedy WORKS (`O(n log n)` by `value/weight`)",
                    "0/1 Knapsack → Greedy FAILS! Requires DP (`O(nW)` pseudo-polynomial)"
                  ],
                  [
                    "Classic Exam Problems",
                    "Activity Selection (sort by earliest finish), Huffman Coding, Fractional Knapsack, Prim's, Kruskal's, Dijkstra",
                    "0/1 Knapsack (`O(nW)`), LCS (`O(mn)`), Coin Change (`O(n·Amt)`), Fibonacci (`O(n)`), Matrix Chain (`O(n³)`), Floyd-Warshall"
                  ]
                ]
              },
              "code": "CLASSIC KNAPSACK PROOF: Capacity W = 50\n  Items:  A (w=10, v=60, ratio=6)  |  B (w=20, v=100, ratio=5)  |  C (w=30, v=120, ratio=4)\n\n  1) FRACTIONAL KNAPSACK (Greedy by highest value/weight ratio):\n     Take full A (10, v=60) + full B (20, v=100) + 2/3 of C (20, v=80)\n     Total Value = 60 + 100 + 80 = 240  --> OPTIMAL!\n\n  2) 0/1 KNAPSACK (Cannot split items!):\n     Greedy takes A (10, 60) + B (20, 100) → weight 30 (C won't fit!) → Value = 160 (WRONG!)\n     DP takes B (20, 100) + C (30, 120)    → weight 50                → Value = 220 (OPTIMAL!)\n\n  Bonus DP Favorites:\n   • LCS(\"AGGTAB\", \"GXTXAYB\") = \"GTAB\" (length 4) in O(m·n)\n   • Coin Change for target 6 with coins {1, 3, 4}: Greedy gives 4+1+1 (3 coins), DP gives 3+3 (2 coins)!"
            }
          ],
          "exam_traps": [
            "Fractional Knapsack = Greedy (`O(n log n)`), 0/1 Knapsack = DP (`O(nW)`)! Never pick Greedy for 0/1 Knapsack — it fails as proven above (160 vs 220).",
            "In Binary Search, writing `mid = (low + high) / 2` can cause signed integer overflow for huge arrays; always use `mid = low + (high - low) / 2`.",
            "Selection Sort is NOT stable in standard array form and ALWAYS takes `O(n²)` even on an already-sorted array (unlike Insertion Sort and optimized Bubble Sort, which take `O(n)` best case!).",
            "In Activity Selection, sorting by earliest start time or shortest duration FAILS — you MUST sort greedily by earliest finish time (`O(n log n)`)."
          ],
          "quick_recap": [
            "Guaranteed `O(n log n)` worst case: Merge Sort (stable, `O(n)` space) & Heap Sort (unstable, `O(1)` space). QuickSort is `O(n log n)` avg, `O(n²)` worst.",
            "Comparison sorts cannot beat `Ω(n log n)`; Counting (`O(n+k)`) and Radix (`O(d(n+k))`) are non-comparison linear-time sorts.",
            "Binary Search requires sorted random-access data, runs in `O(log n)`, max `⌊log₂ n⌋ + 1` comparisons.",
            "DP needs Overlapping Subproblems + Optimal Substructure (0/1 Knapsack, LCS, Coin Change); Greedy needs Greedy-Choice Property (Fractional Knapsack, Activity Selection, Huffman)."
          ]
        }
      ]
    },
    {
      "subject_id": 3,
      "title_en": "Database Management Systems",
      "title_bn": "ডেটাবেইস ম্যানেজমেন্ট সিস্টেম ও SQL",
      "short_label": "DBMS & SQL",
      "chapters": [
        {
          "id": "dbms_sql_queries",
          "number": 1,
          "subject_id": 3,
          "read_minutes": 11,
          "priority": "Tier 1 — Must-Master",
          "title_en": "SQL Queries: DDL/DML/DCL, Joins, Subqueries, GROUP BY & Views",
          "title_bn": "SQL কুয়েরি (DDL, DML, Joins, Subqueries, Views, Aggregation)",
          "summary": "Master Bangladesh Bank AD (ICT)'s #1 DBMS scoring topic — SQL command categories, logical execution order, DELETE vs TRUNCATE vs DROP, every JOIN with exact row counts, Views, and live-verified banking SQL queries.",
          "intuition": {
            "title": "Simple Real-World Analogy: The Bank Vault & Filing Room",
            "text": "Think of a relational database as a central bank's record room. `DDL` commands build or demolish the steel filing cabinets (tables). `DML` commands insert, read, edit, or shred individual customer folders (rows) inside those cabinets. `DCL` decides which officers hold keys to which cabinets (`GRANT` / `REVOKE`), while `TCL` stamps a transaction as officially finalized (`COMMIT`) or cancels a mistake (`ROLLBACK`). When you run a `JOIN`, you simply match a customer's ID folder from the `Customers` cabinet with their deposit folders in the `Accounts` cabinet!"
          },
          "sections": [
            {
              "heading": "1. SQL Command Categories (DDL, DML, DCL, TCL) & Views",
              "intro": "Every SQL exam begins by testing which command belongs to which language subset — especially `TRUNCATE` (DDL, NOT DML!) and `SELECT` (DML / DQL).",
              "table": {
                "headers": [
                  "Category",
                  "Full Name",
                  "Core SQL Commands",
                  "Affects",
                  "Rollback Support"
                ],
                "rows": [
                  [
                    "DDL",
                    "Data Definition Language",
                    "`CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`",
                    "Table schema / structure",
                    "Auto-committed in Oracle/MySQL (generally cannot roll back)"
                  ],
                  [
                    "DML",
                    "Data Manipulation Language",
                    "`SELECT`, `INSERT`, `UPDATE`, `DELETE`",
                    "Table rows / data",
                    "Yes (until `COMMIT` is issued)"
                  ],
                  [
                    "DCL",
                    "Data Control Language",
                    "`GRANT`, `REVOKE`",
                    "User privileges & security",
                    "Auto-committed (administrative)"
                  ],
                  [
                    "TCL",
                    "Transaction Control Language",
                    "`COMMIT`, `ROLLBACK`, `SAVEPOINT`",
                    "DML transaction state",
                    "Controls undo/commit of DML changes"
                  ]
                ]
              },
              "bullets": [
                "DQL Clarification: Some textbooks list `SELECT` separately as DQL (Data Query Language), while classic ANSI/ISO exams classify `SELECT` under DML.",
                "Views (Virtual Tables): Created via `CREATE VIEW v_dhaka AS SELECT ...`. A standard view stores ONLY the SQL query definition (zero duplicated rows) and enforces security by hiding sensitive columns like NID or salary.",
                "Updatable View Rules: You CANNOT run `INSERT`/`UPDATE`/`DELETE` through a view if its query uses `DISTINCT`, `GROUP BY`, `HAVING`, aggregate functions (`SUM`, `COUNT`), set operators (`UNION`), or multi-table joins (in standard SQL).",
                "Materialized View: Unlike a normal view, a Materialized View physically stores the precomputed result on disk for fast analytics (must be refreshed periodically)."
              ]
            },
            {
              "heading": "2. SQL Logical Execution Order (Why WHERE Cannot Use Aggregates!)",
              "intro": "You WRITE `SELECT` first, but the database engine executes clauses in a strict logical pipeline. Memorize this order — it instantly explains 5+ classic SQL MCQ traps!",
              "code": "SQL Logical Execution Order (Step 1 -> Step 9):\n\n  1. FROM      -> Pick source table(s)\n  2. JOIN      -> Combine tables using ON condition\n  3. WHERE     -> Filter individual RAW rows (NO aggregates allowed here!)\n  4. GROUP BY  -> Bucket surviving rows into groups\n  5. HAVING    -> Filter GROUPS (aggregates like SUM(), COUNT() allowed here!)\n  6. SELECT    -> Compute expressions, aggregates & assign column aliases\n  7. DISTINCT  -> Remove duplicate output rows\n  8. ORDER BY  -> Sort final result (ASC default, or DESC)\n  9. LIMIT / OFFSET -> Return only the requested top N rows",
              "bullets": [
                "WHERE vs HAVING Rule: `WHERE` runs BEFORE `GROUP BY`, so `WHERE SUM(balance) > 100000` causes a syntax error! Always filter individual rows in `WHERE` and grouped aggregates in `HAVING`.",
                "Column Alias Trap: Because `SELECT` runs at Step 6, a column alias like `balance * 1.05 AS new_bal` CANNOT be referenced in `WHERE` (Step 3) in standard SQL, but CAN be used in `ORDER BY` (Step 8)!",
                "GROUP BY Golden Rule: Every non-aggregated column in the `SELECT` list MUST appear in the `GROUP BY` clause (e.g., `SELECT branch, COUNT(*) FROM Accounts GROUP BY branch;`).",
                "Aggregates Ignore NULLs: `COUNT(*)` counts ALL rows (including `NULL`s), whereas `COUNT(col)`, `SUM(col)`, `AVG(col)`, `MIN(col)`, and `MAX(col)` completely ignore `NULL` values!"
              ]
            },
            {
              "heading": "3. DELETE vs TRUNCATE vs DROP (Guaranteed Exam Table)",
              "intro": "These three commands all remove data, yet behave very differently in logging, speed, rollback, and schema retention.",
              "table": {
                "headers": [
                  "Feature",
                  "DELETE",
                  "TRUNCATE",
                  "DROP"
                ],
                "rows": [
                  [
                    "SQL Category",
                    "DML",
                    "DDL",
                    "DDL"
                  ],
                  [
                    "What It Removes",
                    "Selected rows (or all rows if no `WHERE`)",
                    "ALL rows at once (keeps empty table)",
                    "ALL rows + table structure, indexes & privileges"
                  ],
                  [
                    "WHERE Clause",
                    "Supported (`DELETE FROM t WHERE ...`)",
                    "NOT allowed",
                    "NOT allowed"
                  ],
                  [
                    "Speed & Logging",
                    "Slower (logs each deleted row)",
                    "Very fast (deallocates data pages)",
                    "Very fast (removes catalog entry)"
                  ],
                  [
                    "Rollback",
                    "Yes (via `ROLLBACK` before `COMMIT`)",
                    "No in Oracle/MySQL (DDL auto-commits)",
                    "No (table is permanently gone)"
                  ],
                  [
                    "AUTO_INCREMENT / Triggers",
                    "Counter kept; fires `DELETE` triggers",
                    "Resets counter to seed; does NOT fire row triggers",
                    "Everything destroyed"
                  ]
                ]
              }
            },
            {
              "heading": "4. All SQL Joins Visual Guide & Exact Row Counts",
              "intro": "Suppose `Customers` has 4 rows (`cust_id`: `1, 2, 3, 4`) and `Accounts` has 5 rows (`cust_id`: `1, 1, 2, 3, 5`). Notice `cust_id = 1` has 2 accounts, `cust_id = 4` has NO account, and `acc 105` (`cust_id = 5`) has NO matching customer.",
              "table": {
                "headers": [
                  "Join Type",
                  "Rows Kept",
                  "Unmatched Columns",
                  "Result on Sample (4 vs 5 rows)",
                  "Banking Use Case"
                ],
                "rows": [
                  [
                    "INNER JOIN",
                    "Only matching pairs on both sides",
                    "Dropped",
                    "4 rows (`cust_id`: 1, 1, 2, 3)",
                    "Customers who actually hold accounts"
                  ],
                  [
                    "LEFT (OUTER) JOIN",
                    "ALL left rows + matching right rows",
                    "`NULL` on right side",
                    "5 rows (adds `cust_id=4` with `NULL` acc)",
                    "All customers, even those with 0 accounts"
                  ],
                  [
                    "RIGHT (OUTER) JOIN",
                    "ALL right rows + matching left rows",
                    "`NULL` on left side",
                    "5 rows (adds `acc=105` with `NULL` cust)",
                    "Detect orphan accounts lacking customer info"
                  ],
                  [
                    "FULL (OUTER) JOIN",
                    "ALL rows from BOTH tables",
                    "`NULL` on whichever side misses",
                    "6 rows (4 matched + `cust 4` + `acc 105`)",
                    "Full reconciliation audit between two ledgers"
                  ],
                  [
                    "CROSS JOIN",
                    "Cartesian product (every pair)",
                    "N/A (no `ON` condition)",
                    "`4 × 5 = 20` rows",
                    "Generate every `(Branch × Currency)` matrix"
                  ],
                  [
                    "SELF JOIN",
                    "Table joined to ITSELF using aliases",
                    "Depends on `INNER`/`LEFT`",
                    "Matches rows within one table",
                    "Find each employee and their manager name"
                  ]
                ]
              },
              "bullets": [
                "CROSS JOIN Formula: If Table A has `m` rows and Table B has `n` rows, `A CROSS JOIN B` ALWAYS yields `m × n` rows (forgetting the `ON` clause accidentally produces a Cartesian explosion!).",
                "SELF JOIN Requirement: You MUST assign two distinct table aliases (e.g., `FROM Employee e JOIN Employee m ON e.mgr_id = m.emp_id`) so SQL knows which copy is which.",
                "NATURAL JOIN Risk: Automatically joins on ALL columns sharing the same name — dangerous in production if a column like `updated_at` happens to match unintentionally."
              ]
            },
            {
              "heading": "5. Worked Banking SQL Examples (Verified Live in SQLite)",
              "intro": "Every query and output below was executed and verified directly against a live SQL database. Study the `DISTINCT`, `HAVING`, `NOT IN` NULL trap, and `AVG` behavior carefully!",
              "code": "-- Sample Data:\n-- Customers: (1,'Rahim','Dhaka'), (2,'Karim','Chattogram'),\n--            (3,'Nadia','Dhaka'), (4,'Tarek','Sylhet')\n-- Accounts (acc_id, cust_id, branch, balance, bonus):\n--   (101, 1, 'Motijheel', 80000, 2000)\n--   (102, 1, 'Gulshan',   60000, NULL)\n--   (103, 2, 'Agrabad',   95000, 3000)\n--   (104, 3, 'Motijheel', 95000, 1000)\n--   (105, 5, 'Banani',    40000, NULL)\n\n-- 1) 2nd Highest Balance (Two Safe Ways — Watch the Tie at 95,000!):\nSELECT MAX(balance) FROM Accounts\nWHERE balance < (SELECT MAX(balance) FROM Accounts);\n-- Output: 80000  (Handles duplicates automatically!)\n\nSELECT DISTINCT balance FROM Accounts\nORDER BY balance DESC LIMIT 1 OFFSET 1;\n-- Output: 80000  (Without DISTINCT, LIMIT 1 OFFSET 1 wrongly returns 95000!)\n\n-- 2) Customers with Total Deposit > 100,000 (JOIN + GROUP BY + HAVING):\nSELECT c.name, SUM(a.balance) AS total_deposit\nFROM Customers c\nINNER JOIN Accounts a ON c.cust_id = a.cust_id\nGROUP BY c.cust_id, c.name\nHAVING SUM(a.balance) > 100000\nORDER BY total_deposit DESC;\n-- Output: ('Rahim', 140000)   [80000 + 60000 = 140000]\n\n-- 3) EXISTS vs IN (Customers who have at least one account):\nSELECT c.name FROM Customers c\nWHERE EXISTS (SELECT 1 FROM Accounts a WHERE a.cust_id = c.cust_id);\n-- Output: Rahim, Karim, Nadia  (EXISTS short-circuits on 1st match -> fast!)\n\n-- 4) UNION vs UNION ALL (Combine cust_id from both tables):\n-- UNION     -> 5 rows: [1, 2, 3, 4, 5]          (removes duplicates, slower)\n-- UNION ALL -> 9 rows: [1, 2, 3, 4, 1, 1, 2, 3, 5] (keeps duplicates, faster)\n\n-- 5) NULL Traps (Three-Valued Logic: TRUE / FALSE / UNKNOWN):\nSELECT COUNT(*), COUNT(bonus), SUM(bonus), AVG(bonus) FROM Accounts;\n-- Output: 5, 3, 6000, 2000.0   (AVG divides 6000 by 3 non-NULLs, NOT 5!)\n\nSELECT COUNT(*) FROM Accounts WHERE bonus = NULL;    -- Output: 0 (WRONG!)\nSELECT COUNT(*) FROM Accounts WHERE bonus IS NULL;   -- Output: 2 (CORRECT!)",
              "bullets": [
                "NOT IN + NULL Killer Trap: If a subquery returns EVEN ONE `NULL`, `WHERE cust_id NOT IN (SELECT cust_id FROM Accounts)` returns `0 rows` because `x != NULL` evaluates to `UNKNOWN`! Always prefer `NOT EXISTS` when `NULL`s are possible.",
                "UNION Compatibility: Both `SELECT` queries in `UNION` / `UNION ALL` must have the exact same number of columns with compatible data types."
              ]
            }
          ],
          "exam_traps": [
            "`TRUNCATE` is a DDL command (NOT DML!) — it cannot take a `WHERE` clause, resets auto-increment counters, and auto-commits in Oracle/MySQL.",
            "In SQL, `col = NULL` and `col != NULL` NEVER evaluate to `TRUE` (they yield `UNKNOWN`!). Always use `IS NULL` or `IS NOT NULL`.",
            "Using `ORDER BY balance DESC LIMIT 1 OFFSET 1` WITHOUT `DISTINCT` returns the 1st highest value again if there is a tie for 1st place!",
            "`COUNT(*)` counts `NULL` rows, while `COUNT(col)` and `AVG(col)` skip `NULL`s — so `AVG(bonus)` for `(2000, NULL, 3000, 1000, NULL)` is `6000 / 3 = 2000`, NOT `1200`!",
            "`NOT IN` returns ZERO rows whenever the subquery result contains a `NULL`; use `NOT EXISTS` to stay immune to `NULL` values."
          ],
          "quick_recap": [
            "Logical Execution Order: `FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`.",
            "Use `WHERE` for individual rows before grouping; use `HAVING` for aggregate conditions after `GROUP BY`.",
            "`DELETE` (DML, `WHERE`, rollbackable) vs `TRUNCATE` (DDL, all rows, fast) vs `DROP` (DDL, destroys table).",
            "2nd highest value safely: `SELECT MAX(x) FROM T WHERE x < (SELECT MAX(x) FROM T)` or `SELECT DISTINCT x ... LIMIT 1 OFFSET 1`.",
            "`UNION` removes duplicates (slower sort/hash); `UNION ALL` preserves all duplicates (faster)."
          ]
        },
        {
          "id": "dbms_normalization_er",
          "number": 2,
          "subject_id": 3,
          "read_minutes": 12,
          "priority": "Tier 1 — Must-Master",
          "title_en": "ER Modeling, Keys, Functional Dependencies & Normalization (1NF–BCNF)",
          "title_bn": "ER মডেলিং, কী-সমূহ, ফাংশনাল ডিপেন্ডেন্সি ও নরমালাইজেশন",
          "summary": "Eliminate database redundancy and anomalies — master the Keys hierarchy, ER diagram notation, attribute closure (X+), candidate key discovery, 1NF to BCNF/4NF rules, and lossless-join vs dependency-preserving decompositions.",
          "intuition": {
            "title": "Simple Real-World Analogy: The Key to One Fact in One Place",
            "text": "Imagine a bank spreadsheet that repeats 'Motijheel Branch, Dhaka-1000, Manager: Mr. Kamal' on all 50,000 customer account rows. If Mr. Kamal transfers to Gulshan, a clerk must update 50,000 rows — miss just one, and the bank's records contradict each other! Normalization is simply the art of storing every fact in ONE authoritative place ('The Key, the Whole Key, and Nothing But the Key') and connecting tables cleanly with Foreign Keys."
          },
          "sections": [
            {
              "heading": "1. Keys Hierarchy & ER Diagram Mapping Essentials",
              "intro": "Think of keys as nested Russian dolls: Every Primary Key is a Candidate Key, and every Candidate Key is a Super Key — but NOT vice versa!",
              "table": {
                "headers": [
                  "Key Type",
                  "Exact Definition",
                  "NULL Allowed?",
                  "Example in Customer(nid, email, acc_no, name)"
                ],
                "rows": [
                  [
                    "Super Key (SK)",
                    "Any attribute set that uniquely identifies every row (may contain extra attributes)",
                    "Optional (except PK)",
                    "`{nid}`, `{nid, name}`, `{email, acc_no}`"
                  ],
                  [
                    "Candidate Key (CK)",
                    "Minimal Super Key — removing ANY attribute breaks uniqueness",
                    "Usually NOT NULL",
                    "`{nid}`, `{email}`, `{acc_no}`"
                  ],
                  [
                    "Primary Key (PK)",
                    "The ONE Candidate Key chosen by the DBA as main identifier",
                    "NEVER `NULL` (Entity Integrity)",
                    "`{nid}` (chosen as PK)"
                  ],
                  [
                    "Alternate Key",
                    "All remaining Candidate Keys NOT chosen as Primary Key",
                    "Depends on `UNIQUE` rule",
                    "`{email}`, `{acc_no}`"
                  ],
                  [
                    "Composite Key",
                    "A Candidate/Primary Key made of 2 or more attributes together",
                    "NO part of PK can be `NULL`",
                    "`(acc_no, txn_date, seq_no)`"
                  ],
                  [
                    "Foreign Key (FK)",
                    "Column(s) referencing a PK/UNIQUE key of another (or same) table",
                    "YES, unless `NOT NULL` (Referential Integrity)",
                    "`Accounts.cust_nid` → `Customers.nid`"
                  ]
                ]
              },
              "bullets": [
                "Referential Integrity Actions: When a referenced parent row is deleted, `ON DELETE CASCADE` deletes child rows automatically, `ON DELETE SET NULL` blanks the FK, and `ON DELETE RESTRICT` blocks deletion if children exist.",
                "Strong vs Weak Entity: A Strong Entity (single rectangle) has its own Primary Key (`Loan`). A Weak Entity (double rectangle, e.g., `Loan_Payment`) lacks a standalone PK — it uses a Partial Key (dashed underline, `payment_no`) plus its owner's PK through an Identifying Relationship (double diamond) with Total Participation (double line).",
                "ER Attributes & Cardinalities: Multivalued attribute = double oval (`phone_numbers` → separate table); Derived attribute = dashed oval (`age` computed from `dob`). In relational mapping, `1:N` puts the PK of the `1`-side as an FK on the `N`-side, whereas `M:N` ALWAYS requires a new Junction/Bridge table!"
              ]
            },
            {
              "heading": "2. Why Normalize? The 3 Data Anomalies (Bank Account Example)",
              "intro": "Suppose an unnormalized table `Account_Branch(Acc_No, Cust_Name, Branch_Code, Branch_City)` stores customer accounts together with branch details:",
              "table": {
                "headers": [
                  "Anomaly Type",
                  "What Goes Wrong in Account_Branch",
                  "How Normalization Fixes It"
                ],
                "rows": [
                  [
                    "Insertion Anomaly",
                    "Cannot record a brand-new `Branch_Code` (`B09`, Sylhet) until at least one customer opens an account there (`Acc_No` is PK and cannot be `NULL`).",
                    "Store branches in their own `Branch(Branch_Code, Branch_City)` table."
                  ],
                  [
                    "Update Anomaly",
                    "If Branch `B01` relocates, you must update `Branch_City` across thousands of account rows; missing one creates inconsistent data.",
                    "`Branch_City` lives in ONE single row of `Branch`."
                  ],
                  [
                    "Deletion Anomaly",
                    "Closing the last remaining account at Branch `B05` accidentally wipes out all information about Branch `B05` itself!",
                    "Deleting from `Account` never touches the `Branch` table."
                  ]
                ]
              }
            },
            {
              "heading": "3. The Normal Forms Ladder (1NF → 2NF → 3NF → BCNF → 4NF)",
              "intro": "Every higher normal form is strictly stronger than the one below it (`BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF`). Memorize the exact formal test for every nontrivial Functional Dependency `X → Y` (where `Y ⊄ X`).",
              "table": {
                "headers": [
                  "Normal Form",
                  "Formal Rule",
                  "Eliminates",
                  "Instant Exam Test"
                ],
                "rows": [
                  [
                    "1NF",
                    "Every cell holds a single atomic (indivisible) value; no repeating groups",
                    "Multivalued / nested attributes",
                    "Any comma-separated list like `'0171.., 0181..'` violates 1NF"
                  ],
                  [
                    "2NF",
                    "In 1NF + NO non-prime attribute depends on a proper subset of ANY candidate key",
                    "Partial Dependencies",
                    "If ALL candidate keys have only 1 attribute, 1NF is AUTOMATICALLY in 2NF!"
                  ],
                  [
                    "3NF",
                    "For every nontrivial FD `X → Y`: `X` is a Super Key OR `Y` is a Prime Attribute",
                    "Transitive Dependencies (`Key → Non-Key → Non-Key`)",
                    "Check LHS is Super Key; if not, check if EVERY attribute in `Y` belongs to some CK"
                  ],
                  [
                    "BCNF",
                    "For every nontrivial FD `X → Y`: `X` MUST be a Super Key (no exceptions!)",
                    "ALL FD-based redundancy (even prime-attribute anomalies)",
                    "Left-hand side `X` of EVERY nontrivial FD must be a Super Key"
                  ],
                  [
                    "4NF",
                    "In BCNF + for every nontrivial Multivalued Dependency `X →→ Y`, `X` is a Super Key",
                    "Independent Multivalued Dependencies (MVDs)",
                    "E.g., `(Emp, Skill, Language)` where skills & languages are independent"
                  ]
                ]
              },
              "bullets": [
                "Prime vs Non-Prime Attribute: An attribute is Prime if it appears in AT LEAST ONE Candidate Key; otherwise it is Non-Prime.",
                "Armstrong's Axioms (Sound & Complete): Reflexivity (`Y ⊆ X ⇒ X → Y`), Augmentation (`X → Y ⇒ XZ → YZ`), and Transitivity (`X → Y, Y → Z ⇒ X → Z`). Useful shortcuts: Union (`X → Y, X → Z ⇒ X → YZ`) and Decomposition (`X → YZ ⇒ X → Y, X → Z`)."
              ]
            },
            {
              "heading": "4. Worked Examples: Closure (X+), Candidate Keys & 3NF vs BCNF",
              "intro": "Finding Candidate Keys via Attribute Closure (`X+`) and testing Lossless Join / Dependency Preservation are the #1 BUET & DU CSE DBMS analytical problems!",
              "code": "WORKED EXAMPLE A — Find Candidate Key & Highest Normal Form:\n  Relation: R(A, B, C, D, E)\n  FDs:      { A -> B,  BC -> D,  D -> E }\n\n  Step 1 (Essential Attributes): Attributes NEVER on any RHS = {A, C}.\n         Every Candidate Key MUST contain {A, C}!\n  Step 2 (Compute Closure (AC)+):\n         Start:  {A, C}\n         A -> B: {A, B, C}\n         BC-> D: {A, B, C, D}\n         D -> E: {A, B, C, D, E} = ALL attributes of R!\n  Result: Unique Candidate Key = {AC}.\n          Prime attributes = {A, C}; Non-Prime = {B, D, E}.\n  Step 3 (Check Normal Form):\n         A -> B: Non-prime B depends on proper subset A of key AC -> PARTIAL DEPENDENCY!\n         Also D -> E (non-prime -> non-prime) is a Transitive Dependency.\n         Highest Normal Form = 1NF (violates 2NF).\n\nWORKED EXAMPLE B — Classic 3NF (NOT BCNF!) & Decomposition Trade-Off:\n  Relation: R(C, T, O)  [C = Cust_ID, T = Loan_Type, O = Officer]\n  FDs:      { CT -> O,  O -> T }  (Each officer handles only 1 loan type)\n\n  Candidate Keys (verified): {CT} and {CO}\n    Check (CT)+ = {C, T, O} = R   |   Check (CO)+ = {C, O, T} = R\n  Prime Attributes = {C, T, O} (ALL attributes are prime!)\n  Check 3NF: For O -> T, O is not a superkey, BUT T is a Prime Attribute -> 3NF PASSES!\n  Check BCNF: For O -> T, LHS O is NOT a superkey -> BCNF FAILS!\n\n  BCNF Decomposition: R1(O, T) and R2(C, O)\n    1) Lossless Join Test: R1 ∩ R2 = {O}, and O+ = {O, T} = R1 (O is superkey of R1) -> LOSSLESS!\n    2) Dependency Preservation: FD (CT -> O) spans R1 and R2 -> NOT preserved!",
              "bullets": [
                "Binary Lossless Join Formula: Splitting `R` into `R1` and `R2` is Lossless Join if and only if `(R1 ∩ R2) → R1` OR `(R1 ∩ R2) → R2` holds (their common attribute must be a superkey of at least one piece).",
                "3NF vs BCNF Golden Theorem: Every relation can ALWAYS be decomposed into 3NF that is BOTH Lossless Join AND Dependency Preserving. BCNF ALWAYS guarantees Lossless Join, but does NOT always preserve all dependencies!"
              ]
            }
          ],
          "exam_traps": [
            "A Foreign Key CAN contain `NULL` values and duplicate values (unless constrained with `NOT NULL` / `UNIQUE`), whereas a Primary Key can NEVER contain `NULL` or duplicates.",
            "Do NOT assume a relation with 2 attributes is only 2NF — ANY binary relation `R(A, B)` is ALWAYS in BCNF (no nontrivial FD can have a non-superkey LHS)!",
            "If EVERY attribute of a table belongs to at least one Candidate Key (zero non-prime attributes), the table is automatically in 3NF — yet it can STILL violate BCNF (as in `CT → O, O → T`).",
            "In `X → Y` (2NF check), partial dependency means a non-prime attribute depends on a proper subset of ANY candidate key — not just the primary key!",
            "Normalization reduces redundancy and speeds up updates, but excessive normalization increases the number of `JOIN`s needed for read queries (hence OLAP systems often denormalize!)."
          ],
          "quick_recap": [
            "Keys Hierarchy: Primary Key ⊂ Candidate Key (minimal) ⊂ Super Key; Alternate Keys = other Candidate Keys.",
            "1NF = atomic values; 2NF = no partial dependency; 3NF = no transitive dependency (`X` superkey OR `Y` prime); BCNF = `X` MUST be a superkey.",
            "Shortcut for Candidate Keys: Find attributes never appearing on the RHS of any FD — they MUST belong to every Candidate Key; compute their closure `X+`.",
            "Binary Lossless Join holds iff `(R1 ∩ R2)` is a superkey of `R1` or `R2`.",
            "3NF guarantees Lossless Join + Dependency Preservation; BCNF guarantees Lossless Join only (may sacrifice dependency preservation)."
          ]
        },
        {
          "id": "dbms_transactions_acid",
          "number": 3,
          "subject_id": 3,
          "read_minutes": 11,
          "priority": "High Importance",
          "title_en": "Transactions, ACID Properties, Concurrency Control & Recovery",
          "title_bn": "ট্রানজ্যাকশন, ACID প্রোপার্টি, কনকারেন্সি কন্ট্রোল ও রিকভারি",
          "summary": "Understand how Core Banking Systems protect every single Taka during simultaneous transfers and sudden power failures — ACID properties, SQL isolation levels, conflict serializability precedence graphs, 2PL locking, deadlocks, and WAL crash recovery.",
          "intuition": {
            "title": "Simple Real-World Analogy: The Sealed Bank Transfer Envelope",
            "text": "When you transfer BDT 50,000 from Account A to Account B, two steps occur: debit A (`A = A - 50000`) and credit B (`B = B + 50000`). If the server loses electricity right after debiting A, BDT 50,000 would vanish into thin air! A Database Transaction wraps both steps inside one unbreakable envelope: either BOTH steps finish and are written permanently to the vault ledger, or BOTH are completely undone as if nothing ever happened."
          },
          "sections": [
            {
              "heading": "1. ACID Properties (BDT 50,000 Fund Transfer) & Transaction States",
              "intro": "Every banking IT exam asks which ACID property handles which failure scenario and WHICH internal DBMS component enforces it.",
              "table": {
                "headers": [
                  "Property",
                  "Core Meaning",
                  "BDT 50,000 Transfer (A → B)",
                  "Enforced By (DBMS Module)"
                ],
                "rows": [
                  [
                    "Atomicity (A)",
                    "All-or-Nothing execution",
                    "If crash occurs after debiting A, debit is rolled back so money never disappears",
                    "Recovery Manager (Undo Log)"
                  ],
                  [
                    "Consistency (C)",
                    "DB moves from one valid state to another",
                    "Total `(A + B)` before transfer equals `(A + B)` after; no balance violates `CHECK (bal >= 0)`",
                    "Integrity Constraints + Application Logic"
                  ],
                  [
                    "Isolation (I)",
                    "Concurrent transactions do not interfere",
                    "An audit query running mid-transfer never sees A debited before B is credited",
                    "Concurrency Control Manager (Locks / MVCC)"
                  ],
                  [
                    "Durability (D)",
                    "Committed changes survive crashes forever",
                    "Once 'Transfer Successful' (`COMMIT`) is shown, even a power outage cannot erase it",
                    "Recovery Manager (Redo Log + WAL)"
                  ]
                ]
              },
              "code": "Transaction State Transition Diagram:\n\n                 (Last stmt done)                 (Changes flushed)\n  [ ACTIVE ] ---------------------> [ PARTIALLY  ] -----------------> [ COMMITTED ] --> [ TERMINATED ]\n       |                            [ COMMITTED  ]\n       | (Error / Abort)                  |\n       v                                  | (Disk / system crash before flush)\n  [ FAILED ] <----------------------------+\n       |\n       | (Rollback / Undo changes)\n       v\n  [ ABORTED ] ---> [ TERMINATED ]  (Can be restarted or killed)"
            },
            {
              "heading": "2. Concurrency Anomalies & SQL Isolation Levels",
              "intro": "Running thousands of transactions simultaneously boosts throughput, but weak isolation invites 3 famous read anomalies. Memorize this staircase table!",
              "table": {
                "headers": [
                  "SQL Isolation Level",
                  "Dirty Read",
                  "Non-Repeatable Read",
                  "Phantom Read",
                  "Default In / Concurrency"
                ],
                "rows": [
                  [
                    "READ UNCOMMITTED",
                    "Possible",
                    "Possible",
                    "Possible",
                    "Highest speed (almost never used in banking)"
                  ],
                  [
                    "READ COMMITTED",
                    "Prevented",
                    "Possible",
                    "Possible",
                    "Default in PostgreSQL, Oracle, SQL Server"
                  ],
                  [
                    "REPEATABLE READ",
                    "Prevented",
                    "Prevented",
                    "Possible (ANSI SQL; prevented in MySQL InnoDB)",
                    "Default in MySQL InnoDB"
                  ],
                  [
                    "SERIALIZABLE",
                    "Prevented",
                    "Prevented",
                    "Prevented",
                    "Strictest safety, lowest concurrency"
                  ]
                ]
              },
              "bullets": [
                "Dirty Read (W-R Uncommitted): `T2` reads a balance updated by `T1` BEFORE `T1` commits; then `T1` rolls back — `T2` acted on phantom money that never existed!",
                "Non-Repeatable Read (R-W-R): `T1` reads Account A (`10,000`), then `T2` updates A to `15,000` and commits; when `T1` re-reads Account A, it sees a different value.",
                "Phantom Read (Range Insert/Delete): `T1` counts accounts with `balance > 50000` (gets 10 rows); `T2` INSERTS a new account with `balance = 80000` and commits; `T1` runs the exact same query and suddenly sees 11 rows!",
                "Lost Update (W-W Overwrite): `T1` and `T2` both read balance `1000`, `T1` writes `1200`, and `T2` overwrites it with `1500` — `T1`'s `+200` deposit vanishes!"
              ]
            },
            {
              "heading": "3. Conflict Serializability & Precedence Graph (Worked Test)",
              "intro": "A concurrent schedule is safe if its final result matches SOME serial execution order (`T1 then T2`, or `T2 then T1`). Two operations from DIFFERENT transactions conflict iff they access the SAME data item and AT LEAST ONE is a Write (`R-W`, `W-R`, or `W-W`). Two Reads (`R-R`) NEVER conflict!",
              "code": "How to Test Conflict Serializability (Precedence / Serialization Graph):\n  1. Create one node per transaction (T1, T2, ...).\n  2. Draw a directed edge Ti -> Tj whenever an operation in Ti conflicts\n     with a LATER operation in Tj on the SAME data item.\n  3. CYCLE EXISTS?  -> NOT Conflict Serializable!\n     NO CYCLE (DAG)? -> Conflict Serializable! Topological sort = equivalent serial order.\n\nWORKED SCHEDULE S1 (Verified Conflict Serializable):\n  T1: R(A), W(A),        R(B),        W(B)\n  T2:             R(A),        W(A),        R(B)\n  Conflicting Pairs:\n    - T1:W(A) before T2:R(A)  =>  Edge T1 -> T2\n    - T1:R(A) before T2:W(A)  =>  Edge T1 -> T2\n    - T1:W(A) before T2:W(A)  =>  Edge T1 -> T2\n    - T1:W(B) before T2:R(B)  =>  Edge T1 -> T2\n  Graph has ONLY edge (T1 -> T2) -> ACYCLIC! Equivalent serial order: T1 -> T2.\n\nWORKED SCHEDULE S2 (Verified NOT Conflict Serializable):\n  T1: R(A),        W(A)\n  T2:       R(A),        W(A)\n  Conflicting Pairs:\n    - T1:R(A) before T2:W(A)  =>  Edge T1 -> T2\n    - T2:R(A) before T1:W(A)  =>  Edge T2 -> T1\n  Cycle T1 -> T2 -> T1 detected! -> NOT Conflict Serializable!",
              "bullets": [
                "Conflict vs View Serializability: Every Conflict-Serializable schedule is ALWAYS View-Serializable, but NOT every View-Serializable schedule is Conflict-Serializable (only possible when Blind Writes — writing without reading first — exist).",
                "Recoverable vs Cascadeless (ACA): A schedule is Recoverable if `T2` commits ONLY AFTER every `T1` whose written data `T2` read has committed. A Cascadeless (Avoids Cascading Aborts) schedule allows transactions to read ONLY committed data — every Cascadeless schedule is automatically Recoverable!"
              ]
            },
            {
              "heading": "4. Locking Protocols (2PL, Strict 2PL), Deadlocks & WAL Recovery",
              "intro": "Real banking databases enforce serializability using Lock Managers and guarantee crash recovery using Write-Ahead Logging.",
              "table": {
                "headers": [
                  "Protocol / Mechanism",
                  "Rule",
                  "Guarantees",
                  "Limitation / Note"
                ],
                "rows": [
                  [
                    "Shared (S) vs Exclusive (X) Locks",
                    "`S` for reading, `X` for writing; `S-S` is compatible, all pairs with `X` conflict",
                    "Prevents simultaneous conflicting writes",
                    "Basic locking alone does NOT guarantee serializability"
                  ],
                  [
                    "Basic 2PL (Two-Phase Locking)",
                    "Growing phase (acquire locks only) → Shrinking phase (release locks only)",
                    "Guarantees Conflict Serializability",
                    "Still prone to Deadlocks AND Cascading Rollbacks!"
                  ],
                  [
                    "Strict 2PL",
                    "2PL + hold ALL Exclusive (`X`) locks until `COMMIT` or `ABORT`",
                    "Conflict Serializable + Cascadeless + Recoverable",
                    "Industry standard (still needs deadlock detection/prevention)"
                  ],
                  [
                    "Rigorous 2PL",
                    "Hold BOTH `S` and `X` locks until `COMMIT` or `ABORT`",
                    "Commit order equals serialization order",
                    "Slightly lower concurrency than Strict 2PL"
                  ]
                ]
              },
              "bullets": [
                "Deadlock Detection & Prevention: Detection looks for cycles in a Wait-For Graph and aborts a victim transaction. Timestamp Prevention uses `Wait-Die` (non-preemptive: older waits for younger, younger dies) and `Wound-Wait` (preemptive: older wounds/aborts younger, younger waits for older) — both prevent starvation by keeping the original timestamp on restart!",
                "Write-Ahead Logging (WAL): Before ANY modified (dirty) data page is flushed to disk, its corresponding log record (`<Ti, X, old_val, new_val>`) MUST be written to stable log storage first!",
                "Deferred vs Immediate Update: Deferred Update writes to disk only at commit (needs `REDO` only, no `UNDO`). Immediate Update may write before commit (needs BOTH `UNDO` for uncommitted transactions and `REDO` for committed ones).",
                "Checkpointing & ARIES: A Checkpoint flushes dirty buffers to disk so crash recovery doesn't scan logs from the beginning of time. Modern ARIES recovery runs 3 exact phases: `Analysis` (find dirty pages & active transactions) → `Redo` (repeat history) → `Undo` (roll back losers)."
              ]
            }
          ],
          "exam_traps": [
            "Basic 2PL guarantees Conflict Serializability, NOT Deadlock freedom! Two transactions holding `S` locks trying to upgrade to `X` locks immediately deadlock under 2PL.",
            "Two Read operations (`R1(A)` and `R2(A)`) NEVER conflict — never draw a precedence graph edge between two reads!",
            "In `REPEATABLE READ`, standard ANSI SQL prevents Dirty Reads and Non-Repeatable Reads, but Phantom Reads are still theoretically possible (only `SERIALIZABLE` blocks all three in ANSI SQL).",
            "Do NOT mix up Durability with Atomicity: Atomicity rolls back an incomplete transaction on crash (`UNDO`), whereas Durability ensures an ALREADY committed transaction survives a crash (`REDO`).",
            "In `Wait-Die` vs `Wound-Wait`, remember the older transaction ALWAYS survives in both schemes (older waits in Wait-Die; older kills younger in Wound-Wait)."
          ],
          "quick_recap": [
            "ACID: Atomicity (all-or-nothing, Undo), Consistency (valid state), Isolation (concurrent safety), Durability (survives crash, Redo).",
            "Isolation Staircase: Read Uncommitted → Read Committed (stops Dirty Read) → Repeatable Read (stops Non-Repeatable) → Serializable (stops Phantoms).",
            "Precedence Graph: Cycle = NOT conflict serializable; Acyclic = conflict serializable (topological order = serial schedule).",
            "Strict 2PL holds all `X` locks until commit/abort → guarantees Conflict Serializability AND prevents Cascading Rollbacks.",
            "WAL Rule: Write log record to disk BEFORE writing dirty data page; ARIES runs `Analysis → Redo → Undo`."
          ]
        },
        {
          "id": "dbms_relational_indexing",
          "number": 4,
          "subject_id": 3,
          "read_minutes": 10,
          "priority": "Moderate",
          "title_en": "Relational Algebra, Query Optimization & B/B+ Tree Indexing",
          "title_bn": "রিলেশনাল অ্যালজেব্রা, কুয়েরি অপটিমাইজেশন ও B/B+ ট্রি ইনডেক্সিং",
          "summary": "Bridge theory and high-speed database internals — master Relational Algebra operators (especially Selection, Projection, Join, and Division), heuristic query optimization, index classifications, and why real RDBMS engines rely on B+ Trees.",
          "intuition": {
            "title": "Simple Real-World Analogy: The Book Index vs Scanning Every Page",
            "text": "Imagine searching a 1,000-page banking law book for the word 'RTGS'. Without an index, you scan every single page from 1 to 1,000 (`O(N)` full table scan). With an alphabetical back-of-the-book index (`B+ Tree`), you jump directly to 'R' in 3 quick hops (`O(log N)`). Even better, if you need every term between 'RTGS' and 'SWIFT', a B+ Tree links all leaf pages side-by-side like a chain so you simply read forward without climbing back to the top!"
          },
          "sections": [
            {
              "heading": "1. Relational Algebra Operators & SQL Equivalents",
              "intro": "Relational Algebra is a PROCEDURAL query language (specifies HOW to compute the result using operators), whereas Relational Calculus is NON-PROCEDURAL (specifies WHAT you want). Five operators (`σ, π, ∪, −, ×`) are fundamental; `∩, ⋈, ÷` are derived from them.",
              "table": {
                "headers": [
                  "Operator",
                  "Symbol",
                  "What It Does",
                  "SQL Equivalent",
                  "Key Exam Rule"
                ],
                "rows": [
                  [
                    "Selection",
                    "`σ` (sigma)",
                    "Filters ROWS matching a predicate (`σ_bal>50000(Acc)`)",
                    "`WHERE`",
                    "Degree (cols) unchanged; Cardinality (rows) `<=` input"
                  ],
                  [
                    "Projection",
                    "`π` (pi)",
                    "Picks COLUMNS and removes duplicates (`π_branch(Acc)`)",
                    "`SELECT DISTINCT`",
                    "Relational algebra sets NEVER keep duplicate rows!"
                  ],
                  [
                    "Rename",
                    "`ρ` (rho)",
                    "Renames a relation or its attributes",
                    "`AS` alias",
                    "Needed for self-joins (`ρ_E1(Emp) × ρ_E2(Emp)`)"
                  ],
                  [
                    "Union / Diff / Intersect",
                    "`∪`, `−`, `∩`",
                    "Set operations on two tables",
                    "`UNION`, `EXCEPT`, `INTERSECT`",
                    "Requires Union-Compatibility (same column count & domains)"
                  ],
                  [
                    "Cartesian Product",
                    "`×`",
                    "Pairs every row of `R` with every row of `S`",
                    "`CROSS JOIN`",
                    "Rows = `|R| × |S|`; Columns = `deg(R) + deg(S)`"
                  ],
                  [
                    "Natural Join",
                    "`⋈`",
                    "Equijoin on ALL common attribute names, drops duplicate cols",
                    "`NATURAL JOIN`",
                    "If no common attributes exist, reduces to Cartesian Product `×`!"
                  ],
                  [
                    "Division",
                    "`÷`",
                    "Finds `A` values linked to ALL `B` values (`R(A,B) ÷ S(B)`)",
                    "Double `NOT EXISTS`",
                    "Classic keyword in MCQs: 'for ALL' / 'every branch'!"
                  ]
                ]
              },
              "bullets": [
                "Set Intersection Identity: Intersection is NOT fundamental because `R ∩ S = R − (R − S)`!",
                "Heuristic Query Optimization Rule #1: Always push Selection (`σ`) and Projection (`π`) as far DOWN the query execution tree as possible BEFORE performing Joins (`⋈`) — shrinking a 1,000,000-row table to 500 rows before joining saves massive disk I/O!",
                "Join Ordering: Joins are associative and commutative (`(A ⋈ B) ⋈ C = A ⋈ (B ⋈ C)`), so the optimizer joins the most restrictive (smallest) intermediate tables first."
              ]
            },
            {
              "heading": "2. Database Index Types (Primary, Clustering, Secondary, Dense vs Sparse)",
              "intro": "An index maps search-key values to disk block/record pointers. The physical sort order of the data file determines which index types can exist on a table.",
              "table": {
                "headers": [
                  "Index Type",
                  "Data File Ordered On?",
                  "Dense or Sparse?",
                  "Max Per Table",
                  "How It Works"
                ],
                "rows": [
                  [
                    "Primary Index",
                    "Ordered on Primary Key (unique)",
                    "Sparse (1 entry per disk block)",
                    "1",
                    "Stores first (anchor) key of each block; tiny and ultra-fast"
                  ],
                  [
                    "Clustering Index",
                    "Ordered on non-key field (e.g., `Branch_ID`)",
                    "Sparse (1 entry per distinct value)",
                    "1",
                    "Points to first block holding each group of matching rows"
                  ],
                  [
                    "Secondary Index",
                    "Unordered (or ordered on another column)",
                    "MUST be Dense (1 entry per record)",
                    "Many",
                    "Necessary because matching records are scattered across disk blocks"
                  ]
                ]
              },
              "bullets": [
                "Clustered vs Non-Clustered Limit: A table can have AT MOST ONE Clustered Index (because rows can only be physically sorted in ONE order on disk), but MANY Non-Clustered / Secondary Indexes!",
                "Dense vs Sparse Index: A Dense index has an index entry for EVERY search-key value/record (faster existence check, larger size); a Sparse index has entries for only SOME values (e.g., one per block — requires sorted data file).",
                "Read vs Write Trade-Off: Indexes dramatically speed up `SELECT`, `WHERE`, `JOIN`, and `ORDER BY`, but SLOW DOWN `INSERT`, `UPDATE`, and `DELETE` because every index must be maintained on every write!"
              ]
            },
            {
              "heading": "3. B-Tree vs B+ Tree (Why Oracle, PostgreSQL & MySQL InnoDB Use B+ Trees)",
              "intro": "Both B-Trees and B+ Trees are self-balancing multi-way search trees optimized for disk blocks (minimizing expensive disk seeks). Yet almost every production RDBMS chooses B+ Trees — here is why:",
              "table": {
                "headers": [
                  "Feature",
                  "B-Tree",
                  "B+ Tree (RDBMS Standard)"
                ],
                "rows": [
                  [
                    "Where Data / Record Pointers Live",
                    "In BOTH internal nodes AND leaf nodes",
                    "In LEAF nodes ONLY (internal nodes hold keys + child pointers only)"
                  ],
                  [
                    "Key Duplication",
                    "No key is duplicated across levels",
                    "Internal routing keys also appear in leaf nodes"
                  ],
                  [
                    "Fan-Out (Keys per Block)",
                    "Lower (record pointers consume space in internal blocks)",
                    "HIGHER — more keys fit per 4 KB disk block!"
                  ],
                  [
                    "Tree Height & Disk I/Os",
                    "Taller tree → more disk reads",
                    "Shallower tree → fewer disk I/Os (usually 3–4 levels for millions of rows)"
                  ],
                  [
                    "Range Queries (`BETWEEN`, `>`)",
                    "Slow (requires repeated in-order tree traversal)",
                    "Lightning-fast — all leaf nodes form a Linked List!"
                  ],
                  [
                    "Search Time",
                    "Best `O(1)` (if key at root), Worst `O(log N)`",
                    "Always uniform `O(log N)` (every search ends at a leaf)"
                  ]
                ]
              }
            },
            {
              "heading": "4. Worked B+ Tree Order & Disk Capacity Math (BUET / DU CSE Favorite!)",
              "intro": "Memorize the two inequality formulas below — they let you solve any disk-block B+ Tree order MCQ in 20 seconds!",
              "code": "B+ Tree Disk Block Formulas (Block Size = B, Key = K, Block Ptr = P, Record Ptr = R):\n  1) Internal Node Order p (max child pointers):\n       p * P + (p - 1) * K <= B\n  2) Leaf Node Max Entries p_leaf (key + record pointer, plus 1 sibling pointer P):\n       p_leaf * (K + R) + P <= B\n\nWORKED NUMERICAL EXAMPLE (Verified in Python):\n  Given: Disk Block B = 4096 bytes, Key K = 12 bytes,\n         Block Pointer P = 8 bytes, Record Pointer R = 10 bytes.\n\n  Step 1 (B+ Tree Internal Order p):\n    p * 8 + (p - 1) * 12 <= 4096\n    20p - 12 <= 4096  =>  20p <= 4108  =>  p = floor(4108 / 20) = 205!\n    -> Max children = 205, Max keys = 204, Min children (non-root) = ceil(205/2) = 103.\n\n  Compare with a B-Tree Internal Node (also stores R = 10 per key!):\n    p * 8 + (p - 1) * (12 + 10) <= 4096  =>  30p <= 4118  =>  p = 137 (much lower fan-out!)\n\n  Step 2 (B+ Tree Leaf Max Entries p_leaf):\n    p_leaf * (12 + 10) + 8 <= 4096\n    22 * p_leaf <= 4088  =>  p_leaf = floor(4088 / 22) = 185 entries per leaf!\n\n  Step 3 (Why 3 Disk Reads Cover Millions of Bank Accounts!):\n    Max records in just a 3-level B+ Tree (Root -> Internal -> Leaf):\n      205 * 205 * 185 = 7,774,625 (~7.77 MILLION records in 3 disk I/Os!)",
              "bullets": [
                "Balance Guarantee: All leaf nodes in a B-Tree or B+ Tree are ALWAYS at the exact same depth (perfectly height-balanced), and every non-root node stays at least half-full (`>= ceil(p/2)` pointers).",
                "Hash Index vs B+ Tree Index: Hash indexes achieve `O(1)` average time for exact equality (`acc_id = 105`), but CANNOT answer range queries (`balance BETWEEN 10000 AND 50000`) or prefix searches (`LIKE 'Dhak%'`) — B+ Trees handle both!"
              ]
            }
          ],
          "exam_traps": [
            "Relational Algebra Projection (`π`) AUTOMATICALLY removes duplicate rows (set semantics), whereas SQL `SELECT` keeps duplicates unless you explicitly write `SELECT DISTINCT`!",
            "Whenever an exam asks for a query containing the word 'ALL' or 'EVERY' (e.g., 'customers who hold an account at ALL Dhaka branches'), the Relational Algebra operator is ALWAYS Division (`÷`)!",
            "A table can have AT MOST ONE Clustered (or Primary) Index, because physical table rows can only be sorted in one sequence on disk — Secondary/Non-Clustered indexes can be many.",
            "Secondary indexes MUST be Dense (cannot be Sparse), because the data file is not sorted on the secondary key.",
            "In a B+ Tree, internal nodes do NOT store data/record pointers — that exact omission gives B+ Trees higher fan-out (`p = 205` vs `137`) and shallower height than B-Trees!"
          ],
          "quick_recap": [
            "5 Fundamental Relational Algebra operators: `σ` (rows), `π` (cols), `∪`, `−`, `×`; Derived: `∩`, `⋈` (Join), `÷` (Division = 'ALL').",
            "Query Optimization Rule: Push `σ` (selection) and `π` (projection) DOWN before `⋈` (join) to shrink intermediate tables.",
            "Index Rules: Primary/Clustering = Sparse, max 1 per table; Secondary = Dense, many per table; Indexes speed up reads but slow down writes.",
            "B+ Tree wins over B-Tree via: Leaf-only data pointers → Higher fan-out → Shallower tree + Linked leaves → Fast range queries.",
            "B+ Tree Internal Order formula: `p * P + (p - 1) * K <= B`; Leaf formula: `p_leaf * (K + R) + P <= B`."
          ]
        },
        {
          "id": "dbms_nosql_warehousing",
          "number": 5,
          "subject_id": 3,
          "read_minutes": 10,
          "priority": "Moderate",
          "title_en": "NoSQL, Distributed Databases, CAP Theorem, Data Warehousing & OLAP",
          "title_bn": "NoSQL, ডিস্ট্রিবিউটেড ডিবি, ডেটা ওয়্যারহাউস ও OLAP/OLTP",
          "summary": "Conquer modern database architecture questions — the 4 NoSQL models, ACID vs BASE, CAP Theorem trade-offs (CP vs AP), Sharding vs Replication, OLTP vs OLAP, ETL pipelines, and Star vs Snowflake Data Warehouse schemas.",
          "intuition": {
            "title": "Simple Real-World Analogy: Bank Teller Counter (OLTP) vs Research Wing (OLAP)",
            "text": "Walk into a bank branch. At the front counter (`OLTP`), tellers process thousands of rapid deposits and withdrawals every minute — every counter needs instant accuracy (`ACID`) and small, clean forms (`3NF`). Upstairs in the Chief Economist's Analytics Wing (`OLAP` Data Warehouse), analysts never edit a customer's live balance; instead, they combine 10 years of historical data overnight (`ETL`) into big summary cubes to spot fraud trends and regional loan growth!"
          },
          "sections": [
            {
              "heading": "1. The 4 NoSQL Data Models & ACID vs BASE",
              "intro": "NoSQL ('Not Only SQL') databases trade rigid tabular schemas for horizontal scalability, flexible data models, and web-scale throughput.",
              "table": {
                "headers": [
                  "NoSQL Model",
                  "Data Representation",
                  "Famous Databases",
                  "Best Banking / ICT Use Case"
                ],
                "rows": [
                  [
                    "Key-Value Store",
                    "Simple `key → value` hash map",
                    "Redis, Amazon DynamoDB, Memcached",
                    "Session tokens, OTP rate-limiting, ultra-fast caching"
                  ],
                  [
                    "Document Store",
                    "Nested JSON / BSON documents",
                    "MongoDB, CouchDB, Firestore",
                    "Flexible customer e-KYC profiles, loan applications"
                  ],
                  [
                    "Column-Family (Wide-Column)",
                    "Rows grouped into dynamic column families",
                    "Apache Cassandra, HBase, Bigtable",
                    "Billions of time-series ATM/API audit logs & telemetry"
                  ],
                  [
                    "Graph Database",
                    "Nodes (entities) + Edges (relationships) + Properties",
                    "Neo4j, Amazon Neptune",
                    "Fraud ring detection, anti-money-laundering (AML) network traversal"
                  ]
                ]
              },
              "bullets": [
                "ACID vs BASE: Traditional RDBMS guarantee `ACID` (strict immediate consistency). Many distributed NoSQL databases follow `BASE` — Basically Available (always responds), Soft state (state may change over time), and Eventual consistency (all replicas converge once updates propagate).",
                "Schema-on-Write vs Schema-on-Read: RDBMS enforce a fixed schema BEFORE inserting rows (Schema-on-Write). Document/NoSQL stores allow varying fields per record and interpret structure when reading (Schema-on-Read)."
              ]
            },
            {
              "heading": "2. CAP Theorem, Sharding & Replication (Distributed DB Core)",
              "intro": "Eric Brewer's CAP Theorem proves that any distributed data store can simultaneously guarantee AT MOST TWO of three properties: Consistency (`C`), Availability (`A`), and Partition Tolerance (`P`).",
              "table": {
                "headers": [
                  "CAP Choice",
                  "What It Guarantees During a Network Partition",
                  "What It Sacrifices",
                  "Classic System Examples"
                ],
                "rows": [
                  [
                    "CP (Consistency + Partition Tolerance)",
                    "Every read returns the most recent write (or an error); blocks/rejects inconsistent writes",
                    "Availability (some nodes refuse requests during split)",
                    "MongoDB (default), HBase, ZooKeeper, Google Spanner"
                  ],
                  [
                    "AP (Availability + Partition Tolerance)",
                    "Every non-failing node ALWAYS returns a response without error",
                    "Strong Consistency (may temporarily serve stale data → eventual consistency)",
                    "Apache Cassandra, Amazon DynamoDB, CouchDB"
                  ],
                  [
                    "CA (Consistency + Availability)",
                    "Both C and A hold ONLY when zero network partitions exist",
                    "Partition Tolerance (not feasible across distributed WAN nodes!)",
                    "Single-server RDBMS (Oracle / PostgreSQL on 1 node)"
                  ]
                ]
              },
              "bullets": [
                "Why P Is Mandatory in Distributed Systems: Real-world networks inevitably experience fiber cuts, switch failures, and packet loss. Therefore, a distributed system CANNOT give up `P` — the real architectural decision during a partition is ALWAYS `CP` vs `AP`!",
                "Sharding (Horizontal Partitioning): Splits a massive table's ROWS across multiple independent servers (e.g., `acc_id 1–5M` on Shard 1, `5M–10M` on Shard 2) to scale WRITE throughput and disk capacity horizontally (Scale-Out).",
                "Replication (Primary-Replica / Master-Slave): Copies the SAME data onto multiple servers to achieve High Availability (automatic failover if primary crashes) and scale READ throughput (route `SELECT`s to read replicas).",
                "Vertical vs Horizontal Scaling: Vertical (Scale-Up) adds more CPU/RAM to one machine (hits hardware limits); Horizontal (Scale-Out) adds more commodity servers via sharding and replication."
              ]
            },
            {
              "heading": "3. OLTP (Core Banking) vs OLAP (Data Warehouse & BI)",
              "intro": "One of the highest-frequency Bank IT comparison tables — know every single row cold!",
              "table": {
                "headers": [
                  "Dimension",
                  "OLTP (Online Transaction Processing)",
                  "OLAP (Online Analytical Processing)"
                ],
                "rows": [
                  [
                    "Primary Purpose",
                    "Day-to-day core operations (ATM, EFT, RTGS, mobile banking)",
                    "Business Intelligence, trend analysis, executive dashboards"
                  ],
                  [
                    "Workload Type",
                    "Thousands of short, frequent `INSERT` / `UPDATE` / `DELETE` + point lookups",
                    "Complex, read-heavy `SELECT` queries with `JOIN` + `GROUP BY` aggregations"
                  ],
                  [
                    "Schema Design",
                    "Highly Normalized (`3NF` / `BCNF`) for fast anomaly-free writes",
                    "Denormalized (`Star` / `Snowflake` Schema) for fast analytical reads"
                  ],
                  [
                    "Data Scope & Size",
                    "Current live operational data (MB to GB)",
                    "Historical multi-year archived data (TB to PB)"
                  ],
                  [
                    "Response Metric",
                    "Milliseconds latency, high TPS, strict `ACID`",
                    "Seconds to minutes, query throughput on massive aggregates"
                  ],
                  [
                    "Typical Users",
                    "Customers, bank tellers, payment gateways",
                    "Data analysts, risk officers, Bangladesh Bank policymakers"
                  ]
                ]
              }
            },
            {
              "heading": "4. Data Warehouse: S-I-T-N Traits, ETL, Star vs Snowflake & OLAP Cube Ops",
              "intro": "Bill Inmon defined a Data Warehouse by 4 famous properties (memorize `S-I-T-N`): Subject-Oriented (organized around Loans, Deposits, Customers), Integrated (unified formats from multiple branches), Time-Variant (tracks 5–10 years of history), and Non-Volatile (read-only historical snapshots — no live overwrites!).",
              "table": {
                "headers": [
                  "Feature",
                  "Star Schema",
                  "Snowflake Schema"
                ],
                "rows": [
                  [
                    "Structure",
                    "1 central Fact Table connected directly to 1-level Dimension Tables",
                    "Central Fact Table + Dimension Tables split into sub-dimensions (normalized)"
                  ],
                  [
                    "Dimension Normalization",
                    "Denormalized (more data redundancy)",
                    "Normalized to `3NF` (less disk space)"
                  ],
                  [
                    "Query Performance",
                    "FASTER — fewer `JOIN`s required",
                    "Slower — requires extra `JOIN`s across sub-dimensions"
                  ],
                  [
                    "Best For",
                    "Fast BI dashboards & Data Marts (most common)",
                    "Very large dimensions where storage & maintenance matter"
                  ]
                ]
              },
              "code": "Star Schema & ETL Pipeline Architecture:\n\n  [Core Banking DB] --\\\n  [Card Switch CSV] ----> [ E: Extract ] -> [ T: Transform ] -> [ L: Load ] -> [ Data Warehouse ]\n  [Mobile App Logs] --/                     (clean, deduplicate, unify currency)\n\n  Inside the Data Warehouse (Star Schema):\n                    +------------------+\n                    |   Dim_Customer   | (cust_key, name, segment, city)\n                    +------------------+\n                             |\n  +--------------+   +--------------------+   +----------------+\n  |  Dim_Branch  |---| Fact_Transactions  |---|    Dim_Date    |\n  | (branch_key, |   | (cust_key,         |   | (date_key, day,|\n  |  zone, city) |   |  branch_key,       |   |  month, quarter|\n  +--------------+   |  date_key,         |   |  year)         |\n                     |  amount_bdt, fee)  |   +----------------+\n                     +--------------------+",
              "bullets": [
                "Fact vs Dimension Table: The Fact Table sits in the center holding quantitative numeric MEASURES (`amount_bdt`, `txn_count`) plus Foreign Keys to dimensions; Dimension Tables hold descriptive text context (`Who`, `Where`, `When`).",
                "ETL vs ELT: Traditional `ETL` (Extract → Transform → Load) cleans data on a staging server before loading into the warehouse; modern cloud `ELT` loads raw data into a Data Lake / Cloud Warehouse first and transforms inside it.",
                "OLAP Roll-Up & Drill-Down: `Roll-Up` aggregates upward (Branch → City → Division, or Day → Month → Year); `Drill-Down` moves in the opposite direction into finer detail.",
                "OLAP Slice, Dice & Pivot: `Slice` fixes ONE dimension (e.g., `Year = 2026`); `Dice` filters TWO or more dimensions to create a sub-cube (`Year IN (2025,2026) AND City = 'Dhaka'`); `Pivot` rotates rows and columns for a new view."
              ]
            }
          ],
          "exam_traps": [
            "Under the CAP Theorem, you CANNOT build a distributed database that guarantees `C + A + P` all at once — and since network partitions (`P`) are unavoidable in distributed networks, systems MUST choose `CP` or `AP`!",
            "Do NOT confuse Sharding with Replication: Sharding splits DIFFERENT rows across servers (scales writes & storage), while Replication copies the SAME data across servers (improves availability & read scaling).",
            "In Star vs Snowflake Schema, remember: Star Schema has DENORMALIZED dimensions (faster queries, fewer joins), whereas Snowflake Schema has NORMALIZED dimensions (less storage, more joins).",
            "OLTP databases use `3NF` normalization (NOT Star Schema), while OLAP Data Warehouses use Star/Snowflake schemas and are Non-Volatile (historical data is appended, not overwritten).",
            "Graph databases like Neo4j — NOT Key-Value stores — are the best fit for traversing multi-hop relationships like money-laundering or fraud rings."
          ],
          "quick_recap": [
            "4 NoSQL Models: Key-Value (Redis), Document (MongoDB), Column-Family (Cassandra), Graph (Neo4j); NoSQL favors `BASE` & Scale-Out.",
            "CAP Theorem: `P` is unavoidable in distributed systems → choose `CP` (MongoDB, HBase) or `AP` (Cassandra, DynamoDB).",
            "Sharding = horizontal row split (write scaling); Replication = full copies (high availability & read scaling).",
            "OLTP (live banking, `3NF`, `ACID`, write-heavy) vs OLAP (historical analytics, Star/Snowflake, read-heavy, `ETL`).",
            "Data Warehouse traits (`S-I-T-N`): Subject-Oriented, Integrated, Time-Variant, Non-Volatile; OLAP ops: Roll-Up, Drill-Down, Slice, Dice, Pivot."
          ]
        }
      ]
    },
    {
      "subject_id": 4,
      "title_en": "Computer Networks & Cyber Security",
      "title_bn": "কম্পিউটার নেটওয়ার্ক ও সাইবার নিরাপত্তা",
      "short_label": "Networks & Security",
      "chapters": [
        {
          "id": "net_osi_tcpip",
          "number": 1,
          "subject_id": 4,
          "read_minutes": 7,
          "priority": "High Importance",
          "title_en": "OSI & TCP/IP Models, Encapsulation & Network Devices",
          "title_bn": "OSI ও TCP/IP মডেল, এনক্যাপসুলেশন, টপোলজি ও নেটওয়ার্ক ডিভাইস",
          "summary": "Understand how data travels from your browser down to the wire and back up — the foundation behind every networking question in Bangladesh Bank AD (ICT).",
          "intuition": {
            "title": "Simple Real-World Analogy",
            "text": "Think of the OSI model like sending a confidential letter from Bangladesh Bank HQ to a branch. You write the message (Application), put it in a formatted envelope (Presentation), schedule delivery (Session), break big reports into numbered parcels (Transport), write the branch street address (Network), put the local courier's next-hop tag on it (Data Link), and hand it to the delivery van on the road (Physical). At each layer going down, a new wrapper/header is added (Encapsulation); at the destination going up, each layer unwraps its own header (Decapsulation)."
          },
          "sections": [
            {
              "heading": "1. The 7 OSI Layers vs 4 TCP/IP Layers (Must-Memorize Table)",
              "intro": "Memory Trick (Bottom Layer 1 → Top Layer 7): \"Please Do Not Throw Sausage Pizza Away\" (Physical, Data Link, Network, Transport, Session, Presentation, Application).",
              "table": {
                "headers": [
                  "Layer",
                  "OSI Layer",
                  "TCP/IP Layer",
                  "Data Unit (PDU)",
                  "Core Job & Key Protocols",
                  "Devices"
                ],
                "rows": [
                  [
                    "7",
                    "Application",
                    "Application",
                    "Data / Message",
                    "User network services: HTTP/HTTPS, DNS, SMTP, FTP, DHCP, SSH",
                    "Gateway, WAF, Proxy"
                  ],
                  [
                    "6",
                    "Presentation",
                    "Application",
                    "Data",
                    "Translation, Encryption/Decryption (TLS/SSL), Compression (JPEG, ASCII)",
                    "Gateway"
                  ],
                  [
                    "5",
                    "Session",
                    "Application",
                    "Data",
                    "Session setup, checkpoints, dialog control (NetBIOS, RPC, PPTP)",
                    "Gateway"
                  ],
                  [
                    "4",
                    "Transport",
                    "Transport",
                    "Segment (TCP) / Datagram (UDP)",
                    "End-to-end (process-to-process) delivery, port numbers, flow & error control: TCP, UDP",
                    "L4 Load Balancer, Stateful Firewall"
                  ],
                  [
                    "3",
                    "Network",
                    "Internet",
                    "Packet",
                    "Logical addressing (IP) & best-path routing across networks: IPv4, IPv6, ICMP, OSPF, BGP, IPSec",
                    "Router, Layer-3 Switch"
                  ],
                  [
                    "2",
                    "Data Link",
                    "Network Access",
                    "Frame",
                    "Node-to-node delivery on local link, MAC addressing, framing, error detection (CRC): Ethernet, Wi-Fi (802.11), PPP, ARP*",
                    "Switch, Bridge, NIC"
                  ],
                  [
                    "1",
                    "Physical",
                    "Network Access",
                    "Bits (0s & 1s)",
                    "Raw electrical/optical/radio signaling, voltage, cables, bit rate",
                    "Hub, Repeater, Modem, Cables"
                  ]
                ]
              }
            },
            {
              "heading": "2. Encapsulation Flow (Sender → Receiver)",
              "code": "Sender (Encapsulation - adds headers going DOWN):\n[Application Data]\n  → + TCP/UDP Header (Port #)        = SEGMENT\n    → + IP Header (Src/Dst IP)       = PACKET\n      → + MAC Header + FCS Trailer   = FRAME   (ONLY Data Link adds a Trailer!)\n        → 101100101...               = BITS on wire\n\nReceiver (Decapsulation - strips headers going UP):\nBITS → FRAME → PACKET → SEGMENT → Application Data"
            },
            {
              "heading": "3. Network Devices: Collision Domain vs Broadcast Domain",
              "intro": "This is one of the most repeated MCQ concepts in DU CSE and BUET technical exams:",
              "table": {
                "headers": [
                  "Device",
                  "OSI Layer",
                  "Collision Domain",
                  "Broadcast Domain",
                  "Key Behavior"
                ],
                "rows": [
                  [
                    "Hub / Repeater",
                    "Layer 1 (Physical)",
                    "Single shared (does NOT break)",
                    "Single shared",
                    "Repeats bits to ALL ports (half-duplex, causes collisions)"
                  ],
                  [
                    "Bridge / Switch",
                    "Layer 2 (Data Link)",
                    "Breaks! (1 per port)",
                    "Single shared (unless VLANs used)",
                    "Forwards frames smartly using MAC address table"
                  ],
                  [
                    "Router",
                    "Layer 3 (Network)",
                    "Breaks! (1 per interface)",
                    "Breaks! (1 per interface)",
                    "Routes packets between different IP subnets; stops L2 broadcasts"
                  ],
                  [
                    "Gateway",
                    "All Layers (up to L7)",
                    "Breaks",
                    "Breaks",
                    "Translates between completely different protocols/architectures"
                  ]
                ]
              }
            },
            {
              "heading": "4. Topologies, Media Access & Error Detection",
              "bullets": [
                "Mesh Topology Links: For `n` devices, a full mesh needs `n(n − 1) / 2` cables and each device needs `n − 1` ports. (Example: 6 nodes → `6 × 5 / 2 = 15` links).",
                "CSMA/CD (Ethernet — IEEE 802.3): Sense carrier → transmit → if collision occurs, send jam signal and wait using Binary Exponential Backoff.",
                "CSMA/CA (Wi-Fi — IEEE 802.11): Wireless cannot detect collisions while transmitting, so it avoids them using IFS, Contention Window, and optional RTS/CTS.",
                "Error Detection vs Correction (Hamming Distance `d_min`): To detect up to `s` bit errors, need `d_min ≥ s + 1`. To correct up to `t` bit errors, need `d_min ≥ 2t + 1`.",
                "CRC (Cyclic Redundancy Check): Uses binary polynomial division (XOR, no carries). If remainder at receiver is `0`, frame is accepted; non-zero means error detected."
              ]
            }
          ],
          "exam_traps": [
            "Data Link Layer (Layer 2) is the ONLY OSI layer that adds BOTH a header and a trailer (FCS/CRC).",
            "A Switch breaks Collision Domains (each port is its own collision domain), but does NOT break Broadcast Domains unless VLANs are configured. Only a Router breaks Broadcast Domains.",
            "ARP works between Layer 2 and Layer 3 (resolves an IP address to a MAC address) and uses Layer-2 broadcast (`FF:FF:FF:FF:FF:FF`)."
          ],
          "quick_recap": [
            "PDUs: Layer 4 = Segment, Layer 3 = Packet, Layer 2 = Frame, Layer 1 = Bits.",
            "Layer 2 = Hop-to-hop (MAC changes at every router); Layer 3 = End-to-end host (IP stays same across routers, except NAT); Layer 4 = Process-to-process (Ports).",
            "Full mesh cables = `n(n-1)/2`; Hamming detect `s` errors = `s+1`, correct `t` errors = `2t+1`."
          ]
        },
        {
          "id": "net_ip_subnetting",
          "number": 2,
          "subject_id": 4,
          "read_minutes": 10,
          "priority": "Tier 1 — Must-Master",
          "title_en": "IPv4/IPv6 Addressing, CIDR, VLSM & Subnetting Made Easy",
          "title_bn": "IPv4/IPv6 অ্যাড্রেসিং, CIDR, VLSM ও সাবনেটিং ক্যালকুলেশন",
          "summary": "Master subnetting once and score guaranteed full marks in both Preliminary MCQs and Written VLSM design problems.",
          "intuition": {
            "title": "The 10-Second Mental Model",
            "text": "An IPv4 address has 32 bits split into two parts: [Network Portion | Host Portion]. The CIDR prefix `/n` simply tells you how many bits belong to the Network! The remaining `h = 32 − n` bits belong to Hosts. Total addresses in the block = `2^h`, and Usable Host IPs = `2^h − 2` (subtract 1 for the first IP = Network ID, and 1 for the last IP = Broadcast Address)."
          },
          "sections": [
            {
              "heading": "1. IPv4 Classes & RFC 1918 Private IP Ranges",
              "table": {
                "headers": [
                  "Class",
                  "First Octet Range",
                  "Default Mask / Prefix",
                  "RFC 1918 Private Range (Non-routable on Internet)",
                  "Purpose"
                ],
                "rows": [
                  [
                    "Class A",
                    "1 – 126 (0xxxxxxx)",
                    "255.0.0.0 (/8)",
                    "10.0.0.0 – 10.255.255.255 (10.0.0.0/8)",
                    "Very large networks"
                  ],
                  [
                    "Class B",
                    "128 – 191 (10xxxxxx)",
                    "255.255.0.0 (/16)",
                    "172.16.0.0 – 172.31.255.255 (172.16.0.0/12)",
                    "Medium–large networks"
                  ],
                  [
                    "Class C",
                    "192 – 223 (110xxxxx)",
                    "255.255.255.0 (/24)",
                    "192.168.0.0 – 192.168.255.255 (192.168.0.0/16)",
                    "Small LANs / branches"
                  ],
                  [
                    "Class D",
                    "224 – 239 (1110xxxx)",
                    "N/A",
                    "N/A",
                    "Multicast (e.g., OSPF 224.0.0.5)"
                  ],
                  [
                    "Class E",
                    "240 – 255 (1111xxxx)",
                    "N/A",
                    "N/A",
                    "Experimental / Reserved"
                  ]
                ]
              }
            },
            {
              "heading": "2. Special Addresses You Must Know",
              "bullets": [
                "Loopback (`127.0.0.0/8`, commonly `127.0.0.1`): Tests your own device's TCP/IP stack (that's why Class A stops at 126, not 127!).",
                "APIPA / Link-Local (`169.254.0.0/16`): Automatically self-assigned by Windows/OS when no DHCP server responds.",
                "Default Route (`0.0.0.0/0`): Matches any destination not explicitly listed in the routing table.",
                "Limited Broadcast (`255.255.255.255`): Reaches all hosts on the current local subnet (never forwarded by routers)."
              ]
            },
            {
              "heading": "3. Instant CIDR Lookup Table (Memorize /24 to /30!)",
              "table": {
                "headers": [
                  "CIDR",
                  "Subnet Mask",
                  "Host Bits (h)",
                  "Total IPs (2^h)",
                  "Usable Hosts (2^h − 2)",
                  "Common Use"
                ],
                "rows": [
                  [
                    "/20",
                    "255.255.240.0",
                    "12",
                    "4,096",
                    "4,094",
                    "Large campus / ISP block (3rd octet step = 16)"
                  ],
                  [
                    "/22",
                    "255.255.252.0",
                    "10",
                    "1,024",
                    "1,022",
                    "Medium org / supernet of four /24s (step = 4)"
                  ],
                  [
                    "/24",
                    "255.255.255.0",
                    "8",
                    "256",
                    "254",
                    "Standard office LAN"
                  ],
                  [
                    "/25",
                    "255.255.255.128",
                    "7",
                    "128",
                    "126",
                    "Half of a /24 (2 subnets)"
                  ],
                  [
                    "/26",
                    "255.255.255.192",
                    "6",
                    "64",
                    "62",
                    "Quarter of a /24 (4 subnets)"
                  ],
                  [
                    "/27",
                    "255.255.255.224",
                    "5",
                    "32",
                    "30",
                    "Small branch (8 subnets)"
                  ],
                  [
                    "/28",
                    "255.255.255.240",
                    "4",
                    "16",
                    "14",
                    "Small server/DMZ segment"
                  ],
                  [
                    "/29",
                    "255.255.255.248",
                    "3",
                    "8",
                    "6",
                    "Tiny router/firewall segment"
                  ],
                  [
                    "/30",
                    "255.255.255.252",
                    "2",
                    "4",
                    "2",
                    "Point-to-point WAN link between 2 routers"
                  ]
                ]
              }
            },
            {
              "heading": "4. The Magic Block-Size Shortcut (Worked Examples)",
              "intro": "Rule: Find the 'interesting octet' (the octet that is NOT 255 and NOT 0). Then `Block Size = 256 − Mask Octet`. Subnets start at multiples of Block Size: `0, B, 2B, 3B, ...`",
              "code": "EXAMPLE 1: Find Network ID, Broadcast & Usable Range for 192.168.10.75/26\n  Step 1: /26 → Subnet Mask = 255.255.255.192 (4th octet is 192)\n  Step 2: Block Size = 256 - 192 = 64\n  Step 3: Multiples of 64:  0, 64, 128, 192\n  Step 4: 75 falls in the block [64 .. 127]\n  → Network ID   = 192.168.10.64\n  → Broadcast IP = 192.168.10.127  (next block 128 minus 1)\n  → Usable Range = 192.168.10.65 to 192.168.10.126  (62 hosts)\n\nEXAMPLE 2: VLSM Design for a Bank from 192.168.10.0/24\n  Always allocate LARGEST department first!\n  1) HQ (100 hosts)   → needs 2^7-2 = 126 → /25 → 192.168.10.0   – 192.168.10.127\n  2) Branch A (50)    → needs 2^6-2 = 62  → /26 → 192.168.10.128 – 192.168.10.191\n  3) Branch B (25)    → needs 2^5-2 = 30  → /27 → 192.168.10.192 – 192.168.10.223\n  4) WAN Link (2)     → needs 2^2-2 = 2   → /30 → 192.168.10.224 – 192.168.10.227"
            },
            {
              "heading": "5. NAT / PAT & IPv6 Essentials",
              "bullets": [
                "NAT (Network Address Translation): Maps private internal IPs (`10.x` / `192.168.x`) to public IP(s) at the edge router. PAT (Port Address Translation / NAT Overload) lets thousands of private devices share ONE public IP using different source port numbers.",
                "IPv6 Size & Notation: 128 bits written as 8 groups of 4 hex digits separated by colons (e.g., `2001:0db8:0000:0000:0000:0000:0000:0001`).",
                "IPv6 Compression Rules: (1) Drop leading zeros in each group (`0db8` → `db8`). (2) Replace ONE contiguous run of all-zero groups with `::` (never use `::` twice!). Example becomes `2001:db8::1`.",
                "Key IPv6 Upgrades: Fixed 40-byte header (faster routing), NO broadcast address (uses Multicast `ff00::/8` & Anycast), built-in SLAAC autoconfiguration, loopback is `::1`, and routers do NOT fragment IPv6 packets (sender handles Path MTU Discovery)."
              ]
            }
          ],
          "exam_traps": [
            "Always check whether the question asks for TOTAL addresses (`2^h`) or USABLE host addresses (`2^h − 2`). For `/20`, total = `4,096` but usable = `4,094`!",
            "In VLSM, NEVER allocate smallest-first — ALWAYS sort subnets from LARGEST host requirement to SMALLEST to avoid alignment/overlap errors.",
            "IPv4 Class B private range is `172.16.0.0` to `172.31.255.255` (`/12`), NOT `172.0.0.0/8`! So `172.32.0.1` is a PUBLIC IP."
          ],
          "quick_recap": [
            "Host bits `h = 32 − prefix`; Usable hosts = `2^h − 2`; Block Size = `256 − interesting mask octet`.",
            "Private IPs: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. Loopback: `127.0.0.1` (IPv4), `::1` (IPv6).",
            "Point-to-point router WAN link uses `/30` (2 usable hosts, mask `255.255.255.252`)."
          ]
        },
        {
          "id": "net_transport_app",
          "number": 3,
          "subject_id": 4,
          "read_minutes": 8,
          "priority": "Tier 1 — Must-Master",
          "title_en": "Transport & Application Protocols (TCP/UDP, HTTP, DNS, DHCP & Ports)",
          "title_bn": "ট্রান্সপোর্ট ও অ্যাপ্লিকেশন প্রোটোকল (TCP/UDP, HTTP, DNS, SMTP ও পোর্ট নম্বর)",
          "summary": "Learn how TCP guarantees reliable banking transactions, how UDP stays fast, and memorize every exam-favorite port number and protocol.",
          "intuition": {
            "title": "TCP vs UDP in One Line",
            "text": "TCP is like a registered courier with tracking and signed delivery receipts — slightly slower, but guaranteed in-order and lossless (ideal for web banking, APIs, email, file transfer). UDP is like shouting across a room or live TV broadcast — zero handshake, minimal 8-byte overhead, ultra-fast, and okay if a tiny packet drops (ideal for DNS lookups, VoIP, video streaming, DHCP)."
          },
          "sections": [
            {
              "heading": "1. TCP vs UDP Side-by-Side Comparison",
              "table": {
                "headers": [
                  "Feature",
                  "TCP (Transmission Control Protocol)",
                  "UDP (User Datagram Protocol)"
                ],
                "rows": [
                  [
                    "Connection",
                    "Connection-oriented (3-way handshake)",
                    "Connectionless (no handshake)"
                  ],
                  [
                    "Reliability",
                    "Reliable (Sequence #, ACKs, Retransmission)",
                    "Best-effort / Unreliable (no ACKs)"
                  ],
                  [
                    "Ordering",
                    "Guaranteed in-order byte stream",
                    "No ordering guaranteed"
                  ],
                  [
                    "Header Size",
                    "20 bytes (minimum, up to 60 bytes)",
                    "8 bytes (fixed: Src Port, Dst Port, Length, Checksum)"
                  ],
                  [
                    "Flow & Congestion Control",
                    "Yes (Sliding Window, Slow Start, AIMD)",
                    "No"
                  ],
                  [
                    "Typical Uses",
                    "HTTP/HTTPS, SSH, FTP, SMTP, BGP, Core Banking APIs",
                    "DNS queries, DHCP, SNMP, VoIP, Streaming, HTTP/3 (QUIC)"
                  ]
                ]
              }
            },
            {
              "heading": "2. TCP 3-Way Handshake & Congestion Control",
              "code": "TCP 3-Way Handshake (Connection Setup):\n  Client  ──── SYN (seq = x) ────────────────▶  Server\n  Client  ◀─── SYN-ACK (seq = y, ack = x+1) ──  Server\n  Client  ──── ACK (seq = x+1, ack = y+1) ───▶  Server  [ESTABLISHED]\n\nTCP 4-Way Teardown (Graceful Close):\n  Client ── FIN ──▶ Server ── ACK ──▶ Client\n  Server ── FIN ──▶ Client ── ACK ──▶ Server  (Client waits in TIME_WAIT)"
            },
            {
              "heading": "3. Flow Control vs Congestion Control (Don't Mix Them Up!)",
              "bullets": [
                "Flow Control (Receiver Protection): Uses the Receiver's Advertised Window (`rwnd`) via Sliding Window so a fast sender does not overflow a slow receiver's buffer.",
                "Congestion Control (Network Protection): Uses Congestion Window (`cwnd`) so senders do not overwhelm intermediate routers. Effective send window = `min(rwnd, cwnd)`.",
                "Slow Start: `cwnd` starts at 1 MSS and DOUBLES every RTT (exponential growth) until reaching `ssthresh`.",
                "Congestion Avoidance (AIMD): After `ssthresh`, `cwnd` increases by +1 MSS per RTT (Additive Increase). On timeout: `ssthresh = cwnd / 2`, `cwnd = 1 MSS`. On 3 Duplicate ACKs (Fast Retransmit/Fast Recovery): `ssthresh = cwnd / 2`, `cwnd = ssthresh` (Multiplicative Decrease)."
              ]
            },
            {
              "heading": "4. High-Yield Well-Known Port Numbers (Memorize!)",
              "table": {
                "headers": [
                  "Port",
                  "Protocol",
                  "Transport",
                  "What It Does"
                ],
                "rows": [
                  [
                    "20 / 21",
                    "FTP (Data / Control)",
                    "TCP",
                    "File Transfer Protocol (21 = commands, 20 = data)"
                  ],
                  [
                    "22",
                    "SSH / SFTP",
                    "TCP",
                    "Encrypted remote shell & secure file transfer"
                  ],
                  [
                    "23",
                    "Telnet",
                    "TCP",
                    "Unencrypted remote login (insecure — replaced by SSH)"
                  ],
                  [
                    "25",
                    "SMTP",
                    "TCP",
                    "Sending/relaying email between mail servers (Push)"
                  ],
                  [
                    "53",
                    "DNS",
                    "UDP & TCP",
                    "Domain name to IP lookup (UDP for queries; TCP for zone transfer / large replies)"
                  ],
                  [
                    "67 / 68",
                    "DHCP",
                    "UDP",
                    "Dynamic IP assignment (67 = Server, 68 = Client) using DORA"
                  ],
                  [
                    "80 / 443",
                    "HTTP / HTTPS",
                    "TCP (QUIC UDP for HTTP/3)",
                    "Web browsing (80 plaintext, 443 encrypted with TLS)"
                  ],
                  [
                    "110 / 143",
                    "POP3 / IMAP",
                    "TCP",
                    "Retrieving email (POP3 downloads; IMAP syncs folders on server)"
                  ],
                  [
                    "161 / 162",
                    "SNMP",
                    "UDP",
                    "Network device monitoring & traps"
                  ],
                  [
                    "3389",
                    "RDP",
                    "TCP/UDP",
                    "Windows Remote Desktop Protocol"
                  ]
                ]
              }
            },
            {
              "heading": "5. DNS Records, DHCP DORA & HTTP Evolution",
              "bullets": [
                "DNS Record Types: `A` = IPv4 address, `AAAA` = IPv6 address, `CNAME` = Alias to another domain, `MX` = Mail server, `PTR` = Reverse lookup (IP → Domain), `NS` = Authoritative Name Server.",
                "DHCP DORA Sequence: Discover (Client broadcast) → Offer (Server) → Request (Client broadcast) → Acknowledge (Server assigns IP, Mask, Gateway, DNS).",
                "HTTP/1.1 vs HTTP/2 vs HTTP/3: HTTP/1.1 is text-based with head-of-line blocking; HTTP/2 uses binary framing & stream multiplexing over single TCP; HTTP/3 runs over QUIC (UDP + built-in TLS 1.3) to eliminate TCP head-of-line blocking."
              ]
            }
          ],
          "exam_traps": [
            "DNS uses UDP port 53 for standard queries, AND TCP port 53 for zone transfers (AXFR) or responses exceeding 512 bytes.",
            "SMTP is a PUSH protocol (sends mail client→server and server→server); POP3 and IMAP are PULL protocols (retrieve mail from mailbox).",
            "Well-known ports are `0–1023`, Registered ports are `1024–49151`, and Dynamic/Ephemeral ports are `49152–65535`."
          ],
          "quick_recap": [
            "TCP = 20B min header, 3-way handshake, reliable, flow + congestion control; UDP = 8B fixed header, fast, stateless.",
            "DHCP = DORA (UDP 67/68); SSH = 22, Telnet = 23, SMTP = 25, DNS = 53, HTTP = 80, HTTPS = 443.",
            "DNS `A` = IPv4, `AAAA` = IPv6, `MX` = Mail, `PTR` = Reverse IP lookup."
          ]
        },
        {
          "id": "net_routing_switching",
          "number": 4,
          "subject_id": 4,
          "read_minutes": 7,
          "priority": "High Importance",
          "title_en": "Switching, VLAN, ARP, STP & Routing Protocols (RIP / OSPF / BGP)",
          "title_bn": "সুইচিং, VLAN, ARP, STP ও রাউটিং প্রোটোকল (RIP/OSPF/BGP)",
          "summary": "See how switches prevent loops inside a LAN and how routers compute the shortest path across enterprise and global networks.",
          "intuition": {
            "title": "Switching vs Routing Analogy",
            "text": "Switching is like moving mail between desks inside ONE office floor using employee names (MAC addresses). Routing is like sending mail between different cities using postal ZIP codes (IP prefixes). Inside a floor, Spanning Tree (STP) blocks redundant corridors so letters don't circle forever; between cities, OSPF finds the fastest highway and BGP negotiates routes between different countries (Autonomous Systems)."
          },
          "sections": [
            {
              "heading": "1. Switching, ARP, VLANs & Spanning Tree (Layer 2)",
              "bullets": [
                "How an Ethernet Switch Learns: When a frame arrives on a port, the switch records the SOURCE MAC address in its MAC table. Then it looks up the DESTINATION MAC: if known → unicast forward to that single port; if unknown or broadcast → flood out all other ports.",
                "ARP (Address Resolution Protocol): Finds the 48-bit MAC address of a known IPv4 address on the local LAN. ARP Request = Broadcast (`FF:FF:FF:FF:FF:FF`); ARP Reply = Unicast.",
                "VLAN (Virtual LAN — IEEE 802.1Q): Logically divides ONE physical switch into multiple isolated broadcast domains (e.g., separating Bank Core Servers from Branch Guest Wi-Fi). Trunk ports carry multiple VLANs by inserting a 4-byte 802.1Q tag (12-bit VLAN ID → up to 4,096 IDs).",
                "STP (Spanning Tree Protocol — IEEE 802.1D): Redundant links between switches create Layer-2 broadcast storms! STP elects a Root Bridge (lowest Bridge ID = Priority + MAC) and puts redundant links into Blocking state to create a loop-free logical tree."
              ]
            },
            {
              "heading": "2. Routing Protocols Comparison (RIP vs OSPF vs BGP)",
              "table": {
                "headers": [
                  "Feature",
                  "RIP (v1/v2)",
                  "OSPF (v2/v3)",
                  "BGP (BGP-4)"
                ],
                "rows": [
                  [
                    "Scope",
                    "IGP (Intra-AS)",
                    "IGP (Intra-AS)",
                    "EGP (Inter-AS — backbone of the Internet)"
                  ],
                  [
                    "Algorithm Type",
                    "Distance-Vector (Bellman-Ford)",
                    "Link-State (Dijkstra Shortest Path First)",
                    "Path-Vector"
                  ],
                  [
                    "Primary Metric",
                    "Hop Count (max 15; 16 = unreachable)",
                    "Cost = Reference BW / Interface Bandwidth",
                    "AS-Path & Policy Attributes (Local Pref, MED)"
                  ],
                  [
                    "Transport / Port",
                    "UDP Port 520",
                    "Directly over IP (Protocol #89)",
                    "TCP Port 179"
                  ],
                  [
                    "Convergence & Scale",
                    "Slow; count-to-infinity risk; small nets",
                    "Fast; hierarchical Areas (Area 0 backbone)",
                    "Scales to entire global Internet"
                  ]
                ]
              }
            },
            {
              "heading": "3. Longest Prefix Matching (LPM) & ICMP",
              "intro": "When a packet's destination IP matches MULTIPLE routes in a router's table, the router ALWAYS picks the route with the LONGEST (most specific) subnet prefix!",
              "code": "Routing Table:\n  Entry A: 192.168.0.0/16   → Next-hop R1\n  Entry B: 192.168.10.0/24  → Next-hop R2\n  Entry C: 192.168.10.64/26 → Next-hop R3\n  Entry D: 0.0.0.0/0        → Next-hop ISP (Default)\n\nPacket Dest IP = 192.168.10.70:\n  Matches A (/16), B (/24), C (/26), and D (/0).\n  Winner = Entry C (/26) → Forwarded to R3! (Most specific match)"
            },
            {
              "heading": "4. Circuit Switching vs Packet Switching",
              "bullets": [
                "Circuit Switching (Traditional PSTN phone): Reserves a dedicated end-to-end physical path before transfer → fixed delay, guaranteed bandwidth, but wastes capacity during silence.",
                "Packet Switching (Internet / IP): Breaks data into packets that share links dynamically (Statistical Multiplexing) → much higher bandwidth utilization, resilient to link failure, slight variable queuing delay.",
                "ICMP (Internet Control Message Protocol): Layer-3 diagnostic protocol (no port number). Powers `ping` (Echo Request/Reply) and `traceroute` (increments IP TTL = 1, 2, 3... to trigger ICMP Time Exceeded from each router hop)."
              ]
            }
          ],
          "exam_traps": [
            "RIP max hop count is 15 — a distance of 16 means infinity (unreachable).",
            "BGP runs over TCP (port 179), RIP runs over UDP (port 520), while OSPF runs directly inside IP (Protocol 89 — neither TCP nor UDP!).",
            "Communication between two DIFFERENT VLANs requires a Layer-3 device (Router-on-a-Stick or Layer-3 Switch)."
          ],
          "quick_recap": [
            "Switch learns from SOURCE MAC, forwards by DESTINATION MAC; STP prevents L2 loops.",
            "RIP = Bellman-Ford (hops ≤ 15); OSPF = Dijkstra (cost/bandwidth); BGP = Path-Vector (TCP 179, Inter-AS).",
            "Routers always select the Longest Prefix Match (most specific `/prefix`)."
          ]
        },
        {
          "id": "net_crypto_pki",
          "number": 5,
          "subject_id": 4,
          "read_minutes": 7,
          "priority": "High Importance",
          "title_en": "Cryptography (AES/RSA/Hashing), SSL/TLS, PKI & Digital Signatures",
          "title_bn": "ক্রিপ্টোগ্রাফি (AES/RSA/Hash), SSL/TLS, PKI ও ডিজিটাল সিগনেচার",
          "summary": "Clear up symmetric vs asymmetric encryption, RSA math, digital signatures, and TLS handshakes — core knowledge for Central Bank ICT officers.",
          "intuition": {
            "title": "The Padlock Analogy for Public-Key Cryptography",
            "text": "Symmetric encryption (AES) is a vault where both people share the SAME physical key — super fast, but hard to share the key safely over the Internet. Asymmetric encryption (RSA) gives everyone an open padlock (Public Key) that anyone can snap shut, while ONLY you hold the private key that unlocks it! In real HTTPS banking, TLS uses Asymmetric crypto once at the start to agree on a secret session key, then switches to super-fast Symmetric AES for all actual data."
          },
          "sections": [
            {
              "heading": "1. The CIA Triad + Banking Security Pillars",
              "bullets": [
                "Confidentiality: Only authorized users can read data → enforced by Encryption (AES, TLS) & Access Control.",
                "Integrity: Data has not been altered in transit or at rest → enforced by Cryptographic Hashes (SHA-256), HMAC & Digital Signatures.",
                "Availability: Systems stay reachable during peak load or attack → enforced by Redundancy, Load Balancing, DDoS Mitigation & DC/DRS failover.",
                "Authentication: Proving identity ('Who are you?') → Passwords, MFA, Certificates.",
                "Non-Repudiation: Sender cannot later deny performing a transaction (critical in RTGS/SWIFT!) → enforced by Digital Signatures using the sender's Private Key."
              ]
            },
            {
              "heading": "2. Symmetric vs Asymmetric vs Cryptographic Hashing",
              "table": {
                "headers": [
                  "Category",
                  "Keys Used",
                  "Speed",
                  "Primary Security Goal",
                  "Standard Algorithms"
                ],
                "rows": [
                  [
                    "Symmetric Encryption",
                    "1 shared secret key",
                    "Very Fast (bulk data)",
                    "Confidentiality",
                    "AES-128/192/256 (current standard), ChaCha20, 3DES, DES (56-bit, broken)"
                  ],
                  [
                    "Asymmetric (Public-Key)",
                    "Key Pair (Public + Private)",
                    "Slow (100–1000× slower)",
                    "Key Exchange, Digital Signatures, Small Secrets",
                    "RSA (2048/4096-bit), ECC (smaller keys, same security), Diffie-Hellman (key exchange)"
                  ],
                  [
                    "Cryptographic Hash",
                    "No key (One-way function)",
                    "Ultra Fast",
                    "Integrity, Password Storage, Digital Signatures",
                    "SHA-256, SHA-3 (secure); MD5 (128-bit) & SHA-1 (160-bit) are collision-broken!"
                  ],
                  [
                    "MAC / HMAC",
                    "Shared secret key + Hash",
                    "Very Fast",
                    "Integrity + Message Authentication",
                    "HMAC-SHA256"
                  ]
                ]
              }
            },
            {
              "heading": "3. Encryption vs Digital Signature (THE #1 Exam Distinction!)",
              "table": {
                "headers": [
                  "Goal",
                  "Sender Uses",
                  "Receiver Uses",
                  "Security Properties Provided"
                ],
                "rows": [
                  [
                    "Confidential Message (Encryption)",
                    "Receiver's PUBLIC Key",
                    "Receiver's PRIVATE Key",
                    "Confidentiality ONLY (anyone has receiver's public key)"
                  ],
                  [
                    "Digital Signature (Signing)",
                    "Sender's PRIVATE Key (on message hash)",
                    "Sender's PUBLIC Key",
                    "Authentication + Integrity + Non-Repudiation (NOT confidentiality!)"
                  ]
                ]
              }
            },
            {
              "heading": "4. RSA Algorithm in 4 Easy Steps (With Mini Example)",
              "code": "1) Pick two primes p, q:   p = 11, q = 17\n2) Compute modulus n & Euler totient φ(n):\n   n    = p × q = 11 × 17 = 187\n   φ(n) = (p-1)(q-1) = 10 × 16 = 160\n3) Pick public exponent e coprime to φ(n):  e = 7   (gcd(7, 160) = 1)\n4) Compute private key d such that (e × d) mod φ(n) = 1:\n   7 × 23 = 161 ≡ 1 (mod 160)  →  d = 23\n\nPublic Key = (e=7, n=187) | Private Key = (d=23, n=187)\nEncrypt message M:  C = M^e mod n\nDecrypt cipher C:   M = C^d mod n"
            },
            {
              "heading": "5. PKI, X.509 Certificates, TLS 1.3 & IPSec",
              "bullets": [
                "PKI & Certificate Authority (CA): Solves 'How do I trust this public key really belongs to bb.org.bd?' A trusted CA digitally signs an X.509 certificate binding the domain name to its public key.",
                "TLS 1.3 Handshake: Completes in just 1-RTT (faster than TLS 1.2's 2-RTT), mandates Ephemeral Diffie-Hellman (ECDHE) for Perfect Forward Secrecy (PFS — compromising a server's private key later cannot decrypt past recorded traffic!), and drops weak ciphers like RC4/SHA-1/static RSA.",
                "IPSec (Layer-3 VPN Security): Uses AH (Authentication Header — integrity & auth, NO encryption) or ESP (Encapsulating Security Payload — encryption + integrity + auth). Tunnel Mode encrypts the entire original IP packet for Site-to-Site Bank Branch VPNs; Transport Mode encrypts only the payload."
              ]
            }
          ],
          "exam_traps": [
            "Digital Signature signs the HASH of the message with the SENDER'S PRIVATE key (never encrypts the whole file with the receiver's key!).",
            "Hashing (SHA-256) is ONE-WAY — you CANNOT 'decrypt' a hash back to the original password or message.",
            "Diffie-Hellman is ONLY for key exchange (NOT encryption or signing) and is vulnerable to MITM unless combined with authentication (certificates/signatures)."
          ],
          "quick_recap": [
            "AES = standard symmetric (128/192/256-bit); RSA & ECC = asymmetric; SHA-256 = secure hash; MD5/SHA-1 = broken.",
            "Encrypt with Receiver's Public key; Sign with Sender's Private key.",
            "TLS = Asymmetric handshake + Symmetric AES bulk transfer; IPSec ESP Tunnel Mode = Bank Site-to-Site VPN."
          ]
        },
        {
          "id": "net_cyber_security",
          "number": 6,
          "subject_id": 4,
          "read_minutes": 7,
          "priority": "High Importance (Written & Viva Favorite)",
          "title_en": "Firewalls, IDS/IPS, VPN, OWASP Top 10 & Banking Cyber Defense",
          "title_bn": "ফায়ারওয়াল, IDS/IPS, VPN, OWASP Top 10 ও সাইবার আক্রমণ প্রতিরোধ",
          "summary": "Master enterprise network defense architectures, web application vulnerabilities, and Bangladesh Bank's cybersecurity expectations.",
          "intuition": {
            "title": "Defense-in-Depth Like a Real Bank Vault",
            "text": "A bank never relies on a single lock. It has perimeter guards (Outer Firewall + DDoS scrubbing), a public lobby separated from the vault (DMZ), CCTV cameras (IDS/SIEM), armed guards who stop intruders immediately (IPS), armored tunnels between branches (IPSec VPN), and strict vault access rules requiring two officers (MFA + Maker-Checker + Zero Trust)."
          },
          "sections": [
            {
              "heading": "1. Bank DMZ & Defense-in-Depth Architecture",
              "code": "[Internet] ──▶ [Outer Firewall / WAF] ──▶ [ DMZ: Public Web / Mail / API Proxy ]\n                                                     │\n                                            [Inner Firewall + IPS]\n                                                     │\n                                      [Internal LAN: Core Banking DB & SWIFT]\n                                      (NEVER directly reachable from Internet!)"
            },
            {
              "heading": "2. Firewalls, IDS vs IPS & SOC/SIEM",
              "table": {
                "headers": [
                  "Defense Control",
                  "Mode / Layer",
                  "How It Protects the Network"
                ],
                "rows": [
                  [
                    "Packet-Filtering Firewall",
                    "Stateless (L3/L4)",
                    "Checks each packet individually against IP/Port ACL rules; fast but ignores connection state"
                  ],
                  [
                    "Stateful Firewall",
                    "Stateful (L3/L4)",
                    "Tracks active TCP sessions in a state table; blocks unsolicited external replies"
                  ],
                  [
                    "NGFW (Next-Gen Firewall)",
                    "Deep Packet (L3–L7)",
                    "Stateful firewall + Application awareness + built-in IPS + TLS inspection + threat intel"
                  ],
                  [
                    "WAF (Web App Firewall)",
                    "Layer 7 (HTTP/S)",
                    "Inspects web traffic specifically to block SQL Injection, XSS, CSRF & API abuse"
                  ],
                  [
                    "IDS (Intrusion Detection)",
                    "Passive / Out-of-band",
                    "Monitors mirrored traffic copy and RAISES ALERTS (does not drop packets)"
                  ],
                  [
                    "IPS (Intrusion Prevention)",
                    "Active / Inline",
                    "Sits directly in traffic path and AUTOMATICALLY BLOCKS malicious packets in real time"
                  ],
                  [
                    "SIEM + 24×7 SOC",
                    "Enterprise Monitoring",
                    "Collects & correlates logs across firewalls, servers & CBS to detect anomalies (Mandated by BB ICT Guideline v4.0)"
                  ]
                ]
              }
            },
            {
              "heading": "3. OWASP Top 10 Web Attacks & Exact Defenses",
              "table": {
                "headers": [
                  "Attack",
                  "How It Works",
                  "Primary Defense (Exam Answer!)"
                ],
                "rows": [
                  [
                    "SQL Injection (SQLi)",
                    "Attacker injects malicious SQL via user input (e.g., `' OR '1'='1 --`) to dump or alter DB",
                    "Parameterized Queries / Prepared Statements + Input Validation + Least-Privilege DB Account"
                  ],
                  [
                    "XSS (Cross-Site Scripting)",
                    "Injects malicious JavaScript into web pages viewed by victims to steal session cookies/tokens",
                    "Context-Aware Output Encoding/Escaping + Content Security Policy (CSP) + `HttpOnly` Cookies"
                  ],
                  [
                    "CSRF (Cross-Site Request Forgery)",
                    "Tricks a logged-in victim's browser into sending an unwanted authenticated request (e.g., fund transfer)",
                    "Anti-CSRF Synchronizer Tokens + `SameSite=Strict/Lax` Cookies + Re-authentication / OTP"
                  ],
                  [
                    "Broken Access Control (IDOR)",
                    "User changes `/account?id=101` to `id=102` and views another customer's bank data",
                    "Server-side authorization check on EVERY request + Deny-by-default RBAC"
                  ],
                  [
                    "SSRF (Server-Side Request Forgery)",
                    "Tricks server into fetching internal URLs (e.g., cloud metadata `169.254.169.254`)",
                    "Strict URL allow-listing + network segmentation blocking internal metadata IPs"
                  ]
                ]
              }
            },
            {
              "heading": "4. Network Attacks, Social Engineering & Modern Controls",
              "bullets": [
                "DDoS & SYN Flood: Floods server with half-open TCP `SYN` packets to exhaust connection queue. Mitigated with SYN Cookies, rate limiting, and Anycast CDN/scrubbing centers.",
                "MITM & ARP Spoofing: Attacker sends fake ARP replies claiming to be the default gateway to intercept LAN traffic. Prevented by Dynamic ARP Inspection (DAI) & HTTPS/TLS.",
                "Phishing vs Spear Phishing vs Whaling: Phishing = mass deceptive emails; Spear Phishing = targeted at specific employees/bank staff; Whaling = targeted specifically at top executives (MD/CEO/CFO).",
                "Ransomware & Zero-Day: Ransomware encrypts files and demands payment (defend with immutable offline 3-2-1 backups + EDR + segmentation). Zero-Day = newly discovered vulnerability with NO vendor patch yet.",
                "MFA Factors: (1) Something you KNOW (password/PIN), (2) Something you HAVE (OTP token/smart card/phone), (3) Something you ARE (fingerprint/biometric).",
                "Zero Trust Architecture (ZTA): 'Never trust, always verify' — assumes breach even inside the corporate LAN; enforces continuous verification, micro-segmentation, and Least Privilege.",
                "VA vs PT (VAPT): Vulnerability Assessment (VA) scans & lists known weaknesses; Penetration Testing (PT) actively simulates an ethical attacker exploiting them to measure real risk."
              ]
            }
          ],
          "exam_traps": [
            "The #1 defense against SQL Injection is Parameterized Queries (Prepared Statements) — NOT merely escaping quotes or hiding error messages.",
            "IDS is PASSIVE (detects & alerts only); IPS is ACTIVE/INLINE (detects & blocks automatically).",
            "Setting `HttpOnly` on a session cookie stops JavaScript (XSS) from reading `document.cookie`; setting `SameSite` + Anti-CSRF token stops CSRF."
          ],
          "quick_recap": [
            "DMZ isolates public-facing web servers from internal Core Banking databases using dual firewalls.",
            "SQLi → Prepared Statements; XSS → Output Encoding + CSP + HttpOnly; CSRF → Anti-CSRF Token + SameSite.",
            "Zero Trust = 'Never trust, always verify'; MFA = 2+ distinct factors (Know / Have / Are)."
          ]
        }
      ]
    },
    {
      "subject_id": 5,
      "title_en": "Operating Systems & Linux",
      "title_bn": "অপারেটিং সিস্টেম ও লিনাক্স",
      "short_label": "OS & Linux",
      "chapters": [
        {
          "id": "os_process_scheduling",
          "number": 1,
          "subject_id": 5,
          "read_minutes": 10,
          "priority": "Tier 1 — Must-Master",
          "title_en": "Processes, Threads, PCB & CPU Scheduling Algorithms",
          "title_bn": "প্রসেস, থ্রেড, স্টেট ডায়াগ্রাম ও CPU শিডিউলিং",
          "summary": "Master the core engine of every Operating System — the 5-state process lifecycle, PCB internals, Process vs Thread memory sharing, fork() process counting, and CPU scheduling Gantt chart calculations.",
          "intuition": {
            "title": "Simple Real-World Analogy: The Bank Branch & Its Tellers",
            "text": "Think of a Program as a printed banking procedure manual sitting on a shelf (passive file on disk). The moment a branch opens and starts executing that manual, it becomes a Process (an active instance in RAM with its own vault, ledgers, and customer queue). Inside that branch, multiple Tellers working simultaneously are Threads — they share the same branch vault (Heap), master ledger (Data), and rulebook (Code), yet each teller keeps a private desk notepad (Stack) and current step bookmark (Program Counter). Meanwhile, the Branch Manager deciding which customer gets served next at the single VIP counter is the CPU Scheduler!"
          },
          "sections": [
            {
              "heading": "1. 5-State Process Lifecycle & Process Control Block (PCB)",
              "intro": "A process moves through 5 classic states from creation to completion. The OS tracks every process using a kernel data structure called the Process Control Block (PCB) — essentially the process's ID card and save-game file.",
              "code": "                Admit                Dispatch (CPU Assigned)\n  +-------+  --------->  +-------+  ------------------------>  +---------+\n  |  NEW  |              | READY |                             | RUNNING |\n  +-------+              +-------+  <------------------------  +---------+\n                             ^      Preempt / Quantum Expired    |     |\n                             |                                   |     | Exit /\n                  I/O or     |        I/O Request or             |     | Terminate\n                  Event Done |        Event Wait                 v     v\n                             |                          +---------+   +------------+\n                             +------------------------- | WAITING |   | TERMINATED |\n                                                        | BLOCKED |   +------------+\n                                                        +---------+\n\nKey State Transitions:\n  New -> Ready       : Process admitted to RAM (by Long-Term Scheduler)\n  Ready -> Running   : CPU assigned to process (by Short-Term CPU Scheduler)\n  Running -> Ready   : Time quantum expired or preempted by higher-priority process\n  Running -> Waiting : Process waits for disk/network I/O or a semaphore/event\n  Waiting -> Ready   : I/O or event finishes (NEVER jumps directly to Running!)\n  Running -> Terminated : Process completes execution or is killed by OS",
              "bullets": [
                "PCB Core Contents: Stores Process ID (`PID`), Process State, Program Counter (`PC`), CPU Registers, CPU Scheduling info (priority & queues), Memory info (Page Table Base Register), and Open File Table.",
                "Context Switching Overhead: Saving the outgoing process's registers and `PC` into its PCB and loading the incoming process's PCB is pure overhead — the CPU executes zero user work during a context switch.",
                "Three OS Schedulers: Long-Term (Job) Scheduler controls degree of multiprogramming (`New -> Ready`); Short-Term (CPU) Scheduler dispatches processes (`Ready -> Running`, runs in ms); Medium-Term Scheduler swaps processes to/from disk (Suspended states).",
                "Waiting to Ready Rule: When an I/O request finishes, a process ALWAYS moves from `Waiting` to `Ready` — it NEVER jumps directly from `Waiting` to `Running`!"
              ]
            },
            {
              "heading": "2. Process vs Thread Comparison & the fork() Rule",
              "intro": "A thread is the smallest lightweight unit of CPU execution inside a process. Exams love asking exactly which memory areas threads share versus which resources each thread keeps private.",
              "table": {
                "headers": [
                  "Feature",
                  "Process (Heavyweight)",
                  "Thread (Lightweight)"
                ],
                "rows": [
                  [
                    "Address Space",
                    "Separate isolated virtual address space",
                    "Shares parent process's virtual address space"
                  ],
                  [
                    "Shared Resources",
                    "None by default (uses IPC: pipes, shared mem)",
                    "Code (Text), Global Data, Heap, Open Files, Signals"
                  ],
                  [
                    "Private Resources",
                    "Everything (own Code, Data, Heap, Stack, PCB)",
                    "Own Stack, CPU Registers, Program Counter (PC), Thread ID"
                  ],
                  [
                    "Creation & Switching",
                    "Slow and expensive (full memory & TLB flush)",
                    "Fast and cheap (no address-space switch!)"
                  ],
                  [
                    "Fault Isolation",
                    "High — one process crash does not kill others",
                    "Low — one thread crash can terminate the whole process"
                  ],
                  [
                    "Communication",
                    "Slower via OS IPC mechanisms",
                    "Fast via shared global/heap memory (requires sync!)"
                  ]
                ]
              },
              "code": "// Classic BB AD ICT Exam Formula: n sequential fork() calls\n#include <stdio.h>\n#include <unistd.h>\nint main() {\n    fork();   // 1st fork -> 2 processes\n    fork();   // 2nd fork -> 4 processes\n    fork();   // 3rd fork -> 8 processes\n    printf(\"BB-ICT\\n\");   // Printed 2^3 = 8 times!\n    return 0;\n}\n// RULE for n unconditional sequential fork() calls:\n//   Total processes = 2^n       (here: 2^3 = 8)\n//   Child processes = 2^n - 1   (here: 8 - 1 = 7)\n//\n// Return value of fork():\n//   0           -> returned to the NEW Child process\n//   child_PID>0 -> returned to the Parent process\n//   -1          -> fork() failed (no child created)",
              "bullets": [
                "Private Resources Shortcut (`S-R-P`): Each thread keeps its own `Stack`, `Registers`, and `Program Counter`. Almost everything else (`Code`, `Data`, `Heap`, `Open Files`) is SHARED across threads of the same process!",
                "User vs Kernel Threads: User-level threads switch quickly without kernel calls, but one blocking system call blocks the entire process. Kernel-level threads support true multi-core execution.",
                "Zombie vs Orphan Process: A Zombie has finished executing but still occupies a process table slot until its parent calls `wait()`. An Orphan is a running child whose parent exited early (adopted by `init`/`systemd`, PID `1`)."
              ]
            },
            {
              "heading": "3. CPU Scheduling Algorithms Comparison Table",
              "intro": "CPU schedulers aim to maximize CPU utilization and throughput while minimizing Turnaround Time, Waiting Time, and Response Time.",
              "table": {
                "headers": [
                  "Algorithm",
                  "Preemptive?",
                  "Selection Rule",
                  "Starvation?",
                  "Key Exam Trait / Issue"
                ],
                "rows": [
                  [
                    "FCFS (First-Come First-Served)",
                    "No",
                    "Earliest Arrival Time (FIFO queue)",
                    "No",
                    "Suffers from Convoy Effect (short jobs stuck behind one long CPU job)"
                  ],
                  [
                    "SJF (Shortest Job First)",
                    "No",
                    "Smallest total CPU Burst Time",
                    "Yes (long jobs)",
                    "Provably optimal minimum Avg Waiting Time among non-preemptive algos"
                  ],
                  [
                    "SRTF (Shortest Remaining Time First)",
                    "Yes",
                    "Smallest remaining CPU Burst Time",
                    "Yes (long jobs)",
                    "Preemptive SJF; provably minimum Avg Waiting Time overall"
                  ],
                  [
                    "Round Robin (RR)",
                    "Yes",
                    "FIFO with fixed Time Quantum (q)",
                    "No",
                    "Best Response Time for time-sharing; large q -> FCFS, tiny q -> high overhead"
                  ],
                  [
                    "Priority Scheduling",
                    "Both modes",
                    "Highest Priority process first",
                    "Yes (low priority)",
                    "Indefinite blocking (starvation) solved by Aging!"
                  ]
                ]
              },
              "bullets": [
                "Convoy Effect (FCFS): When one long CPU-bound process holds the CPU first, many short I/O-bound processes wait behind it, inflating Average Waiting Time.",
                "Aging (Starvation Fix): Gradually raises the priority of processes waiting in the Ready queue for a long time, guaranteeing that low-priority processes eventually execute.",
                "SJF Practical Limitation: Real OS kernels cannot know a process's exact future CPU burst in advance, so they estimate it using Exponential Averaging of past bursts."
              ]
            },
            {
              "heading": "4. Key Formulas & Worked Gantt Chart (SJF vs Round Robin q = 2)",
              "intro": "Memorize the three core scheduling formulas first, then compare Non-Preemptive SJF against Round Robin (`q = 2`) on the exact same 4 processes (`P1..P4`).",
              "code": "CORE FORMULAS:\n  Turnaround Time (TAT) = Completion Time (CT) - Arrival Time (AT)\n  Waiting Time    (WT)  = Turnaround Time (TAT) - Burst Time (BT)\n  Response Time   (RT)  = First CPU Run Time    - Arrival Time (AT)\n\nINPUT PROCESSES:  P1(AT=0, BT=5),  P2(AT=1, BT=3),  P3(AT=2, BT=1),  P4(AT=3, BT=2)\n\n--- METHOD A: Non-Preemptive SJF ---\nAt t=0 only P1 has arrived -> P1 runs to completion (0->5).\nAt t=5, P2(BT=3), P3(BT=1), P4(BT=2) are ready -> pick shortest: P3, then P4, then P2.\nGantt: |  P1  | P3 |  P4  |  P2  |\n       0      5    6      8      11\n  P1: CT=5,  TAT=5-0=5,  WT=5-5=0,  RT=0-0=0\n  P2: CT=11, TAT=11-1=10,WT=10-3=7, RT=8-1=7\n  P3: CT=6,  TAT=6-2=4,  WT=4-1=3,  RT=5-2=3\n  P4: CT=8,  TAT=8-3=5,  WT=5-2=3,  RT=6-3=3\n  Avg TAT = (5+10+4+5)/4 = 24/4 = 6.00  |  Avg WT = (0+7+3+3)/4 = 13/4 = 3.25  |  Avg RT = 3.25\n\n--- METHOD B: Round Robin (Time Quantum q = 2) ---\n(Standard convention: processes arriving at or before t join Ready Queue before preempted job)\nGantt: | P1 | P2 | P3 | P1 | P4 | P2 | P1 |\n       0    2    4    5    7    9   10   11\n  Queue trace: [P1]->run(0-2), P2,P3 arrive->[P2,P3,P1]->run P2(2-4), P4 arrives->[P3,P1,P4,P2]\n               ->run P3(4-5,done)->run P1(5-7)->run P4(7-9,done)->run P2(9-10,done)->run P1(10-11,done)\n  P1: CT=11, TAT=11-0=11, WT=11-5=6, RT=0-0=0\n  P2: CT=10, TAT=10-1=9,  WT=9-3=6,  RT=2-1=1\n  P3: CT=5,  TAT=5-2=3,   WT=3-1=2,  RT=4-2=2\n  P4: CT=9,  TAT=9-3=6,   WT=6-2=4,  RT=7-3=4\n  Avg TAT = (11+9+3+6)/4 = 29/4 = 7.25  |  Avg WT = (6+6+2+4)/4 = 18/4 = 4.50  |  Avg RT = 1.75",
              "bullets": [
                "Key Takeaway (SJF vs RR): SJF achieves lower Average Waiting Time (`3.25` vs `4.50`) and Turnaround Time (`6.00` vs `7.25`), while Round Robin cuts Average Response Time nearly in HALF (`1.75` vs `3.25`)!",
                "Non-Preemptive RT Shortcut: In ANY non-preemptive scheduler (FCFS, non-preemptive SJF), a process runs continuously once started, so `Response Time == Waiting Time`!"
              ]
            }
          ],
          "exam_traps": [
            "For `n` sequential `fork()` calls, TOTAL processes = `2^n`, whereas NEW CHILD processes = `2^n - 1` — read carefully whether the question asks 'total' or 'child' processes!",
            "Each thread has its OWN private Stack, Registers, and Program Counter — threads do NOT share a stack, though they DO share Code, Data, Heap, and Open Files.",
            "When I/O completes, a process transitions from `Waiting` to `Ready` (never directly to `Running`) because the CPU might currently be executing another process.",
            "Round Robin NEVER causes starvation, whereas Priority Scheduling, SJF, and SRTF can all cause starvation of low-priority or long-burst jobs (solved via Aging)."
          ],
          "quick_recap": [
            "5 States: `New -> Ready <-> Running -> Terminated`, plus `Running -> Waiting -> Ready`.",
            "Threads SHARE: Code, Data, Heap, Open Files; Threads keep PRIVATE: Stack, Registers, Program Counter.",
            "`n` sequential `fork()` calls yield `2^n` total processes and `2^n - 1` child processes.",
            "Formulas: `TAT = CT - AT`, `WT = TAT - BT`, `RT = First Run - AT`. Optimal Avg WT = SJF / SRTF; Best interactivity = Round Robin."
          ]
        },
        {
          "id": "os_sync_deadlock",
          "number": 2,
          "subject_id": 5,
          "read_minutes": 10,
          "priority": "Tier 1 — Must-Master",
          "title_en": "Synchronization, Semaphores & Deadlock (Banker's Algorithm)",
          "title_bn": "সিনক্রোনাইজেশন, সেমাফোর ও ডেডলক (Banker's Algorithm)",
          "summary": "Prevent data corruption and system freezes — master race conditions, critical section rules, Mutex vs Semaphores, the 4 Coffman deadlock conditions, Resource Allocation Graphs, and Banker's Algorithm.",
          "intuition": {
            "title": "Simple Real-World Analogy: Joint Bank Account & The Banker's Loan Desk",
            "text": "Imagine two people withdrawing from the same joint bank account (balance `10,000` Taka) at two ATMs at the exact same millisecond. Without a lock (Critical Section protection), both ATMs read `10,000` before either updates it — creating a Race Condition! A Mutex is like a single restroom key: only the person holding the key can unlock the door and return it. Deadlock is like two managers each holding one of two vault keys and refusing to release theirs until the other does. Banker's Algorithm acts like a prudent credit officer who never approves a loan unless enough cash remains to guarantee every borrower can finish and repay in some safe order."
          },
          "sections": [
            {
              "heading": "1. Race Condition, Critical Section & Semaphores (Mutex vs Binary vs Counting)",
              "intro": "A Race Condition occurs when multiple processes or threads read and modify shared data concurrently, making the outcome depend on execution order. The code accessing shared data is the Critical Section, and any valid solution must satisfy 3 requirements:",
              "bullets": [
                "1. Mutual Exclusion: At most ONE process can execute inside its Critical Section at any given instant.",
                "2. Progress: If no process is in the Critical Section and some wish to enter, only processes outside their remainder section decide who enters next — and that selection cannot be postponed indefinitely.",
                "3. Bounded Waiting: There must be a finite limit on how many times other processes can enter the Critical Section after a process requests entry (prevents starvation!).",
                "Semaphore Operations (`wait` & `signal`): `wait(S)` (also `P(S)` / `down`) atomically decrements `S` (blocking if `S <= 0`); `signal(S)` (also `V(S)` / `up`) atomically increments `S` and wakes a waiting process.",
                "Classic Sync Problems: Producer-Consumer (1 mutex + 2 counting semaphores `empty` & `full`), Readers-Writers (concurrent reads, exclusive writes), and Dining Philosophers (classic circular-wait deadlock model)."
              ],
              "table": {
                "headers": [
                  "Mechanism",
                  "Value Range",
                  "Ownership?",
                  "Primary Purpose & Example"
                ],
                "rows": [
                  [
                    "Mutex (Lock)",
                    "Locked / Unlocked (Binary)",
                    "Yes — ONLY the thread that locked it can unlock it",
                    "Strict mutual exclusion around a Critical Section"
                  ],
                  [
                    "Binary Semaphore",
                    "0 or 1",
                    "No — any thread can call signal(S) to release it",
                    "Mutual exclusion OR event signaling between threads"
                  ],
                  [
                    "Counting Semaphore",
                    "0 to N (integer)",
                    "No — any thread can wait/signal",
                    "Managing a pool of N identical resources (e.g., 10 DB connections)"
                  ]
                ]
              }
            },
            {
              "heading": "2. Deadlock & The 4 Necessary Coffman Conditions",
              "intro": "A Deadlock is a permanent state where a set of processes are blocked forever because each holds a resource while waiting for another resource held by someone else in the set. ALL FOUR Coffman conditions must hold simultaneously — breaking ANY ONE prevents deadlock!",
              "table": {
                "headers": [
                  "Coffman Condition",
                  "What It Means",
                  "How to Break It (Deadlock Prevention)"
                ],
                "rows": [
                  [
                    "1. Mutual Exclusion",
                    "At least one resource is non-sharable (1 process at a time)",
                    "Make resources sharable where possible (e.g., read-only files); impossible for printers/locks"
                  ],
                  [
                    "2. Hold and Wait",
                    "A process holds at least one resource while waiting for others",
                    "Require requesting ALL needed resources upfront, or releasing held ones before asking for more"
                  ],
                  [
                    "3. No Preemption",
                    "Resources cannot be forcibly reclaimed; must be released voluntarily",
                    "Allow OS to preempt resources from waiting processes (feasible for CPU registers/RAM)"
                  ],
                  [
                    "4. Circular Wait",
                    "Closed chain: P0 waits for P1, P1 for P2, ..., Pn waits for P0",
                    "Impose a strict global numbering on resources and request them only in increasing order!"
                  ]
                ]
              },
              "bullets": [
                "Four Deadlock Strategies: (1) Prevention (break a Coffman condition), (2) Avoidance (check safety before granting — Banker's Algorithm), (3) Detection & Recovery (detect cycles and kill/preempt a victim), (4) Ostrich Algorithm (ignore — used by Linux & Windows!).",
                "Most Practical Prevention: Breaking `Circular Wait` via strict resource ordering (always acquire lock `R1` before `R2`) is the most widely used real-world technique in banking and database kernels."
              ]
            },
            {
              "heading": "3. Resource Allocation Graph (RAG) & Deadlock Pigeonhole Formula",
              "intro": "A Resource Allocation Graph uses circles for Processes, rectangles (with dots for instances) for Resources, Request Edges (`P -> R`), and Assignment Edges (`R -> P`).",
              "bullets": [
                "RAG Single-Instance Rule: If every resource type has ONLY ONE instance, a cycle in the RAG is BOTH necessary and sufficient — Cycle = Deadlock GUARANTEED!",
                "RAG Multi-Instance Rule: If resource types have MULTIPLE instances, a cycle is necessary but NOT sufficient — a cycle MAY or MAY NOT mean deadlock (another instance outside the cycle can finish and free up)!",
                "No Cycle Guarantee: Whether single-instance or multi-instance, if the RAG has NO cycle, there is DEFINITELY NO deadlock."
              ],
              "code": "DEADLOCK-FREE MINIMUM RESOURCES (PIGEONHOLE PRINCIPLE — BB AD ICT FAVORITE!)\n\nIf 'n' processes each need a maximum of 'k' identical instances of a resource:\n  Worst-case deadlock holds:  n * (k - 1)  instances (each process misses just 1!)\n  Minimum resources to GUARANTEE NO DEADLOCK:\n      R_min = n * (k - 1) + 1\n\nGeneral formula when processes have varying maximum needs M1, M2, ..., Mn:\n      R_min = (M1 - 1) + (M2 - 1) + ... + (Mn - 1) + 1\n\nWORKED EXAMPLE 1 (Uniform Need):\n  3 processes each need at most 4 tape drives. Minimum drives to guarantee no deadlock?\n  R_min = 3 * (4 - 1) + 1 = 9 + 1 = 10 tape drives.\n  (With 9 drives, each process could hold 3 and deadlock; the 10th lets one finish!)\n\nWORKED EXAMPLE 2 (Varying Needs):\n  3 processes need max 3, 4, and 5 printers respectively.\n  R_min = (3 - 1) + (4 - 1) + (5 - 1) + 1 = 2 + 3 + 4 + 1 = 10 printers."
            },
            {
              "heading": "4. Banker's Algorithm: Step-by-Step Worked Example",
              "intro": "Banker's Algorithm is a Deadlock Avoidance algorithm. Before granting a request, it checks whether the system stays in a Safe State (at least one Safe Sequence exists). Given Total Resources `A=10, B=5, C=7` and Initial `Available = [3, 3, 2]`, always compute `Need = Max - Allocation` first!",
              "table": {
                "headers": [
                  "Process",
                  "Allocation (A B C)",
                  "Max (A B C)",
                  "Need = Max - Allocation"
                ],
                "rows": [
                  [
                    "P0",
                    "0  1  0",
                    "7  5  3",
                    "7  4  3"
                  ],
                  [
                    "P1",
                    "2  0  0",
                    "3  2  2",
                    "1  2  2"
                  ],
                  [
                    "P2",
                    "3  0  2",
                    "9  0  2",
                    "6  0  0"
                  ],
                  [
                    "P3",
                    "2  1  1",
                    "2  2  2",
                    "0  1  1"
                  ],
                  [
                    "P4",
                    "0  0  2",
                    "4  3  3",
                    "4  3  1"
                  ]
                ]
              },
              "code": "SAFETY ALGORITHM TRACE (Start: Work = Available = [3, 3, 2]):\n  Rule: Pick an unfinished Pi with Need[i] <= Work (for every resource A, B, C).\n        When Pi finishes, it releases its Allocation:  Work = Work + Allocation[i].\n\n  Step 1: Check P0: Need [7,4,3] <= [3,3,2]? NO (7 > 3).\n          Check P1: Need [1,2,2] <= [3,3,2]? YES! Run P1.\n          New Work = [3,3,2] + Alloc(P1)[2,0,0] = [5, 3, 2]\n\n  Step 2: Check P2: Need [6,0,0] <= [5,3,2]? NO (6 > 5).\n          Check P3: Need [0,1,1] <= [5,3,2]? YES! Run P3.\n          New Work = [5,3,2] + Alloc(P3)[2,1,1] = [7, 4, 3]\n\n  Step 3: Check P4: Need [4,3,1] <= [7,4,3]? YES! Run P4.\n          New Work = [7,4,3] + Alloc(P4)[0,0,2] = [7, 4, 5]\n\n  Step 4: Check P0: Need [7,4,3] <= [7,4,5]? YES! Run P0.\n          New Work = [7,4,5] + Alloc(P0)[0,1,0] = [7, 5, 5]\n\n  Step 5: Check P2: Need [6,0,0] <= [7,5,5]? YES! Run P2.\n          New Work = [7,5,5] + Alloc(P2)[3,0,2] = [10, 5, 7] (Matches Total!)\n\n  RESULT: All 5 processes finished -> System is in a SAFE STATE!\n  Safe Sequence: < P1, P3, P4, P0, P2 >  (Note: multiple valid safe sequences may exist.)",
              "bullets": [
                "Safe vs Unsafe State Trap: Every Safe State is GUARANTEED deadlock-free, but an Unsafe State does NOT mean deadlock has already occurred — it only means deadlock is now POSSIBLE!",
                "Banker's Time Complexity: For `n` processes and `m` resource types, running the Safety Algorithm takes `O(m * n^2)` time."
              ]
            }
          ],
          "exam_traps": [
            "A cycle in a Resource Allocation Graph guarantees deadlock ONLY when every resource type has a SINGLE instance; with multiple instances, a cycle is necessary but NOT sufficient!",
            "An Unsafe State in Banker's Algorithm does NOT automatically mean Deadlock — every deadlocked state is unsafe, but not every unsafe state leads to deadlock.",
            "Do NOT forget the `+ 1` in the Pigeonhole formula! `n * (k - 1)` is the MAXIMUM resources that can still deadlock; `n * (k - 1) + 1` is the MINIMUM resources guaranteed deadlock-free.",
            "In `wait(S)` / `signal(S)`, `wait` (`P`) decrements and `signal` (`V`) increments; a Mutex enforces thread ownership (only the locking thread can unlock it), whereas a Binary Semaphore has no ownership."
          ],
          "quick_recap": [
            "Critical Section 3 Requirements: Mutual Exclusion, Progress, and Bounded Waiting.",
            "4 Coffman Conditions: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait — break ANY ONE to prevent deadlock.",
            "Pigeonhole Deadlock-Free Formula: `R_min = n * (k - 1) + 1` (or `sum(M_i - 1) + 1`).",
            "Banker's Algorithm: Compute `Need = Max - Allocation`; grant only if a Safe Sequence exists (`Need[i] <= Work`, then `Work += Allocation[i]`)."
          ]
        },
        {
          "id": "os_memory_paging",
          "number": 3,
          "subject_id": 5,
          "read_minutes": 11,
          "priority": "High Importance",
          "title_en": "Memory Management, Paging, Virtual Memory & Page Replacement",
          "title_bn": "মেমরি ম্যানেজমেন্ট, পেজিং, ভার্চুয়াল মেমরি ও পেজ রিপ্লেসমেন্ট",
          "summary": "Decode how modern OS virtual memory works — First/Best/Worst Fit allocation, Internal vs External fragmentation, Paging address bit-splitting, TLB Effective Access Time (EAT), Page Replacement algorithms, and Belady's Anomaly.",
          "intuition": {
            "title": "Simple Real-World Analogy: A Library Book Split Across Shelves",
            "text": "Imagine RAM is a shelf with numbered 4-KB slots (Frames), and your program is a textbook cut into equal 4-KB chapters (Pages). Instead of hunting for one huge contiguous shelf space to fit the whole book (which leaves awkward gaps called External Fragmentation), Paging lets you place Page 0 in Frame 14, Page 1 in Frame 3, and Page 2 in Frame 9. A sticky index sheet (the Page Table) tells the CPU which Frame holds each Page, while a pocket cheat-sheet of the most recent lookups (the TLB) avoids walking to the index desk every time!"
          },
          "sections": [
            {
              "heading": "1. Contiguous Allocation & Internal vs External Fragmentation",
              "intro": "Before paging, processes were placed in single contiguous regions of RAM using dynamic partition allocation strategies:",
              "table": {
                "headers": [
                  "Strategy",
                  "How It Chooses a Free Hole",
                  "Speed & Fragmentation Trade-off"
                ],
                "rows": [
                  [
                    "First Fit",
                    "Allocates the FIRST free hole large enough",
                    "Fastest search; generally best balance in practice"
                  ],
                  [
                    "Best Fit",
                    "Searches entire list for the SMALLEST hole that fits",
                    "Slowest; leaves behind tiny unusable leftover slivers"
                  ],
                  [
                    "Worst Fit",
                    "Searches entire list for the LARGEST available hole",
                    "Slow; tries to leave big reusable leftover holes"
                  ]
                ]
              },
              "bullets": [
                "Quick Allocation Trace: Given free holes `[100 KB, 500 KB, 200 KB, 300 KB]` and a `212 KB` process -> First Fit picks `500 KB`, Best Fit picks `300 KB`, Worst Fit picks `500 KB`.",
                "Internal Fragmentation: Wasted unused memory INSIDE an allocated fixed block (happens in Fixed Partitioning and the LAST page of a process in Paging, averaging `Page Size / 2`).",
                "External Fragmentation: Total free RAM is enough for a process, but scattered into non-contiguous holes (happens in Variable Partitioning and Segmentation). Solved by Paging or Compaction!"
              ]
            },
            {
              "heading": "2. Paging Address Translation & Page Table Size (Worked Bit-Split)",
              "intro": "Paging eliminates External Fragmentation completely by dividing Logical Memory into equal-sized Pages and Physical RAM into equal-sized Frames (`Page Size == Frame Size`).",
              "code": "PAGING ADDRESS TRANSLATION:\n  Logical Address (m bits)  = [ Page Number (p = m - d bits) | Page Offset (d bits) ]\n                                         |\n                                 (Page Table Lookup: p -> f)\n                                         v\n  Physical Address (n bits) = [ Frame Number (f = n - d bits)| Page Offset (d bits) ]\n\nKEY FORMULAS:\n  Page Size = 2^d bytes     -> Offset bits = d  (Offset NEVER changes during translation!)\n  Number of Pages = 2^p     = Logical Address Space / Page Size\n  Page Table Size           = Number of Pages * Page Table Entry (PTE) Size\n\nWORKED NUMERICAL (Classic DU CSE / BB AD ICT Problem):\n  Given: 32-bit Logical Address, 4 KB Page Size, 4-byte PTE, 16 GB Physical RAM.\n  1) Offset bits (d):   4 KB = 4096 B = 2^12 B        -> d = 12 bits\n  2) Page # bits (p):   32 - 12                       -> p = 20 bits\n  3) Total Pages:       2^20                          -> 1,048,576 pages (1M)\n  4) Page Table Size:   2^20 pages * 4 bytes/PTE      -> 4 MB per process!\n  5) Physical bits:     16 GB = 2^34 B                -> 34-bit physical address\n  6) Frame # bits (f):  34 - 12                       -> f = 22 bits (2^22 frames)\n\nDECIMAL ADDRESS TRANSLATION EXAMPLE (Page Size = 4096 B):\n  Logical Address = 10,500.  Page Table maps Page 2 -> Frame 7.\n  Page # (p) = floor(10,500 / 4096) = 2\n  Offset (d) = 10,500 mod 4096      = 2,308\n  Physical Address = (Frame * Page Size) + Offset = (7 * 4096) + 2,308 = 30,980",
              "bullets": [
                "Paging vs Segmentation: Paging uses equal hardware-fixed blocks (no external fragmentation, minor internal fragmentation). Segmentation uses variable logical units like Code/Stack/Heap (matches user view, suffers external fragmentation).",
                "Multi-Level Paging: Because a flat page table can consume `4 MB` per process, modern CPUs use 2-level or 4-level hierarchical page tables (or Inverted Page Tables) to save RAM."
              ]
            },
            {
              "heading": "3. TLB (Translation Lookaside Buffer) & Effective Access Time (EAT)",
              "intro": "Without hardware help, paging requires TWO RAM accesses for every memory read (1 to read the Page Table in RAM + 1 to fetch the actual data). The TLB is a tiny, ultra-fast associative hardware cache inside the MMU that stores recent `(Page -> Frame)` mappings.",
              "code": "TLB EFFECTIVE ACCESS TIME (EAT) FORMULA:\n  Let:  alpha = TLB Hit Ratio (0 to 1),  t_TLB = TLB lookup time,  t_mem = RAM access time.\n\n  On TLB HIT  (prob = alpha):     Time = t_TLB + t_mem         (1 RAM access!)\n  On TLB MISS (prob = 1 - alpha): Time = t_TLB + 2 * t_mem     (2 RAM accesses: Page Table + Data)\n\n  EAT = alpha * (t_TLB + t_mem) + (1 - alpha) * (t_TLB + 2 * t_mem)\n      = t_TLB + (2 - alpha) * t_mem\n\nWORKED EXAMPLE:\n  Given: TLB Hit Ratio alpha = 80% (0.80),  t_TLB = 20 ns,  RAM access t_mem = 100 ns.\n  EAT = 0.80 * (20 + 100) + 0.20 * (20 + 200)\n      = 0.80 * 120        + 0.20 * 220\n      = 96 ns             + 44 ns\n      = 140 ns\n  (Without TLB, every access takes 200 ns — TLB saves 60 ns per memory reference!)"
            },
            {
              "heading": "4. Demand Paging, Page Replacement (FIFO, Optimal, LRU), Belady's Anomaly & Thrashing",
              "intro": "Demand Paging loads a page from disk into RAM ONLY when it is actually referenced. Accessing a page not in RAM triggers a Page Fault trap. When all physical frames are full, a Page Replacement Algorithm chooses a victim frame to evict.",
              "code": "WORKED SIDE-BY-SIDE TRACE: Reference String = 7, 0, 1, 2, 0, 3, 0, 4  (3 Physical Frames)\n\nRef | FIFO (Evict Oldest Loaded) | Optimal (Evict Farthest Future) | LRU (Evict Least Recently Used)\n----+----------------------------+---------------------------------+---------------------------------\n 7  | [7]               Fault 1  | [7]                    Fault 1  | [7]                    Fault 1\n 0  | [7, 0]            Fault 2  | [7, 0]                 Fault 2  | [7, 0]                 Fault 2\n 1  | [7, 0, 1]         Fault 3  | [7, 0, 1]              Fault 3  | [7, 0, 1]              Fault 3\n 2  | [0, 1, 2] (-7)    Fault 4  | [2, 0, 1] (-7)         Fault 4  | [2, 0, 1] (-7)         Fault 4\n 0  | [0, 1, 2]         HIT      | [2, 0, 1]              HIT      | [2, 0, 1]              HIT\n 3  | [1, 2, 3] (-0!)   Fault 5  | [3, 0, 1] (-2)         Fault 5  | [2, 0, 3] (-1)         Fault 5\n 0  | [2, 3, 0] (-1)    Fault 6  | [3, 0, 1]              HIT      | [2, 0, 3]              HIT\n 4  | [3, 0, 4] (-2)    Fault 7  | [4, 0, 1] (-3)         Fault 6  | [4, 0, 3] (-2)         Fault 6\n----+----------------------------+---------------------------------+---------------------------------\nTOT | 7 Page Faults, 1 Hit       | 6 Page Faults, 2 Hits           | 6 Page Faults, 2 Hits\n\nNotice Step 6 (Ref 3): FIFO blindly evicts page 0 even though 0 was JUST hit at Step 5!\nThat triggers an immediate extra fault at Step 7 — explaining why LRU & Optimal beat FIFO!",
              "table": {
                "headers": [
                  "Algorithm",
                  "Eviction Rule",
                  "Belady's Anomaly?",
                  "Key Exam Fact"
                ],
                "rows": [
                  [
                    "FIFO",
                    "Oldest page in memory (simple queue)",
                    "YES! (Classic Trap)",
                    "Easy to implement, poor hit rate; ignores recent usage"
                  ],
                  [
                    "Optimal (MIN)",
                    "Page not used for longest time in FUTURE",
                    "NO (Stack Algo)",
                    "Theoretical minimum page faults; impossible in real OS (needs future)"
                  ],
                  [
                    "LRU",
                    "Page not used for longest time in PAST",
                    "NO (Stack Algo)",
                    "Best practical approximation of Optimal; uses Locality of Reference"
                  ]
                ]
              },
              "bullets": [
                "Belady's Anomaly: A counterintuitive phenomenon where allocating MORE physical frames actually INCREASES page faults! Occurs in FIFO (e.g., on `1,2,3,4,1,2,5,1,2,3,4,5`: 3 frames = `9` faults, 4 frames = `10` faults!), NEVER in LRU or Optimal.",
                "Thrashing: Happens when active processes lack enough frames for their working pages, so the OS spends more time handling page faults (swapping) than executing instructions — CPU utilization collapses!",
                "Working Set Model: Denning's Working Set `W(t, delta)` tracks the active pages used over the last `delta` memory references. Keeping each process's Working Set in RAM (or using Page Fault Frequency control) stops thrashing."
              ]
            }
          ],
          "exam_traps": [
            "Paging COMPLETELY eliminates External Fragmentation, NOT Internal Fragmentation — the last page of a process still averages half a page of Internal Fragmentation.",
            "Belady's Anomaly happens in FIFO (and Random replacement), NEVER in LRU or Optimal (because LRU and Optimal satisfy the Stack Property).",
            "In Paging address translation, ONLY the Page Number (`p`) changes to Frame Number (`f`) — the Offset bits (`d`) are copied straight into the Physical Address unchanged!",
            "On a TLB Miss, total time is `t_TLB + 2 * t_mem` (TLB lookup + Page Table read in RAM + actual Data read in RAM), NOT `t_TLB + t_mem`."
          ],
          "quick_recap": [
            "Internal Fragmentation = wasted space inside fixed block/last page; External Fragmentation = scattered free holes (solved by Paging/Compaction).",
            "Paging bits: `d = log2(Page Size)`, `p = Logical Bits - d`, `Page Table Size = 2^p * PTE size`.",
            "TLB EAT formula: `EAT = alpha*(t_TLB + t_mem) + (1 - alpha)*(t_TLB + 2*t_mem)`.",
            "On `7,0,1,2,0,3,0,4` (3 frames): `FIFO = 7 faults`, `Optimal = 6 faults`, `LRU = 6 faults`. Thrashing is solved via Working Set / PFF control."
          ]
        },
        {
          "id": "os_filesys_disk",
          "number": 4,
          "subject_id": 5,
          "read_minutes": 9,
          "priority": "Moderate",
          "title_en": "File Systems, Inodes, Disk Scheduling & RAID Levels",
          "title_bn": "ফাইল সিস্টেম, ইনোড, ডিস্ক শিডিউলিং ও RAID",
          "summary": "Master secondary storage internals critical for Core Banking System (CBS) servers — File Allocation methods, Unix Inode pointer math, Disk Scheduling head movement, and RAID redundancy/capacity calculations.",
          "intuition": {
            "title": "Simple Real-World Analogy: Warehouse Storage, Elevator & Vault Redundancy",
            "text": "Storing files on disk is like shelving bank archives: Contiguous Allocation demands one unbroken row of boxes (fast to read, hard to expand); Linked Allocation puts a 'next box number' sticker on each box (easy to grow, slow to jump to page 500); Indexed Allocation (Unix Inode) keeps a master Table of Contents card pointing straight to every box! A spinning hard disk arm moving across tracks behaves like a building Elevator (SCAN algorithm), while RAID mirrors or spreads parity across multiple drives so a single failed hard disk never halts the bank's database."
          },
          "sections": [
            {
              "heading": "1. File Allocation Methods & Unix Inode Structure",
              "intro": "Operating systems map logical file blocks to physical disk blocks using three classic allocation strategies:",
              "table": {
                "headers": [
                  "Allocation Method",
                  "Directory Stores",
                  "Random Access",
                  "External Frag?",
                  "Key Pro / Con"
                ],
                "rows": [
                  [
                    "Contiguous",
                    "Start block + Length",
                    "O(1) — Fastest!",
                    "Yes (severe)",
                    "Great read speed, hard to grow files dynamically"
                  ],
                  [
                    "Linked (e.g., FAT)",
                    "Start block (+ End)",
                    "O(N) — Sequential only",
                    "No",
                    "Easy growth; pointer overhead & broken-link risk (FAT caches links in RAM)"
                  ],
                  [
                    "Indexed (Unix Inode)",
                    "Index block / Inode #",
                    "O(1) — Direct jump",
                    "No",
                    "Fast random access + dynamic growth; small files waste 1 index block"
                  ]
                ]
              },
              "code": "CLASSIC UNIX INODE MAX FILE SIZE CALCULATION (BUET / DU CSE Favorite!):\n  Given: Block Size = 4 KB (4096 B), Disk Block Pointer = 4 Bytes.\n  Pointers per index block = 4096 / 4 = 1024 (2^10) pointers.\n\n  Standard Inode Layout (12 Direct + 1 Single + 1 Double + 1 Triple Indirect):\n    12 Direct Pointers         = 12 * 4 KB          = 48 KB\n     1 Single Indirect Pointer = 1024 * 4 KB        = 4 MB\n     1 Double Indirect Pointer = 1024^2 * 4 KB      = 4 GB\n     1 Triple Indirect Pointer = 1024^3 * 4 KB      = 4 TB\n    ------------------------------------------------------------------\n    Max File Size = 48 KB + 4 MB + 4 GB + 4 TB  ~=  4.0039 TB!",
              "bullets": [
                "Where Is the Filename Stored?: A Unix `inode` stores metadata (permissions, owner, size, timestamps, block pointers) — NEVER the filename! The Directory maps `filename -> inode number`.",
                "Hard Link vs Soft (Symbolic) Link: A Hard Link shares the EXACT same `inode` number (file data survives until all hard links are deleted; cannot cross filesystems). A Soft Link (`ln -s`) has its OWN inode pointing to a path string (becomes a broken link if target is deleted)."
              ]
            },
            {
              "heading": "2. Disk Access Time & Disk Scheduling Algorithms (Worked Head Movement)",
              "intro": "Disk Access Time = `Seek Time` (moving arm to target cylinder — the slowest mechanical step!) + `Rotational Latency` (waiting for sector to spin under head; avg = `0.5 * 60 / RPM` sec) + `Transfer Time`. Disk scheduling minimizes total Seek Time (head movement).",
              "table": {
                "headers": [
                  "Algorithm",
                  "How the Disk Head Moves",
                  "Starvation?",
                  "Key Exam Characteristic"
                ],
                "rows": [
                  [
                    "FCFS",
                    "Serves requests in exact arrival order",
                    "No",
                    "Fair, but causes wild back-and-forth head swings (worst total seek)"
                  ],
                  [
                    "SSTF",
                    "Always moves to the nearest pending cylinder",
                    "Yes (far tracks)",
                    "Huge seek reduction, but distant requests can starve"
                  ],
                  [
                    "SCAN (Elevator)",
                    "Sweeps to one disk END (0 or max), reverses & sweeps back",
                    "No",
                    "Uniform service; touches physical boundary (e.g., 199) even if unused"
                  ],
                  [
                    "C-SCAN",
                    "Sweeps to END, jumps back to 0 (no service on return), sweeps again",
                    "No",
                    "Most uniform wait time across all cylinders"
                  ],
                  [
                    "LOOK / C-LOOK",
                    "Like SCAN/C-SCAN, but reverses at LAST request (not physical end)",
                    "No",
                    "Saves wasted travel to empty boundary cylinders (0 or 199)"
                  ]
                ]
              },
              "code": "WORKED NUMERICAL (Classic Silberschatz Queue — Verified in Python):\n  Cylinders: 0 to 199.  Initial Head = 53 (moving UP toward 199).\n  Request Queue: 98, 183, 37, 122, 14, 124, 65, 67\n\n  1) FCFS:  53 -> 98 -> 183 -> 37 -> 122 -> 14 -> 124 -> 65 -> 67\n            Total = |98-53|+|183-98|+|37-183|+|122-37|+|14-122|+|124-14|+|65-124|+|67-65|\n                  = 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = 640 cylinders\n\n  2) SSTF:  53 -> 65 -> 67 -> 37 -> 14 -> 98 -> 122 -> 124 -> 183\n            Total = 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = 236 cylinders\n\n  3) SCAN (to 199, then down to 14):  53 -> 65 -> 67 -> 98 -> 122 -> 124 -> 183 -> 199 -> 37 -> 14\n            Shortcut = (199 - 53) + (199 - 14) = 146 + 185 = 331 cylinders\n\n  4) C-SCAN (to 199, jump to 0, up to 37):  53 -> ... -> 199 -> 0 -> 14 -> 37\n            Counting 199->0 jump:   (199 - 53) + 199 + (37 - 0) = 146 + 199 + 37 = 382 cylinders\n            Excluding 199->0 jump:  (199 - 53) + (37 - 0)       = 146 + 37       = 183 cylinders\n\n  5) LOOK (stops at 183, reverses to 14):  53 -> 65 -> 67 -> 98 -> 122 -> 124 -> 183 -> 37 -> 14\n            Shortcut = (183 - 53) + (183 - 14) = 130 + 169 = 299 cylinders"
            },
            {
              "heading": "3. RAID Levels Cheat Sheet (Banking Server Storage Essential!)",
              "intro": "RAID (Redundant Array of Independent Disks) combines multiple physical drives into one logical unit to boost speed (striping), fault tolerance (mirroring/parity), or both. Assumes `N` identical disks of size `S` each.",
              "table": {
                "headers": [
                  "RAID Level",
                  "Core Mechanism",
                  "Min Disks",
                  "Usable Capacity",
                  "Fault Tolerance",
                  "Best Use Case"
                ],
                "rows": [
                  [
                    "RAID 0",
                    "Striping only (no redundancy)",
                    "2",
                    "N * S (100%)",
                    "0 disks (1 failure = total loss!)",
                    "Temp scratch / high-speed non-critical media"
                  ],
                  [
                    "RAID 1",
                    "Mirroring (exact duplicate copy)",
                    "2",
                    "(N / 2) * S (50%)",
                    "1 disk per mirrored pair",
                    "OS boot drives, small critical banking ledgers"
                  ],
                  [
                    "RAID 5",
                    "Block striping + Distributed Parity (XOR)",
                    "3",
                    "(N - 1) * S",
                    "Any 1 disk failure",
                    "Read-heavy file/app servers (great capacity balance)"
                  ],
                  [
                    "RAID 6",
                    "Block striping + Dual Distributed Parity",
                    "4",
                    "(N - 2) * S",
                    "Any 2 simultaneous disk failures",
                    "Large archival / mission-critical enterprise SAN"
                  ],
                  [
                    "RAID 10 (1+0)",
                    "Stripe of Mirrors (mirror first, then stripe)",
                    "4 (even)",
                    "(N / 2) * S (50%)",
                    "1 disk per mirror pair (fast rebuild)",
                    "High-IOPS OLTP Core Banking Databases!"
                  ]
                ]
              },
              "bullets": [
                "Worked Capacity Check (`4 x 2 TB` drives): `RAID 0` = `8 TB`, `RAID 5` = `(4-1)*2 = 6 TB` (`75%`), `RAID 6` = `(4-2)*2 = 4 TB` (`50%`), `RAID 10` = `(4/2)*2 = 4 TB` (`50%`).",
                "RAID 5 vs RAID 10 for Banking DBs: RAID 5 incurs a write penalty (reading and recalculating parity on small random writes), whereas RAID 10 delivers fast random writes and rapid rebuilds — ideal for Core Banking OLTP databases!",
                "RAID Is NOT a Backup: RAID protects ONLY against physical hard-disk hardware failure — it does NOT protect against accidental `DROP TABLE`, human deletion, or ransomware encryption!"
              ]
            }
          ],
          "exam_traps": [
            "A Unix `inode` does NOT store the filename — the Directory entry maps `filename -> inode number`, which is why one file can have multiple Hard Links with different names!",
            "SCAN ALWAYS travels all the way to the physical disk boundary (`0` or `199`) before reversing; LOOK reverses right at the farthest pending request (`183`), saving head movement.",
            "RAID 0 offers ZERO redundancy (losing any single drive destroys ALL data on the array). RAID 5 requires a minimum of `3` disks, while RAID 6 and RAID 10 require at least `4` disks.",
            "In C-SCAN exam questions, check whether the choices include the return jump (`199 -> 0`, giving `382`) or exclude it (`183`) — compute both numbers quickly to match the exam convention."
          ],
          "quick_recap": [
            "Contiguous = fast O(1) random read but external fragmentation; Linked = no external frag, O(N) random access; Indexed (Inode) = O(1) random access + no external frag.",
            "Unix Inode (`4 KB` block, `4 B` ptr): `1024` ptrs/block -> `12 direct + single (4 MB) + double (4 GB) + triple (4 TB) ~= 4 TB`.",
            "Disk Scheduling (`head=53`, Silberschatz queue): `FCFS=640`, `SSTF=236`, `SCAN=331`, `LOOK=299`, `C-SCAN=382` (incl. return) or `183` (excl.).",
            "RAID Usable Capacity: `RAID 0 = N*S`, `RAID 1/10 = (N/2)*S`, `RAID 5 = (N-1)*S` (min 3), `RAID 6 = (N-2)*S` (min 4)."
          ]
        },
        {
          "id": "os_linux_shell",
          "number": 5,
          "subject_id": 5,
          "read_minutes": 9,
          "priority": "Moderate",
          "title_en": "Linux Architecture, File Permissions (chmod) & Shell Commands",
          "title_bn": "লিনাক্স আর্কিটেকচার, ফাইল পারমিশন (chmod) ও শেল কমান্ড",
          "summary": "Build practical Linux mastery for BB AD (ICT) exams and banking server administration — filesystem hierarchy, chmod octal math, essential sysadmin commands, cron syntax, and shell pipes/redirection.",
          "intuition": {
            "title": "Simple Real-World Analogy: Inverted Tree Building & Access Badges",
            "text": "Unlike Windows drive letters (`C:\\`, `D:\\`), Linux organizes EVERYTHING under one single inverted tree starting at the root lobby `/`. Every room has a strict purpose (`/etc` holds rulebooks/configs, `/var` holds daily logs, `/dev` treats hardware devices like files!). Every file wears a 3-digit octal security badge (`chmod 755` or `600`) stating exactly what the Owner, the Team (Group), and Strangers (Others) are allowed to read, modify, or execute."
          },
          "sections": [
            {
              "heading": "1. Linux Architecture & Directory Hierarchy Standard (FHS)",
              "intro": "Linux uses a Monolithic Kernel (with dynamically loadable modules) running in privileged Kernel Mode (`Ring 0`), while the Shell (`bash`, `sh`, `zsh`) and user utilities run in User Mode (`Ring 3`), communicating via System Calls. In Linux, 'everything is a file' — even disks, terminals, and live process tables!",
              "table": {
                "headers": [
                  "Directory",
                  "Purpose & Role",
                  "High-Yield Exam Examples"
                ],
                "rows": [
                  [
                    "/",
                    "Root directory — top of the entire single filesystem tree",
                    "Every absolute path starts with `/`"
                  ],
                  [
                    "/bin & /sbin",
                    "Essential user binaries (`/bin`) & system admin binaries (`/sbin`)",
                    "`ls`, `cp`, `cat`, `bash` (`/bin`); `fsck`, `iptables` (`/sbin`)"
                  ],
                  [
                    "/etc",
                    "Host-specific system configuration files (text configs)",
                    "`/etc/passwd` (users), `/etc/shadow` (hashed passwords), `/etc/fstab`"
                  ],
                  [
                    "/var",
                    "Variable/growing data: system logs, mail spools, print queues",
                    "`/var/log/syslog`, `/var/log/auth.log`, `/var/www`"
                  ],
                  [
                    "/proc",
                    "Virtual in-memory filesystem exposing live kernel & process stats",
                    "`/proc/cpuinfo`, `/proc/meminfo`, `/proc/<PID>/`"
                  ],
                  [
                    "/dev",
                    "Device files representing hardware & special virtual devices",
                    "`/dev/sda1` (disk partition), `/dev/null` (data black hole)"
                  ],
                  [
                    "/home & /root",
                    "Normal users' personal directories (`/home/user`) vs superuser home (`/root`)",
                    "`/home/ad_ict`; root user's home is `/root`, NOT `/home/root`!"
                  ],
                  [
                    "/tmp",
                    "World-writable temporary files (often cleared on reboot)",
                    "Has Sticky Bit set (`drwxrwxrwt`) so users can only delete own files"
                  ]
                ]
              }
            },
            {
              "heading": "2. Linux File Permissions & chmod Octal Calculator",
              "intro": "Running `ls -l` displays a 10-character permission string: 1 file-type character (`-` regular file, `d` directory, `l` symlink) followed by three 3-bit triplets for Owner (`u`), Group (`g`), and Others (`o`).",
              "code": "ANATOMY OF ls -l PERMISSION STRING:\n\n   -   rwx   r-x   r--    ->  chmod 754 backup.sh\n   |   \\_/   \\_/   \\_/\n   |    |     |     |\n   |  Owner Group Others\n   |  (u=7) (g=5) (o=4)\n   File Type: '-' = regular file, 'd' = directory, 'l' = symbolic link\n\nOCTAL WEIGHTS (Just Add the 3 Bits!):\n   r (Read)    = 4  (100)\n   w (Write)   = 2  (010)\n   x (Execute) = 1  (001)\n   - (None)    = 0  (000)\n\n   Examples:  rwx = 4+2+1 = 7  |  rw- = 4+2+0 = 6  |  r-x = 4+0+1 = 5  |  r-- = 4+0+0 = 4\n\nUMASK DEFAULT CALCULATION (Standard umask = 022):\n   New Files       = 666 - 022 = 644 (rw-r--r--)   [Files NEVER get execute bit by default!]\n   New Directories = 777 - 022 = 755 (rwxr-xr-x)   [Dirs need 'x' to cd into them!]",
              "table": {
                "headers": [
                  "Octal Mode",
                  "Symbolic String",
                  "Owner / Group / Others",
                  "Classic Server / Banking Use Case"
                ],
                "rows": [
                  [
                    "777",
                    "rwxrwxrwx",
                    "Full / Full / Full",
                    "DANGEROUS! Never use in production banking servers"
                  ],
                  [
                    "755",
                    "rwxr-xr-x",
                    "Full / Read+Exec / Read+Exec",
                    "Executable scripts, binaries, public web directories"
                  ],
                  [
                    "700",
                    "rwx------",
                    "Full / None / None",
                    "Private user home or `.ssh/` directory"
                  ],
                  [
                    "644",
                    "rw-r--r--",
                    "Read+Write / Read / Read",
                    "Standard text, HTML, and system config files"
                  ],
                  [
                    "600",
                    "rw-------",
                    "Read+Write / None / None",
                    "SSH Private Keys (`~/.ssh/id_rsa`) & DB password files!"
                  ],
                  [
                    "400",
                    "r--------",
                    "Read Only / None / None",
                    "Locked-down cloud `.pem` keys & immutable certificates"
                  ]
                ]
              },
              "bullets": [
                "Symbolic `chmod` Syntax: `chmod u+x script.sh` adds execute for owner; `chmod go-w report.txt` removes write from group & others; `chmod -R 755 /var/www` applies recursively.",
                "Execute Bit on Directories: On a file, `x` permits running it as a program; on a directory, `x` is required to enter (`cd`) into it or traverse its contents!"
              ]
            },
            {
              "heading": "3. Essential Linux Admin & Banking Server Commands Table",
              "intro": "High-frequency commands tested in Bangladesh Bank AD (ICT), BIBM, and combined bank IT exams:",
              "table": {
                "headers": [
                  "Command",
                  "Category",
                  "What It Does & Key Flags"
                ],
                "rows": [
                  [
                    "ls -la",
                    "Files",
                    "Long listing (`-l`) including hidden dotfiles starting with `.` (`-a`)"
                  ],
                  [
                    "chmod / chown",
                    "Permissions",
                    "`chmod 600 key.pem` changes mode; `chown user:group file` changes owner/group"
                  ],
                  [
                    "ps aux / top",
                    "Processes",
                    "`ps aux` gives a snapshot of all running processes; `top` shows live CPU/RAM monitor"
                  ],
                  [
                    "kill -9 <PID>",
                    "Processes",
                    "Sends `SIGKILL` (force immediate kill, uncatchable); default `kill` sends `SIGTERM` (`-15`)"
                  ],
                  [
                    "grep / find",
                    "Search",
                    "`grep -rn 'ERR' /var/log` searches text INSIDE files; `find / -name '*.log'` locates file paths"
                  ],
                  [
                    "awk / sed",
                    "Text Stream",
                    "`awk '{print $1}'` extracts columns/fields; `sed 's/old/new/g'` does stream find-and-replace"
                  ],
                  [
                    "tar -czvf / -xzvf",
                    "Archives",
                    "`-czvf` creates gzip-compressed `.tar.gz` archive; `-xzvf` extracts it"
                  ],
                  [
                    "df -h / du -sh",
                    "Disk Usage",
                    "`df -h` shows mounted filesystem FREE space; `du -sh dir/` shows directory USED size"
                  ],
                  [
                    "ss -tulnp / netstat",
                    "Networking",
                    "Lists listening TCP/UDP ports & owning PIDs (`ss` is the modern replacement for `netstat`)"
                  ],
                  [
                    "cron / crontab -e",
                    "Scheduling",
                    "Runs recurring jobs; 5 fields: `minute hour day-of-month month day-of-week`"
                  ],
                  [
                    "ssh user@host",
                    "Remote Admin",
                    "Encrypted remote shell login over TCP Port `22` (replaces insecure Telnet port `23`)"
                  ]
                ]
              }
            },
            {
              "heading": "4. Pipes (|), I/O Redirection & File Descriptors (0, 1, 2)",
              "intro": "Every Linux process opens three standard streams by default: `0 = stdin` (keyboard input), `1 = stdout` (normal output), and `2 = stderr` (error messages). Mastering redirection and pipes lets you chain simple tools into powerful pipelines.",
              "code": "# 1) Output & Error Redirection:\ncmd > out.txt        # Overwrite out.txt with stdout (FD 1)\ncmd >> out.txt       # Append stdout to end of out.txt (preserves existing lines!)\ncmd < input.txt      # Feed input.txt as stdin (FD 0)\ncmd 2> err.log       # Redirect ONLY stderr (FD 2) to err.log\ncmd > all.log 2>&1   # Redirect BOTH stdout and stderr into all.log\ncmd > /dev/null 2>&1 # Silence all output & errors completely\n\n# 2) Pipes (|): Connects stdout of left command -> stdin of right command\nps aux | grep java                         # Find running Java banking services\ngrep -i \"ERROR\" /var/log/cbs.log | wc -l   # Count total error lines (case-insensitive)\ncat access.log | sort | uniq -c | sort -nr # Rank top repeated lines/IPs\n\n# 3) Cron Schedule Anatomy (min  hour  dom  month  dow):\n0 2 * * * /opt/scripts/db_backup.sh        # Runs daily at 02:00 AM\n*/15 * * * 1-5 /opt/scripts/health.sh      # Runs every 15 mins, Monday through Friday",
              "bullets": [
                "Overwrite vs Append Trap: `>` WIPES the destination file before writing; ALWAYS use `>>` when adding to an existing log file!",
                "Order of `2>&1` Matters: Write `cmd > out.log 2>&1` (redirect stdout first, then point stderr to stdout's new target) — writing `2>&1 > out.log` sends stderr to the screen instead!"
              ]
            }
          ],
          "exam_traps": [
            "`df -h` checks FREE space on whole mounted filesystems (partitions), while `du -sh` checks USED disk space of specific files or directories — never swap them!",
            "`kill -9` (`SIGKILL`) forcefully terminates a process immediately and CANNOT be caught or ignored; default `kill` sends `SIGTERM` (`-15`) asking the process to shut down gracefully.",
            "`chmod 600` (`rw-------`) is required by SSH for private keys (`~/.ssh/id_rsa`) — SSH refuses to use a private key if it is readable by group or others (`644` or `777`)!",
            "`/etc/passwd` is world-readable and stores user account info, while actual encrypted password hashes live in `/etc/shadow` (readable only by `root`); also remember `/proc` exists only in RAM, not on disk."
          ],
          "quick_recap": [
            "Key Linux dirs: `/etc` (configs), `/var` (logs), `/proc` (virtual live RAM stats), `/dev` (devices), `/root` (superuser home), `/tmp` (sticky-bit temp).",
            "`chmod` octal weights: `r=4, w=2, x=1` -> `755 = rwxr-xr-x`, `644 = rw-r--r--`, `700 = rwx------`, `600 = rw-------`.",
            "Commands: `grep` searches inside files, `find` locates files, `df -h` = filesystem free space, `du -sh` = dir size, `kill -9` = SIGKILL, `ssh` = TCP port 22.",
            "Streams: `0=stdin`, `1=stdout`, `2=stderr`; `>` overwrites, `>>` appends, `|` pipes stdout to next stdin, `2>&1` merges stderr into stdout."
          ]
        }
      ]
    },
    {
      "subject_id": 6,
      "title_en": "Digital Logic & Architecture",
      "title_bn": "ডিজিটাল লজিক, আর্কিটেকচার ও মাইক্রোপ্রসেসর",
      "short_label": "Digital Logic & Arch",
      "chapters": [
        {
          "id": "arch_number_systems",
          "number": 1,
          "subject_id": 6,
          "read_minutes": 9,
          "priority": "High Importance",
          "title_en": "Number Systems, 1's/2's Complement, IEEE-754 & Binary Codes",
          "title_bn": "সংখ্যা পদ্ধতি, 1's/2's কমপ্লিমেন্ট, IEEE-754 ও বাইনারি কোড",
          "summary": "Master rapid binary/octal/hex conversions, signed 2's complement arithmetic & overflow detection, IEEE-754 floating-point encoding, and high-yield binary codes (BCD, Gray, Excess-3, ASCII/UTF-8).",
          "intuition": {
            "title": "Simple Real-World Analogy: Odometer & Scientific Notation",
            "text": "Computers only understand ON (`1`) and OFF (`0`) switches. Grouping 3 binary switches gives an Octal digit (`0–7`), and grouping 4 gives a Hex digit (`0–F`) — just like bundling 100 Taka notes into neat packs for faster counting! For negative numbers, 2's complement works like a car odometer that rolls backward from `00000000` to `11111111` (`-1`), so the exact same adder circuit handles both addition and subtraction. And for decimals like `-13.25`, IEEE-754 simply stores binary scientific notation (`Sign`, `Exponent`, `Mantissa`) in a compact 32-bit envelope."
          },
          "sections": [
            {
              "heading": "1. Fast Base Conversions (Binary, Octal, Hex & Fractions)",
              "intro": "Never convert Octal or Hex through Decimal! Because `8 = 2^3` and `16 = 2^4`, Binary converts to Octal in 3-bit chunks and to Hex in 4-bit chunks directly — saving precious seconds in the exam hall.",
              "code": "// 1) Binary <-> Octal (3-bit groups) & Hex (4-bit groups):\n//    Binary:  10110111_2\n//    Octal:   010  110  111  ->  2 6 7  ->  267_8   (pad left with 0s)\n//    Hex:     1011 0111      ->  B 7    ->  B7_16\n//    Decimal: 128 + 32 + 16 + 4 + 2 + 1 = 183_10\n\n// 2) Decimal to Binary (Integer + Fraction) -> Convert 25.625_10:\n//    Integer part (25): Divide by 2, read remainders BOTTOM -> TOP\n//      25 / 2 = 12 rem 1  (LSB)\n//      12 / 2 =  6 rem 0\n//       6 / 2 =  3 rem 0\n//       3 / 2 =  1 rem 1\n//       1 / 2 =  0 rem 1  (MSB)  ==>  25_10 = 11001_2\n//\n//    Fraction part (0.625): Multiply by 2, read integer parts TOP -> BOTTOM\n//      0.625 * 2 = 1.25  ->  1\n//      0.25  * 2 = 0.50  ->  0\n//      0.50  * 2 = 1.00  ->  1   ==>  0.625_10 = .101_2\n//\n//    Final Answer: 25.625_10 = 11001.101_2",
              "bullets": [
                "Powers of 2 Shortcut: Memorize `2^0=1` through `2^10=1024` (`1K`), `2^16=65536` (`64K`), and `2^20=1,048,576` (`1M`) — they appear across Binary, Cache, and 8086 problems!",
                "Fractional Grouping Rule: For bits AFTER the binary point (`.`), group left-to-right and pad trailing `0`s on the right (e.g., `.101_2` in Hex is `.1010_2 = .A_16`, NOT `.5_16`).",
                "Radix-r Complement Formula: For an `n`-digit base-`r` number `N`, `(r-1)`'s complement is `(r^n - 1) - N`, and `r`'s complement is `(r^n - N) = (r-1)'s complement + 1`."
              ]
            },
            {
              "heading": "2. Signed Integer Representations, 2's Complement Trick & Overflow",
              "intro": "Every modern CPU uses 2's Complement for signed integers because it eliminates the wasteful `-0` representation and lets addition and subtraction share a single hardware adder.",
              "table": {
                "headers": [
                  "Representation (n bits)",
                  "Min to Max Range",
                  "8-Bit Range",
                  "Representation of Zero",
                  "Exam Key Point"
                ],
                "rows": [
                  [
                    "Unsigned",
                    "0 to 2^n − 1",
                    "0 to 255",
                    "Single (00000000)",
                    "No negative numbers; MSB weight is +2^(n-1)"
                  ],
                  [
                    "Sign-Magnitude",
                    "-(2^(n-1) − 1) to +(2^(n-1) − 1)",
                    "-127 to +127",
                    "Two (+0: 00000000, -0: 10000000)",
                    "Used in IEEE-754 Mantissa/Sign field"
                  ],
                  [
                    "1's Complement",
                    "-(2^(n-1) − 1) to +(2^(n-1) − 1)",
                    "-127 to +127",
                    "Two (+0: 00000000, -0: 11111111)",
                    "Negate by flipping all bits; end-around carry"
                  ],
                  [
                    "2's Complement",
                    "-2^(n-1) to +(2^(n-1) − 1)",
                    "-128 to +127",
                    "Single (00000000)",
                    "Standard in CPUs; MSB weight is -2^(n-1)"
                  ]
                ]
              },
              "code": "// Fast 2's Complement Trick (No '+1' Ripple Needed!):\n// Rule: Scan from RIGHT to LEFT. Copy all bits up to & including the FIRST '1',\n//       then FLIP every remaining bit to its left.\n//\n// Example: Find -44 in 8-bit 2's complement:\n//   +44          = 0 0 1 0 1 | 1 0 0\n//   Flip left    = 1 1 0 1 0 | 1 0 0   (copied '100', flipped '00101' -> '11010')\n//   Check weight = -128 + 64 + 16 + 4 = -44  (EXACT!)\n\n// Signed Overflow Check (8-bit 2's complement: range -128 to +127):\n//   +70  = 0100 0110\n// + +80  = 0101 0000\n// -------------------\n//   Sum  = 1001 0110  (= -106 in signed 8-bit! WRONG SIGN -> OVERFLOW!)\n//   Carry into MSB (Cin) = 1, Carry out of MSB (Cout) = 0  ==> Cin != Cout => OVERFLOW",
              "bullets": [
                "Sign Extension Rule: To widen a 2's complement number (e.g., 8-bit to 16-bit), replicate its MSB sign bit to the left (`11010100` → `11111111 11010100`, still `-44`).",
                "Signed Overflow Detection: Overflow happens ONLY when adding two positives gives a negative, OR two negatives give a positive — hardware checks `Overflow = Carry_in(MSB) XOR Carry_out(MSB)`.",
                "Unique Minimum Value: In `n`-bit 2's complement, `-2^(n-1)` (`1000...0`) has NO positive counterpart (negating `-128` in 8-bit overflows right back to `-128`)."
              ]
            },
            {
              "heading": "3. IEEE-754 Single Precision (32-bit) Floating Point",
              "intro": "IEEE-754 Single Precision (`float`, 32 bits) splits a real number into 3 fields: `1` Sign bit + `8` Biased Exponent bits (Bias = `127`) + `23` Fraction/Mantissa bits. Double Precision (`double`, 64 bits) uses `1` Sign + `11` Exponent (Bias = `1023`) + `52` Mantissa bits.",
              "code": "IEEE-754 Single Precision (32-bit) Layout:\n+------+------------------+-----------------------------------------------+\n|  S   |  Exponent (8 b)  |              Mantissa / Fraction (23 b)       |\n| 1 b  |  Bias = 127      |   Implicit leading '1.' -> Value = 1.M x 2^E  |\n+------+------------------+-----------------------------------------------+\nFormula (Normalized):  Value = (-1)^S  x  (1.Mantissa)_2  x  2^(Exp - 127)\n\nWORKED EXAMPLE: Convert -13.25 to IEEE-754 Single Precision Hex:\n  Step 1 (Sign):       Negative  =>  S = 1\n  Step 2 (Binary):     13 = 1101_2,  0.25 = .01_2  =>  13.25 = 1101.01_2\n  Step 3 (Normalize):  1101.01_2 = 1.10101_2  x  2^3   (True Exponent = 3)\n  Step 4 (Biased Exp): E = 3 + 127 = 130_10 = 10000010_2\n  Step 5 (Mantissa):   Drop the hidden '1.' -> 10101, pad right with 0s to 23 bits:\n                       10101000000000000000000\n  Step 6 (Combine 32b): 1 | 10000010 | 10101000000000000000000\n  Step 7 (4-bit Hex):   1100 0001 0101 0100 0000 0000 0000 0000\n                          C    1    5    4    0    0    0    0  ==>  0xC1540000",
              "bullets": [
                "Hidden Leading 1 Bit: Normalized binary scientific notation ALWAYS starts with `1.`, so IEEE-754 omits it to gain 1 extra bit of precision (`24` effective bits in `float`).",
                "Special Exponent `00000000`: All-zero exponent + all-zero mantissa = `±0`; all-zero exponent + non-zero mantissa = Denormalized (subnormal) tiny numbers near zero.",
                "Special Exponent `11111111`: All-one exponent (`255`) + all-zero mantissa = `±Infinity`; all-one exponent + non-zero mantissa = `NaN` (Not a Number, e.g., `0/0`)."
              ]
            },
            {
              "heading": "4. Binary Codes (BCD, Gray Code, Excess-3, ASCII & UTF-8)",
              "intro": "Beyond pure binary, hardware and software rely on specialized codes for decimal displays, noise-free rotary sensors, and multilingual text.",
              "table": {
                "headers": [
                  "Code",
                  "Encoding Rule",
                  "Example",
                  "Exam Key Property"
                ],
                "rows": [
                  [
                    "BCD (8421)",
                    "Each decimal digit -> 4-bit binary (0000–1001)",
                    "59_10 -> 0101 1001",
                    "Weighted code; 1010–1111 (6 states) are INVALID"
                  ],
                  [
                    "Gray Code",
                    "G = B XOR (B >> 1) (unit-distance code)",
                    "Binary 1011 -> Gray 1110",
                    "Adjacent values differ by ONLY 1 bit (K-Maps, encoders)"
                  ],
                  [
                    "Excess-3 (XS-3)",
                    "BCD digit + 0011 (decimal + 3)",
                    "4_10 -> 0100 + 0011 = 0111",
                    "Unweighted & Self-Complementing (9's comp = 1's comp)"
                  ],
                  [
                    "ASCII (7-bit)",
                    "128 chars (0–127); Extended = 8-bit (256)",
                    "'0'=48, 'A'=65, 'a'=97",
                    "'a' - 'A' = 32 (only 1 bit flips: bit 5!)"
                  ],
                  [
                    "UTF-8 (Unicode)",
                    "Variable-length 1 to 4 bytes per char",
                    "ASCII = 1B; Bangla = 3B",
                    "100% backward-compatible with 7-bit ASCII; web standard"
                  ]
                ]
              },
              "bullets": [
                "BCD vs Pure Binary: Decimal `15` is `1111` (4 bits) in pure binary, but `0001 0101` (8 bits) in BCD — BCD uses more bits to simplify decimal digit display and financial math.",
                "Gray-to-Binary Reverse: Keep the MSB unchanged; each next binary bit equals the previous binary bit XOR the current Gray bit (`1110` Gray → `1011` Binary).",
                "Self-Complementing Advantage: In Excess-3, flipping every bit of a digit produces its 9's complement (e.g., `2` is `0101`; flip → `1010`, which is Excess-3 for `7 = 9 - 2`)."
              ]
            }
          ],
          "exam_traps": [
            "Forgetting the Carry-out vs Overflow distinction: In signed 2's complement addition, a carry out of the MSB does NOT automatically mean overflow! For example, `(-1) + (-1)` produces a carry out of `1` yet gives `-2` with NO overflow (`Cin = 1, Cout = 1`).",
            "Confusing IEEE-754 Bias values: Single precision (32-bit) uses Bias `127` (8-bit exponent), whereas Double precision (64-bit) uses Bias `1023` (11-bit exponent) — NOT `128` or `1024`!",
            "Thinking BCD allows `1010` to `1111`: Those 6 four-bit patterns are invalid in BCD; in BCD addition, if a 4-bit sum exceeds `9` (`1001`) or generates a carry, hardware adds `6` (`0110`) to skip the 6 invalid states.",
            "Padding fractional binary bits on the wrong side: When converting `.11_2` to Hex, pad zeros to the RIGHT (`.1100_2 = .C_16`), never to the left."
          ],
          "quick_recap": [
            "Octal = 3-bit binary groups; Hex = 4-bit binary groups; Decimal fraction → binary multiplies by 2 and reads TOP → BOTTOM.",
            "n-bit 2's complement range = `-2^(n-1)` to `+(2^(n-1) - 1)` (8-bit: `-128` to `+127`), single zero, overflow iff `Cin(MSB) != Cout(MSB)`.",
            "IEEE-754 32-bit = `1 Sign | 8 Exp (Bias 127) | 23 Mantissa`; `-13.25` encodes to `0xC1540000`.",
            "Gray Code `G = B ^ (B >> 1)` changes 1 bit per step; BCD uses 4 bits/decimal digit (`1010–1111` invalid); `'0'=48`, `'A'=65`, `'a'=97`."
          ]
        },
        {
          "id": "arch_digital_logic",
          "number": 2,
          "subject_id": 6,
          "read_minutes": 10,
          "priority": "High Importance",
          "title_en": "Logic Gates, Boolean Algebra, K-Map, Combinational & Sequential Circuits",
          "title_bn": "লজিক গেট, বুলিয়ান অ্যালজেব্রা, K-Map ও সার্কিট",
          "summary": "Lock down Universal Gate (NAND/NOR) minimum counts, De Morgan's Laws, Karnaugh Map minimization with Don't Cares, Adders/MUX/Decoders, and Flip-Flops/Mod-N Counters.",
          "intuition": {
            "title": "Simple Real-World Analogy: Instant Switches vs Memory Latches",
            "text": "Digital circuits split cleanly into two families. Combinational circuits (like Adders and Multiplexers) are like a simple calculator screen with no memory button — the output depends ONLY on the buttons pressed right now. Sequential circuits (Flip-Flops and Counters) add a memory latch and a rhythmic metronome (the Clock), so the next output depends on BOTH the current input and what the circuit remembers from the previous tick!"
          },
          "sections": [
            {
              "heading": "1. Universal Gates (NAND/NOR) Cheat Sheet & Boolean Laws",
              "intro": "`NAND` and `NOR` are called Universal Gates because ANY digital circuit can be built using only NAND gates or only NOR gates. Memorize the exact minimum 2-input gate count table — it is a guaranteed MCQ favorite!",
              "table": {
                "headers": [
                  "Target Gate",
                  "Boolean Expression",
                  "Min 2-Input NANDs",
                  "Min 2-Input NORs"
                ],
                "rows": [
                  [
                    "NOT",
                    "A'",
                    "1",
                    "1"
                  ],
                  [
                    "AND",
                    "A · B",
                    "2",
                    "3"
                  ],
                  [
                    "OR",
                    "A + B",
                    "3",
                    "2"
                  ],
                  [
                    "NAND",
                    "(A · B)'",
                    "1",
                    "4"
                  ],
                  [
                    "NOR",
                    "(A + B)'",
                    "4",
                    "1"
                  ],
                  [
                    "XOR",
                    "A'B + AB' (A ⊕ B)",
                    "4",
                    "5"
                  ],
                  [
                    "XNOR",
                    "AB + A'B' (A ⊙ B)",
                    "5",
                    "4"
                  ]
                ]
              },
              "bullets": [
                "De Morgan's Laws: `(A · B)' = A' + B'` and `(A + B)' = A' · B'` — remember the rhyme: 'Break the bar, change the sign!'",
                "Absorption & Consensus Laws: `A + A·B = A` and `A + A'·B = A + B` (Absorption); `AB + A'C + BC = AB + A'C` (Consensus — the redundant `BC` term drops out!).",
                "Boolean Distributivity Trap: Unlike normal algebra, OR distributes over AND: `A + (B · C) = (A + B) · (A + C)`.",
                "XOR / XNOR Identity: `A ⊕ B = 1` when inputs differ (odd-1 detector); `A ⊙ B = 1` when inputs match (equality comparator). Also `A ⊕ 1 = A'` (inverter) and `A ⊕ 0 = A` (buffer)."
              ]
            },
            {
              "heading": "2. Karnaugh Map (K-Map) Rules & Worked 3-Variable Minimization",
              "intro": "A K-Map arranges truth-table minterms in Gray Code order (`00, 01, 11, 10`) so adjacent cells differ by only 1 variable. Grouping `2^k` adjacent `1`s eliminates `k` variables!",
              "code": "// WORKED EXAMPLE: Minimize F(A, B, C) = Sum m(0, 2, 5, 6) + d(4)\n//   (Here d(4) is a Don't Care 'X' — use it ONLY if it makes a group bigger!)\n//\n//          BC\n//    A   | 00   01   11   10\n//   -----+-------------------\n//    0   | 1(0) 0(1) 0(3) 1(2)   <-- Notice column order: 00, 01, 11, 10!\n//    1   | X(4) 1(5) 0(7) 1(6)\n//\n// Step 1 (Quad Wrap-Around): Group left & right edges {m0, m2, m4(X), m6}\n//   - A changes (0 & 1) -> drops\n//   - B changes (0 & 1) -> drops\n//   - C stays 0 in both cols (00, 10) -> Term 1 = C'\n//\n// Step 2 (Pair using Don't Care): Cover remaining 1 at m5 with {m4(X), m5}\n//   - A stays 1, B stays 0, C changes (0 & 1) -> Term 2 = A·B'\n//\n// Final Minimal SOP:  F(A, B, C) = C' + A·B'\n//   Check minterms: m0(C=0)->1, m2(C=0)->1, m5(A=1,B=0)->1, m6(C=0)->1 (ALL MATCH!)\n//   Check zeros:    m1(001)->0, m3(011)->0, m7(111)->0               (ALL MATCH!)",
              "bullets": [
                "Power-of-2 Group Sizes: Every K-Map group must contain `1, 2, 4, 8, or 16` cells (never 3 or 6!). Bigger groups yield simpler terms with fewer literals.",
                "Wrap-Around Adjacency: Top edge wraps to bottom edge, left edge wraps to right edge, and all 4 corners of a 4-variable K-Map form a valid quad!",
                "Don't Care (`X`) Rule: Treat `X` as `1` ONLY to enlarge a group that covers real `1`s — NEVER create an extra group consisting solely of `X`s!",
                "SOP vs POS Form: Grouping `1`s gives Sum of Products (SOP, minterms `Σm`); grouping `0`s gives Product of Sums (POS, maxterms `ΠM`)."
              ]
            },
            {
              "heading": "3. Essential Combinational Circuits (Adders, MUX, Decoder, Encoder)",
              "intro": "Combinational circuits contain NO memory or clock — outputs respond purely to current inputs after propagation delay.",
              "table": {
                "headers": [
                  "Circuit",
                  "Inputs / Outputs",
                  "Core Formula / Behavior",
                  "Exam Favorite Fact"
                ],
                "rows": [
                  [
                    "Half Adder",
                    "2 in (A,B) / 2 out (S,C)",
                    "S = A ⊕ B;  C = A·B",
                    "Cannot accept Carry-in from previous bit"
                  ],
                  [
                    "Full Adder",
                    "3 in (A,B,Cin) / 2 out",
                    "S = A⊕B⊕Cin; Cout = AB + Cin(A⊕B)",
                    "Built from 2 Half Adders + 1 OR gate"
                  ],
                  [
                    "Multiplexer (MUX)",
                    "2^n data + n select / 1 out",
                    "Routes 1 selected input to output",
                    "Universal builder! 2^(n-1):1 MUX implements any n-var fn"
                  ],
                  [
                    "Demultiplexer",
                    "1 data + n select / 2^n out",
                    "Routes 1 input to selected output",
                    "Acts as Decoder when data input = Enable (1)"
                  ],
                  [
                    "Decoder",
                    "n inputs / 2^n outputs",
                    "Activates exactly 1 output minterm",
                    "Used for RAM address decoding (e.g., 3x8 decoder)"
                  ],
                  [
                    "Encoder",
                    "2^n inputs / n outputs",
                    "Outputs binary code of active input",
                    "Priority Encoder resolves multiple simultaneous 1s"
                  ]
                ]
              },
              "bullets": [
                "Ripple-Carry vs Carry-Lookahead Adder: An `n`-bit Ripple-Carry Adder cascades `n` Full Adders (slow `O(n)` carry delay); a Carry-Lookahead Adder (CLA) computes carries in parallel using Generate (`G=AB`) and Propagate (`P=A⊕B`).",
                "MUX as Universal Logic: To build a `16:1` MUX using only `4:1` MUXes, use `4` in the first level + `1` in the second level = `5` total `4:1` MUXes!",
                "Half Subtractor Quick Check: `Diff = A ⊕ B` (same as Half Adder!), `Borrow = A' · B`."
              ]
            },
            {
              "heading": "4. Sequential Circuits: Flip-Flops, Race-Around & Mod-N Counters",
              "intro": "A Latch is level-triggered (transparent while clock is high), whereas a Flip-Flop is edge-triggered (updates ONLY on the rising or falling clock edge). Flip-flops are the 1-bit building blocks of registers and counters.",
              "table": {
                "headers": [
                  "Flip-Flop",
                  "Characteristic Equation",
                  "Key Behavior",
                  "Primary Application"
                ],
                "rows": [
                  [
                    "SR Flip-Flop",
                    "Q(next) = S + R'·Q  (SR = 0)",
                    "00=Hold, 01=Reset, 10=Set, 11=INVALID",
                    "Basic set/reset control latch"
                  ],
                  [
                    "JK Flip-Flop",
                    "Q(next) = J·Q' + K'·Q",
                    "00=Hold, 01=Reset, 10=Set, 11=TOGGLE (Q')",
                    "Universal FF; Master-Slave solves Race-Around"
                  ],
                  [
                    "D Flip-Flop",
                    "Q(next) = D",
                    "Copies D directly to Q on clock edge",
                    "Data registers, shift registers, pipeline latches"
                  ],
                  [
                    "T Flip-Flop",
                    "Q(next) = T ⊕ Q",
                    "T=0 Holds; T=1 Toggles (J=K=T)",
                    "Binary counters & divide-by-2 frequency dividers"
                  ]
                ]
              },
              "bullets": [
                "Race-Around Condition: In a level-triggered JK Flip-Flop with `J=1, K=1`, if clock pulse width > propagation delay, `Q` toggles repeatedly within one pulse! Solved by Master-Slave JK or Edge-Triggering.",
                "Mod-N Counter Formula: A Mod-`N` counter cycles through `N` distinct states and needs `ceil(log2(N))` flip-flops. Example: Mod-10 (Decade/BCD) Counter needs `ceil(log2(10)) = 4` flip-flops (`2^4 = 16` possible states → `6` unused states).",
                "Frequency Division Rule: Cascading `n` toggle flip-flops (a Mod-`2^n` ripple counter) divides input clock frequency `f` to `f / 2^n` (e.g., 4 FFs divide `16 kHz` to `1 kHz`).",
                "Ring vs Johnson Counter: With `n` flip-flops, a Ring Counter has `n` states (Mod-`n`), while a Johnson (Twisted Ring) Counter has `2n` states (Mod-`2n`)."
              ]
            }
          ],
          "exam_traps": [
            "Swapping XOR NAND vs NOR counts: XOR takes `4` NAND gates but `5` NOR gates; XNOR takes `5` NAND gates but `4` NOR gates — remember 'NAND likes XOR (4), NOR likes XNOR (4)'!",
            "Misordering K-Map headers as `00, 01, 10, 11`: The third and fourth columns/rows MUST be `11` then `10` (Gray Code) so adjacent squares differ by only 1 bit.",
            "Forgetting that `SR = 11` is forbidden while `JK = 11` toggles: Many candidates mix up the invalid state of SR with the toggle state of JK.",
            "Confusing Ripple (Asynchronous) vs Synchronous Counters: In a Ripple Counter, only the first FF gets the system clock (others clock off previous Q, causing cumulative delay); in a Synchronous Counter, ALL FFs share the same clock simultaneously."
          ],
          "quick_recap": [
            "Minimum 2-input NAND counts: NOT=1, AND=2, OR=3, XOR=4, XNOR=5 (NOR reverses AND/OR and XOR/XNOR).",
            "De Morgan: `(A·B)' = A' + B'`, `(A+B)' = A'·B'`; K-Map groups must be powers of 2 and wrap around edges.",
            "Full Adder = 2 Half Adders + 1 OR gate; `2^n:1` MUX needs `n` select lines and is a universal combinational circuit.",
            "JK (`J=K=1`) toggles; Master-Slave/Edge-triggering fixes Race-Around; Mod-`N` counter needs `ceil(log2 N)` flip-flops."
          ]
        },
        {
          "id": "arch_cpu_pipelining",
          "number": 3,
          "subject_id": 6,
          "read_minutes": 9,
          "priority": "Moderate",
          "title_en": "CPU Organization, RISC vs CISC, Instruction Cycle & Pipelining",
          "title_bn": "CPU সংগঠন, RISC বনাম CISC ও পাইপলাইনিং",
          "summary": "Understand Von Neumann vs Harvard architectures, key CPU registers, RISC vs CISC design trade-offs, and master pipelining speedup calculations and hazard resolution.",
          "intuition": {
            "title": "Simple Real-World Analogy: A Laundry Assembly Line",
            "text": "Imagine washing, drying, folding, and ironing 100 shirts. Doing one shirt completely before starting the next (Non-Pipelined) takes forever. Instead, the moment Shirt #1 moves from the Washer to the Dryer, you immediately load Shirt #2 into the Washer (Pipelining)! Each individual shirt still takes the same total time, so latency does NOT shrink — instead, throughput shoots up because a finished shirt pops out at every single stage tick!"
          },
          "sections": [
            {
              "heading": "1. Von Neumann vs Harvard Architecture & Core CPU Registers",
              "intro": "Every stored-program computer fetches instructions from memory, decodes them inside the Control Unit, and executes them in the ALU. How buses connect CPU to memory defines the core architecture.",
              "bullets": [
                "Von Neumann Architecture: Stores BOTH instructions and data in a single shared memory over a single shared bus — simpler hardware, but causes the Von Neumann Bottleneck (CPU cannot fetch an instruction and read data simultaneously).",
                "Harvard Architecture: Uses physically separate memories and buses for Instructions and Data — allows simultaneous fetch + data access (used in microcontrollers/DSPs). Modern CPUs use Modified Harvard (separate L1i/L1d caches feeding unified main RAM).",
                "5-Stage Instruction Cycle: `IF` (Instruction Fetch via PC) → `ID` (Instruction Decode & Register Read) → `EX` (ALU Execute / Effective Address) → `MEM` (Data Memory Read/Write) → `WB` (Write Back result to register)."
              ],
              "table": {
                "headers": [
                  "CPU Register",
                  "Full Name",
                  "Exact Role in Instruction Execution"
                ],
                "rows": [
                  [
                    "PC",
                    "Program Counter",
                    "Holds the memory address of the NEXT instruction to fetch"
                  ],
                  [
                    "IR",
                    "Instruction Register",
                    "Holds the CURRENT fetched instruction while being decoded"
                  ],
                  [
                    "MAR",
                    "Memory Address Register",
                    "Holds the RAM address being read from or written to (drives Address Bus)"
                  ],
                  [
                    "MDR / MBR",
                    "Memory Data / Buffer Reg",
                    "Holds the actual data/instruction transferred to or from RAM (Data Bus)"
                  ],
                  [
                    "AC",
                    "Accumulator",
                    "Implicit register storing intermediate ALU operands & results"
                  ],
                  [
                    "SP",
                    "Stack Pointer",
                    "Points to the top of the runtime stack (PUSH/POP, function calls)"
                  ],
                  [
                    "PSW / FLAGS",
                    "Program Status Word",
                    "Stores condition bits (Zero, Carry, Sign, Overflow) & interrupt mask"
                  ]
                ]
              }
            },
            {
              "heading": "2. RISC vs CISC Architecture Comparison (High-Yield Table)",
              "intro": "RISC (Reduced Instruction Set Computer) prioritizes fast, uniform single-cycle instructions for smooth pipelining; CISC (Complex Instruction Set Computer) packs multi-step operations into compact variable-length instructions.",
              "table": {
                "headers": [
                  "Feature",
                  "RISC (ARM, RISC-V, MIPS)",
                  "CISC (Intel x86 / x86-64)"
                ],
                "rows": [
                  [
                    "Instruction Length",
                    "Fixed length (e.g., 32 bits) -> fast decode",
                    "Variable length (1 to 15 bytes)"
                  ],
                  [
                    "Memory Access Model",
                    "Load/Store ONLY (ALU works on registers)",
                    "Memory-to-Memory & Register-to-Memory allowed"
                  ],
                  [
                    "Addressing Modes",
                    "Few & simple (3–5 modes)",
                    "Many & complex (12–24 modes)"
                  ],
                  [
                    "General Registers",
                    "Many (e.g., 32 registers) -> fewer RAM trips",
                    "Fewer general-purpose registers"
                  ],
                  [
                    "Control Unit Design",
                    "Hardwired control (fast, pure logic gates)",
                    "Microprogrammed control (ROM microcode)"
                  ],
                  [
                    "CPI & Pipelining",
                    "Target CPI ≈ 1; very easy to pipeline",
                    "Multi-cycle CPI; harder to pipeline directly"
                  ],
                  [
                    "Code Size & Compiler",
                    "Larger binaries; relies heavily on compiler",
                    "Compact binaries; more complexity in hardware"
                  ]
                ]
              },
              "bullets": [
                "Hardwired vs Microprogrammed Control: Hardwired control uses combinational logic (faster, harder to modify — ideal for RISC); Microprogrammed control fetches control words from a Control Memory ROM (flexible, easier for complex CISC instructions).",
                "Modern x86 Hybrid Reality: Modern Intel/AMD x86 CPUs present a CISC instruction set externally, but internally decode x86 instructions into fixed-size RISC-like micro-ops (`uops`) for deep pipelining!"
              ]
            },
            {
              "heading": "3. Instruction Pipelining Formulas & Worked Speedup Numerical",
              "intro": "A `k`-stage pipeline overlaps up to `k` instructions at once. Always watch out for non-uniform stage delays and inter-stage latch overhead — they set the real clock period!",
              "code": "CORE PIPELINING FORMULAS:\n  1) Total Cycles for n instructions (k stages, no stalls) = k + n - 1\n  2) Pipelined Clock Period:      T_p = max(stage delays) + T_latch\n  3) Non-Pipelined Time per inst: T_np = sum(stage delays)\n  4) Actual Speedup:              S = (n * T_np) / [ (k + n - 1) * T_p ]\n  5) Ideal Asymptotic Speedup (n -> infinity):  S_max = T_np / T_p\n     (Equals k ONLY when all stages are equal AND T_latch = 0!)\n\nWORKED NUMERICAL (BUET / BB AD ICT Classic!):\n  A 4-stage pipeline has stage delays: 5 ns, 8 ns, 6 ns, 4 ns.\n  Inter-stage buffer (latch) delay = 1 ns. Find speedup for n = 100 instructions.\n\n  Step 1 (Non-pipelined): T_np = 5 + 8 + 6 + 4 = 23 ns\n                          Total Non-pipelined = 100 * 23 = 2300 ns\n  Step 2 (Pipeline clk):  T_p = max(5, 8, 6, 4) + 1 = 8 + 1 = 9 ns\n  Step 3 (Total cycles):  Cycles = k + n - 1 = 4 + 100 - 1 = 103 cycles\n  Step 4 (Total pipe):    Total Pipelined = 103 * 9 = 927 ns\n  Step 5 (Speedup):       S = 2300 / 927 = 2.48x\n                          (Max possible speedup as n -> inf = 23 / 9 = 2.56x)",
              "bullets": [
                "Throughput vs Latency: Pipelining increases instruction THROUGHPUT (instructions completed per second), while single-instruction LATENCY actually increases slightly due to latch overhead and clock-cycle padding (`4 × 9 = 36 ns > 23 ns`).",
                "CPU Time Formula: `CPU Execution Time = Instruction Count × CPI × Clock Cycle Time = (IC × CPI) / Clock Frequency`. Lowering any factor speeds up execution!"
              ]
            },
            {
              "heading": "4. The Three Pipeline Hazards & How CPUs Solve Them",
              "intro": "A hazard is any situation that prevents the next instruction from executing on its scheduled clock cycle, forcing a pipeline stall (bubble) that raises `CPI` above `1`.",
              "table": {
                "headers": [
                  "Hazard Type",
                  "Root Cause",
                  "Classic Example",
                  "Standard Hardware/Software Fix"
                ],
                "rows": [
                  [
                    "Structural Hazard",
                    "Two stages need the same hardware unit at once",
                    "IF & MEM both accessing single unified RAM",
                    "Duplicate hardware (separate L1i & L1d caches)"
                  ],
                  [
                    "Data Hazard (RAW)",
                    "Read After Write (True dependency)",
                    "ADD R1,R2,R3 followed by SUB R4,R1,R5",
                    "Data Forwarding (Bypassing) + 1 stall for Load-Use"
                  ],
                  [
                    "Data Hazard (WAR/WAW)",
                    "Write After Read (Anti) / Write After Write (Output)",
                    "Out-of-order execution writing same register",
                    "Register Renaming (eliminates false name dependencies)"
                  ],
                  [
                    "Control (Branch) Hazard",
                    "Next PC unknown until branch condition resolves",
                    "BEQ R1, R2, TARGET followed by wrong-path fetch",
                    "Branch Prediction (2-bit predictor), Delayed Branch, BTB"
                  ]
                ]
              },
              "bullets": [
                "RAW Is the Only True Dependency: `WAR` and `WAW` are 'false' (name) dependencies caused by reusing register names — Register Renaming removes them completely, whereas `RAW` requires Data Forwarding or a stall.",
                "Load-Use Hazard Exception: Even WITH Data Forwarding, a `LOAD R1, [addr]` followed immediately by `ADD R2, R1, R3` still needs `1` stall cycle because loaded data arrives only after the `MEM` stage!"
              ]
            }
          ],
          "exam_traps": [
            "Confusing `PC` and `IR`: `PC` holds the ADDRESS of the next instruction, whereas `IR` holds the actual BINARY OPCODE/INSTRUCTION currently being decoded.",
            "Claiming pipelining reduces single-instruction latency: Pipelining boosts THROUGHPUT (`k`× ideal), NOT individual instruction latency (which stays equal or slightly worse due to stage latches).",
            "Forgetting `+ T_latch` when computing pipeline clock period: Always take `max(all stages) + latch_delay`, never `average(stages)`!",
            "Assuming Forwarding eliminates ALL Data Hazards: Forwarding solves ALU-to-ALU RAW hazards with zero stalls, but a Load-Use RAW hazard still forces 1 stall cycle (unless compiler reorders an independent instruction into the slot)."
          ],
          "quick_recap": [
            "Von Neumann = shared memory/bus (bottleneck); Harvard = separate instruction & data buses/caches.",
            "RISC = fixed-length instructions, Load/Store, many registers, hardwired control, CPI ≈ 1; CISC = variable-length, microprogrammed.",
            "`k`-stage pipeline for `n` instructions takes `k + n - 1` cycles; `T_p = max(stages) + T_latch`; ideal speedup approaches `T_np / T_p`.",
            "3 Hazards: Structural (separate L1i/L1d), Data RAW/WAR/WAW (Forwarding, Register Renaming, Stalls), Control (Branch Prediction)."
          ]
        },
        {
          "id": "arch_cache_memory",
          "number": 4,
          "subject_id": 6,
          "read_minutes": 10,
          "priority": "Moderate",
          "title_en": "Cache Mapping, Memory Hierarchy, DMA & Interrupt Handling",
          "title_bn": "ক্যাশ মেমরি ম্যাপিং, মেমরি হায়ারার্কি, DMA ও ইন্টারাপ্ট",
          "summary": "Master SRAM vs DRAM, Locality of Reference, exact Tag/Index/Offset bit-split calculations for all 3 Cache Mapping schemes, AMAT, Write policies, and DMA vs Interrupt I/O.",
          "intuition": {
            "title": "Simple Real-World Analogy: Desk, Bookshelf & Main Library",
            "text": "Think of studying at a desk. Your CPU Registers are the single formula in your active hand, L1/L2 Cache is the open textbook right on your desk (tiny capacity, instant grab), Main RAM is the bookshelf across your room (medium size, a short walk), and SSD/HDD is the university central library (huge capacity, long trip). Cache works like magic because of Locality: once you open page 42, you will re-read page 42 soon (Temporal Locality) AND flip to page 43 next (Spatial Locality)!"
          },
          "sections": [
            {
              "heading": "1. Memory Hierarchy Pyramid, Locality & SRAM vs DRAM",
              "intro": "Memory hierarchy gives us the illusion of a memory that is simultaneously as fast as SRAM and as large/cheap as a disk by keeping hot data close to the CPU.",
              "code": "          Fastest / Smallest / Costliest per Byte\n                        /\\\n                       /  \\   CPU Registers (~0.3 ns, < 1 KB)\n                      /----\\\n                     / L1/L2\\  Cache Memory — SRAM (1–15 ns, KB–MB)\n                    /--------\\\n                   / Main RAM \\  DRAM (50–100 ns, 8–64 GB)\n                  /------------\\\n                 / NVMe SSD/HDD \\  Secondary Storage (us–ms, TB)\n                /----------------\\\n          Slowest / Largest / Cheapest per Byte",
              "table": {
                "headers": [
                  "Property",
                  "SRAM (Static RAM)",
                  "DRAM (Dynamic RAM)"
                ],
                "rows": [
                  [
                    "Storage Cell",
                    "6 Transistors (flip-flop latch)",
                    "1 Transistor + 1 Capacitor (1T1C)"
                  ],
                  [
                    "Refresh Needed?",
                    "NO (retains data while powered)",
                    "YES (capacitor leaks -> periodic refresh)"
                  ],
                  [
                    "Speed & Density",
                    "Very fast, low density, expensive",
                    "Slower, high density, much cheaper"
                  ],
                  [
                    "Primary Role",
                    "CPU Caches (L1, L2, L3)",
                    "Main System Memory (DDR4 / DDR5 RAM)"
                  ],
                  [
                    "Volatility",
                    "Volatile (loses data on power off)",
                    "Volatile (loses data on power off)"
                  ]
                ]
              },
              "bullets": [
                "Temporal Locality (Time): If address `X` is accessed now, `X` is likely to be accessed again soon (e.g., loop counters, frequently called functions) → keep `X` in cache!",
                "Spatial Locality (Space): If address `X` is accessed now, nearby addresses `X+1, X+2` will likely be accessed soon (e.g., array elements, sequential instructions) → fetch an entire Cache Block (Line) at once!"
              ]
            },
            {
              "heading": "2. Cache Mapping Bit-Split Formulas & Worked Numerical",
              "intro": "Every main memory address is split by the cache controller into `[ Tag | Index | Block Offset ]`. Memorize how `Offset` and `Index` bits shrink or grow across the 3 mapping schemes!",
              "table": {
                "headers": [
                  "Mapping Scheme",
                  "Where Block Can Go",
                  "Index Bits Formula",
                  "Comparators & Conflict Misses"
                ],
                "rows": [
                  [
                    "Direct Mapped",
                    "1 fixed line: (Block#) mod (#Lines)",
                    "log2(Total Cache Lines)",
                    "1 comparator (fastest); HIGH conflict misses"
                  ],
                  [
                    "k-Way Set Associative",
                    "Any of k lines in 1 set: (Block#) mod (#Sets)",
                    "log2(Total Lines / k)",
                    "k comparators in parallel; balanced sweet spot"
                  ],
                  [
                    "Fully Associative",
                    "ANY cache line anywhere in cache",
                    "0 bits (No Index field!)",
                    "All lines compared in parallel (CAM); ZERO conflict misses"
                  ]
                ]
              },
              "code": "WORKED NUMERICAL (Classic DU CSE / BUET / BB AD ICT Problem!):\n  Given: 32-bit byte-addressable CPU, Cache Size = 64 KB, Block (Line) Size = 64 B.\n  Find [ Tag | Index | Offset ] bits for Direct, 4-Way Set Associative & Fully Associative.\n\n  Common Preliminaries:\n    Block Offset bits = log2(64 B)             = 6 bits\n    Total Cache Lines = 64 KB / 64 B           = 65,536 / 64 = 1024 = 2^10 lines\n\n  1) Direct Mapped:\n     Index bits = log2(1024)                   = 10 bits\n     Tag bits   = 32 - 10 - 6                  = 16 bits   ==> [ 16 | 10 | 6 ]\n\n  2) 4-Way Set Associative (k = 4):\n     Number of Sets = 1024 / 4 = 256 = 2^8 sets\n     Set Index bits = log2(256)                = 8 bits\n     Tag bits       = 32 - 8 - 6               = 18 bits   ==> [ 18 | 8  | 6 ]\n\n  3) Fully Associative:\n     Index bits = 0 bits\n     Tag bits   = 32 - 0 - 6                   = 26 bits   ==> [ 26 | 0  | 6 ]",
              "bullets": [
                "Block Offset Never Changes: Regardless of mapping scheme, `Offset = log2(Block Size in bytes)` (here `6` bits) because it locates the byte inside a block.",
                "Associativity Rule of Thumb: Doubling associativity (`k → 2k`) cuts the number of sets in half, moving `1` bit from `Index` into `Tag`! (Notice `10 → 8` index and `16 → 18` tag for 4-way = `2^2`)."
              ]
            },
            {
              "heading": "3. Cache Write Policies, Replacement, 3C Misses & AMAT Formula",
              "intro": "When the CPU writes to a cached word, or suffers a cache miss, performance depends heavily on the write policy and Average Memory Access Time (AMAT).",
              "code": "AMAT FORMULA (Average Memory Access Time):\n  AMAT = Hit_Time + (Miss_Rate * Miss_Penalty)\n  (Note: Miss_Rate = 1 - Hit_Rate)\n\nWORKED EXAMPLE:\n  L1 Cache Hit Time = 2 ns, Hit Rate = 95%, Miss Penalty = 40 ns.\n  Step 1: Miss Rate = 1 - 0.95 = 0.05 (5%)\n  Step 2: AMAT = 2 + (0.05 * 40) = 2 + 2 = 4 ns",
              "bullets": [
                "Write-Through Policy: Updates BOTH Cache and Main RAM on every write — always coherent and simple, but generates heavy memory bus traffic (mitigated by a Write Buffer).",
                "Write-Back Policy: Updates ONLY the Cache and sets a `Dirty Bit = 1`; writes back to RAM ONLY when that dirty block is evicted — much faster for repeated writes!",
                "Replacement Policies (Set/Fully Associative): `LRU` (Least Recently Used — best locality, needs tracking bits), `FIFO` (evicts oldest loaded block), `Random` (cheapest hardware). Note: Direct-mapped needs NO replacement policy (only 1 slot!).",
                "The 3 C's of Cache Misses: Compulsory (cold-start first access), Capacity (cache too small to hold working set), Conflict (multiple blocks map to same Direct/Set slot — reduced by higher associativity)."
              ]
            },
            {
              "heading": "4. I/O Transfer Modes (Programmed, Interrupt & DMA) & Interrupts",
              "intro": "Because disks and network cards are thousands of times slower than the CPU, transferring bulk data efficiently requires keeping the CPU off the busy-wait loop.",
              "table": {
                "headers": [
                  "I/O Transfer Mode",
                  "Who Moves Data?",
                  "CPU Involvement",
                  "Best Use Case"
                ],
                "rows": [
                  [
                    "Programmed I/O (Polling)",
                    "CPU (word by word)",
                    "100% busy-waiting checking status flag",
                    "Tiny embedded sensors; wastes CPU on fast systems"
                  ],
                  [
                    "Interrupt-Driven I/O",
                    "CPU (word by word)",
                    "CPU runs other tasks; interrupted per word/byte",
                    "Low-speed devices (keyboard, mouse, UART)"
                  ],
                  [
                    "DMA (Direct Memory Access)",
                    "DMA Controller (DMAC)",
                    "CPU ONLY sets start addr/count & handles end IRQ",
                    "High-speed bulk blocks (SSD, NIC, GPU)"
                  ]
                ]
              },
              "bullets": [
                "DMA Cycle Stealing vs Burst Mode: In Cycle Stealing, the DMAC takes the system bus for 1 memory cycle at a time (CPU slows slightly); in Burst Mode, DMAC holds the bus until the whole block finishes (fastest throughput).",
                "Maskable vs Non-Maskable Interrupts: Maskable interrupts (`INTR`) can be disabled/ignored by clearing the Interrupt Flag (`IF`); Non-Maskable Interrupts (`NMI`) can NEVER be ignored (used for power failure, hardware memory parity error).",
                "Vectored vs Non-Vectored Interrupts: In a Vectored Interrupt, the interrupting device or fixed vector number directly supplies the ISR (Interrupt Service Routine) address via the Interrupt Vector Table (IVT) — no polling needed!"
              ]
            }
          ],
          "exam_traps": [
            "Plugging Hit Rate into the AMAT formula instead of Miss Rate: If Hit Rate is `95%`, Miss Rate is `0.05` — NEVER multiply `0.95 × Miss_Penalty`!",
            "Forgetting that Direct-Mapped Cache does NOT use LRU/FIFO: Because every block maps to exactly ONE fixed line, there is zero choice of victim to replace.",
            "Thinking DMA transfers data without EVER touching the CPU: The CPU still initializes the DMAC (start address, word count, read/write direction) at the beginning and receives 1 completion interrupt at the end!",
            "Confusing `Dirty Bit` with `Valid Bit`: `Valid Bit = 0` means the cache line holds no valid data yet (e.g., after power-on/flush); `Dirty Bit = 1` (Write-Back only) means the cached block was modified and differs from RAM."
          ],
          "quick_recap": [
            "SRAM (6T, fast, no refresh) = Cache; DRAM (1T+1C, dense, needs refresh) = Main RAM; Locality = Temporal (time) + Spatial (nearby).",
            "32-bit addr, 64 KB Cache, 64 B Block → Direct `[16|10|6]`, 4-Way `[18|8|6]`, Fully Associative `[26|0|6]`.",
            "Write-Back uses a Dirty Bit (writes RAM only on eviction); `AMAT = Hit Time + Miss Rate × Miss Penalty`.",
            "DMA Controller moves bulk blocks directly between I/O and RAM via Cycle Stealing/Burst Mode, freeing the CPU between setup and final interrupt."
          ]
        },
        {
          "id": "arch_microprocessor",
          "number": 5,
          "subject_id": 6,
          "read_minutes": 9,
          "priority": "Moderate",
          "title_en": "8086 Microprocessor, Addressing Modes & Basic Electronics",
          "title_bn": "8086 মাইক্রোপ্রসেসর, অ্যাড্রেসিং মোড ও বেসিক ইলেকট্রনিক্স",
          "summary": "Master Intel 8086 architecture (BIU/EU, 6-byte queue, 20-bit physical address calculation), CPU addressing modes, and high-yield Basic Electronics (Diodes, Rectifiers, Zener, BJT vs MOSFET).",
          "intuition": {
            "title": "Simple Real-World Analogy: Book Chapter + Page Number & One-Way Valve",
            "text": "How can a 16-bit Intel 8086 processor (whose registers only reach `65,536 = 64 KB`) address a full `1 MB` (`1,048,576` bytes) of RAM? Like locating a line in a giant book using Chapter + Page! The 16-bit Segment register picks the starting chapter (`Segment × 16`), and the 16-bit Offset walks inside that 64 KB chapter. Meanwhile, in basic electronics, a PN Diode is a one-way water valve, a Zener Diode is a pressure-relief voltage regulator, and a MOSFET is an electric faucet controlled purely by voltage at its Gate!"
          },
          "sections": [
            {
              "heading": "1. Intel 8086 Architecture Specs (BIU + EU & 8085 Contrast)",
              "intro": "The Intel 8086 (the ancestor of all modern x86 CPUs!) was Intel's landmark 16-bit microprocessor. Its internal split into two parallel units introduced basic instruction pipelining.",
              "table": {
                "headers": [
                  "Specification",
                  "Intel 8086 (16-bit)",
                  "Intel 8085 (8-bit Contrast)"
                ],
                "rows": [
                  [
                    "Data Bus Width",
                    "16 bits (AD0–AD15 multiplexed)",
                    "8 bits (AD0–AD7 multiplexed)"
                  ],
                  [
                    "Address Bus & Max RAM",
                    "20 bits -> 2^20 = 1 MB RAM",
                    "16 bits -> 2^16 = 64 KB RAM"
                  ],
                  [
                    "Instruction Queue",
                    "6-byte FIFO prefetch queue in BIU",
                    "None (no fetch/execute overlap)"
                  ],
                  [
                    "Memory Segmentation",
                    "Yes — 4 Segments (CS, DS, SS, ES), 64 KB each",
                    "No segmentation (flat 64 KB space)"
                  ],
                  [
                    "Internal Architecture",
                    "Split into BIU (fetch/bus) + EU (decode/exec)",
                    "Single non-pipelined unit"
                  ],
                  [
                    "Flags Register",
                    "16-bit FLAGS (9 active: 6 status + 3 control)",
                    "8-bit Flags (5 active: S, Z, AC, P, CY)"
                  ]
                ]
              },
              "bullets": [
                "BIU (Bus Interface Unit): Generates 20-bit physical addresses, manages the 4 Segment Registers (`CS, DS, SS, ES`) + `IP` (Instruction Pointer), and prefetches up to `6 bytes` into the FIFO Instruction Queue while the EU is busy.",
                "EU (Execution Unit): Pulls instructions from the queue, decodes & executes them using the 16-bit ALU, General Registers (`AX, BX, CX, DX`), Pointer/Index Registers (`SP, BP, SI, DI`), and `FLAGS`.",
                "8086 Nine Active Flags: 6 Status Flags (`CF, PF, AF, ZF, SF, OF`) reflect ALU results; 3 Control Flags (`TF` Trap for single-stepping, `IF` Interrupt enable, `DF` Direction for string ops) control CPU behavior."
              ]
            },
            {
              "heading": "2. 8086 20-Bit Physical Address Formula & Worked Hex Example",
              "intro": "Every 8086 memory access pairs a 16-bit Segment Register with a 16-bit Offset (such as `CS:IP` for code, `SS:SP` for stack, `DS:SI/BX` for data) to build a 20-bit physical address.",
              "code": "8086 PHYSICAL ADDRESS FORMULA:\n  Physical Address (20-bit) = (Segment * 16) + Offset\n                            = (Segment * 10H) + Offset\n  Shortcut: Shift Segment LEFT by 1 Hex digit (append '0' at the right), then ADD Offset!\n\nWORKED EXAMPLE:\n  Given: CS = 2400H,  IP = 1234H.  Find the 20-bit Physical Address.\n    Step 1 (Shift CS left 1 hex digit):   2400H * 10H = 24000H\n    Step 2 (Add Offset IP):               24000H + 1234H = 25234H\n\n  Overlapping Segments Proof:\n    Notice that Segment = 2500H, Offset = 0234H ALSO gives:\n    25000H + 0234H = 25234H!  (Multiple Segment:Offset pairs can map to the SAME byte!)",
              "bullets": [
                "Default Segment-Offset Pairs: Code uses `CS:IP`; Stack uses `SS:SP` or `SS:BP`; Data defaults to `DS:BX/SI/DI`; String destinations use `ES:DI`.",
                "Max Segment Size & Range: Since Offset is 16-bit (`0000H` to `FFFFH`), each segment spans `64 KB` (`65,536` bytes), and segments start on 16-byte paragraph boundaries (addresses ending in `0H`)."
              ]
            },
            {
              "heading": "3. CPU Addressing Modes Cheat Sheet (How Operands Are Found)",
              "intro": "Addressing modes specify how an instruction locates its operand — directly inside the instruction, inside a register, or by computing an Effective Address (EA) in RAM.",
              "table": {
                "headers": [
                  "Addressing Mode",
                  "8086 Example",
                  "Effective Address / Operand",
                  "Key Exam Use Case"
                ],
                "rows": [
                  [
                    "Immediate",
                    "MOV AX, 1234H",
                    "Operand (1234H) is INSIDE instruction",
                    "Fastest; loading constants (0 RAM reads)"
                  ],
                  [
                    "Register",
                    "MOV AX, BX",
                    "Operand is inside CPU register BX",
                    "Fastest register-to-register ops"
                  ],
                  [
                    "Direct (Absolute)",
                    "MOV AX, [2000H]",
                    "EA = 2000H (address given in instruction)",
                    "Accessing static / global variables"
                  ],
                  [
                    "Register Indirect",
                    "MOV AX, [BX]",
                    "EA = contents of register BX",
                    "Implementing pointers (`*p` in C)"
                  ],
                  [
                    "Indexed",
                    "MOV AX, [SI + 04H]",
                    "EA = SI + displacement (04H)",
                    "Stepping through 1D arrays (`arr[i]`)"
                  ],
                  [
                    "Base + Indexed",
                    "MOV AX, [BX + SI]",
                    "EA = Base (BX/BP) + Index (SI/DI)",
                    "2D arrays & struct fields (`rec->arr[i]`)"
                  ],
                  [
                    "PC-Relative",
                    "JMP SHORT +10",
                    "Target = PC (IP) + signed offset",
                    "Position-independent code & loops/branches"
                  ]
                ]
              },
              "bullets": [
                "Zero-Memory-Reference Modes: `Immediate` and `Register` modes require ZERO extra RAM accesses after instruction fetch; `Memory Indirect` (`[[addr]]`) requires TWO extra RAM accesses!",
                "Relocatable Code Favorite: `PC-Relative` (and `Base-Register`) addressing enables Position-Independent Code (PIC) because jumping `+10` bytes forward works no matter where the OS loads the program in RAM."
              ]
            },
            {
              "heading": "4. Basic Electronics Quick-Ref (Diodes, Rectifiers, Zener, BJT vs MOSFET)",
              "intro": "BUET and Bangladesh Bank ICT exams regularly include 1–2 foundational electronics questions covering semiconductors, rectifiers, and transistors.",
              "table": {
                "headers": [
                  "Device / Circuit",
                  "Core Operating Principle",
                  "Key Numbers & Exam Takeaways"
                ],
                "rows": [
                  [
                    "PN Junction Diode",
                    "Conducts in Forward Bias (+ to P, - to N); blocks in Reverse Bias",
                    "Knee/Barrier voltage: Silicon ≈ 0.7 V, Germanium ≈ 0.3 V"
                  ],
                  [
                    "Half-Wave Rectifier",
                    "1 diode passes only positive half-cycle of AC -> pulsating DC",
                    "Ripple freq = f (same as input AC); max efficiency = 40.6%"
                  ],
                  [
                    "Full-Wave (Center-Tap)",
                    "2 diodes + center-tapped transformer conduct on both half-cycles",
                    "Ripple freq = 2f; max efficiency = 81.2%; PIV = 2·Vm"
                  ],
                  [
                    "Bridge Rectifier",
                    "4 diodes in bridge (no center-tap transformer needed)",
                    "Ripple freq = 2f; max efficiency = 81.2%; PIV = Vm (2 diodes drop)"
                  ],
                  [
                    "Zener Diode",
                    "Heavily doped diode operated safely in REVERSE Breakdown region",
                    "Maintains constant voltage -> used as a Voltage Regulator!"
                  ],
                  [
                    "BJT (NPN / PNP)",
                    "3 terminals: Emitter (E), Base (B), Collector (C); Bipolar (e- & holes)",
                    "CURRENT-controlled device (`Ic = beta * Ib`); lower input impedance"
                  ],
                  [
                    "MOSFET (NMOS / PMOS)",
                    "3 terminals: Source (S), Gate (G), Drain (D); Unipolar (majority only)",
                    "VOLTAGE-controlled device (`Vgs`); ultra-high input impedance -> CMOS CPUs"
                  ]
                ]
              },
              "bullets": [
                "Why CMOS Dominates Modern CPUs: CMOS pairs an NMOS and a PMOS MOSFET so virtually ZERO static current flows when a gate holds a steady `0` or `1` — power is consumed mainly during `0↔1` switching!",
                "LED vs Photodiode Bias: An LED (Light Emitting Diode) operates in FORWARD bias (electricity → light), whereas a Photodiode / Solar Cell detects light in REVERSE bias (light → current).",
                "Bridge vs Half-Wave Ripple Frequency: If AC mains in Bangladesh is `50 Hz`, a Half-Wave Rectifier output ripples at `50 Hz`, while a Full-Wave / Bridge Rectifier ripples at `100 Hz` (`2f`) — making filtering much easier!"
              ]
            }
          ],
          "exam_traps": [
            "Multiplying the 8086 Segment by `10` (decimal) instead of `16` (`10H`): Always shift left by 4 binary bits (= 1 hex digit)! `2400H:1234H` is `24000H + 1234H = 25234H`, NEVER `2400*10 + 1234`.",
            "Confusing 8086 Queue size with 8088: The Intel 8086 has a `6-byte` instruction queue (16-bit external data bus), whereas the Intel 8088 has a `4-byte` queue (8-bit external data bus).",
            "Saying Zener Diode regulates voltage in Forward Bias: In forward bias, a Zener acts like an ordinary silicon diode (~0.7 V); voltage regulation happens strictly in REVERSE BREAKDOWN!",
            "Mixing up BJT and MOSFET control quantities: BJT is CURRENT-controlled (Base current controls Collector current), while FET/MOSFET is VOLTAGE-controlled (Gate-Source voltage controls Drain current)."
          ],
          "quick_recap": [
            "Intel 8086: 16-bit data bus, 20-bit address bus (`1 MB` RAM), BIU (`6-byte` queue) + EU (2-stage fetch/execute overlap).",
            "8086 Physical Address = `(Segment × 16) + Offset` (`CS=2400H, IP=1234H → 25234H`); max segment size = `64 KB`.",
            "Addressing Modes: Immediate (constant in inst), Register Indirect (`[BX]`, pointers), Indexed (`[SI+d]`, arrays), PC-Relative (relocatable branches).",
            "Silicon diode `0.7 V`; Bridge Rectifier (4 diodes, ripple `2f`, `81.2%` eff); Zener = reverse breakdown regulator; BJT = current-controlled, MOSFET = voltage-controlled (CMOS)."
          ]
        }
      ]
    },
    {
      "subject_id": 7,
      "title_en": "Software Engineering, Web & Emerging Tech",
      "title_bn": "সফটওয়্যার ইঞ্জিনিয়ারিং, ওয়েব ও আধুনিক প্রযুক্তি",
      "short_label": "SE, Web & Cloud",
      "chapters": [
        {
          "id": "se_sdlc_agile",
          "number": 1,
          "subject_id": 7,
          "read_minutes": 11,
          "priority": "High Importance",
          "title_en": "SDLC Models (Waterfall, Agile, Scrum, DevOps) & Requirements",
          "title_bn": "SDLC মডেল (Waterfall, Agile, Scrum, DevOps) ও রিকোয়ারমেন্ট ইঞ্জিনিয়ারিং",
          "summary": "This chapter covers the core Software Engineering pillars tested in Bangladesh Bank AD (ICT), Combined Bank IT, and BPSC AP exams: classical and modern SDLC models, the Agile Manifesto and Scrum ceremonies, CI/CD and DevOps pipelines, Functional vs Non-Functional Requirements with IEEE 830 SRS quality attributes, and COCOMO Basic effort estimation with worked calculations.",
          "intuition": {
            "title": "Big-Picture Analogy: Building a Central Bank Branch",
            "text": "Think of building a core banking app like constructing a new Bangladesh Bank branch. Waterfall is locking the entire blueprint on day one before laying a single brick — ideal when rules are fixed (like vault thickness), disastrous when requirements change halfway. Spiral acts like a cautious engineer checking structural risks before every new floor. Agile and Scrum build one working counter at a time every 2 weeks (`Sprint`) so branch managers can test and give feedback early. DevOps adds an automated conveyor belt (`CI/CD`) that inspects, tests, and opens each updated counter smoothly with zero downtime. Finally, `SRS` is the signed legal contract stating what the branch must do (Functional) and how fast and secure it must be (Non-Functional), while `COCOMO` estimates how many workers and months the project will take."
          },
          "sections": [
            {
              "heading": "1. Classical & Modern SDLC Models Comparison",
              "intro": "Every exam tests which SDLC model fits a given scenario. Memorize the keyword trigger for each model: Waterfall = fixed requirements, Spiral = risk-driven, V-Model = verification paired with validation (safety-critical), Incremental = phased delivery, Agile = rapidly changing requirements with frequent feedback.",
              "table": {
                "headers": [
                  "Model",
                  "Core Nature",
                  "Risk Handling",
                  "Best Used When",
                  "Key Weakness"
                ],
                "rows": [
                  [
                    "Waterfall",
                    "Linear, sequential phases (no easy backtrack)",
                    "Very poor (risks caught late)",
                    "Stable, well-understood, fixed requirements",
                    "Late working software; costly late changes"
                  ],
                  [
                    "Incremental",
                    "Builds & delivers system in working modules",
                    "Moderate (core modules first)",
                    "Partial system needed early; clear core features",
                    "Needs solid upfront architecture design"
                  ],
                  [
                    "Spiral (Boehm)",
                    "Iterative + explicit risk analysis each loop",
                    "Excellent (risk-driven model!)",
                    "Large, expensive, high-risk mission-critical apps",
                    "Costly; requires risk assessment expertise"
                  ],
                  [
                    "V-Model",
                    "Each dev phase paired with a testing phase",
                    "Good (early test planning)",
                    "Strict reliability (banking core, medical, avionics)",
                    "Rigid like Waterfall; dislikes changing specs"
                  ],
                  [
                    "Agile",
                    "Short time-boxed iterations & customer feedback",
                    "High (continuous adaptation)",
                    "Dynamic, evolving requirements; rapid time-to-market",
                    "Less upfront docs; hard to fix total budget/scope"
                  ]
                ]
              },
              "bullets": [
                "Spiral 4 Quadrants: Each loop follows `Objectives -> Risk Analysis -> Engineering/Development -> Review & Next-Phase Planning`. Whenever an MCQ asks which model is risk-driven, the answer is always `Spiral`.",
                "V-Model Pairing: `Requirements <-> Acceptance Testing`, `System Design <-> System Testing`, `HLD (Architecture) <-> Integration Testing`, `LLD (Module Design) <-> Unit Testing`.",
                "Prototype Model: Quickly builds a throwaway or evolutionary mockup to clarify vague user requirements before committing to full engineering.",
                "RAD (Rapid Application Dev): Emphasizes reusable components and short `60-90 day` delivery cycles; unsuitable for low-interoperability or safety-critical systems.",
                "Verification vs Validation: Verification asks `Are we building the product right?` (reviews, static checks); Validation asks `Are we building the right product?` (executing tests against user needs)."
              ]
            },
            {
              "heading": "2. Agile Manifesto & Scrum Framework",
              "intro": "The Agile Manifesto (2001) defines 4 core values (always valuing the left side more, though the right side still has value) and 12 principles. Scrum is the most popular Agile framework, organizing work into fixed-length `Sprints` (typically `1-4 weeks`).",
              "bullets": [
                "Agile Value 1: `Individuals and interactions` over processes and tools.",
                "Agile Value 2: `Working software` over comprehensive documentation.",
                "Agile Value 3: `Customer collaboration` over contract negotiation.",
                "Agile Value 4: `Responding to change` over following a plan.",
                "Scrum Role - Product Owner: Owns the `Product Backlog`, defines features, maximizes business value, and prioritizes user stories (`WHO-WHAT-WHY`).",
                "Scrum Role - Scrum Master: Servant-leader who coaches the team on Scrum, facilitates ceremonies, and removes blockers (`impediments`). Not a traditional boss!",
                "Scrum Role - Dev Team: Cross-functional, self-organizing builders (typically `3-9` members, total Scrum team `<= 10`) who deliver the `Increment`.",
                "Sprint Planning: Team selects high-priority items from the Product Backlog to commit to the `Sprint Backlog` and sets the Sprint Goal.",
                "Daily Scrum (Standup): Time-boxed to `15 minutes` daily — inspects progress toward the Sprint Goal and surfaces blockers.",
                "Sprint Review: Demo of working software (`Increment`) to stakeholders for feedback at the end of the Sprint (product-focused).",
                "Sprint Retrospective: Internal team reflection after Sprint Review to improve processes and teamwork for the next Sprint (process-focused)."
              ],
              "table": {
                "headers": [
                  "Scrum Artifact",
                  "Owner",
                  "Commitment",
                  "Exam Purpose"
                ],
                "rows": [
                  [
                    "Product Backlog",
                    "Product Owner",
                    "Product Goal",
                    "Dynamic, prioritized wish list of all desired features"
                  ],
                  [
                    "Sprint Backlog",
                    "Developers",
                    "Sprint Goal",
                    "Selected items + action plan for the current Sprint"
                  ],
                  [
                    "Increment",
                    "Scrum Team",
                    "Definition of Done (DoD)",
                    "Sum of completed, shippable backlog items so far"
                  ]
                ]
              }
            },
            {
              "heading": "3. DevOps & CI/CD Automated Pipeline",
              "intro": "DevOps breaks the wall between Development (`Dev`) and Operations (`Ops`) using automation, Infrastructure as Code (`IaC`), monitoring, and continuous feedback. Notice the classic infinite loop of 8 stages frequently tested in MCQ ordering questions.",
              "code": "DevOps Infinite Loop & CI/CD Pipeline:\n\n   [PLAN] ---> [CODE] ---> [BUILD] ---> [TEST]\n     ^                                    |\n     |     <--- CI (Continuous            v\n     |          Integration) --->     [RELEASE]\n     |                                    |\n  [MONITOR] <--- [OPERATE] <--- [DEPLOY] <+\n              (CD: Continuous Delivery/Deployment)\n\n  Key Distinction:\n  - CI  : Developers merge code frequently -> auto build + unit test.\n  - CD1 (Continuous Delivery)   : Release-ready, MANUAL gate to prod.\n  - CD2 (Continuous Deployment) : Fully AUTO deploy to prod on pass.",
              "bullets": [
                "Continuous Integration (CI): Merges code into a shared branch multiple times a day with automated build and unit tests (`GitHub Actions`, `Jenkins`, `GitLab CI`).",
                "Delivery vs Deployment: Continuous Delivery pauses for a human approval button before production; Continuous Deployment pushes every passing build straight to production.",
                "Blue-Green Deployment: Keeps two identical production environments (`Blue` live, `Green` new); switches router traffic instantly for zero-downtime release and easy rollback.",
                "Canary Deployment: Rolls out a new release to a small fraction of users (e.g., `5%`) first to monitor errors before full rollout.",
                "MTTR vs Change Failure Rate: Core DORA DevOps metrics include Deployment Frequency, Lead Time for Changes, Change Failure Rate, and `MTTR` (Mean Time To Recovery)."
              ]
            },
            {
              "heading": "4. Requirements Engineering & IEEE 830 SRS",
              "intro": "Requirement Engineering covers Elicitation, Analysis, Specification (`SRS`), Validation, and Management. Fixing a requirement error after deployment can cost `50x to 100x` more than fixing it during specification.",
              "table": {
                "headers": [
                  "Dimension",
                  "Functional Requirements (FR)",
                  "Non-Functional Requirements (NFR)"
                ],
                "rows": [
                  [
                    "Core Question",
                    "WHAT the system must do",
                    "HOW WELL the system performs it"
                  ],
                  [
                    "Focus",
                    "Features, inputs, outputs, business rules",
                    "Quality attributes, constraints, SLAs"
                  ],
                  [
                    "Banking Example",
                    "Transfer BDT via BEFTN; generate PDF statement",
                    "99.98% uptime; API latency < 300 ms; TLS 1.3"
                  ],
                  [
                    "Categories",
                    "Auth, transactions, reporting, notifications",
                    "Performance, security, scalability, usability, reliability"
                  ]
                ]
              },
              "bullets": [
                "SRS Unambiguous: Every statement has exactly ONE possible interpretation (avoid vague words like `fast` or `user-friendly`; quantify as `< 2s`).",
                "SRS Complete: Covers all required functions, edge cases, error conditions, and external interfaces with no `TBD` placeholders left.",
                "SRS Consistent: No two requirements contradict each other (e.g., saying `password expires in 30 days` in Section 2 and `90 days` in Section 5).",
                "SRS Verifiable: Every requirement can be objectively tested or measured to prove pass/fail (`Response time <= 500 ms for 1,000 concurrent users`).",
                "Traceability: Good `IEEE 830` (superseded by `ISO/IEC/IEEE 29148`) SRS documents are uniquely numbered so every requirement traces forward to design and test cases."
              ]
            },
            {
              "heading": "5. COCOMO Basic Effort Estimation Model",
              "intro": "Barry Boehm's Basic COCOMO (Constructive Cost Model) estimates software effort `E` in person-months (`PM`), development time `D` in months, and average team size `P` directly from estimated code size in `KLOC` (thousands of lines of code).",
              "code": "Basic COCOMO Equations:\n  Effort (Person-Months) :  E = a * (KLOC)^b\n  Duration (Months)      :  D = c * (E)^d\n  Average Staffing       :  P = E / D\n\nWorked Example 1 (Embedded Bank Switch, KLOC = 32):\n  Notice 32 = 2^5, so 32^1.20 = 2^(5 * 1.2) = 2^6 = 64!\n  E = 3.6 * 64         = 230.40 person-months (EXACT)\n  D = 2.5 * (230.40)^0.32 = 14.25 months\n  P = 230.40 / 14.25      = 16.16 persons (~16-17 staff)\n\nWorked Example 2 (Organic Reporting App, KLOC = 10):\n  E = 2.4 * (10)^1.05  = 26.93 person-months\n  D = 2.5 * (26.93)^0.38 = 8.74 months\n  P = 26.93 / 8.74       = 3.08 persons (~3 staff)",
              "table": {
                "headers": [
                  "Project Mode",
                  "a",
                  "b",
                  "c",
                  "d",
                  "Typical Project Profile"
                ],
                "rows": [
                  [
                    "Organic",
                    "`2.4`",
                    "`1.05`",
                    "`2.5`",
                    "`0.38`",
                    "Small team, familiar tech, flexible reqs (2-50 KLOC)"
                  ],
                  [
                    "Semi-detached",
                    "`3.0`",
                    "`1.12`",
                    "`2.5`",
                    "`0.35`",
                    "Mixed experience, medium constraints (50-300 KLOC)"
                  ],
                  [
                    "Embedded",
                    "`3.6`",
                    "`1.20`",
                    "`2.5`",
                    "`0.32`",
                    "Tight hardware/regulatory constraints (ATM, avionics)"
                  ]
                ]
              },
              "bullets": [
                "Super-Linear Effort: Because `b > 1` in every mode, doubling `KLOC` MORE than doubles effort (communication overhead grows quadratically!).",
                "Brooks Law: `Adding manpower to a late software project makes it later` — new members need onboarding and add `n(n-1)/2` communication channels.",
                "COCOMO II Note: Modern `COCOMO II` replaces pure `KLOC` with Function Points, Object Points, and Reuse/Post-Architecture multipliers."
              ]
            }
          ],
          "exam_traps": [
            "Spiral Trap: Spiral is the classic `risk-driven` model (Boehm), NOT Waterfall and NOT Prototype.",
            "Scrum Master Trap: The Scrum Master is NOT the project manager and does NOT assign tasks or prioritize the Product Backlog (`Product Owner` prioritizes!).",
            "Review vs Retrospective: `Sprint Review` inspects the product (`Increment`); `Sprint Retrospective` inspects the team's process and collaboration.",
            "Delivery vs Deployment: Continuous Delivery requires manual approval to push to production; Continuous Deployment automates production release completely.",
            "Functional vs NFR Trap: `Page must load in under 2 seconds` and `Passwords must use bcrypt` are `Non-Functional`, NOT Functional requirements.",
            "COCOMO Constant c: Notice `c = 2.5` is identical across all three Basic COCOMO modes (`Organic`, `Semi-detached`, `Embedded`) — only `a`, `b`, and `d` change.",
            "Verification Trap: Static code inspection and walkthroughs are `Verification`, while running test cases on executing code is `Validation`."
          ],
          "quick_recap": [
            "SDLC Triggers: Fixed=`Waterfall`, Risk=`Spiral`, Paired tests=`V-Model`, Phased=`Incremental`, Changing reqs=`Agile`.",
            "Scrum 3-4-3: 3 Roles (`PO, SM, Devs`), 4 Ceremonies (`Planning, Daily 15m, Review, Retro`), 3 Artifacts (`Product Backlog, Sprint Backlog, Increment`).",
            "DevOps Order: `Plan -> Code -> Build -> Test -> Release -> Deploy -> Operate -> Monitor`.",
            "SRS Qualities: `Unambiguous, Complete, Consistent, Verifiable, Traceable` (`IEEE 830`).",
            "COCOMO Organic: `a=2.4, b=1.05, c=2.5, d=0.38`; Semi-detached: `3.0, 1.12, 2.5, 0.35`; Embedded: `3.6, 1.20, 2.5, 0.32`.",
            "Embedded Trick: `32 KLOC` -> `32^1.2 = 64` -> `E = 3.6 * 64 = 230.40 PM`.",
            "Channel Formula: For `n` developers, pairwise communication links = `n(n - 1) / 2`."
          ]
        },
        {
          "id": "se_uml_patterns_test",
          "number": 2,
          "subject_id": 7,
          "read_minutes": 11,
          "priority": "High Importance",
          "title_en": "UML Diagrams, Design Patterns, Software Testing & Quality Metrics",
          "title_bn": "UML ডায়াগ্রাম, ডিজাইন প্যাটার্ন, টেস্টিং ও সফটওয়্যার মেট্রিক্স",
          "summary": "This chapter distills the design, testing, and metrics topics that dominate BUET/DU CSE-style IT exams: Structural vs Behavioral UML diagrams, Coupling vs Cohesion rankings, GoF Design Patterns and MVC, Black-Box vs White-Box testing with Smoke vs Sanity distinctions, and McCabe Cyclomatic Complexity solved step-by-step on a real Control Flow Graph.",
          "intuition": {
            "title": "Big-Picture Analogy: Blueprints, Lego Bricks & Crash Tests",
            "text": "Good software design follows one golden rule: `High Cohesion, Low Coupling`. Picture a modern bank branch: each desk does ONE focused job (Cash Desk handles cash, Loan Desk handles loans — high cohesion) and desks communicate through clean standardized slips rather than reaching into each other's drawers (low coupling). `UML` gives you two camera modes for that branch: Structural diagrams freeze the floor plan (what exists), while Behavioral diagrams record a video (what happens over time). `Design Patterns` are proven reusable Lego templates for recurring headaches. Finally, `McCabe Cyclomatic Complexity` counts the distinct decision paths through your code — telling you the exact minimum number of test cases needed to walk every branch at least once."
          },
          "sections": [
            {
              "heading": "1. UML Diagrams: Structural vs Behavioral",
              "intro": "UML 2.x defines 14 diagram types split into two families: `Structural` (static architecture — nouns/boxes) and `Behavioral` (dynamic interactions and workflows — verbs/arrows). Exams constantly ask which family a given diagram belongs to.",
              "table": {
                "headers": [
                  "Category",
                  "Diagram Name",
                  "What It Models",
                  "Key Exam Clue"
                ],
                "rows": [
                  [
                    "Structural",
                    "Class Diagram",
                    "Classes, attributes, methods, relationships",
                    "Most common UML diagram; inheritance & aggregation"
                  ],
                  [
                    "Structural",
                    "Object Diagram",
                    "Snapshot of instances at a specific time",
                    "Underlined `objectName : ClassName`"
                  ],
                  [
                    "Structural",
                    "Component Diagram",
                    "Modular software units & interfaces",
                    "Libraries, APIs, microservices wiring"
                  ],
                  [
                    "Structural",
                    "Deployment Diagram",
                    "Physical hardware nodes & artifacts",
                    "Servers, Docker hosts, firewalls, network links"
                  ],
                  [
                    "Behavioral",
                    "Use Case Diagram",
                    "Actors interacting with system goals",
                    "Stick figures, ovals, `<<include>>` / `<<extend>>`"
                  ],
                  [
                    "Behavioral",
                    "Sequence Diagram",
                    "Message order between objects over time",
                    "Vertical lifelines; time flows top-to-bottom"
                  ],
                  [
                    "Behavioral",
                    "Activity Diagram",
                    "Workflow, branching, parallel forks/joins",
                    "Flowchart with swimlanes & concurrency bars"
                  ],
                  [
                    "Behavioral",
                    "State Machine",
                    "States of one object & event transitions",
                    "Order lifecycle: Pending -> Paid -> Shipped"
                  ]
                ]
              },
              "bullets": [
                "Include vs Extend: In Use Case diagrams, `<<include>>` is mandatory (arrow points TO the reused base step, e.g., Transfer `<<include>>` Authenticate); `<<extend>>` is optional/conditional (arrow points TO the base case being extended).",
                "Aggregation vs Composition: Aggregation (`hollow diamond`) = weak `has-a` where child survives parent deletion (Department-Teacher); Composition (`filled diamond`) = strong `owns-a` where child dies with parent (House-Room).",
                "Interaction Diagrams: A subset of Behavioral UML focusing on messages — includes `Sequence`, `Communication` (formerly Collaboration), `Timing`, and `Interaction Overview`."
              ]
            },
            {
              "heading": "2. Coupling (Low is Good) vs Cohesion (High is Good)",
              "intro": "Memorize both rankings strictly from BEST to WORST — almost every Bangladesh Bank ICT exam asks either which coupling is best/worst or which cohesion is best/worst. Rule of thumb: modules should be tightly bound internally (`High Cohesion`) and loosely linked externally (`Low Coupling`).",
              "code": "COUPLING (Inter-module dependence — LOWER is BETTER):\n  BEST  [1] Data Coupling     -> Pass only primitive/needed data (int x)\n        [2] Stamp Coupling    -> Pass whole struct/object, use part of it\n        [3] Control Coupling  -> Pass a flag telling callee what to do\n        [4] External Coupling -> Share external file/protocol/device format\n        [5] Common Coupling   -> Multiple modules share mutable global data\n  WORST [6] Content Coupling  -> One module directly modifies another's internals\n\nCOHESION (Intra-module focus — HIGHER is BETTER):\n  BEST  [1] Functional        -> Every line serves ONE well-defined task\n        [2] Sequential        -> Output of step A feeds directly as input to B\n        [3] Communicational   -> Different tasks operating on the same dataset\n        [4] Procedural        -> Tasks grouped purely by execution sequence\n        [5] Temporal          -> Tasks run at same time (e.g., startup init())\n        [6] Logical           -> Similar-category tasks chosen via switch flag\n  WORST [7] Coincidental      -> Unrelated grab-bag dumped into one module",
              "bullets": [
                "Mnemonic Coupling: `Don't Stop Calling Every Crazy Cousin` (`Data, Stamp, Control, External, Common, Content`). Note some textbooks list the 5 classic types omitting External.",
                "Mnemonic Cohesion: `Foolish Students Can't Pass Tests Like Champs` (`Functional, Sequential, Communicational, Procedural, Temporal, Logical, Coincidental`).",
                "Global Variable Penalty: Using global variables creates `Common Coupling`, making debugging and unit testing hard because hidden side effects leak across modules."
              ]
            },
            {
              "heading": "3. GoF Design Patterns & MVC Cheat Sheet",
              "intro": "The Gang of Four (GoF) cataloged 23 object-oriented design patterns in 3 families: `Creational` (how objects are made), `Structural` (how classes/objects are composed), and `Behavioral` (how objects communicate). Know these high-yield patterns plus `MVC`.",
              "table": {
                "headers": [
                  "Family",
                  "Pattern",
                  "Core Intent",
                  "Classic Real-World Example"
                ],
                "rows": [
                  [
                    "Creational",
                    "Singleton",
                    "Exactly one instance with global access",
                    "Logger, DB connection pool, app config"
                  ],
                  [
                    "Creational",
                    "Factory Method",
                    "Subclass/helper decides which object to build",
                    "Payment factory returning bKash/Card/BEFTN"
                  ],
                  [
                    "Creational",
                    "Builder",
                    "Constructs complex objects step-by-step",
                    "Building HTTP requests or SQL query objects"
                  ],
                  [
                    "Structural",
                    "Adapter",
                    "Converts incompatible interface into expected one",
                    "Wrapping legacy SOAP bank API as REST"
                  ],
                  [
                    "Structural",
                    "Decorator",
                    "Adds new behavior dynamically without subclassing",
                    "Java I/O streams; adding logging/compression"
                  ],
                  [
                    "Structural",
                    "Facade",
                    "Simple unified entry point over complex subsystem",
                    "One `checkout()` hiding inventory, tax, SMS"
                  ],
                  [
                    "Behavioral",
                    "Observer",
                    "One-to-many auto-notify on state change",
                    "Pub/Sub events, SMS/email alert on debit"
                  ],
                  [
                    "Behavioral",
                    "Strategy",
                    "Swaps interchangeable algorithms at runtime",
                    "Choosing sorting, tax, or discount rules"
                  ],
                  [
                    "Architectural",
                    "MVC",
                    "Separates Model (data), View (UI), Controller (flow)",
                    "Django (MTV), Spring MVC, Laravel, ASP.NET"
                  ]
                ]
              },
              "bullets": [
                "SOLID Principles: `S` Single Responsibility, `O` Open/Closed (open for extension, closed for modification), `L` Liskov Substitution, `I` Interface Segregation, `D` Dependency Inversion.",
                "DRY & KISS: `DRY` (Don't Repeat Yourself) avoids duplicated logic; `KISS` (Keep It Simple, Stupid) avoids premature over-engineering."
              ]
            },
            {
              "heading": "4. Software Testing Levels & Techniques",
              "intro": "Testing aims to expose defects early and verify both functional correctness and quality metrics. Remember Dijkstra's famous quote: `Testing shows the presence, not the absence, of bugs.`",
              "table": {
                "headers": [
                  "Black-Box (No Internal Code Needed)",
                  "White-Box (Inspects Source Code & Logic)"
                ],
                "rows": [
                  [
                    "Called `Specification-based` / Behavioral testing",
                    "Called `Glass-box` / `Structural` / Clear-box testing"
                  ],
                  [
                    "`Equivalence Partitioning (EP)`: split inputs into valid/invalid classes",
                    "`Statement Coverage`: every executable line runs >= 1 time"
                  ],
                  [
                    "`Boundary Value Analysis (BVA)`: test edges (`min-1, min, min+1, max-1, max, max+1`)",
                    "`Branch / Decision Coverage`: every true & false outcome runs"
                  ],
                  [
                    "`Decision Table` & `State Transition` testing",
                    "`Path Coverage`: every independent path runs (strongest!)"
                  ],
                  [
                    "Used mainly in System & Acceptance Testing",
                    "Used mainly in Unit & Integration Testing"
                  ]
                ]
              },
              "bullets": [
                "V-Level Order: `Unit` (single function, devs) -> `Integration` (module interfaces: Big Bang, Top-Down with `Stubs`, Bottom-Up with `Drivers`) -> `System` (whole app) -> `UAT` (Alpha at dev site, Beta at real user site).",
                "Regression Testing: Re-running existing test suites after a code change or bug fix to confirm previously working features did not break.",
                "Smoke vs Sanity: `Smoke Testing` = wide, shallow build-verification check (`Does the app even start?`). `Sanity Testing` = narrow, deep check on a specific changed/fixed module after a minor build.",
                "Error vs Fault vs Failure: Human makes an `Error` (mistake) -> introduces a `Fault` (bug/defect in code) -> causes a `Failure` (wrong observable behavior at runtime).",
                "Coverage Hierarchy: `Path Coverage > Branch/Decision Coverage > Statement Coverage`. Achieving `100%` branch coverage guarantees `100%` statement coverage (assuming no unreachable dead code), not vice versa!"
              ]
            },
            {
              "heading": "5. McCabe Cyclomatic Complexity (Worked CFG Example)",
              "intro": "Thomas McCabe's Cyclomatic Complexity `V(G)` measures the structural complexity of a program's Control Flow Graph (`CFG`). It equals the exact number of linearly independent paths — and therefore the `upper bound` on minimum test cases needed for basis-path (branch) coverage.",
              "code": "Three Equivalent Formulas (for P connected components, usually P = 1):\n  1) Edge-Node Formula :  V(G) = E - N + 2P\n  2) Predicate Formula :  V(G) = P_pred + 1    (P_pred = binary decision nodes)\n  3) Planar Regions    :  V(G) = R             (bounded + 1 outer region)\n\nWorked Example — Loan Screening Function (N = 9 nodes, E = 11 edges):\n  (1) Start\n       |\n  (2) while (moreApps) -----------[FALSE]-----------> (9) End\n       | [TRUE]\n  (3) if (age >= 21) ---------[FALSE]---> (7) reject() --+\n       | [TRUE]                                          |\n  (4) if (score >= 700) --[FALSE]--> (6) review() -------+--> (8) merge\n       | [TRUE]                                          |       |\n  (5) approve() -----------------------------------------+       |\n                                             (loop back to 2) <--+\n\n  Edges (11): (1,2), (2,3), (2,9), (3,4), (3,7), (4,5), (4,6),\n              (5,8), (6,8), (7,8), (8,2)\n  Formula 1 : V(G) = 11 - 9 + 2(1) = 4\n  Formula 2 : Decision nodes = {2, 3, 4} -> 3 + 1 = 4\n  Formula 3 : 3 bounded regions + 1 outer region = 4\n\n  4 Basis Paths:\n   Path 1: 1 -> 2 -> 9                         (no applications)\n   Path 2: 1 -> 2 -> 3 -> 7 -> 8 -> 2 -> 9     (age < 21)\n   Path 3: 1 -> 2 -> 3 -> 4 -> 6 -> 8 -> 2 -> 9 (score < 700)\n   Path 4: 1 -> 2 -> 3 -> 4 -> 5 -> 8 -> 2 -> 9 (approved)",
              "bullets": [
                "Compound Condition Trap: A condition with `&&` or `||` like `if (a && b)` splits into TWO binary predicates, adding `+2` (not `+1`) to `V(G)`!",
                "Risk Thresholds: McCabe recommends keeping `V(G) <= 10` per module; values `> 20` indicate high defect risk and untestable spaghetti code.",
                "Minimum Test Note: `V(G)` gives the `minimum` basis-path test count (`upper bound` for branch coverage, `lower bound` for full path coverage with loops)."
              ]
            }
          ],
          "exam_traps": [
            "Coupling vs Cohesion: Always aim for `LOW Coupling` and `HIGH Cohesion` — swapping them is the #1 MCQ trap.",
            "Include vs Extend Arrow: In Use Case UML, `<<include>>` is mandatory while `<<extend>>` is optional — and `<<extend>>` points FROM the extension TO the base use case.",
            "Bottom-Up vs Top-Down: `Top-Down` integration uses dummy `Stubs` (fake callees); `Bottom-Up` integration uses `Drivers` (fake callers).",
            "Smoke vs Sanity: `Smoke` = broad & shallow (build stability); `Sanity` = narrow & deep (specific bug fix or new change).",
            "Statement vs Branch: `100%` statement coverage does NOT guarantee `100%` branch coverage (e.g., an `if` with no `else` skipped on its false branch).",
            "Adapter vs Facade: `Adapter` makes an existing interface match another; `Facade` simplifies a complex multi-class subsystem into one clean API.",
            "Compound Predicates: When counting `P_pred` for `V(G)`, split `&&` / `||` into separate atomic conditions (and a `switch` with `k` cases adds `k-1` or `k` decision branches depending on `default`)."
          ],
          "quick_recap": [
            "Structural UML: `Class, Object, Component, Deployment` (static); Behavioral: `Use Case, Sequence, Activity, State` (dynamic).",
            "Best -> Worst Coupling: `Data > Stamp > Control > External > Common > Content`.",
            "Best -> Worst Cohesion: `Functional > Sequential > Communicational > Procedural > Temporal > Logical > Coincidental`.",
            "GoF Trio: Creational (`Singleton, Factory, Builder`), Structural (`Adapter, Decorator, Facade`), Behavioral (`Observer, Strategy`).",
            "BVA Rule: Boundary values for range `[1, 100]` are `0, 1, 2, 99, 100, 101` (classic defect hotspots!).",
            "McCabe Formula: `V(G) = E - N + 2P = P_pred + 1 = R`; worked loan CFG has `N=9, E=11 -> V(G)=4`.",
            "Alpha vs Beta: `Alpha` = internal users at developer site; `Beta` = real customers in the live world."
          ]
        },
        {
          "id": "se_web_api",
          "number": 3,
          "subject_id": 7,
          "read_minutes": 11,
          "priority": "High Importance",
          "title_en": "Web Tech (HTML/CSS/JS), REST/SOAP APIs, HTTP Methods & Auth (JWT/OAuth)",
          "title_bn": "ওয়েব টেকনোলজি (HTML/CSS/JS), REST API, HTTP স্ট্যাটাস ও অথেন্টিকেশন",
          "summary": "This high-yield chapter connects modern frontend and API architecture tested heavily in BD Bank IT exams: semantic HTML5, CSS Box Model math and specificity rules, JavaScript hoisting/closures/event loop, REST vs SOAP and the 6 REST constraints, HTTP methods (safe vs idempotent) and status codes (including 401 vs 403), browser storage, JWT anatomy, OAuth 2.0, and CORS.",
          "intuition": {
            "title": "Big-Picture Analogy: Restaurant Waiter & Signed Entry Pass",
            "text": "Think of a web app as a well-run restaurant. `HTML` is the skeleton (menu items and tables), `CSS` is the interior design and spacing, and `JavaScript` is the live waiter reacting to button clicks without reloading the entire room. When you ask for data, an `API` waiter carries your request using `HTTP` verbs (`GET` to read the menu, `POST` to place a new order, `PUT` to replace an order, `DELETE` to cancel). A `REST` response carries a 3-digit status note (`200` here is your dish, `401` show your ID first, `403` we know who you are but VIPs only, `500` the kitchen caught fire). Finally, a `JWT` token is a tamper-proof wax-sealed wristband: anyone holding it can read the name written on it (`Base64URL`, NOT encrypted!), so never write passwords inside it — the server trusts it only because its cryptographic signature cannot be forged."
          },
          "sections": [
            {
              "heading": "1. Semantic HTML5, CSS Box Model & Specificity",
              "intro": "Semantic HTML5 tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`) describe meaning rather than mere layout — boosting SEO, accessibility (`screen readers`), and maintainability. On CSS, two exam calculations show up constantly: `box-sizing` width math and selector specificity.",
              "code": "CSS Box Model Worked Calculation:\n  Given:  width: 200px;  padding: 20px;  border: 5px solid;  margin: 10px;\n\n  1) box-sizing: content-box  (CSS default!)\n     Content width        = 200 px\n     Rendered box width   = 200 + 2*(20) + 2*(5) = 250 px\n     Total space w/margin = 250 + 2*(10)         = 270 px\n\n  2) box-sizing: border-box   (preferred modern reset!)\n     Rendered box width   = 200 px  (locked!)\n     Content width        = 200 - 2*(20) - 2*(5) = 150 px\n     Total space w/margin = 200 + 2*(10)         = 220 px\n\nCSS Specificity Tuple:  (inline, #id, .class/attr/:pseudo-class, tag/::pseudo-el)\n  style=\"...\"       -> (1, 0, 0, 0)   [highest normal rule]\n  #nav .item        -> (0, 1, 1, 0)\n  div.card a:hover  -> (0, 0, 2, 2)\n  p                 -> (0, 0, 0, 1)\n  RULE: 1 ID beats ANY number of classes — (0,1,0,0) > (0,0,15,0)!",
              "bullets": [
                "Flexbox vs Grid: `Flexbox` is `1D` (one axis at a time — row OR column; great for navbars/toolbars). `CSS Grid` is `2D` (rows AND columns simultaneously; great for full page dashboards).",
                "Position Modes: `static` (normal flow), `relative` (offsets from own spot), `absolute` (relative to nearest positioned ancestor), `fixed` (locked to viewport), `sticky` (switches relative -> fixed on scroll).",
                "!important Note: `!important` overrides normal specificity rules (use sparingly!); if two rules both have `!important`, higher specificity and then later source order win.",
                "Inline vs Block: `<span>`, `<a>`, `<img>` are inline (ignore `width`/`height`); `<div>`, `<p>`, `<section>` are block (start on new line, take full width)."
              ]
            },
            {
              "heading": "2. JavaScript Exam Essentials & Event Loop",
              "intro": "JavaScript is single-threaded with non-blocking asynchronous I/O powered by the Event Loop. Bank IT exams love testing `var` vs `let` vs `const`, loose vs strict equality, hoisting, closures, and async execution order.",
              "table": {
                "headers": [
                  "Feature",
                  "var",
                  "let",
                  "const"
                ],
                "rows": [
                  [
                    "Scope",
                    "Function-scoped",
                    "Block-scoped (`{ }`)",
                    "Block-scoped (`{ }`)"
                  ],
                  [
                    "Re-declare in same scope",
                    "Allowed",
                    "Error (`SyntaxError`)",
                    "Error (`SyntaxError`)"
                  ],
                  [
                    "Re-assign value",
                    "Allowed",
                    "Allowed",
                    "Error (binding is constant; object props mutable!)"
                  ],
                  [
                    "Hoisting behavior",
                    "Hoisted & initialized to `undefined`",
                    "Hoisted in `TDZ` (ReferenceError)",
                    "Hoisted in `TDZ` (ReferenceError)"
                  ]
                ]
              },
              "bullets": [
                "== vs ===: `==` coerces types (`'5' == 5` is `true`, `null == undefined` is `true`, `0 == false` is `true`). `===` checks BOTH value AND type (`'5' === 5` is `false`). Always prefer `===`!",
                "Closure: A function that remembers and accesses variables from its outer lexical scope even after the outer function has returned — used for data privacy, counters, and memoization.",
                "Event Loop Priority: `1) Call Stack` (synchronous code) -> `2) Microtask Queue` (`Promise.then`, `async/await`, `queueMicrotask`) -> `3) Macrotask Queue` (`setTimeout`, `setInterval`, I/O). Microtasks ALWAYS drain before the next macrotask!",
                "Classic Output Order: `console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);` prints `1, 4, 3, 2`.",
                "Classic typeof Traps: `typeof null === 'object'` (historic JS bug!), `typeof [] === 'object'` (use `Array.isArray()`), and `typeof NaN === 'number'`."
              ]
            },
            {
              "heading": "3. REST vs SOAP & The 6 REST Constraints",
              "intro": "Both REST (Representational State Transfer — Roy Fielding, 2000) and SOAP (Simple Object Access Protocol) enable system-to-system APIs. Modern web and fintech apps favor REST, while legacy banking clearing systems often still expose SOAP.",
              "table": {
                "headers": [
                  "Dimension",
                  "REST (Architectural Style)",
                  "SOAP (Strict Protocol)"
                ],
                "rows": [
                  [
                    "Message Format",
                    "JSON (dominant), XML, HTML, plain text",
                    "XML ONLY (strict Envelope/Header/Body)"
                  ],
                  [
                    "Transport",
                    "HTTP/HTTPS",
                    "HTTP, SMTP, JMS, TCP"
                  ],
                  [
                    "Contract / Spec",
                    "OpenAPI / Swagger (optional)",
                    "`WSDL` (mandatory formal contract)"
                  ],
                  [
                    "Performance",
                    "Lightweight, fast, cacheable via HTTP",
                    "Heavier XML overhead, slower"
                  ],
                  [
                    "Built-in Security",
                    "Relies on HTTPS + OAuth2/JWT",
                    "Built-in `WS-Security` & `WS-AtomicTransaction`"
                  ]
                ]
              },
              "bullets": [
                "6 REST Constraints: `1) Client-Server` (decoupled UI/data), `2) Stateless` (every request holds all context — no server session!), `3) Cacheable` (responses declare cacheability), `4) Uniform Interface` (resource URIs + standard HTTP verbs), `5) Layered System` (proxies/load balancers transparent), `6) Code on Demand` (optional — sending executable JS)."
              ]
            },
            {
              "heading": "4. HTTP Methods (Safe vs Idempotent) & Status Codes",
              "intro": "Two definitions get tested relentlessly: `Safe` = does NOT modify server state (read-only). `Idempotent` = calling the exact same request 1 time vs 10 times leaves the server in the exact same final state (`f(f(x)) = f(x)`).",
              "table": {
                "headers": [
                  "HTTP Method",
                  "Typical CRUD Action",
                  "Safe?",
                  "Idempotent?",
                  "Exam Note"
                ],
                "rows": [
                  [
                    "`GET`",
                    "Read resource(s)",
                    "Yes",
                    "Yes",
                    "Cacheable; no body recommended"
                  ],
                  [
                    "`HEAD`",
                    "Read headers only",
                    "Yes",
                    "Yes",
                    "Checks existence / `Content-Length`"
                  ],
                  [
                    "`OPTIONS`",
                    "Discover allowed verbs",
                    "Yes",
                    "Yes",
                    "Used in `CORS` preflight requests"
                  ],
                  [
                    "`PUT`",
                    "Full replace (or upsert)",
                    "No",
                    "Yes",
                    "Repeating sets the exact same state"
                  ],
                  [
                    "`DELETE`",
                    "Remove resource",
                    "No",
                    "Yes",
                    "Resource stays deleted on repeat"
                  ],
                  [
                    "`POST`",
                    "Create new resource / action",
                    "No",
                    "No",
                    "Double-submit creates 2 records/payments!"
                  ],
                  [
                    "`PATCH`",
                    "Partial update",
                    "No",
                    "Generally No*",
                    "*Idempotent if `{age:30}`, not if `{+1}`"
                  ]
                ]
              },
              "bullets": [
                "2xx Success: `200 OK` (standard success), `201 Created` (after `POST` creates a resource), `204 No Content` (success with empty body — common for `DELETE`).",
                "3xx Redirection: `301 Moved Permanently` (SEO cached permanently), `302 Found` (temporary redirect), `304 Not Modified` (use cached copy via `ETag`).",
                "4xx Client Errors: `400 Bad Request` (invalid syntax/JSON), `401 Unauthorized` (unauthenticated — missing/invalid login token!), `403 Forbidden` (authenticated, NO permission!), `404 Not Found`, `409 Conflict` (duplicate email/version conflict), `429 Too Many Requests` (rate limit hit).",
                "5xx Server Errors: `500 Internal Server Error` (unhandled bug), `502 Bad Gateway` (invalid upstream response), `503 Service Unavailable` (down/overloaded/maintenance), `504 Gateway Timeout` (upstream API timed out)."
              ]
            },
            {
              "heading": "5. Browser Storage, JWT, OAuth 2.0 & CORS",
              "intro": "Securing modern SPAs and banking APIs requires knowing where to store tokens, how stateless JWT verification works, and why browsers enforce Same-Origin Policy (`SOP`).",
              "table": {
                "headers": [
                  "Storage",
                  "Capacity",
                  "Lifetime",
                  "Sent on Every HTTP Request?",
                  "Security Flag / Note"
                ],
                "rows": [
                  [
                    "Cookie",
                    "`~4 KB`",
                    "Configurable (`Expires`/`Max-Age`)",
                    "Yes (matching domain/path)",
                    "`HttpOnly` blocks JS XSS; `SameSite` stops CSRF"
                  ],
                  [
                    "LocalStorage",
                    "`~5-10 MB`",
                    "Permanent until cleared",
                    "No (JS only)",
                    "Shared across tabs; vulnerable to XSS"
                  ],
                  [
                    "SessionStorage",
                    "`~5 MB`",
                    "Cleared when tab closes",
                    "No (JS only)",
                    "Isolated per browser tab; vulnerable to XSS"
                  ]
                ]
              },
              "bullets": [
                "JWT Structure: Three Base64URL-encoded segments separated by dots: `Header.Payload.Signature` (Header = alg/typ, Payload = claims like `sub, iat, exp`, Signature = HMAC/RSA proof).",
                "Critical JWT Truth: A standard `JWT` (`JWS`) is `SIGNED, NOT ENCRYPTED`! Anyone can decode `Header` and `Payload` via Base64URL — never put passwords, PINs, or NID numbers inside.",
                "OAuth 2.0 vs OIDC: `OAuth 2.0` handles `Authorization` (delegated access via Access Tokens, e.g., Authorization Code + `PKCE` flow). `OpenID Connect (OIDC)` adds `Authentication` (`ID Token`) on top of OAuth 2.0.",
                "CORS & Same-Origin Policy: Origin = `scheme + host + port` (e.g., `https://api.bb.org.bd:443`). Browsers block cross-origin JS reads unless the server replies with `Access-Control-Allow-Origin` headers (after an `OPTIONS` preflight for non-simple requests)."
              ]
            }
          ],
          "exam_traps": [
            "401 vs 403 Trap: `401 Unauthorized` actually means `Unauthenticated` (who are you? login required); `403 Forbidden` means authenticated, but lacks permission/role.",
            "JWT Encryption Myth: Standard `JWT` is only `Base64URL-encoded + Signed`, NOT encrypted! Use `JWE` if payload secrecy is required.",
            "PUT vs POST Idempotency: `PUT` and `DELETE` are NOT safe, yet ARE idempotent; `POST` is neither safe nor idempotent.",
            "content-box Default: CSS defaults to `content-box`, so `width: 200px; padding: 20px; border: 5px;` actually draws a `250px` box!",
            "const Object Trap: `const user = {a: 1}; user.a = 2;` is VALID in JS — `const` locks the reference binding, not the object's internal properties.",
            "Microtask Beats Macrotask: A resolved `Promise.then()` ALWAYS executes before `setTimeout(fn, 0)`!",
            "LocalStorage + XSS: Storing auth tokens in `localStorage` exposes them to XSS scripts; prefer `HttpOnly; Secure; SameSite` cookies for sensitive banking apps."
          ],
          "quick_recap": [
            "Box Model (200/p20/b5/m10): `content-box` = `250px` box (`270px` w/margin); `border-box` = `200px` box (`150px` content).",
            "Specificity Order: `inline > #id > .class/:pseudo-class/[attr] > element/::pseudo-element`.",
            "JS Async Order: `Call Stack -> Microtasks (Promises) -> Macrotasks (setTimeout)`.",
            "REST 6 Constraints: `Client-Server, Stateless, Cacheable, Uniform Interface, Layered System, Code on Demand (opt.)`.",
            "Safe + Idempotent: `GET, HEAD, OPTIONS`; Not Safe + Idempotent: `PUT, DELETE`; Neither: `POST` (and usually `PATCH`).",
            "Key Status Codes: `201` Created, `204` No Content, `301` Perm Redirect, `401` Authn, `403` Authz, `409` Conflict, `429` Rate Limit, `502` Bad Gateway, `504` Timeout.",
            "Auth Split: `OAuth 2.0` = Authorization; `OIDC` = Authentication; `CORS` = browser-enforced origin policy."
          ]
        },
        {
          "id": "se_cloud_datacenter",
          "number": 4,
          "subject_id": 7,
          "read_minutes": 10,
          "priority": "Moderate",
          "title_en": "Cloud Computing (IaaS/PaaS/SaaS), Virtualization, Docker & Data Centers",
          "title_bn": "ক্লাউড কম্পিউটিং, ভার্চুয়ালাইজেশন, কন্টেইনার ও ডেটা সেন্টার টিয়ার",
          "summary": "This chapter covers essential infrastructure and cloud concepts increasingly tested in Bangladesh Bank ICT exams: NIST's 5 essential cloud characteristics, the IaaS/PaaS/SaaS Shared Responsibility matrix, Type-1 vs Type-2 hypervisors, Docker/Kubernetes containers vs VMs, exact Uptime Institute Data Center Tier I–IV availability and downtime figures, load balancing (L4 vs L7), CDN, and horizontal vs vertical scaling.",
          "intuition": {
            "title": "Big-Picture Analogy: Owning a Car vs Taxi vs Pizza Service",
            "text": "Cloud service models follow a simple kitchen analogy. `On-Premises` is cooking pizza from scratch in your own house (you buy the oven, dough, electricity, everything). `IaaS` (`AWS EC2`) is renting an empty kitchen — you control the OS, runtime, and recipes. `PaaS` (`Azure App Service`) is a dough-and-oven service where you only bring your recipe (application code). `SaaS` (`Gmail`, `Microsoft 365`) is ordering ready-made pizza to your table — you just eat (use it). Similarly, a `Virtual Machine` is building separate houses on one plot (each with its own plumbing/OS), whereas a `Docker Container` is modern apartments sharing the same building foundation (`Host OS Kernel`), making containers dramatically lighter and faster to spin up."
          },
          "sections": [
            {
              "heading": "1. NIST Cloud Characteristics, Deployment & Service Models",
              "intro": "The NIST SP 800-145 definition lists exactly `5 essential characteristics` (`On-demand self-service`, `Broad network access`, `Resource pooling` / multi-tenancy, `Rapid elasticity`, `Measured service` / pay-as-you-go), `4 deployment models`, and `3 core service models`.",
              "table": {
                "headers": [
                  "Layer",
                  "On-Premises",
                  "IaaS (EC2 / GCE)",
                  "PaaS (App Service / Heroku)",
                  "SaaS (Gmail / Salesforce)"
                ],
                "rows": [
                  [
                    "Application & Data",
                    "Customer",
                    "Customer",
                    "Customer",
                    "Customer (data) / Provider (app)"
                  ],
                  [
                    "Runtime & Middleware",
                    "Customer",
                    "Customer",
                    "Provider",
                    "Provider"
                  ],
                  [
                    "Operating System (OS)",
                    "Customer",
                    "Customer",
                    "Provider",
                    "Provider"
                  ],
                  [
                    "Virtualization & Servers",
                    "Customer",
                    "Provider",
                    "Provider",
                    "Provider"
                  ],
                  [
                    "Storage & Networking",
                    "Customer",
                    "Provider",
                    "Provider",
                    "Provider"
                  ],
                  [
                    "Physical Data Center",
                    "Customer",
                    "Provider",
                    "Provider",
                    "Provider"
                  ]
                ]
              },
              "bullets": [
                "Public Cloud: Infrastructure owned by a third-party provider and shared across multiple tenants over the internet (`AWS`, `Azure`, `GCP`). Low CapEx, pay-per-use OpEx.",
                "Private Cloud: Dedicated to a single organization (on-prem or hosted) for strict regulatory compliance (e.g., Bangladesh Bank core ledger, government National Data Center).",
                "Hybrid Cloud: Connects private and public clouds together via secure links (`VPN`/`Direct Connect`) — keeping sensitive PII private while bursting peak web traffic to the public cloud.",
                "Community Cloud: Shared infrastructure governed by organizations with common regulations or missions (e.g., a consortium of banks, universities, or defense agencies).",
                "Serverless (FaaS): Event-driven cloud execution (`AWS Lambda`, `Azure Functions`) where developers upload functions with zero server provisioning and pay only per millisecond run."
              ]
            },
            {
              "heading": "2. Hypervisors: Type-1 (Bare-Metal) vs Type-2 (Hosted)",
              "intro": "A `Hypervisor` (Virtual Machine Monitor / VMM) creates and runs Virtual Machines by abstracting physical CPU, RAM, disk, and NIC resources. Exams frequently test examples of Type-1 vs Type-2.",
              "table": {
                "headers": [
                  "Feature",
                  "Type-1 Hypervisor (Bare-Metal)",
                  "Type-2 Hypervisor (Hosted)"
                ],
                "rows": [
                  [
                    "Where It Runs",
                    "Directly on physical server hardware",
                    "On top of a conventional Host OS (Win/Linux/macOS)"
                  ],
                  [
                    "Performance",
                    "Near-native, lowest overhead",
                    "Lower (extra Host OS layer)"
                  ],
                  [
                    "Typical Use",
                    "Enterprise data centers, public clouds",
                    "Developer laptops, labs, personal testing"
                  ],
                  [
                    "Examples",
                    "`VMware ESXi`, `Microsoft Hyper-V`, `KVM`, `Xen`",
                    "`VirtualBox`, `VMware Workstation`, `Parallels`"
                  ]
                ]
              },
              "bullets": [
                "KVM Nuance: `KVM` (Kernel-based Virtual Machine) turns the Linux kernel itself into a `Type-1` hypervisor — powering major clouds like AWS Nitro/Google Compute Engine.",
                "Hyper-V Nuance: Even though you toggle `Hyper-V` inside Windows, architecturally it installs below the management partition as a `Type-1` bare-metal hypervisor."
              ]
            },
            {
              "heading": "3. Containers (Docker / Kubernetes) vs Virtual Machines",
              "intro": "Containers package an app and all its libraries into a lightweight, portable unit that runs identically on a developer laptop and in production. Kubernetes (`K8s`) automates container orchestration (scaling, self-healing, rolling updates).",
              "table": {
                "headers": [
                  "Attribute",
                  "Virtual Machine (VM)",
                  "Container (Docker)"
                ],
                "rows": [
                  [
                    "OS Architecture",
                    "Full separate Guest OS per VM",
                    "Shares the `Host OS Kernel` (namespaces/cgroups)"
                  ],
                  [
                    "Image Footprint",
                    "Heavy (`GBs`)",
                    "Lightweight (`MBs`)"
                  ],
                  [
                    "Startup Time",
                    "Seconds to minutes",
                    "Milliseconds to ~1-2 seconds"
                  ],
                  [
                    "Isolation Level",
                    "Strong (hardware-level virtualization)",
                    "Process-level isolation (weaker than VM)"
                  ],
                  [
                    "Cross-OS Support",
                    "Run Windows VM on Linux host freely",
                    "Shares host kernel (Linux container on Linux kernel)"
                  ]
                ]
              },
              "bullets": [
                "Linux Building Blocks: Docker relies on two Linux kernel features: `Namespaces` (isolation of PID, network, filesystem) and `cgroups` (control groups — limits CPU, RAM, I/O).",
                "Image vs Container: A `Docker Image` is an immutable read-only blueprint (built from a `Dockerfile`); a `Container` is a live running instance of that image.",
                "Kubernetes Pod: The smallest deployable unit in `Kubernetes` is a `Pod` (wraps 1 or more tightly coupled containers sharing IP/storage)."
              ]
            },
            {
              "heading": "4. Uptime Institute Data Center Tier I–IV Standards",
              "intro": "Data center reliability is measured using the Uptime Institute's 4-Tier standard (`N` = minimum capacity needed to run IT load). Annual downtime figures below are computed on a standard 365-day year (`8,760 hours = 525,600 minutes`).",
              "table": {
                "headers": [
                  "Tier Level",
                  "Redundancy & Fault Design",
                  "Availability %",
                  "Max Downtime / Year"
                ],
                "rows": [
                  [
                    "Tier I (Basic)",
                    "Single path, NO redundancy (`N`)",
                    "`99.671%`",
                    "`28.82 hrs` (`1,729.22 min`)"
                  ],
                  [
                    "Tier II (Redundant Comp.)",
                    "Single path + redundant components (`N+1`)",
                    "`99.741%`",
                    "`22.69 hrs` (`1,361.30 min`)"
                  ],
                  [
                    "Tier III (Concurrently Maint.)",
                    "Multiple paths (1 active, 1 passive); `N+1`",
                    "`99.982%`",
                    "`1.58 hrs` (`94.61 min`)"
                  ],
                  [
                    "Tier IV (Fault Tolerant)",
                    "Multiple active paths; `2N` or `2(N+1)`",
                    "`99.995%`",
                    "`0.44 hrs` (`26.28 min`)"
                  ]
                ]
              },
              "bullets": [
                "Five Nines Benchmark: `99.999%` availability (`Five Nines`) permits only `5.26 min/year` (`0.09 hrs/year`) of downtime across all systems.",
                "Bangladesh Context: Bangladesh's `National Data Center` at Kaliakoir (Gazipur, BCC) is famously certified as a `Tier IV` facility — engineered to survive single component/path failures with zero downtime.",
                "Tier III Key Phrase: `Concurrently Maintainable` — you can shut down and service any power/cooling component without stopping IT operations. Tier IV adds `Fault Tolerant` (handles unplanned failures automatically)."
              ]
            },
            {
              "heading": "5. Load Balancing (L4 vs L7), CDN & Scaling",
              "intro": "High-traffic banking portals and e-commerce platforms survive peak bursts using Load Balancers, Content Delivery Networks (`CDN`), and smart scaling strategies.",
              "bullets": [
                "L4 Load Balancer (Transport): Routes traffic using `IP address + TCP/UDP port` only (no packet payload inspection). Ultra-fast, low latency, TLS passthrough.",
                "L7 Load Balancer (Application): Reads `HTTP/HTTPS headers, URL path, cookies` (e.g., send `/api/pay` to payment servers, `/images` to media servers). Supports TLS termination & WAF rules.",
                "CDN (Content Delivery Network): Geographically distributed edge servers (`Cloudflare`, `Akamai`, `CloudFront`) caching static assets close to users to slash latency and absorb DDoS floods.",
                "Vertical Scaling (Scale-Up): Adding more CPU/RAM/SSD to ONE existing machine. Simple, no distributed lock headaches — hits a hard physical ceiling and creates a `Single Point of Failure (SPOF)`.",
                "Horizontal Scaling (Scale-Out): Adding MORE machines behind a load balancer. Virtually limitless capacity and high availability, but requires stateless apps and distributed data handling."
              ]
            }
          ],
          "exam_traps": [
            "Tier III vs Tier IV: `Tier III` is `Concurrently Maintainable` (`99.982%`, `~1.58 hrs/yr`); `Tier IV` is `Fault Tolerant` (`99.995%`, `~26.28 min/yr`).",
            "Hyper-V Classification: `Hyper-V` and `KVM` are `Type-1` (bare-metal) hypervisors, whereas `VirtualBox` and `VMware Workstation` are `Type-2` (hosted).",
            "Docker Isolation Myth: Containers do NOT include a full Guest OS kernel — they share the `Host OS kernel`, so a Linux container cannot natively run on a pure Windows kernel without a Linux VM layer.",
            "Shared Responsibility: Even in `SaaS`, the CUSTOMER still owns their `data, user accounts, and access permissions` (security IN the cloud vs OF the cloud!).",
            "Scale-Up vs Scale-Out: `Vertical` = Scale-`Up` (bigger single box); `Horizontal` = Scale-`Out` (more boxes in parallel).",
            "L4 vs L7 Routing: URL-based routing (`/login` vs `/static`) requires an `L7` (Application-layer) load balancer, NEVER `L4`."
          ],
          "quick_recap": [
            "NIST 5 Traits: `On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service`.",
            "Service Ladder: `IaaS` (manage OS+) -> `PaaS` (manage code+data) -> `SaaS` (just use app+data).",
            "Hypervisors: Type-1 (`ESXi, KVM, Hyper-V, Xen`) vs Type-2 (`VirtualBox, VMware Workstation`).",
            "Docker Core: Shared host kernel + `namespaces` (isolation) + `cgroups` (resource limits); smallest K8s unit = `Pod`.",
            "Data Center Tiers: I `99.671%` (`28.82h`), II `99.741%` (`22.69h`), III `99.982%` (`1.58h`), IV `99.995%` (`26.28m`), Five Nines `99.999%` (`5.26m`).",
            "Traffic Layers: `L4` = IP/Port (faster); `L7` = HTTP URL/Header/Cookie (smarter)."
          ]
        },
        {
          "id": "se_ai_ml_emerging",
          "number": 5,
          "subject_id": 7,
          "read_minutes": 10,
          "priority": "Moderate",
          "title_en": "AI, Machine Learning, Big Data, Blockchain & IoT Fundamentals",
          "title_bn": "AI, মেশিন লার্নিং, বিগ ডেটা, ব্লকচেইন ও IoT",
          "summary": "This modern-tech chapter covers the emerging topics appearing with growing frequency in Bangladesh Bank AD (ICT) and Combined Bank IT exams: ML learning paradigms, overfitting vs underfitting (bias-variance), a Python-verified Confusion Matrix & F1-Score banking fraud example, Transformers and LLMs, Big Data 5Vs with Hadoop vs Spark, Blockchain (hash chaining, Merkle Trees, PoW vs PoS), and IoT protocols (MQTT vs CoAP).",
          "intuition": {
            "title": "Big-Picture Analogy: Fraud Analyst, Library & Tamper-Proof Ledger",
            "text": "Imagine training a junior Bangladesh Bank fraud analyst. Giving them past transactions already stamped `Fraud` or `Legit` is `Supervised Learning`; handing them unlabeled transactions and asking them to group unusual spending clusters is `Unsupervised Learning`; letting them earn points for catching fraud and lose points for blocking real customers is `Reinforcement Learning`. If the analyst memorizes yesterday's exact card numbers instead of learning general patterns, that's `Overfitting`. Meanwhile, `Blockchain` is a shared public ledger whose pages are stapled together by cryptographic hashes — alter even one digit on page 2, and every hash from page 2 to the end snaps instantly!"
          },
          "sections": [
            {
              "heading": "1. Machine Learning Paradigms Comparison",
              "intro": "Artificial Intelligence (`AI`) is the broad goal of mimicking intelligent behavior; Machine Learning (`ML`) learns patterns from data without explicit if-else rules; Deep Learning (`DL`) is a subset of ML using multi-layer Artificial Neural Networks.",
              "table": {
                "headers": [
                  "Paradigm",
                  "Input Data Type",
                  "Goal / Output",
                  "Core Algorithms & Examples"
                ],
                "rows": [
                  [
                    "Supervised: Classification",
                    "Labeled (discrete class)",
                    "Predict category (`Fraud`/`Legit`, `Spam`/`Ham`)",
                    "Logistic Regression, SVM, Decision Tree, Random Forest, k-NN"
                  ],
                  [
                    "Supervised: Regression",
                    "Labeled (continuous number)",
                    "Predict numeric value (house price, credit score)",
                    "Linear Regression, Ridge/Lasso, Random Forest Regressor"
                  ],
                  [
                    "Unsupervised",
                    "Unlabeled data",
                    "Discover hidden structure, clusters, compression",
                    "`K-Means` clustering, Hierarchical, `PCA` (dim. reduction), Apriori"
                  ],
                  [
                    "Reinforcement (RL)",
                    "Agent + Environment rewards",
                    "Maximize cumulative long-term reward via trial",
                    "Q-Learning, Deep Q-Network (`DQN`), PPO, AlphaGo, robotics"
                  ]
                ]
              },
              "bullets": [
                "Logistic Regression Trap: Despite the word `Regression` in its name, `Logistic Regression` is a `Classification` algorithm (outputs probabilities `0-1` using the `Sigmoid` function)!",
                "k-NN vs K-Means: `k-NN` (k-Nearest Neighbors) is `Supervised` (lazy learner); `K-Means` is `Unsupervised` clustering (partitions data into `K` centroids)."
              ]
            },
            {
              "heading": "2. Overfitting vs Underfitting (Bias-Variance Tradeoff)",
              "intro": "A model fails to generalize to unseen data in two opposite ways. Remember: `Bias` = error from overly simplistic assumptions; `Variance` = error from excessive sensitivity to small fluctuations in training data.",
              "table": {
                "headers": [
                  "Condition",
                  "Bias / Variance",
                  "Train vs Test Error",
                  "Proven Fixes"
                ],
                "rows": [
                  [
                    "Underfitting",
                    "`High Bias`, Low Variance",
                    "High train error & High test error",
                    "Increase model complexity, add features, reduce regularization"
                  ],
                  [
                    "Good Fit (Sweet Spot)",
                    "Low Bias, Low Variance",
                    "Low train error & Low test error",
                    "Cross-validation (`k-fold`) confirms stability"
                  ],
                  [
                    "Overfitting",
                    "Low Bias, `High Variance`",
                    "Very low train error, `HIGH test error`",
                    "More data, `L1/L2` Regularization, `Dropout`, Pruning, Early Stopping"
                  ]
                ]
              },
              "bullets": [
                "L1 (Lasso) vs L2 (Ridge): `L1` adds penalty `|w|` and drives unimportant weights to exact `0` (automatic feature selection); `L2` adds penalty `w^2` and shrinks weights smoothly near zero.",
                "Dropout (Deep Learning): Randomly disables a fraction of neurons (e.g., `p = 0.5`) during each training step so the network cannot rely on fragile co-adapted paths."
              ]
            },
            {
              "heading": "3. Confusion Matrix & Banking Fraud Worked Example",
              "intro": "For imbalanced classification (like rare banking fraud), `Accuracy` alone lies — a dummy model predicting `Legit` for everything can score `95%` accuracy while catching `0%` of fraud (`Accuracy Paradox`). Always compute `Precision`, `Recall`, and `F1-Score`!",
              "code": "Worked Example — Bank Card Fraud Detection (1,000 Transactions):\n  Actual Fraud = 50 (5%),   Actual Legit = 950 (95%)\n  Confusion Matrix:  TP = 40,  FN = 10,  FP = 60,  TN = 890\n\n  Accuracy    = (TP + TN) / Total   = (40 + 890) / 1000 = 93.00%\n  Precision   = TP / (TP + FP)      = 40 / (40 + 60)    = 40.00%\n  Recall      = TP / (TP + FN)      = 40 / (40 + 10)    = 80.00%\n  Specificity = TN / (TN + FP)      = 890 / (890 + 60)  = 93.68%\n  F1-Score    = 2 * (P * R)/(P + R) = 2*(0.40*0.80)/1.20 = 53.33%\n\n  Accuracy Paradox Check:\n  A dumb model predicting 'LEGIT' for ALL 1,000 transactions gets:\n    Accuracy = 950 / 1000 = 95.00%  (beats our model's 93.00%!)\n    Recall   =   0 / 50   =  0.00%  (misses EVERY single fraud!)\n  Notice F1 (53.33%) < Arithmetic Mean ((40+80)/2 = 60.00%)\n  because the harmonic mean penalizes imbalance between P & R.",
              "bullets": [
                "When Recall Matters Most: Missing a positive case (`FN`) is catastrophic — fraud detection, cancer screening, malware detection.",
                "When Precision Matters Most: False alarms (`FP`) are costly — spam filters (blocking an important bank OTP/job email), auto-freezing customer accounts."
              ]
            },
            {
              "heading": "4. Neural Networks, Transformers & LLMs Basics",
              "intro": "Modern Generative AI (`GPT`, `Gemini`, `Claude`) runs on the `Transformer` architecture (2017, `Attention Is All You Need`), replacing slow sequential RNNs/LSTMs with parallel self-attention.",
              "bullets": [
                "Neural Net Core: Each neuron computes `y = activation(Sum(w_i * x_i) + b)`. Common activations: `ReLU` (`max(0, x)` — avoids vanishing gradient), `Sigmoid` (binary output), `Softmax` (multi-class probabilities summing to 1).",
                "Backpropagation: Trains weights using the calculus chain rule to compute gradients of the loss function, updated via `Gradient Descent` (`SGD`, `Adam`).",
                "Tokens & Embeddings: LLMs split text into subword `tokens` (roughly `~3/4` of an English word each) and map each token to a dense numeric vector (`embedding`) capturing semantic meaning.",
                "Self-Attention Mechanism: Lets every token weigh its relevance to ALL other tokens in the context window simultaneously (e.g., resolving what `it` refers to in a long sentence).",
                "Hallucination & RAG: LLMs predict next-token probabilities and can fabricate confident falsehoods (`hallucinations`). `RAG` (Retrieval-Augmented Generation) grounds answers in verified external documents before generating."
              ]
            },
            {
              "heading": "5. Big Data (5Vs, Hadoop vs Spark), Blockchain & IoT",
              "intro": "Large-scale distributed systems power modern fintech analytics, immutable interbank ledgers, and connected sensors.",
              "table": {
                "headers": [
                  "Dimension",
                  "Apache Hadoop (HDFS + MapReduce)",
                  "Apache Spark"
                ],
                "rows": [
                  [
                    "Processing Engine",
                    "Disk-based batch (`MapReduce` writes intermediate steps to disk)",
                    "`In-memory` (`RDD` / `DataFrame` — up to `100x` faster in RAM)"
                  ],
                  [
                    "Workload Style",
                    "Offline batch processing only",
                    "Batch + Real-time Streaming + MLlib + SQL + Graph"
                  ],
                  [
                    "Cost / Hardware",
                    "Cheap commodity HDD clusters",
                    "Needs more RAM (can fall back to disk if needed)"
                  ],
                  [
                    "Storage Layer",
                    "Native `HDFS` (default `128 MB` block, `3x` replication)",
                    "Compute engine only (reads HDFS, S3, Kafka, DBs)"
                  ]
                ]
              },
              "bullets": [
                "Big Data 5Vs: `Volume` (massive scale — TB/PB), `Velocity` (high ingestion speed), `Variety` (structured, semi-structured JSON/XML, unstructured video), `Veracity` (data quality/trust), `Value` (business insight).",
                "Blockchain Structure: An append-only, distributed, immutable ledger where each block stores transactions summarized in a `Merkle Tree` root hash, timestamp, nonce, and the `Previous Block's SHA-256 Hash` (hash chaining).",
                "PoW vs PoS Consensus: `Proof of Work (PoW)` (Bitcoin) requires miners to solve costly cryptographic puzzles — high energy use. `Proof of Stake (PoS)` (Ethereum post-Merge) selects validators proportional to staked coins — `>99%` lower energy.",
                "Smart Contracts: Self-executing code stored on-chain (`Solidity` on Ethereum) that automatically enforces contract terms when conditions are met without intermediaries.",
                "IoT Protocols - MQTT vs CoAP: `MQTT` uses lightweight `Publish/Subscribe` via a central broker over `TCP` (port `1883` / TLS `8883`, 3 QoS levels). `CoAP` is a REST-like (`GET/PUT/POST/DELETE`) protocol built for constrained devices over `UDP` (port `5683`)."
              ]
            }
          ],
          "exam_traps": [
            "Logistic Regression Trap: It is a `Classification` algorithm (predicts binary classes via Sigmoid), NOT a continuous Regression algorithm!",
            "Overfitting Signature: Very high `training` accuracy + low `test` accuracy = `Overfitting` (`High Variance`, Low Bias).",
            "Precision vs Recall: `Precision` denominator is predicted positives (`TP + FP`); `Recall` denominator is actual positives (`TP + FN`).",
            "Accuracy Paradox: On `95%` legitimate bank data, predicting `Legit` always gives `95%` accuracy yet `0%` fraud recall — rely on `F1 / PR-AUC` instead!",
            "Spark Storage Myth: `Apache Spark` is a compute engine, NOT a distributed file system (it commonly runs on top of `HDFS` or cloud object storage).",
            "MQTT vs CoAP Transport: `MQTT` runs over `TCP` (Pub/Sub with broker); `CoAP` runs over `UDP` (REST-like request/response)."
          ],
          "quick_recap": [
            "ML Split: `Supervised` (labeled: Class/Reg), `Unsupervised` (unlabeled: `K-Means, PCA`), `RL` (rewards/penalties).",
            "Bias-Variance: `Underfit` = High Bias; `Overfit` = High Variance (fix: more data, `L1/L2`, `Dropout`, Cross-Val).",
            "Fraud Example (TP=40, FN=10, FP=60, TN=890): Acc `93.00%`, Prec `40.00%`, Rec `80.00%`, Spec `93.68%`, F1 `53.33%`.",
            "F1 Formula: `2 * P * R / (P + R)` — harmonic mean penalizes imbalance strictly below arithmetic mean.",
            "Big Data 5Vs: `Volume, Velocity, Variety, Veracity, Value`; `Spark` = in-memory compute vs `MapReduce` = disk batch.",
            "Blockchain Core: Hash chaining (`prev_hash`) + `Merkle Tree` + Consensus (`PoW` vs `PoS`) + `Smart Contracts`.",
            "IoT Duo: `MQTT` = Pub/Sub over `TCP` (`1883`); `CoAP` = REST-like over `UDP` (`5683`)."
          ]
        }
      ]
    },
    {
      "subject_id": 8,
      "title_en": "Banking ICT, Payment Systems & BB Guidelines",
      "title_bn": "ব্যাংকিং আইসিটি, পেমেন্ট সিস্টেম ও বাংলাদেশ ব্যাংক গাইডলাইন",
      "short_label": "Banking ICT & BB",
      "chapters": [
        {
          "id": "bank_cbs_channels",
          "number": 1,
          "subject_id": 8,
          "read_minutes": 11,
          "priority": "Tier 1 — Must-Master (BB ICT & Viva Core)",
          "title_en": "Core Banking Systems (CBS), ATM/POS, EMV Cards & Digital Banking",
          "title_bn": "কোর ব্যাংকিং সিস্টেম (CBS), ATM/POS, EMV ও ডিজিটাল চ্যানেল",
          "summary": "Master centralized Core Banking System (CBS) architecture, self-service banking channels (ATM, CDM, CRM, POS, mobile/web apps), EMV chip cryptography vs magnetic stripe cloning, ISO 8583 financial messaging (MTI, Bitmap, Data Elements), 3D Secure and tokenization, and Bangladesh Bank e-KYC onboarding workflows.",
          "intuition": {
            "title": "Real-World Analogy: One Master Ledger, Many Service Counters",
            "text": "Imagine a bank before CBS: every branch kept its own separate paper ledger, so a customer who opened an account in Motijheel could not withdraw money in Sylhet. A Core Banking System (`CBS`) replaces those isolated branch books with one giant, real-time master ledger inside the central Data Center. Every branch teller desk, `ATM`, `CRM`, `POS` terminal, and mobile banking app is simply a smart counter connected to that single ledger through a secure translator called the Payment Switch (`ISO 8583`). When you swipe or tap an `EMV` chip card, the chip acts like a tiny locked calculator that signs each purchase with a one-time secret stamp (`ARQC`) — unlike an old magnetic stripe card, which just repeats the same static printed signature that any skimmer can photocopy."
          },
          "sections": [
            {
              "heading": "1. Centralized CBS Architecture & Major Platforms in Bangladesh",
              "intro": "A Core Banking System (`CBS`) is a centralized back-end platform that maintains customer accounts, deposits, loans, interest calculation, General Ledger (`GL`) postings, and real-time balance updates across all branches — enabling the classic motto of `Anywhere, Anytime Banking` (`CORE` = Centralized Online Real-time Exchange).",
              "code": "Centralized CBS Multi-Tier Architecture:\n\n  [ Delivery Channels ]\n   Branch Teller | ATM / CDM / CRM | POS | Internet & Mobile App | Agent\n         |              |             |              |\n         +--------------+------+------+--------------+\n                               |\n                               v   (TLS / VPN / HSM-Encrypted Links)\n  [ Middleware, API Gateway & Payment Switch ]\n   - Translates channel messages into ISO 8583 / REST APIs\n   - Routes ATM/POS card requests, verifies PIN via HSM\n   - Enforces rate limits, MFA, and fraud rules\n                               |\n                               v\n  [ Core Banking Engine (Application Servers) ]\n   - Customer Info File (CIF), Deposits, Loans, Trade Finance\n   - Interest/Fee Engine, End-of-Day (EOD) & Start-of-Day (SOD) Batch\n   - Maker-Checker workflow & RBAC enforcement\n                               |\n                               v\n  [ Centralized Database & General Ledger (GL) ]\n   - ACID-compliant primary RDBMS at DC (+ replicated DRS)\n   - Single source of truth for real-time balances & Double-Entry GL",
              "bullets": [
                "Real-Time ACID Updates: Every deposit or transfer updates the customer balance and `GL` inside an atomic database transaction — preventing double-spending across channels.",
                "EOD and BOD Processing: `EOD` (End-of-Day) calculates daily interest accrual, fees, standing instructions, and trial balances; `BOD` (Beginning-of-Day) opens the next business date.",
                "CIF vs Account: One `CIF` (Customer Information File) stores unique customer KYC identity once, linking multiple savings, FDR, loan, or card accounts underneath.",
                "Global CBS Used in BD: `Temenos T24` (Transact), `Oracle FLEXCUBE`, and `Infosys Finacle` are widely deployed across leading commercial and state-owned banks in Bangladesh.",
                "Local CBS Platforms: `Flora Bank`, `Ababil` (Islamic banking core by Millennium), and `BankUltimus` (Leads Corporation) are prominent locally developed CBS solutions used in BD."
              ]
            },
            {
              "heading": "2. Self-Service & Digital Delivery Channel Comparison",
              "intro": "Banks combine physical self-service terminals with online channels to cut branch queues and serve customers 24×7. Examiners love testing the exact functional difference between `ATM`, `CDM`, and `CRM` (Cash Recycler Machine).",
              "table": {
                "headers": [
                  "Channel",
                  "Primary Function",
                  "Cash Handling",
                  "Key Hardware / Protocol"
                ],
                "rows": [
                  [
                    "ATM (Automated Teller Machine)",
                    "Cash withdrawal, balance inquiry, mini-statement, PIN change",
                    "Dispenses only (separate cassette replenishment needed)",
                    "Card reader, EPP (Encrypted PIN Pad), HSM link, ISO 8583"
                  ],
                  [
                    "CDM (Cash Deposit Machine)",
                    "Instant cash deposit into own or third-party bank account",
                    "Accepts and validates notes only (cannot dispense)",
                    "Optical note validator, counterfeit check, deposit cassette"
                  ],
                  [
                    "CRM (Cash Recycler Machine)",
                    "Both cash withdrawal AND real-time cash deposit",
                    "Recycles deposited notes back for withdrawals (saves trips)",
                    "Bi-directional note sorter, recycler cassettes, ISO 8583"
                  ],
                  [
                    "POS (Point of Sale)",
                    "Merchant retail payment for goods and services",
                    "Cashless digital debit/credit settlement",
                    "EMV chip/NFC contactless reader, receipt printer, ISO 8583"
                  ],
                  [
                    "Internet & Mobile Banking",
                    "Fund transfer, bill pay, FDR/DPS, card controls, statements",
                    "Cashless (bank app / web browser portal)",
                    "HTTPS/TLS, REST API Gateway, OAuth/JWT, 2FA/OTP/Biometric"
                  ]
                ]
              }
            },
            {
              "heading": "3. EMV Chip vs Magnetic Stripe, 3D Secure & Tokenization",
              "intro": "Magnetic stripe cards store fixed account data in plain readable tracks — making them easy targets for `skimming` (copying card data with a hidden reader) and `cloning`. `EMV` (Europay, Mastercard, Visa) chip cards solved this by putting a tamper-resistant microprocessor inside the card.",
              "table": {
                "headers": [
                  "Feature",
                  "Magnetic Stripe Card",
                  "EMV Chip Card (Contact / Contactless)"
                ],
                "rows": [
                  [
                    "Data Stored",
                    "Static track data (PAN, expiry, service code)",
                    "Encrypted microprocessor with secret symmetric keys"
                  ],
                  [
                    "Per-Transaction Proof",
                    "None — identical data sent every single time",
                    "Dynamic ARQC cryptogram unique to each transaction"
                  ],
                  [
                    "Cloning / Skimming Risk",
                    "Very High — easily copied with cheap skimmers",
                    "Extremely Low — secret key never leaves the chip"
                  ],
                  [
                    "Offline Verification",
                    "Not securely possible",
                    "Supported via SDA, DDA, or CDA authentication"
                  ],
                  [
                    "Card-Not-Present (Online)",
                    "Vulnerable if PAN/CVV leaked",
                    "Needs 3D Secure (OTP/2FA) or Network Tokenization"
                  ]
                ]
              },
              "bullets": [
                "ARQC and ARPC Flow: Card chip generates `ARQC` (Authorization Request Cryptogram) using secret key + amount + counter; issuer bank verifies and returns `ARPC` (Authorization Response Cryptogram).",
                "3D Secure (3DS / 3DS2): Adds an issuer authentication step (e.g., `OTP`, app push, or biometric 2FA) for online Card-Not-Present (`CNP`) purchases across `Merchant`, `Acquirer`, and `Issuer` domains.",
                "Payment Tokenization: Replaces the real 16-digit `PAN` (Primary Account Number) with a surrogate `Token` stored in merchant systems or mobile wallets — making stolen tokens useless elsewhere.",
                "HSM (Hardware Security Module): Dedicated tamper-resistant cryptographic appliance that stores master keys and verifies card `PIN` blocks and `ARQC` cryptograms securely (never in plain software RAM)."
              ]
            },
            {
              "heading": "4. ISO 8583 Financial Transaction Messaging Standard",
              "intro": "`ISO 8583` is the universal binary/text message standard spoken between `ATM`/`POS` terminals, payment switches (like `NPSB`), card networks (Visa/Mastercard), and the bank's CBS. Every `ISO 8583` message has exactly three core parts: `MTI`, `Bitmap`, and `Data Elements`.",
              "code": "ISO 8583 Message Anatomy:\n\n  +---------+------------------+----------------------------------+\n  |   MTI   |      Bitmap      |       Data Elements (DE)         |\n  | 4 digits| 64 or 128 bits   | Variable fields indicated by 1s  |\n  +---------+------------------+----------------------------------+\n\n  MTI = d1 d2 d3 d4  (Example: 0 2 0 0)\n   d1 (Version)  : 0 = 1987, 1 = 1993, 2 = 2003\n   d2 (Class)    : 1 = Authorization, 2 = Financial, 4 = Reversal,\n                   8 = Network Management (echo/sign-on)\n   d3 (Function) : 0 = Request, 1 = Request Response,\n                   2 = Advice,  3 = Advice Response\n   d4 (Origin)   : 0 = Acquirer, 1 = Acquirer Repeat, 2 = Issuer",
              "table": {
                "headers": [
                  "Common MTI / DE",
                  "Meaning in Card / ATM Processing",
                  "Typical Example"
                ],
                "rows": [
                  [
                    "MTI 0100 / 0110",
                    "Authorization Request / Response (no immediate settlement)",
                    "Hotel/fuel card pre-authorization or balance hold"
                  ],
                  [
                    "MTI 0200 / 0210",
                    "Financial Transaction Request / Response (immediate debit)",
                    "ATM cash withdrawal or POS retail purchase"
                  ],
                  [
                    "MTI 0400 / 0420",
                    "Reversal Request / Advice (undo incomplete debit)",
                    "ATM timed out or failed to dispense cash"
                  ],
                  [
                    "MTI 0800 / 0810",
                    "Network Management Request / Response",
                    "Switch heartbeat echo test, key exchange, sign-on"
                  ],
                  [
                    "Bitmap (Primary / Secondary)",
                    "64-bit mask flags DE 1–64; if bit 1 = 1, 2nd bitmap flags DE 65–128",
                    "Compactly skips unused fields to save bandwidth"
                  ],
                  [
                    "Key Data Elements (DE)",
                    "DE 2 = PAN, DE 3 = Processing Code, DE 4 = Amount, DE 11 = STAN, DE 39 = Response Code",
                    "DE 39 = '00' means Approved; '51' Insufficient Funds"
                  ]
                ]
              }
            },
            {
              "heading": "5. Electronic KYC (e-KYC) & Digital Channel Security",
              "intro": "Issued in January 2020 (BFIU Circular No. 25), the Bangladesh Bank `e-KYC` Guideline revolutionized digital account onboarding by replacing thick paper forms with instant `NID`-based electronic identity verification.",
              "bullets": [
                "Simplified e-KYC: Used for low-risk accounts with transaction/balance caps; requires `NID` OCR capture, customer live photo/selfie match, and automated verification against the Election Commission (`EC`) NID server.",
                "Regular e-KYC: Used for full-featured bank accounts without simplified caps; collects full KYC profile, source of funds, nominee details, and stronger verification including biometric fingerprint or live face-liveness checks.",
                "Liveness Detection: AI anti-spoofing step (blink, head turn, 3D depth) ensures a real living person is in front of the camera — blocking printed photos or replayed videos.",
                "OCR & EC NID API: Optical Character Recognition extracts `NID` number and DOB from the card; the bank matches data and biometric hash directly with the `EC` database via secure API.",
                "Channel Security Controls: `MFA` (something you know + have + are), device binding, session timeout, `SIM`-swap alerts, encrypted API payloads, and real-time velocity/anomaly monitoring protect digital banking apps."
              ]
            }
          ],
          "exam_traps": [
            "CDM vs CRM Trap: A `CDM` only ACCEPTS cash deposits; only a `CRM` (Cash Recycler Machine) both accepts deposits AND re-dispenses those notes as withdrawals.",
            "EMV Does Not Stop Online Fraud: An `EMV` chip only prevents card cloning during card-present (`ATM`/`POS`) transactions; online (`CNP`) purchases still need `3D Secure` (`OTP`/2FA) or `tokenization`.",
            "MTI 0100 vs 0200 Trap: `0100` is an Authorization Request (reserves/holds funds), whereas `0200` is a Financial Transaction Request (actually posts debit/credit). `0400`/`0420` is Reversal, `0800` is Network Echo.",
            "Bitmap Bit 1 Rule: If Bit 1 of the Primary 64-bit `ISO 8583` Bitmap is `1`, a Secondary 64-bit Bitmap is present (extending fields to `DE 128`). Bit 1 does NOT hold card data!",
            "DE 39 Response Code: In `ISO 8583`, `DE 39 = 00` means Approved; `DE 11` is `STAN` (System Trace Audit Number) used to match requests with responses and reversals.",
            "Regular vs Simplified e-KYC: Simplified `e-KYC` is capped for low-risk accounts; full unrestricted bank accounts require Regular `e-KYC` with full CDD (Customer Due Diligence)."
          ],
          "quick_recap": [
            "CBS Core Goal: Centralized database + single `GL` enabling `Anywhere, Anytime Banking`; BD platforms include `T24`, `FLEXCUBE`, `Finacle`, `Flora Bank`, `Ababil`, and `BankUltimus`.",
            "EMV Defense: Replaces static magnetic stripe data with a dynamic per-transaction `ARQC` cryptogram verified via `HSM`.",
            "ISO 8583 Trio: Every message = 4-digit `MTI` + `64/128-bit Bitmap` + `Data Elements` (`DE 2` PAN, `DE 4` Amount, `DE 11` STAN, `DE 39` Response Code).",
            "Online Card Safety: `3D Secure` adds issuer 2FA for `CNP` transactions; `Tokenization` swaps real `PAN` for a harmless surrogate token.",
            "e-KYC (Jan 2020): BFIU/BB framework combining `NID OCR`, liveness/biometric selfie or fingerprint, and direct `EC NID` server matching (`Simplified` vs `Regular`)."
          ]
        },
        {
          "id": "bank_payment_systems",
          "number": 2,
          "subject_id": 8,
          "read_minutes": 12,
          "priority": "Tier 1 — Must-Master (BB ICT & Viva Core)",
          "title_en": "Bangladesh Bank Payment Systems: BEFTN, RTGS, NPSB, BACPS, Bangla QR & SWIFT",
          "title_bn": "বাংলাদেশ ব্যাংক পেমেন্ট সিস্টেম (BEFTN, RTGS, NPSB, BACPS, Bangla QR, SWIFT)",
          "summary": "Compare every national clearing and settlement rail operated or overseen by Bangladesh Bank — BACPS, BEFTN, BD-RTGS, NPSB, Bangla QR, Binimoy (IDTP), MFS, and SWIFT — alongside ecosystem architecture, SWIFT BIC/MT/ISO 20022 (MX) formats, and practical transaction-routing scenarios.",
          "intuition": {
            "title": "Real-World Analogy: Bangladesh's Financial Highway Network",
            "text": "Think of Bangladesh Bank as the national traffic control hub connecting every bank's money roads. Paper cheques travel along `BACPS` (scanned and cleared digitally without carrying physical trucks of paper). Monthly bulk salaries travel like a scheduled cargo train on `BEFTN` (batched, cheap, net-settled). Urgent multimillion-Taka treasury transfers take an armored expressway called `BD-RTGS` (one-by-one, instant, irreversible, gross settlement). Everyday card swipes, ATM cash, and 24×7 app transfers zip through `NPSB`, while small shopkeepers accept any bank or MFS app using one unified `Bangla QR` sticker. And when money crosses borders, banks send encrypted instructions over `SWIFT` — which is strictly the postal telegraph network, NOT the truck that carries the cash!"
          },
          "sections": [
            {
              "heading": "1. Bangladesh Bank Payment Ecosystem Architecture",
              "intro": "Notice how Bangladesh Bank sits at the clearing and settlement center: commercial banks maintain settlement accounts at the central bank so final net or gross positions are settled directly in central bank money (zero counterparty credit risk).",
              "code": "Bangladesh Bank Central Clearing & Settlement Ecosystem:\n\n   [Commercial Banks]   [Islamic & Specialized Banks]   [Govt / Customs]\n            |                         |                        |\n            +-------------------------+------------------------+\n                                      |\n                                      v\n        +===========================================================+\n        |        BANGLADESH BANK PAYMENT SYSTEMS DEPARTMENT         |\n        |                                                           |\n        |  1. BACH (Automated Clearing House)                       |\n        |     |-- BACPS  (MICR Cheque Imaging & Truncation)         |\n        |     |-- BEFTN  (Bulk Electronic Credit/Debit, Net)        |\n        |                                                           |\n        |  2. BD-RTGS    (Real-Time Gross, High-Value & Multi-Curr) |\n        |  3. NPSB       (National Switch: ATM / POS / IBFT 24x7)   |\n        |  4. Binimoy    (IDTP: Bank <-> MFS <-> PSP Interop)       |\n        |  5. Bangla QR  (Unified Interoperable Merchant QR Std)    |\n        +===========================================================+\n                         |                           |\n                         v                           v\n              [MFS: bKash/Nagad/Rocket/Upay]    [SWIFT Network]\n               (Wallet-based retail rails)      (Cross-border messaging;\n                                                 settled via Nostro/Vostro)"
            },
            {
              "heading": "2. Master Comparison Table: All Payment Rails in Bangladesh",
              "intro": "Memorize launch years, settlement style (`Net` vs `Gross`), transaction type, and minimum thresholds — these exact columns generate the highest number of BB AD (ICT) MCQs and viva questions.",
              "table": {
                "headers": [
                  "System / Rail",
                  "Launch & Parent",
                  "Settlement Mode",
                  "Key Use Case & Standard Rules"
                ],
                "rows": [
                  [
                    "BACPS",
                    "Oct 2010 (under BACH)",
                    "Deferred Net Settlement (batch sessions)",
                    "Paper MICR cheque, pay order & demand draft via CIT (Cheque Imaging & Truncation); Regular & High-Value sessions"
                  ],
                  [
                    "BEFTN",
                    "Feb 2011 (under BACH)",
                    "Deferred Net Settlement (batch credits/debits)",
                    "Bulk salary, pension, dividends, utility auto-debit; paperless, low/no fee, not instant (session-based)"
                  ],
                  [
                    "BD-RTGS",
                    "Oct 2015 (BB direct)",
                    "Real-Time Gross Settlement (1-by-1, irrevocable)",
                    "Urgent high-value transfers; min BDT 1,00,000 (1 lakh) for normal BDT customer txn; govt/tax & FCY exempt"
                  ],
                  [
                    "NPSB",
                    "Dec 2012 (BB switch)",
                    "Real-time switch authorization; periodic net settlement",
                    "Interbank ATM, POS, and 24x7 IBFT (Internet Banking Fund Transfer) across member banks"
                  ],
                  [
                    "Bangla QR",
                    "Jan 2023 (interoperable launch)",
                    "Uses underlying bank/MFS/card rails",
                    "EMVCo-based unified national merchant QR; customer scans once from any member bank or MFS app"
                  ],
                  [
                    "Binimoy (IDTP)",
                    "Nov 2022 (Govt / BB)",
                    "Real-time interoperable digital platform",
                    "Connects Bank <-> MFS <-> PSP using virtual IDs (alias-based Direct Pay / Request to Pay)"
                  ],
                  [
                    "MFS (bKash, Nagad, Rocket, Upay)",
                    "2011 onward (BB licensed)",
                    "Real-time wallet ledger; trust-cum-settlement bank A/C",
                    "Branchless mobile wallets: cash-in/out via agents, P2P, merchant pay, utility & remittance disbursement"
                  ],
                  [
                    "SWIFT",
                    "1973 global (Belgian co-op)",
                    "Messaging ONLY (NO fund settlement!)",
                    "Encrypted cross-border payment & LC instructions; actual cash settles via Nostro/Vostro correspondent accounts"
                  ]
                ]
              }
            },
            {
              "heading": "3. Key Operational Concepts: CIT, Gross vs Net & Nostro/Vostro",
              "intro": "Examiners routinely ask you to explain the mechanism behind each payment rail in 2–3 crisp sentences during written and viva tests.",
              "bullets": [
                "BACH Twin Pillars: `BACH` (Bangladesh Automated Clearing House) houses TWO systems: `BACPS` (cheques) and `BEFTN` (electronic batch EFT) — never confuse BACH as only cheques!",
                "MICR & CIT in BACPS: `MICR` (Magnetic Ink Character Recognition) encodes cheque number, routing number, and account info; `CIT` sends front/rear digital images electronically instead of physical paper.",
                "DNS vs RTGS: `DNS` (Deferred Net Settlement) offsets mutual bank debts at session end to save liquidity; `RTGS` settles each transaction individually and irrevocably immediately (eliminating settlement risk).",
                "Multi-Currency BD-RTGS: Beyond `BDT`, `BD-RTGS` also supports domestic foreign currency clearing (such as `USD`, `EUR`, `GBP`, `JPY`, `CAD`, `CNY`).",
                "Nostro vs Vostro (Cross-Border): `Nostro` = \"our money held at your bank\" (e.g., Sonali Bank's USD account at a US bank); `Vostro` = \"your money held at our bank\" (same account from the foreign bank's view).",
                "SWIFT Messaging Role: `SWIFT` (Society for Worldwide Interbank Financial Telecommunication) never moves physical cash or holds accounts — it only carries standardized authenticated financial messages."
              ]
            },
            {
              "heading": "4. SWIFT BIC Format & Legacy MT vs ISO 20022 (MX)",
              "intro": "Every bank connected to `SWIFT` has a unique `BIC` (Business Identifier Code, also called SWIFT Code) of either `8` characters (head office) or `11` characters (specific branch). Global banks are also migrating from rigid `MT` text messages to rich XML-based `ISO 20022` (`MX`) messages.",
              "code": "SWIFT BIC Structure Example: BBHOBDDHXXX (11 characters)\n\n  [ B B H O ] [ B D ] [ D H ] [ X X X ]\n    4 chars   2 chars 2 chars  3 chars\n    Bank Code Country Location Branch Code (optional)\n\n  - BBHO : Institution / Bank Code (Bangladesh Bank Head Office)\n  - BD   : Country Code (ISO 3166-1 alpha-2 = Bangladesh)\n  - DH   : Location Code (Dhaka)\n  - XXX  : Branch Code ('XXX' = Primary / Head Office;\n           omitting branch code gives the 8-char BIC8: BBHOBDDH)",
              "table": {
                "headers": [
                  "Message Feature",
                  "Legacy SWIFT MT (FIN)",
                  "ISO 20022 MX (CBPR+)"
                ],
                "rows": [
                  [
                    "Data Format",
                    "Fixed, unstructured plain-text tags (:20:, :59:)",
                    "Structured, self-describing XML schema"
                  ],
                  [
                    "Single Customer Transfer",
                    "MT103",
                    "pacs.008 (FI to FI Customer Credit Transfer)"
                  ],
                  [
                    "Bank-to-Bank Transfer",
                    "MT202 / MT202 COV",
                    "pacs.009 (FI Credit Transfer)"
                  ],
                  [
                    "Data Richness & AML",
                    "Truncated names/addresses; high false-positive alerts",
                    "Rich structured address, purpose & LEI codes; better AML/STP"
                  ],
                  [
                    "Global Interop",
                    "Legacy financial text standard (phasing out for CBPR+)",
                    "Modern global standard unifying RTGS & cross-border rails"
                  ]
                ]
              }
            },
            {
              "heading": "5. Worked Scenario Guide: Which Payment Rail Should You Pick?",
              "intro": "Applied BB AD (ICT) questions often give you a real banking transaction and ask you to pick the single best rail and justify why.",
              "table": {
                "headers": [
                  "Banking Scenario",
                  "Best Payment Rail",
                  "Reason / Exam Justification"
                ],
                "rows": [
                  [
                    "Urgent BDT 5 crore interbank treasury transfer",
                    "BD-RTGS",
                    "Exceeds BDT 1 lakh minimum; needs instant irrevocable gross settlement"
                  ],
                  [
                    "Company paying monthly salaries to 2,000 staff across banks",
                    "BEFTN",
                    "Low-cost bulk batch electronic credit; instant real-time not required"
                  ],
                  [
                    "Customer deposits a BDT 50,000 paper cheque from another bank",
                    "BACPS (BACH)",
                    "Paper instrument cleared digitally via MICR + CIT imaging"
                  ],
                  [
                    "Customer pays BDT 4,500 at 11:30 PM via bank app to another bank",
                    "NPSB (IBFT)",
                    "24x7 real-time interbank retail transfer below RTGS minimum"
                  ],
                  [
                    "Tea shop accepts payment from any bank or MFS mobile app",
                    "Bangla QR",
                    "Single unified interoperable merchant QR eliminates multiple stickers"
                  ],
                  [
                    "Paying USD 100,000 to settle an overseas export/import LC",
                    "SWIFT (MT103 / pacs.008 / MT700)",
                    "Standard authenticated cross-border message + Nostro/Vostro settlement"
                  ],
                  [
                    "Paying BDT 12,000 customs duty / govt tax via RTGS",
                    "BD-RTGS (Exempt)",
                    "Govt/tax/customs payments have NO BDT 1 lakh minimum floor"
                  ]
                ]
              }
            }
          ],
          "exam_traps": [
            "SWIFT Does Not Settle Money: `SWIFT` is strictly a secure messaging network (`MT`/`MX`), NOT a clearinghouse or cash transfer rail. Actual funds settle through `Nostro`/`Vostro` correspondent accounts.",
            "RTGS Minimum Threshold Trap: Standard customer `BDT` transfers via `BD-RTGS` require at least `BDT 1,00,000` (1 lakh), but government/tax/customs payments and foreign currency transfers are exempt from this floor.",
            "BACH Equals BACPS Plus BEFTN: `BACH` is NOT just cheque clearing — it is the umbrella platform containing both `BACPS` (cheques) and `BEFTN` (bulk electronic credits/debits).",
            "BEFTN vs NPSB Speed Trap: `BEFTN` is session-based deferred net batch processing (cheaper, great for payroll), NOT 24×7 instant like `NPSB` IBFT.",
            "BIC Length Trap: A valid `SWIFT BIC` is ALWAYS `8` or `11` characters (`4 Bank + 2 Country + 2 Location [+ 3 Branch]`) — never 9 or 10 characters!",
            "MT103 vs pacs.008 Mapping: Under `ISO 20022`, `pacs.008` replaces `MT103` (customer credit transfer), while `pacs.009` replaces `MT202` (bank-to-bank transfer). `MT700` is for issuing a Letter of Credit (`LC`)."
          ],
          "quick_recap": [
            "Key Launch Years: `BACPS` Oct 2010, `BEFTN` Feb 2011, `NPSB` Dec 2012, `BD-RTGS` Oct 2015, `Binimoy` Nov 2022, `Bangla QR` Jan 2023.",
            "Gross vs Net: `BD-RTGS` settles 1-by-1 immediately & irrevocably (`>= BDT 1 lakh` normal txn); `BACPS` & `BEFTN` use Deferred Net Settlement (`DNS`).",
            "BACH Structure: Houses `BACPS` (`MICR` + `CIT` cheque imaging) and `BEFTN` (paperless batch salaries/dividends/debits).",
            "SWIFT Anatomy: `BBBB CC LL [bbb]` (`8` or `11` chars, e.g., `BBHOBDDHXXX`); messaging only, settled via `Nostro`/`Vostro` accounts.",
            "ISO 20022 Migration: Moves cross-border & RTGS messaging from rigid text `MT` (`MT103`/`MT202`) to structured XML `MX` (`pacs.008`/`pacs.009`)."
          ]
        },
        {
          "id": "bank_bb_ict_guideline",
          "number": 3,
          "subject_id": 8,
          "read_minutes": 11,
          "priority": "Tier 1 — Must-Master (BB ICT & Viva Core)",
          "title_en": "Bangladesh Bank ICT Security Guideline (v4.0), PCI-DSS, ISO 27001 & IS Audit",
          "title_bn": "বাংলাদেশ ব্যাংক ICT সিকিউরিটি গাইডলাইন (v4.0), PCI-DSS ও ISO 27001",
          "summary": "Understand Bangladesh Bank Guideline on ICT Security v4.0 (May 2023) governance hierarchy, mandatory controls (SOC/SIEM, VAPT, Maker-Checker, PAM, DLP), global compliance standards (PCI-DSS, ISO/IEC 27001, SWIFT CSP, COBIT, NIST CSF), and Information Systems (IS) Audit fundamentals.",
          "intuition": {
            "title": "Real-World Analogy: Why the Referee Never Plays on the Same Team",
            "text": "Imagine letting the branch manager who approves loans also audit his own vault — mistakes and fraud would stay hidden forever! That single principle explains almost every rule inside Bangladesh Bank's `ICT Security Guideline v4.0`. The `CIO` (IT Operations) builds and runs the bank's systems (playing offense), while the independent `CISO` (Information Security) monitors, challenges, and polices them (acting as the referee) — reporting directly to risk governance rather than to the `CIO`. Inside daily banking, `Maker-Checker` forces two pairs of eyes on every critical action, `SIEM`/`SOC` acts like a 24×7 CCTV control room for digital logs, and `IS Audit` independently verifies that every lock, log, and backup actually works."
          },
          "sections": [
            {
              "heading": "1. BB ICT Security Guideline v4.0 (May 2023) Governance Hierarchy",
              "intro": "Published in `May 2023` (following earlier versions in 2005, 2010, and 2015), `Guideline on ICT Security for Banks and NBFIs, Version 4.0` sets the mandatory baseline for cyber resilience, governance, risk management, digital banking, cloud, and outsourcing across Bangladesh's financial sector.",
              "code": "BB ICT Security Guideline v4.0 Governance & Independence Model:\n\n                 [ Board of Directors ]\n                           |\n                           v\n       [ Board Risk Management Committee (BRMC) ]\n         - Ultimate oversight of ICT & cyber risk\n                           |\n            +--------------+--------------+\n            |                             |\n            v                             v\n  [ IT Steering Committee ]     [ IT Security Committee ]\n   - Aligns IT with business     - Approves security policies\n   - Approves IT budget/projects - Tracks VAPT, SOC & incidents\n            |                             |\n            v                             v\n  [ CIO / Head of IT ]          [ Independent CISO ]\n   - Builds & runs CBS/Infra     - Security monitoring, SOC, GRC\n   - Operations & Availability   - Reports separately from CIO!\n            |                             |\n   (Delivery & Ops Team)         (NO admin control over prod ops)",
              "bullets": [
                "Independent CISO Rule: The `CISO` (Chief Information Security Officer) must NOT report to the `CIO`/Head of IT Operations — separation prevents conflict of interest between uptime pressure and security controls.",
                "Board-Level Accountability: The Board of Directors (via `BRMC`) bears ultimate accountability for approving ICT security policies, risk appetite, and cyber resilience funding.",
                "What v4.0 Expanded: Compared to v3.0 (2015), `v4.0` (May 2023) adds stronger mandates for `SOC`/`SIEM`, `VAPT`, `API`/mobile app security, `CIRT`, threat intelligence, cloud governance, and emerging tech risk.",
                "Broad Applicability: Covers scheduled banks, NBFIs, `MFS` providers, `PSPs` (Payment Service Providers), and `PSOs` (Payment System Operators) regulated by Bangladesh Bank."
              ]
            },
            {
              "heading": "2. Mandatory Technical & Operational Controls (v4.0)",
              "intro": "Memorize what each acronym does and whether it is a `Preventive`, `Detective`, or `Corrective` control — a favorite written-exam matrix.",
              "table": {
                "headers": [
                  "Control / Acronym",
                  "Core Function in a Bank",
                  "Control Type"
                ],
                "rows": [
                  [
                    "SOC & SIEM (24x7)",
                    "Security Operations Center aggregates CBS, firewall, AD & SWIFT logs in SIEM for real-time correlation & alerting",
                    "Detective / Responsive"
                  ],
                  [
                    "VAPT & Source Code Review",
                    "Vulnerability Assessment scans known flaws; Penetration Testing simulates real attacks; SAST/DAST checks app code before go-live",
                    "Detective / Preventive"
                  ],
                  [
                    "Maker-Checker (Dual Control)",
                    "Four-Eyes Principle: one user initiates a transaction/config (Maker), a different authorized user approves it (Checker)",
                    "Preventive"
                  ],
                  [
                    "PAM (Privileged Access Mgmt)",
                    "Vaults admin/root credentials, grants just-in-time access, and records full screen/keystroke sessions",
                    "Preventive + Detective"
                  ],
                  [
                    "DLP (Data Loss Prevention)",
                    "Detects and blocks unauthorized export of sensitive customer PII, NID, or card data via email/USB/web",
                    "Preventive + Detective"
                  ],
                  [
                    "EDR / XDR & Patch Mgmt",
                    "Monitors endpoints for ransomware/anomalies; systematic OS/DB/middleware patching closes known CVEs",
                    "Preventive + Detective"
                  ],
                  [
                    "Immutable Backups (3-2-1)",
                    "Offline/air-gapped WORM backups prevent ransomware from encrypting recovery copies",
                    "Corrective"
                  ],
                  [
                    "CIRT & Threat Intel",
                    "Computer Incident Response Team leads containment, eradication, forensics, and regulatory breach reporting",
                    "Corrective / Responsive"
                  ]
                ]
              }
            },
            {
              "heading": "3. Global Security & Governance Standards Comparison",
              "intro": "Bangladesh Bank aligns local banking regulation with international standards. Know the exact scope of each framework in one glance.",
              "table": {
                "headers": [
                  "Standard / Framework",
                  "Primary Scope & Purpose",
                  "Must-Know Exam Rule"
                ],
                "rows": [
                  [
                    "PCI-DSS",
                    "Payment Card Industry Data Security Standard for entities storing, processing, or transmitting cardholder data",
                    "NEVER store Sensitive Auth Data (SAD): CVV/CVC, PIN block, or full magnetic stripe track data after authorization!"
                  ],
                  [
                    "ISO/IEC 27001",
                    "International standard for building and certifying an ISMS (Information Security Management System)",
                    "Built on PDCA cycle (Plan-Do-Check-Act); risk-based Annex A controls"
                  ],
                  [
                    "SWIFT CSP",
                    "Customer Security Programme launched post-2016 Bangladesh Bank cyber heist to harden local SWIFT endpoints",
                    "Mandatory annual self-attestation covering network isolation, MFA, PAM & anomaly monitoring"
                  ],
                  [
                    "COBIT",
                    "ISACA framework for enterprise IT governance, risk, and business-IT alignment",
                    "Bridges executive goals with IT controls & maturity measurement"
                  ],
                  [
                    "NIST CSF",
                    "Cybersecurity Framework organizing defenses into lifecycle functions",
                    "Core functions: Identify, Protect, Detect, Respond, Recover (plus Govern in CSF 2.0)"
                  ]
                ]
              }
            },
            {
              "heading": "4. Information Systems (IS) Audit Fundamentals",
              "intro": "An `IS Audit` independently evaluates whether a bank's IT systems protect assets, maintain data integrity, achieve business goals efficiently, and comply with Bangladesh Bank directives.",
              "bullets": [
                "Three Layers of Assurance: `Internal Audit` (bank's own 3rd line of defense), `External Audit` (independent certified auditors, e.g., CISA firms), and `BB Inspection` (Bangladesh Bank regulatory supervision).",
                "Preventive Controls: Stop incidents before they happen — e.g., firewalls, encryption, `MFA`, `RBAC`, `Maker-Checker`, `SoD` (Segregation of Duties).",
                "Detective Controls: Catch incidents that slip through — e.g., `IDS`, `SIEM` alerts, audit log review, reconciliation reports, CCTV.",
                "Corrective Controls: Restore normal operations after an incident — e.g., `immutable backups`, disaster recovery failover, patch rollback, `CIRT` eradication.",
                "Immutable Audit Trails: Logs must record `Who`, `What`, `When`, `Where`, and `Before/After` values in tamper-evident append-only storage so even a `DBA` cannot erase their own tracks.",
                "Segregation of Duties (SoD): Separates conflicting roles (e.g., Developer vs Production Deployer, Maker vs Checker, `CIO` vs `CISO`) to stop single-person fraud."
              ]
            }
          ],
          "exam_traps": [
            "CISO Reporting Trap: Under BB ICT Security Guideline `v4.0`, the `CISO` must remain INDEPENDENT of the `CIO`/IT Operations — having the CISO report under the CIO creates a classic conflict of interest.",
            "PCI-DSS CVV Rule: You may store a masked or encrypted `PAN` when strictly required, but `PCI-DSS` strictly FORBIDS storing `SAD` (`CVV`/`CVC`, `PIN` block, full track data) AFTER authorization — even if encrypted!",
            "VA vs PT Trap: `VA` (Vulnerability Assessment) discovers and ranks known weaknesses (broad scan); `PT` (Penetration Testing) actively attempts to exploit them (deep simulated attack).",
            "SWIFT CSP Origin: `SWIFT CSP` (Customer Security Programme) was launched directly in response to the `2016 Bangladesh Bank` cyber heist to secure banks' local SWIFT environments (not the core SWIFT network).",
            "ISO 27001 vs COBIT vs PCI-DSS: `ISO 27001` certifies an `ISMS` (uses `PDCA`), `COBIT` governs overall enterprise IT-business alignment, and `PCI-DSS` specifically protects payment cardholder data.",
            "Control Classification Trap: An `IDS` and `SIEM` are `Detective` controls (they alert, do not stop), while an `IPS`, firewall, and `Maker-Checker` are `Preventive` controls."
          ],
          "quick_recap": [
            "BB ICT Guideline v4.0 (May 2023): Board/`BRMC` -> IT Steering & IT Security Committees -> separate `CIO` and independent `CISO`.",
            "Must-Know Controls: 24×7 `SOC`/`SIEM`, `VAPT` + code review, `Maker-Checker`, `PAM`, `DLP`, `EDR`, `CIRT`, and immutable `3-2-1` backups.",
            "PCI-DSS Golden Rule: Never store `SAD` (`CVV`, `PIN`, full track data) post-authorization, even encrypted.",
            "Core Standards: `ISO 27001` (`ISMS`/`PDCA`), `SWIFT CSP` (post-2016 heist), `COBIT` (IT governance), `NIST CSF` (Identify-Protect-Detect-Respond-Recover).",
            "IS Audit Trio: Internal Audit, External Audit, and BB Inspection checking `Preventive`, `Detective`, and `Corrective` controls + `SoD` + immutable audit trails."
          ]
        },
        {
          "id": "bank_dc_dr_bcp",
          "number": 4,
          "subject_id": 8,
          "read_minutes": 10,
          "priority": "High Importance (Written & Viva Favorite)",
          "title_en": "Data Center (DC/DRS), Business Continuity (BCP), RPO/RTO & FinTech",
          "title_bn": "ডেটা সেন্টার (DC/DRS), বিজনেস কন্টিনিউটি (BCP), RPO/RTO ও FinTech",
          "summary": "Master banking resilience architecture — Primary DC, Near-DR and Far-DR geographic separation, Hot/Warm/Cold sites, RPO vs RTO vs WRT/MTD timelines, MTBF/MTTR availability math, synchronous vs asynchronous replication, BCP/DRP lifecycle, Bangladesh Bank Cloud Computing Guideline (2023), Open Banking APIs, and Digital Banks.",
          "intuition": {
            "title": "Real-World Analogy: The Backup Branch Across the River",
            "text": "If a flood, earthquake, or fire hits a bank's main Data Center (`DC`) in Dhaka, customers cannot stop withdrawing cash or clearing salaries for days. So banks build a Disaster Recovery Site (`DRS`) in a different hazard zone (like Chattogram or Bogura) on separate power grids and fiber routes. When trouble strikes, two clocks define survival: `RPO` looks BACKWARD in time (\"How many minutes of recent ledger entries can we afford to lose?\"), while `RTO` looks FORWARD in time (\"How fast must ATMs and CBS come back online?\"). Zero-data-loss banking demands synchronous replication (writing to both DC and Near-DR together), while long-distance protection uses asynchronous replication to avoid slowing down every teller click."
          },
          "sections": [
            {
              "heading": "1. Primary DC, Near-DR, Far-DR & Geographic Separation",
              "intro": "A single physical building can never guarantee bank uptime. Bangladesh Bank mandates multi-site resilience using distinct hazard zones, independent power substations, and diverse telecom/ISP fiber paths.",
              "bullets": [
                "Primary Data Center (DC): Hosts live production `CBS`, payment switches, `HSMs`, and databases with redundant power (`UPS` + generators), precision cooling, and fire suppression (e.g., `FM-200`/Novec gas — NOT water!).",
                "Near-DR (Local/Metro DRS): Placed tens of kilometers away in the same metro region; short fiber latency allows `synchronous replication` (`RPO ≈ 0`) against single-building failures.",
                "Far-DR (Remote DRS): Placed hundreds of kilometers away in a separate seismic and flood zone (e.g., Dhaka DC with Far-DR outside Dhaka division) to survive regional disasters using `asynchronous replication`.",
                "Dual Utility Redundancy: Independent power feeders, backup diesel generators, and physically separate `ISP`/fiber routes prevent one severed road cable or substation trip from taking down both `DC` and `DRS`.",
                "Uptime Tier Basics: Tier I (`99.671%`) to Tier IV (`99.995%`, fault-tolerant with `2N+1` fully redundant active paths and zero single point of failure)."
              ]
            },
            {
              "heading": "2. Hot Site vs Warm Site vs Cold Site Comparison",
              "intro": "Banks choose recovery site tiers based on system criticality (`CBS` and `RTGS` demand Hot Sites; low-priority archives can tolerate Cold Sites).",
              "table": {
                "headers": [
                  "Recovery Site",
                  "Hardware & Power",
                  "Data Sync Status",
                  "Typical RTO",
                  "Cost & Best Banking Use"
                ],
                "rows": [
                  [
                    "Hot Site",
                    "Fully powered, running mirror of production DC",
                    "Real-time / near real-time replication",
                    "Seconds to minutes",
                    "Highest cost; mission-critical CBS, ATM switch, RTGS"
                  ],
                  [
                    "Warm Site",
                    "Racks, power & network ready; servers partially staged",
                    "Periodic backups (hourly/daily restore needed)",
                    "Hours to ~1 day",
                    "Moderate cost; internal MIS, HR, non-urgent reporting"
                  ],
                  [
                    "Cold Site",
                    "Empty room with power/cooling shell only",
                    "No live data; hardware & tapes shipped after event",
                    "Days to weeks",
                    "Lowest cost; archival systems & non-critical back-office"
                  ]
                ]
              }
            },
            {
              "heading": "3. RPO vs RTO vs WRT/MTD Timeline & Availability Math",
              "intro": "The single most tested diagram in banking IT exams separates `RPO` (backward-looking data loss) from `RTO` (forward-looking system downtime). Master the timeline and the `MTBF`/`MTTR` formula below.",
              "code": "Disaster Recovery Timeline (Memorize Direction!):\n\n  Last Good Backup        DISASTER!        Systems Back     User Verification\n   / Sync Point           (t = 0)             Online         & Full Work\n        |                    |                  |                 |\n        +--------------------+------------------+-----------------+\n        | <---   RPO   --->  | <---  RTO  --->  | <---  WRT  ---> |\n        |  Max Tolerable     |  Max Tolerable   | Work Recovery   |\n        |    Data Loss       |    Downtime      | Time (testing,  |\n        |  (looks BACKWARD)  | (looks FORWARD)  | re-syncing)     |\n        +--------------------+------------------+-----------------+\n                             | <---------  MTD / MAO  ----------> |\n                              MTD = RTO + WRT (Max Tolerable Downtime)\n\n  High-Availability Formulas:\n    Availability  = MTBF / (MTBF + MTTR)\n    MTBF          = Mean Time Between Failures (uptime before crash)\n    MTTR          = Mean Time To Repair (downtime to restore)\n\n  Worked Numerical:\n    Suppose a banking switch has MTBF = 499 hours and MTTR = 1 hour.\n    Availability = 499 / (499 + 1) = 499 / 500 = 0.998 = 99.8%\n    (Expected annual downtime = 0.002 x 8,760 hrs = 17.52 hours/year)",
              "table": {
                "headers": [
                  "Availability SLA",
                  "Nickname",
                  "Max Downtime / Year",
                  "Banking Context"
                ],
                "rows": [
                  [
                    "99.9%",
                    "Three Nines",
                    "525.6 min (~8.76 hrs)",
                    "Internal portal / reporting server"
                  ],
                  [
                    "99.95%",
                    "Three-and-a-half Nines",
                    "262.8 min (~4.38 hrs)",
                    "Branch support systems"
                  ],
                  [
                    "99.99%",
                    "Four Nines",
                    "52.56 min",
                    "Enterprise CBS & digital banking target"
                  ],
                  [
                    "99.999%",
                    "Five Nines",
                    "5.26 min (5.256 min)",
                    "Critical payment switch / Tier IV core"
                  ]
                ]
              }
            },
            {
              "heading": "4. Replication & High-Availability Failover Modes",
              "intro": "How data travels from `DC` to `DRS` dictates whether your `RPO` is zero or a few minutes — and how fast live traffic shifts during an outage.",
              "table": {
                "headers": [
                  "Mechanism",
                  "How It Works",
                  "RPO & Latency Trade-Off"
                ],
                "rows": [
                  [
                    "Synchronous Replication",
                    "Write commits ONLY after BOTH Primary DC and DR confirm receipt",
                    "RPO approx 0; higher write latency, distance-limited (Near-DR)"
                  ],
                  [
                    "Asynchronous Replication",
                    "Primary DC commits immediately; DR receives updates slightly later",
                    "RPO > 0 (secs to mins); low latency, works at long distance (Far-DR)"
                  ],
                  [
                    "Active-Active Clustering",
                    "Both DC and DR process live production traffic simultaneously (load-balanced)",
                    "Near-zero RTO; highest cost and conflict-resolution complexity"
                  ],
                  [
                    "Active-Passive Failover",
                    "Primary DC serves all live traffic; DR stays standby until failover triggers",
                    "Low-to-moderate RTO; simpler operations, standard banking DR setup"
                  ]
                ]
              }
            },
            {
              "heading": "5. BCP/DRP Drills, BB Cloud Guideline (2023) & FinTech",
              "intro": "Modern banking ICT goes beyond owning backup servers — Bangladesh Bank mandates tested recovery plans, controlled cloud adoption, and next-gen digital banking frameworks.",
              "bullets": [
                "BCP vs DRP Scope: `BCP` (Business Continuity Plan) keeps the whole bank functioning (staff, call centers, alternate branches); `DRP` (Disaster Recovery Plan) specifically restores IT infrastructure and apps.",
                "BIA & Periodic DR Drills: `BIA` (Business Impact Analysis) identifies critical processes and sets `RPO`/`RTO`; banks must run scheduled failover/failback DR drills (live run from `DRS`) rather than paper-only checks.",
                "BB Cloud Guideline (Mar 2023): Issued via `BRPD Circular No. 05 (16 March 2023)` — governs data classification, data residency/sovereignty, right-to-audit, encryption, SLA, and exit strategy (avoiding vendor lock-in).",
                "Open Banking APIs: Secure standardized `REST`/`OAuth 2.0` APIs allow licensed third-party FinTech apps to integrate account data or payment initiation with explicit customer consent.",
                "Digital Bank Fundamentals: Branchless, app-first banks licensed separately by central banks; deliver onboarding (`e-KYC`), lending, savings, and payments digitally with lower overhead and AI-assisted credit scoring.",
                "Blockchain / DLT Use Cases: Offers immutable distributed ledgers explored for trade finance (`LC` document fraud reduction), cross-border settlement, and tamper-evident audit logs."
              ]
            }
          ],
          "exam_traps": [
            "RPO vs RTO Direction Trap: `RPO` measures max tolerable DATA LOSS (looks backward before the crash), while `RTO` measures max tolerable DOWNTIME (looks forward after the crash). `MTD = RTO + WRT`.",
            "Synchronous vs Far-DR Trap: `Synchronous` replication guarantees `RPO ≈ 0` but cannot run smoothly across huge distances due to fiber round-trip latency — use `Asynchronous` replication for Far-DR.",
            "Five Nines Downtime Trap: `99.999%` availability allows only `5.26 minutes` (`5.256 min`) of downtime per YEAR — NOT 5.26 hours!",
            "BCP vs DRP Trap: `DRP` is strictly the IT/tech subset inside the broader `BCP` (which covers people, branches, communication, and business processes).",
            "Hot vs Warm vs Cold Trap: Only a `Hot Site` runs live hardware with real-time replicated data; a `Warm Site` needs backup restoration, and a `Cold Site` lacks servers/live data.",
            "Water Sprinkler Trap: Bank server rooms use clean-agent gas suppression (like `FM-200`/Novec 1230), NOT water sprinklers that destroy electrical racks."
          ],
          "quick_recap": [
            "Site Separation: Primary `DC`, `Near-DR` (synchronous, low latency), and `Far-DR` (asynchronous, separate seismic/flood zone, independent power & ISP).",
            "Site Tiers: `Hot` (live mirror, mins RTO) > `Warm` (staged racks + restore, hours) > `Cold` (empty room shell, days/weeks).",
            "Core Math: `Availability = MTBF / (MTBF + MTTR)`; `99.9%` = `525.6 min/yr`, `99.99%` = `52.56 min/yr`, `99.999%` = `5.26 min/yr`.",
            "DR Timeline: `RPO` (backward data loss) | Crash | `RTO` (forward downtime) + `WRT` = `MTD`.",
            "Modern Rules: `BCP/DRP` verified by periodic failover/failback drills; `BB Cloud Guideline` (`Mar 2023`, BRPD 05) stresses data residency, auditability & exit plans; `Open Banking` uses consent-based APIs; `Digital Banks` are branchless app-first."
          ]
        }
      ]
    }
  ],
  "roadmap": [
    {
      "subject_id": 1,
      "title": "Programming & OOP",
      "status": "available",
      "chapters": 5
    },
    {
      "subject_id": 2,
      "title": "Data Structures & Algorithms",
      "status": "available",
      "chapters": 5
    },
    {
      "subject_id": 3,
      "title": "Database Management Systems",
      "status": "available",
      "chapters": 5
    },
    {
      "subject_id": 4,
      "title": "Computer Networks & Cyber Security",
      "status": "available",
      "chapters": 6
    },
    {
      "subject_id": 5,
      "title": "Operating Systems & Linux",
      "status": "available",
      "chapters": 5
    },
    {
      "subject_id": 6,
      "title": "Digital Logic & Architecture",
      "status": "available",
      "chapters": 5
    },
    {
      "subject_id": 7,
      "title": "Software Engineering & Web",
      "status": "available",
      "chapters": 5
    },
    {
      "subject_id": 8,
      "title": "Banking ICT & BB Guidelines",
      "status": "available",
      "chapters": 4
    },
    {
      "subject_id": 9,
      "title": "Mathematics & Analytical Ability",
      "status": "coming_soon"
    },
    {
      "subject_id": 10,
      "title": "English & Bangla Language",
      "status": "coming_soon"
    },
    {
      "subject_id": 11,
      "title": "General Knowledge & Banking Economy",
      "status": "coming_soon"
    }
  ]
};
