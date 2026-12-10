window.BB_ICT_READING_DATA = {
  "metadata": {
    "title": "Topic-Wise Reading Material — Bangladesh Bank AD (ICT)",
    "total_subjects_live": 3,
    "total_chapters_live": 16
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
          "read_minutes": 8,
          "priority": "High Importance",
          "title_en": "C/C++ Basics, Operators, Control Flow & Memory Layout",
          "title_bn": "C/C++ বেসিক, ডেটা টাইপ, অপারেটর, লুপ ও মেমরি মডেল",
          "summary": "Build rock-solid C/C++ fundamentals — master data type sizes, operator precedence, bitwise shortcuts, storage classes, and how a running program is organized in RAM.",
          "intuition": {
            "title": "Simple Real-World Analogy",
            "text": "Think of a C/C++ program like a well-organized bank branch floor. Every variable is a labeled locker of fixed capacity (`char` = 1-byte coin slot, `int` = 4-byte cash box, `double` = 8-byte vault). Storage classes decide who is allowed to open that locker (scope) and whether it gets cleared when a clerk finishes a task (lifetime). Meanwhile, RAM is split into neat zones: Code (the rulebook), Global Data (the main ledger), Heap (an expandable warehouse), and Stack (each teller's active desk tray)."
          },
          "sections": [
            {
              "heading": "1. Data Types, 32-bit vs 64-bit Sizes & Wrap-Around",
              "intro": "Sizes in C/C++ depend on the architecture (32-bit vs 64-bit), especially for `long` and pointers. Always check whether a type is `signed` or `unsigned` before predicting overflow!",
              "table": {
                "headers": [
                  "Data Type",
                  "32-bit Size",
                  "64-bit Size",
                  "Signed / Unsigned Range",
                  "printf Specifier"
                ],
                "rows": [
                  [
                    "char",
                    "1 byte",
                    "1 byte",
                    "-128 to 127 / 0 to 255",
                    "%c (%d for ASCII)"
                  ],
                  [
                    "short",
                    "2 bytes",
                    "2 bytes",
                    "-32,768 to 32,767 / 0 to 65,535",
                    "%hd / %hu"
                  ],
                  [
                    "int",
                    "4 bytes",
                    "4 bytes",
                    "-2^31 to 2^31 − 1 (~±2.14B)",
                    "%d / %u"
                  ],
                  [
                    "long",
                    "4 bytes",
                    "8 bytes (Linux) / 4 (Win64)",
                    "Platform-dependent (LP64 vs LLP64)",
                    "%ld / %lu"
                  ],
                  [
                    "long long",
                    "8 bytes",
                    "8 bytes",
                    "-2^63 to 2^63 − 1 (~±9.22 × 10^18)",
                    "%lld / %llu"
                  ],
                  [
                    "float / double",
                    "4 / 8 bytes",
                    "4 / 8 bytes",
                    "~7 digits / ~15–17 digits (IEEE 754)",
                    "%f / %lf"
                  ],
                  [
                    "Pointer (void*)",
                    "4 bytes",
                    "8 bytes",
                    "Memory address (same for int*, char*, etc.)",
                    "%p"
                  ]
                ]
              },
              "bullets": [
                "Unsigned Wrap-Around (Modulo 2^n): Unsigned integers wrap cleanly like an odometer. For `unsigned char x = 255; x = x + 1;` → `x` becomes `0` (`256 mod 256`). Similarly, `unsigned char y = 0; y = y - 1;` → wraps to `255`!",
                "Signed Overflow (Two's Complement): In 8-bit `signed char` (`-128` to `+127`), adding `1` to `127` (`01111111 + 1 = 10000000`) flips the sign bit to `-128` on two's-complement CPUs (note: signed overflow is technically Undefined Behavior in the C/C++ standard).",
                "Integer Division Truncation: `5 / 2` gives `2`, NOT `2.5`! Cast at least one operand (`(double)5 / 2` or `5.0 / 2`) to get floating-point division.",
                "Compile-Time `sizeof()`: `sizeof(x++)` NEVER executes `x++` — it only inspects the type of `x` at compile time, so `x` stays unchanged!"
              ]
            },
            {
              "heading": "2. Operator Precedence, ++i vs i++, Short-Circuit & Bitwise Tricks",
              "intro": "Precedence (High → Low): `() [] -> .` > Unary (`! ~ ++ -- * & sizeof`) > `* / %` > `+ -` > `<< >>` > `< <= > >=` > `== !=` > `&` > `^` > `|` > `&&` > `||` > `?:` > `= +=` > `,` (comma).",
              "code": "// 1) Pre-increment (++a) vs Post-increment (a++):\nint a = 5;\nint b = a++;   // Use a (5) first, THEN increment -> b = 5, a = 6\nint c = ++a;   // Increment a to 7 first, THEN use -> c = 7, a = 7\n\n// 2) Short-Circuit Evaluation (&& and ||):\nint x = 0, y = 5;\nif (x != 0 && ++y > 5) { }  // Left is FALSE -> right (++y) is SKIPPED! y stays 5\nif (x == 0 || ++y > 5) { }  // Left is TRUE  -> right (++y) is SKIPPED! y stays 5\n\n// 3) Must-Know Bitwise Tricks (verified):\n//   Left Shift  (x << k) = x * 2^k   ->  5 << 2 = 20  (0101 -> 10100)\n//   Right Shift (x >> k) = x / 2^k   -> 20 >> 2 = 5   (10100 -> 0101)\n//   Even / Odd Check: (n & 1) == 0 is Even, (n & 1) == 1 is Odd\n//   Power of 2 Check: (n > 0) && ((n & (n - 1)) == 0)\n//     Example: 8 & 7  = 1000 & 0111 = 0000 -> TRUE (8 is 2^3)\n//              6 & 5  = 0110 & 0101 = 0100 -> FALSE\n//   XOR Swap (no temp variable):  a = 5 (101), b = 3 (011)\n//     a = a ^ b;  // a = 6 (110)\n//     b = a ^ b;  // b = 5 (101)\n//     a = a ^ b;  // a = 3 (011)  -> Swapped! Also: x ^ x = 0, x ^ 0 = x",
              "bullets": [
                "Bitwise vs Logical Trap: `4 & 2` is `0` (bitwise `100 & 010 = 000`), whereas `4 && 2` is `1` (logical: non-zero AND non-zero = true)!",
                "Bitwise Precedence Trap: `==` and `!=` have HIGHER precedence than `&`, `^`, `|`! Always write `(n & 1) == 0`, NEVER `n & 1 == 0` (which parses as `n & (1 == 0)` = `0`!).",
                "Control Flow (`switch` & Loops): Missing `break;` inside a `switch` causes fall-through into the next `case`. A `do-while` loop is guaranteed to execute at least ONCE because the condition is tested at the end."
              ]
            },
            {
              "heading": "3. Storage Classes Comparison Table (Frequently Tested!)",
              "intro": "Storage classes define four properties of a variable: where it lives in memory, its default initial value, its visibility (scope), and how long it survives (lifetime).",
              "table": {
                "headers": [
                  "Storage Class",
                  "Memory Location",
                  "Default Value",
                  "Scope",
                  "Lifetime"
                ],
                "rows": [
                  [
                    "auto (default local)",
                    "Stack",
                    "Garbage",
                    "Local to block {}",
                    "Until control exits block"
                  ],
                  [
                    "static (local)",
                    "Data / BSS segment",
                    "0",
                    "Local to block {}",
                    "Entire program run (retains value!)"
                  ],
                  [
                    "static (global)",
                    "Data / BSS segment",
                    "0",
                    "Current file only (internal linkage)",
                    "Entire program run"
                  ],
                  [
                    "extern",
                    "Data / BSS segment",
                    "0",
                    "Global across multiple files",
                    "Entire program run"
                  ],
                  [
                    "register",
                    "CPU Register (hint)",
                    "Garbage",
                    "Local to block {}",
                    "Until control exits block"
                  ]
                ]
              }
            },
            {
              "heading": "4. Program Memory Layout in RAM (ASCII Diagram)",
              "intro": "When the OS loads a compiled C/C++ program into RAM, its virtual address space is divided into 5 classic segments from low address to high address:",
              "code": "High Memory Address (e.g., 0x7FFFFFFF)\n+-----------------------------------------------------+\n|  STACK  (grows DOWNWARD ↓)                          |\n|  Local variables, function params, return addresses |\n+-----------------------------------------------------+\n|           ↓         (Free RAM)          ↑           |\n+-----------------------------------------------------+\n|  HEAP   (grows UPWARD ↑)                            |\n|  Dynamic memory: malloc(), calloc(), realloc(), new |\n+-----------------------------------------------------+\n|  BSS Segment (Block Started by Symbol)              |\n|  Uninitialized global & static variables (auto = 0) |\n+-----------------------------------------------------+\n|  Initialized Data Segment                           |\n|  Initialized global & static vars (e.g. int g = 9;) |\n+-----------------------------------------------------+\n|  TEXT / CODE Segment (Read-Only)                    |\n|  Compiled machine instructions & string literals    |\n+-----------------------------------------------------+\nLow Memory Address (e.g., 0x00400000)"
            }
          ],
          "exam_traps": [
            "All pointer types (`char*`, `int*`, `double*`) have the EXACT same size on a given machine: 4 bytes on 32-bit systems and 8 bytes on 64-bit systems.",
            "In C, you CANNOT take the address (`&r`) of a `register` variable because CPU registers do not have RAM addresses.",
            "`sizeof(a++)` evaluates at compile time and NEVER increments `a`; similarly, the right side of `0 && ++b` or `1 || ++b` is never executed.",
            "Uninitialized local (`auto`) variables hold garbage values, while uninitialized `global` and `static` variables are automatically initialized to `0` in the BSS segment."
          ],
          "quick_recap": [
            "Pre-increment `++i` updates first then returns; Post-increment `i++` returns old value then updates.",
            "Power-of-2 check: `n > 0 && (n & (n - 1)) == 0`; `x << k` multiplies by `2^k`; XOR cancels pairs (`a ^ a = 0`).",
            "Always wrap bitwise checks in parentheses: `(n & 1) == 0`, because `==` binds tighter than `&`.",
            "RAM Layout (Low → High): Text/Code → Initialized Data → BSS → Heap ↑ ... ↓ Stack."
          ]
        },
        {
          "id": "prog_pointers_arrays",
          "number": 2,
          "subject_id": 1,
          "read_minutes": 10,
          "priority": "Tier 1 — Must-Master",
          "title_en": "Pointers, Arrays, Strings & Dynamic Memory (malloc/calloc/new)",
          "title_bn": "পয়েন্টার, অ্যারে, স্ট্রিং ও ডাইনামিক মেমরি অ্যালোকেশন",
          "summary": "Conquer the #1 scoring topic in Bangladesh Bank AD (ICT) C/C++ questions — pointer arithmetic, pass-by-reference traces, 2D array addressing, and Heap memory management.",
          "intuition": {
            "title": "Simple Real-World Analogy: House Address vs House Contents",
            "text": "Imagine a street of numbered houses. A normal variable `int x = 50;` is a house holding `50` Taka inside, located at street address `0x1000`. The `&` (address-of) operator asks: 'What is the house number of `x`?' (`&x = 0x1000`). A pointer `int *p = &x;` is simply a sticky note where you write down that address `0x1000`. The `*` (dereference / value-at) operator says: 'Walk to the address written on the sticky note and open the door!' So `*p` reads `50`, and `*p = 99;` directly changes the money inside house `x` to `99`."
          },
          "sections": [
            {
              "heading": "1. Pointer Arithmetic, Double Pointers (**pp) & Pass-by-Reference",
              "bullets": [
                "Pointer Arithmetic Formula: Adding `k` to pointer `p` advances the address by `k × sizeof(*p)` bytes — NOT `k` bytes! If `int *p = 1000` (4-byte `int`), then `p + 1 = 1004` and `p + 3 = 1012`. For `char *c = 1000` (1-byte `char`), `c + 1 = 1001`.",
                "Pointer Subtraction: If `p1` (`1012`) and `p2` (`1000`) point into the same `int` array, `p1 - p2 = (1012 - 1000) / 4 = 3` elements (not bytes!). Adding two pointers (`p1 + p2`) is illegal.",
                "Double Pointer (`int **pp`): Holds the address of another pointer (`pp = &p`). One dereference `*pp` gives `p` (address of `x`); two dereferences `**pp` gives the value of `x`!",
                "Array-Pointer Equivalence: For `int arr[5]`, the name `arr` decays to `&arr[0]`. Therefore `arr[i]`, `*(arr + i)`, `*(i + arr)`, and even `i[arr]` ALL refer to the exact same element!"
              ],
              "code": "// Worked Trace: Pass-by-Value vs Pass-by-Reference (BB AD ICT Classic!)\n#include <stdio.h>\nvoid fun(int a, int *b) {\n    a = a + 10;      // Modifies local copy ONLY\n    *b = *b + 10;    // Follows pointer -> directly updates caller's variable!\n}\nint main() {\n    int x = 5, y = 5;\n    fun(x, &y);\n    printf(\"%d %d\\n\", x, y);   // OUTPUT: 5 15\n    return 0;\n}\n\n// Double Pointer Quick Trace:\n// int val = 20, *p = &val, **pp = &p;\n// **pp = **pp + 7;  -> val becomes 27!"
            },
            {
              "heading": "2. 2D Array Row-Major Addressing & Strings (char *s vs char s[])",
              "intro": "C, C++, and Java store 2D arrays in Row-Major order (row by row in contiguous RAM). Memorize the formula below — it is a direct numerical MCQ favorite!",
              "code": "For 2D Array A[Rows][Cols] (0-based indexing):\n  Row-Major Address of A[i][j]    = Base + [ (i * Cols) + j ] * Element_Size\n  Column-Major Address of A[i][j] = Base + [ (j * Rows) + i ] * Element_Size\n\nWORKED EXAMPLE:\n  int A[4][5];   Base Address = 1000,  sizeof(int) = 4 bytes.\n  Find Row-Major address of A[2][3]:\n    Address = 1000 + [ (2 * 5) + 3 ] * 4\n            = 1000 + [ 10 + 3 ] * 4\n            = 1000 + 52 = 1052",
              "bullets": [
                "Null Terminator (`'\\0'`): Every C-string ends with `'\\0'` (ASCII `0`). So `\"BANK\"` uses 5 bytes (`'B','A','N','K','\\0'`). `strlen(\"BANK\")` is `4`, while `sizeof(\"BANK\")` is `5`!",
                "`char *s = \"BD\";` vs `char s[] = \"BD\";`: `char *s` points to a READ-ONLY string literal in the Text/Rodata segment — doing `s[0] = 'X'` triggers Undefined Behavior / Segmentation Fault! In contrast, `char s[]` copies `\"BD\\0\"` into a writable Stack array — `s[0] = 'X'` is completely valid!",
                "String Comparison Trap: `strcmp(s1, s2)` returns `0` when strings are EQUAL (negative if `s1 < s2`, positive if `s1 > s2`). Never use `s1 == s2` for C-strings — that compares pointer addresses!"
              ]
            },
            {
              "heading": "3. Dynamic Memory Allocation: malloc, calloc, realloc, free vs new/delete",
              "table": {
                "headers": [
                  "Allocator",
                  "Language / Area",
                  "Initial Memory Value",
                  "Example Syntax",
                  "Must Free With"
                ],
                "rows": [
                  [
                    "malloc(bytes)",
                    "C (Heap)",
                    "Garbage (uninitialized, faster)",
                    "int *p = (int*)malloc(5 * sizeof(int));",
                    "free(p);"
                  ],
                  [
                    "calloc(n, size)",
                    "C (Heap)",
                    "Zero-initialized (all bits 0)",
                    "int *p = (int*)calloc(5, sizeof(int));",
                    "free(p);"
                  ],
                  [
                    "realloc(p, bytes)",
                    "C (Heap)",
                    "Keeps old data; extra space is garbage",
                    "p = (int*)realloc(p, 10 * sizeof(int));",
                    "free(p);"
                  ],
                  [
                    "new / new[]",
                    "C++ (Heap)",
                    "Calls Constructor! Throws bad_alloc",
                    "int *p = new int[5];",
                    "delete p; / delete[] p;"
                  ]
                ]
              },
              "bullets": [
                "Dangling Pointer: A pointer still holding the address of memory that was already freed (`free(p);`) or went out of scope. Fix: always set `p = NULL;` (or `nullptr` in C++) right after freeing!",
                "Memory Leak: Losing all pointers to dynamically allocated Heap memory without calling `free()` / `delete` — RAM stays stuck allocated until the process terminates.",
                "Wild Pointer vs Null Pointer: A Wild Pointer is an uninitialized pointer (`int *p;`) pointing to a random garbage address (dangerous!). A Null Pointer (`int *p = NULL;`) explicitly points nowhere (`0`) and can be checked safely before use."
              ]
            },
            {
              "heading": "4. Struct (Sum + Padding) vs Union (Largest Member)",
              "table": {
                "headers": [
                  "Feature",
                  "struct",
                  "union"
                ],
                "rows": [
                  [
                    "Memory Size",
                    "Sum of all member sizes + alignment padding",
                    "Size of the LARGEST member (+ alignment)"
                  ],
                  [
                    "Storage Model",
                    "Each member gets its own separate memory",
                    "All members SHARE the exact same memory block"
                  ],
                  [
                    "Active Values",
                    "All members store valid values simultaneously",
                    "Only ONE member holds a valid value at a time"
                  ],
                  [
                    "Best Use Case",
                    "Records like Account { int id; double bal; }",
                    "Memory-saving mutually exclusive fields / packets"
                  ]
                ]
              },
              "code": "// Memory Padding & Alignment Example (4-byte alignment):\nstruct Record {\n    char a;     // 1 byte (offset 0) + 3 bytes padding (offsets 1..3)\n    int  b;     // 4 bytes (offsets 4..7)\n    char c;     // 1 byte (offset 8) + 3 bytes tail padding (offsets 9..11)\n};              // sizeof(struct Record) = 12 bytes (NOT 6!)\n\nunion Packet {\n    char   flag;   // 1 byte\n    int    code;   // 4 bytes\n    double amount; // 8 bytes\n};                 // sizeof(union Packet) = 8 bytes (largest member)"
            }
          ],
          "exam_traps": [
            "`strlen(\"Hello\")` returns `5` (excludes `'\\0'`), whereas `sizeof(\"Hello\")` returns `6` (includes `'\\0'`). For `char *p = \"Hello\";`, `sizeof(p)` returns the pointer size (`4` or `8`), NOT `6`!",
            "`strcmp(\"abc\", \"abc\")` returns `0` — which evaluates to FALSE in `if (strcmp(a, b))`! Always test `strcmp(a, b) == 0` for string equality.",
            "Never mix allocators: pair `malloc`/`calloc`/`realloc` with `free()`, `new` with `delete`, and `new[]` with `delete[]`.",
            "Reordering `struct` members from largest to smallest (e.g., `int`, `char`, `char`) reduces padding (`8` bytes instead of `12` bytes)!"
          ],
          "quick_recap": [
            "Pointer math: `p + k` jumps by `k × sizeof(*p)` bytes; `arr[i]` is identical to `*(arr + i)`.",
            "2D Row-Major Address: `Base + [(i × Cols) + j] × Element_Size` (0-based).",
            "`malloc` = garbage; `calloc` = zeroed; `new` = calls constructor. Free and nullify (`free(p); p = NULL;`) to avoid leaks and dangling pointers.",
            "`struct` = separate memory (sum + padding); `union` = shared memory (largest member size)."
          ]
        },
        {
          "id": "prog_functions_recursion",
          "number": 3,
          "subject_id": 1,
          "read_minutes": 8,
          "priority": "Tier 1 — Must-Master",
          "title_en": "Functions, Recursion, Scope & Code Output Tracing",
          "title_bn": "ফাংশন, রিকার্শন, স্কোপ ও কোড আউটপুট ট্রেসিং",
          "summary": "Understand how the Call Stack executes function and recursive calls, and learn to dry-run the exact C/C++ output traps that appear repeatedly in Bangladesh Bank exams.",
          "intuition": {
            "title": "Simple Real-World Analogy: Stack of Dinner Plates",
            "text": "Every time a function is called, the CPU places a fresh plate — called a Stack Frame (holding parameters, local variables, and the return address) — on top of the Call Stack. If that function calls another function, or calls itself (Recursion), another plate goes on top! Only the topmost plate can finish and be lifted off (LIFO: Last-In, First-Out). Without a Base Case to stop adding plates, the pile hits the ceiling and crashes — that is literally a Stack Overflow!"
          },
          "sections": [
            {
              "heading": "1. How the Call Stack & Recursion Work",
              "bullets": [
                "Stack Frame (Activation Record): Each active call pushes a frame onto the Call Stack containing (1) function arguments, (2) local variables, and (3) the return address (where execution resumes after `return`).",
                "Two Mandatory Parts of Recursion: (1) Base Case — stops recursion so the stack unwinds; (2) Recursive Step — calls the function with a strictly smaller input moving toward the base case.",
                "Recursion vs Iteration: Recursion uses `O(depth)` extra Call Stack space and function-call overhead, but simplifies trees, graphs, DFS, and divide-and-conquer. Iteration runs in `O(1)` stack space and avoids Stack Overflow.",
                "Tail Recursion: When the recursive call is the VERY LAST operation in the function (e.g., `return gcd(b, a % b);`). Optimizing compilers convert tail recursion into a fast loop using `O(1)` stack space (Tail Call Optimization)."
              ]
            },
            {
              "heading": "2. Exam Code Trap #1: static Local Variable Across Calls",
              "intro": "A `static` local variable lives in the Data/BSS segment (NOT on the Stack). It is initialized ONLY ONCE on the first call and remembers its updated value in every future call!",
              "code": "#include <stdio.h>\nint counter() {\n    static int count = 0;   // Initialized ONCE -> persists across calls!\n    int normal = 0;         // Reset to 0 on EVERY call\n    count++;\n    normal++;\n    return count + normal;\n}\nint main() {\n    for (int i = 0; i < 3; i++)\n        printf(\"%d \", counter());\n    return 0;\n}\n\nSTEP-BY-STEP TRACE:\n  Call 1: count: 0 -> 1,  normal: 0 -> 1   => returns 1 + 1 = 2\n  Call 2: count: 1 -> 2,  normal: 0 -> 1   => returns 2 + 1 = 3\n  Call 3: count: 2 -> 3,  normal: 0 -> 1   => returns 3 + 1 = 4\n\nFINAL OUTPUT: 2 3 4"
            },
            {
              "heading": "3. Exam Code Trap #2: Print-Before vs Print-After Recursion",
              "intro": "Never guess recursive output — trace it top-to-bottom! Code BEFORE the recursive call runs on the way DOWN (pushing frames); code AFTER runs on the way UP (popping frames).",
              "code": "void fun(int n) {\n    if (n == 0) return;\n    printf(\"%d \", n);   // (A) Runs BEFORE recursive call (descending)\n    fun(n - 1);\n    printf(\"%d \", n);   // (B) Runs AFTER recursive call (unwinding)\n}\n\nTRACE FOR fun(3):\n  fun(3): prints 3  -> calls fun(2)\n    fun(2): prints 2  -> calls fun(1)\n      fun(1): prints 1  -> calls fun(0)\n        fun(0): base case hit -> returns\n      fun(1) resumes: prints 1  -> returns\n    fun(2) resumes: prints 2  -> returns\n  fun(3) resumes: prints 3  -> returns\n\nFINAL OUTPUT: 3 2 1 1 2 3\n  * Only line (A) present -> \"3 2 1\"\n  * Only line (B) present -> \"1 2 3\"  (reversed!)"
            },
            {
              "heading": "4. Exam Code Trap #3: #define Macro Text-Substitution Trap",
              "intro": "Preprocessor macros (`#define`) perform blind copy-paste text replacement BEFORE the compiler even sees the code — they NEVER evaluate arguments first!",
              "code": "#define SQUARE(x) x * x\n#define SAFE_SQ(x) ((x) * (x))\n\nint a = SQUARE(2 + 3);    // Blind expansion: 2 + 3 * 2 + 3\n                          // Precedence (* before +): 2 + 6 + 3 = 11  (NOT 25!)\n\nint b = SAFE_SQ(2 + 3);   // Safe expansion: ((2 + 3) * (2 + 3)) = 25\n\n// Extra Trap: Side-effects inside macros!\nint k = 3;\nint c = SAFE_SQ(k++);     // Expands to ((k++) * (k++)) -> k increments TWICE!"
            },
            {
              "heading": "5. Macro vs Inline vs Normal Function + Function Pointers",
              "table": {
                "headers": [
                  "Feature",
                  "Macro (#define)",
                  "inline Function",
                  "Normal Function"
                ],
                "rows": [
                  [
                    "Handled By",
                    "Preprocessor (text copy-paste)",
                    "Compiler (hint to embed body)",
                    "Compiler + Linker (Stack call)"
                  ],
                  [
                    "Type Checking",
                    "NO (unsafe)",
                    "YES (full type safety)",
                    "YES (full type safety)"
                  ],
                  [
                    "Call Overhead",
                    "Zero",
                    "Zero (if inlined)",
                    "Stack push/pop overhead"
                  ],
                  [
                    "Side-Effect Safe (`f(x++)`)",
                    "NO (evaluates twice!)",
                    "YES (evaluated once)",
                    "YES (evaluated once)"
                  ],
                  [
                    "Supports Recursion?",
                    "No",
                    "Typically ignored if recursive",
                    "Yes"
                  ]
                ]
              },
              "bullets": [
                "Function Pointer Syntax: `int (*fp)(int, int) = add;` declares `fp` as a pointer to a function taking two `int`s and returning an `int`. Invoke it with `fp(3, 4)` or `(*fp)(3, 4)`.",
                "Parentheses Trap: `int *fp(int, int)` (NO parentheses around `*fp`) declares a regular function that returns an `int*` pointer — NOT a function pointer!",
                "Why Function Pointers Matter: They power callbacks (such as C's `qsort()` comparator), event-driven hooks, and C++ virtual tables (`vtable`) under the hood.",
                "Variable Shadowing: A local variable with the same name as a global variable hides (shadows) the global one inside that scope. In C++, use the scope resolution operator `::x` to access the global `x`."
              ]
            }
          ],
          "exam_traps": [
            "`#define SQUARE(x) x*x` with `SQUARE(2+3)` expands literally to `2 + 3 * 2 + 3 = 11`, NOT `25`! Always do literal text substitution first, then apply operator precedence.",
            "If a recursive function contains a `static` local variable, ALL recursive calls share that single variable — it is NOT copied per stack frame!",
            "`inline` is only a HINT to the compiler, not a command — the compiler may ignore it for large loops or recursive functions.",
            "Never confuse `int (*fp)(int)` (pointer to function returning `int`) with `int *fp(int)` (function returning `int*`)."
          ],
          "quick_recap": [
            "Call Stack is LIFO; every active call gets a Stack Frame; missing base case causes Stack Overflow.",
            "Print BEFORE recursion = descending order (`3 2 1`); Print AFTER recursion = ascending/reversed order (`1 2 3`).",
            "Local `static` variable: initialized once, local scope, entire-program lifetime.",
            "Macros = preprocessor text substitution (no type check, `x++` evaluated multiple times); `inline` = type-safe compiler expansion."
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
          "summary": "Master the 4 pillars of OOP, compile-time vs run-time polymorphism (`vtable`/`vptr`), constructor/destructor lifecycle, abstract classes vs interfaces, and SOLID design principles.",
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
      "subject_id": 4,
      "title": "Computer Networks & Cyber Security",
      "status": "available",
      "chapters": 6
    },
    {
      "subject_id": 3,
      "title": "Database Management Systems",
      "status": "coming_soon"
    },
    {
      "subject_id": 5,
      "title": "Operating Systems & Linux",
      "status": "coming_soon"
    },
    {
      "subject_id": 6,
      "title": "Digital Logic & Architecture",
      "status": "coming_soon"
    },
    {
      "subject_id": 7,
      "title": "Software Engineering & Web",
      "status": "coming_soon"
    },
    {
      "subject_id": 8,
      "title": "Banking ICT & BB Guidelines",
      "status": "coming_soon"
    }
  ]
};
