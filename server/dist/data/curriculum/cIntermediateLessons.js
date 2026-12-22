import { pickKeywords } from './helpers.js';
export const cIntermediateLessons = [
    {
        slug: 'c-recursion',
        title: 'Recursion',
        language: 'c',
        difficulty: 'Intermediate',
        moduleSlug: 'c-intermediate',
        moduleTitle: 'Pointers, Memory & Structures',
        estimatedMinutes: 16,
        xpReward: 75,
        introduction: 'Recursion lets a C function call itself on smaller subproblems, pushing a new stack frame per call until hitting its base case.',
        simpleExplanation: 'Every call stores its own local variables on the Call Stack. Always write the stopping base case first so recursion unwinds cleanly instead of crashing with stack overflow.',
        realLifeAnalogy: 'Climbing down a ladder: each step down remembers where the rung above is so you can climb back up with the answer.',
        concepts: [
            { term: 'Base Case', definition: 'Terminating branch preventing infinite stack growth.' },
            { term: 'Stack Frame', definition: 'Per-call memory holding return address and local variables.' }
        ],
        syntaxExplanation: 'int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }',
        codeExample: {
            title: 'Recursive GCD & Binary Power',
            code: `#include <stdio.h>\n\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n\nint sum_digits(int n) {\n    if (n == 0) return 0;\n    return (n % 10) + sum_digits(n / 10);\n}\n\nint main(void) {\n    printf("GCD(48, 18) = %d\\n", gcd(48, 18));\n    printf("Sum digits(1234) = %d\\n", sum_digits(1234));\n    return 0;\n}`,
            expectedOutput: 'GCD(48, 18) = 6\nSum digits(1234) = 10',
            explanation: 'Euclidean GCD and digit-sum recursion with clean base cases.'
        },
        lineByLine: [
            { line: 4, code: 'if (b == 0) return a;', explanation: 'Base case for Euclidean algorithm.' },
            { line: 9, code: 'if (n == 0) return 0;', explanation: 'Stops digit extraction when n reaches 0.' }
        ],
        keywords: pickKeywords('c', ['int', 'if', 'return']),
        expectedOutput: 'GCD(48, 18) = 6\nSum digits(1234) = 10',
        commonMistakes: [
            'Missing base case causing segmentation fault due to stack overflow.',
            'Calling recursive function with unchanged argument (e.g. f(n) instead of f(n - 1)).'
        ],
        practicalExercise: {
            title: 'Recursive Array Sum',
            prompt: 'Complete int rsum(int a[], int n) returning 0 if n <= 0 else a[n-1] + rsum(a, n-1), and print rsum({2,4,6}, 3).',
            starterCode: `#include <stdio.h>\nint rsum(int a[], int n) {\n    // Base case + recursive step\n    return 0;\n}\nint main(void) {\n    int arr[] = {2, 4, 6};\n    printf("%d\\n", rsum(arr, 3));\n    return 0;\n}`,
            expectedOutput: '12',
            hint: 'if (n <= 0) return 0; return a[n - 1] + rsum(a, n - 1);'
        },
        debuggingExercise: {
            title: 'Fix Infinite Recursion Direction',
            prompt: 'fact(n) calls fact(n + 1) instead of fact(n - 1), overflowing the stack!',
            buggyCode: `#include <stdio.h>\nint fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n + 1);\n}\nint main(void) {\n    printf("%d\\n", fact(5));\n    return 0;\n}`,
            expectedOutput: '120',
            hint: 'Change fact(n + 1) to fact(n - 1).',
            bugExplanation: 'n + 1 moves away from the base case n <= 1 instead of toward it.',
            solutionCode: `#include <stdio.h>\nint fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n}\nint main(void) {\n    printf("%d\\n", fact(5));\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What happens on the C call stack when a recursive function omits a base case?',
                options: ['Stack overflow leading to crash / segmentation fault', 'Automatically converts to a for loop', 'Returns 0', 'Frees heap memory'],
                correctAnswer: 'Stack overflow leading to crash / segmentation fault',
                explanation: 'Unbounded calls exhaust the fixed-size program stack.'
            }
        ],
        revisionNotes: [
            'Always verify base case AND progress toward the base case.',
            'Each recursive call consumes stack space.'
        ]
    },
    {
        slug: 'c-pointers',
        title: 'Pointers',
        language: 'c',
        difficulty: 'Intermediate',
        moduleSlug: 'c-intermediate',
        moduleTitle: 'Pointers, Memory & Structures',
        estimatedMinutes: 20,
        xpReward: 85,
        introduction: 'A pointer is a variable that stores the memory address of another variable. Mastering & (address-of) and * (dereference) unlocks C’s superpower.',
        simpleExplanation: 'If int x = 42 lives at memory address 0x1000, then int *p = &x; stores 0x1000 inside p. Writing *p follows that address to read or change x directly!',
        realLifeAnalogy: 'A treasure map (pointer p) isn’t the gold itself—it holds the GPS coordinates (&x) where the gold sits. Following the coordinates (*p) lets you inspect or update the gold.',
        concepts: [
            { term: '& (Address-of)', definition: 'Returns the RAM address of a variable.' },
            { term: '* (Dereference)', definition: 'Accesses the value stored at the pointer’s address.' },
            { term: 'NULL Pointer', definition: 'Initialize unassigned pointers to NULL and check before dereferencing.' }
        ],
        syntaxExplanation: 'int x = 10; int *ptr = &x; *ptr = 25; // x is now 25',
        codeExample: {
            title: 'Pointer Address & Dereferencing',
            code: `#include <stdio.h>\n\nint main(void) {\n    int xp = 100;\n    int *ptr = &xp;\n\n    printf("Original xp = %d\\n", xp);\n    printf("Via *ptr = %d\\n", *ptr);\n    *ptr = 250;\n    printf("Updated xp = %d\\n", xp);\n    return 0;\n}`,
            expectedOutput: 'Original xp = 100\nVia *ptr = 100\nUpdated xp = 250',
            explanation: 'Reads and updates xp indirectly through pointer ptr.'
        },
        lineByLine: [
            { line: 5, code: 'int *ptr = &xp;', explanation: 'Stores memory address of xp inside pointer ptr.' },
            { line: 8, code: 'printf("Via *ptr = %d\\n", *ptr);', explanation: 'Dereferences ptr to read 100.' },
            { line: 9, code: '*ptr = 250;', explanation: 'Writes 250 directly to xp’s memory address.' }
        ],
        keywords: pickKeywords('c', ['int', 'void', 'return']),
        expectedOutput: 'Original xp = 100\nVia *ptr = 100\nUpdated xp = 250',
        commonMistakes: [
            'Dereferencing an uninitialized or NULL pointer (Segmentation Fault!).',
            'Confusing int* p, q; (only p is a pointer; q is a plain int! Write int *p, *q;).'
        ],
        practicalExercise: {
            title: 'Double a Value via Pointer',
            prompt: 'Write void double_val(int *p) multiplying *p by 2, pass &num (15), and print 30.',
            starterCode: `#include <stdio.h>\nvoid double_val(int *p) {\n    // Multiply dereferenced value by 2\n}\nint main(void) {\n    int num = 15;\n    double_val(&num);\n    printf("%d\\n", num);\n    return 0;\n}`,
            expectedOutput: '30',
            hint: '*p = (*p) * 2;'
        },
        debuggingExercise: {
            title: 'Fix Null / Uninitialized Pointer Dereference',
            prompt: 'Dereferencing NULL pointer p crashes the program! Point p to val first and guard against NULL.',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    int val = 42;\n    int *p = NULL;\n    *p = *p + 8;\n    printf("%d\\n", val);\n    return 0;\n}`,
            expectedOutput: '50',
            hint: 'Assign int *p = &val; before dereferencing *p.',
            bugExplanation: 'Dereferencing NULL tries to read/write address 0, causing an immediate segfault.',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    int val = 42;\n    int *p = &val;\n    if (p != NULL) *p = *p + 8;\n    printf("%d\\n", val);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'In C, what does int *p, q; declare?',
                options: ['p is a pointer to int; q is a regular int', 'Both p and q are pointers', 'Syntax error', 'An array of two ints'],
                correctAnswer: 'p is a pointer to int; q is a regular int',
                explanation: 'The * binds to each declarator individually in C: write int *p, *q; for two pointers.'
            }
        ],
        revisionNotes: [
            'Always initialize pointers (either &var or NULL).',
            'Check if (ptr != NULL) before dereferencing.'
        ]
    },
    {
        slug: 'c-pointer-arithmetic',
        title: 'Pointer Arithmetic',
        language: 'c',
        difficulty: 'Intermediate',
        moduleSlug: 'c-intermediate',
        moduleTitle: 'Pointers, Memory & Structures',
        estimatedMinutes: 17,
        xpReward: 80,
        introduction: 'In C, adding 1 to a pointer (p + 1) does NOT add 1 byte—it advances automatically by sizeof(*p) bytes to point to the very next element in an array!',
        simpleExplanation: 'An array name like arr automatically decays into &arr[0]. That means *(arr + i) is mathematically identical to arr[i]!',
        realLifeAnalogy: 'Walking down numbered hotel rooms: if each suite is 4 meters wide (sizeof(int) = 4), stepping "forward +1 room" jumps 4 meters straight to the next suite’s door.',
        concepts: [
            { term: 'Scaled Stepping', definition: 'ptr + k moves k * sizeof(type) bytes in memory.' },
            { term: 'Pointer Subtraction', definition: 'p2 - p1 computes element distance between two pointers in the same array.' }
        ],
        syntaxExplanation: 'int *p = arr; // p[i] == *(p + i)',
        codeExample: {
            title: 'Traversing Arrays via Pointer Arithmetic',
            code: `#include <stdio.h>\n\nint main(void) {\n    int nums[] = {10, 20, 30, 40};\n    int *p = nums;\n    for (int i = 0; i < 4; i++) {\n        printf("%d ", *(p + i));\n    }\n    printf("\\nDistance: %ld\\n", (long)(&nums[3] - p));\n    return 0;\n}`,
            expectedOutput: '10 20 30 40 \nDistance: 3',
            explanation: 'Demonstrates *(p + i) traversal and pointer difference.'
        },
        lineByLine: [
            { line: 5, code: 'int *p = nums;', explanation: 'Points p at nums[0].' },
            { line: 7, code: 'printf("%d ", *(p + i));', explanation: 'Steps i ints ahead and dereferences.' }
        ],
        keywords: pickKeywords('c', ['int', 'for', 'return']),
        expectedOutput: '10 20 30 40 \nDistance: 3',
        commonMistakes: [
            'Advancing a pointer past the end of an array and dereferencing it.',
            'Doing arithmetic on a void* pointer (invalid in standard C because void has no element size!).'
        ],
        practicalExercise: {
            title: 'Sum Array with Moving Pointer',
            prompt: 'Use pointer p walking from arr to arr + 4 to sum {5, 10, 15, 20} and print 50.',
            starterCode: `#include <stdio.h>\nint main(void) {\n    int arr[] = {5, 10, 15, 20};\n    int sum = 0;\n    // Loop using int *p = arr; p < arr + 4; p++\n    printf("%d\\n", sum);\n    return 0;\n}`,
            expectedOutput: '50',
            hint: 'for (int *p = arr; p < arr + 4; p++) sum += *p;'
        },
        debuggingExercise: {
            title: 'Fix Operator Precedence (*p++ vs (*p)++)',
            prompt: '*p++ advances the pointer instead of incrementing the integer value! Add parentheses (*p)++.',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    int arr[] = {10, 20};\n    int *p = arr;\n    *p++;\n    printf("%d\\n", arr[0]);\n    return 0;\n}`,
            expectedOutput: '11',
            hint: 'Use (*p)++; to increment the value pointed to, not the pointer.',
            bugExplanation: 'Postfix ++ has higher precedence than *, so *p++ increments p itself.',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    int arr[] = {10, 20};\n    int *p = arr;\n    (*p)++;\n    printf("%d\\n", arr[0]);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'If int *p points to address 1000 and sizeof(int) is 4, what address is p + 3?',
                options: ['1012', '1003', '1004', '1016'],
                correctAnswer: '1012',
                explanation: '1000 + 3 * 4 bytes = 1012.'
            }
        ],
        revisionNotes: [
            'p + k advances by k * sizeof(*p) bytes.',
            'Use (*p)++ to increment the target value; *p++ moves the pointer.'
        ]
    },
    {
        slug: 'c-structures',
        title: 'Structures',
        language: 'c',
        difficulty: 'Intermediate',
        moduleSlug: 'c-intermediate',
        moduleTitle: 'Pointers, Memory & Structures',
        estimatedMinutes: 17,
        xpReward: 75,
        introduction: 'A struct groups related variables of different types (like name, age, GPA) into one custom composite record—the building block of linked lists, trees, and OS data models.',
        simpleExplanation: 'Access members of a struct variable using dot notation (s.xp). When holding a pointer to a struct, use the arrow operator (ptr->xp), which is shorthand for (*ptr).xp!',
        realLifeAnalogy: 'A student ID card holding different field types together: a string Name, an int ID, and a double GPA on one physical card.',
        concepts: [
            { term: 'struct & typedef', definition: 'typedef struct { ... } Student; lets you write Student instead of struct Student.' },
            { term: 'Dot (.) vs Arrow (->)', definition: 'Use . on struct values; use -> on struct pointers.' }
        ],
        syntaxExplanation: 'typedef struct { char name[32]; int xp; } Learner;',
        codeExample: {
            title: 'Typedef Struct with Arrow Operator',
            code: `#include <stdio.h>\n\ntypedef struct {\n    char name[32];\n    int xp;\n} Learner;\n\nvoid add_xp(Learner *l, int bonus) {\n    l->xp += bonus;\n}\n\nint main(void) {\n    Learner u = {"Maya", 100};\n    add_xp(&u, 50);\n    printf("%s -> %d XP\\n", u.name, u.xp);\n    return 0;\n}`,
            expectedOutput: 'Maya -> 150 XP',
            explanation: 'Passes struct by pointer to avoid copying and updates xp via ->.'
        },
        lineByLine: [
            { line: 3, code: 'typedef struct {', explanation: 'Creates a clean Learner type alias.' },
            { line: 9, code: 'l->xp += bonus;', explanation: 'Accesses field through struct pointer.' }
        ],
        keywords: pickKeywords('c', ['struct', 'typedef', 'char', 'int', 'void']),
        expectedOutput: 'Maya -> 150 XP',
        commonMistakes: [
            'Forgetting the semicolon after the closing brace } of a struct definition!',
            'Using dot . on a struct pointer instead of arrow ->.'
        ],
        practicalExercise: {
            title: 'Compute Rectangle Area via Struct',
            prompt: 'Define typedef struct { int w, h; } Rect; and print area of Rect r = {6, 7}.',
            starterCode: `#include <stdio.h>\ntypedef struct { int w, h; } Rect;\nint main(void) {\n    Rect r = {6, 7};\n    // Print area\n    return 0;\n}`,
            expectedOutput: '42',
            hint: 'printf("%d\\n", r.w * r.h);'
        },
        debuggingExercise: {
            title: 'Fix Dot vs Arrow on Struct Pointer',
            prompt: 'ptr is a Point*, so ptr.x fails compilation—use ptr->x.',
            buggyCode: `#include <stdio.h>\ntypedef struct { int x, y; } Point;\nvoid print_point(const Point *ptr) {\n    printf("(%d, %d)\\n", ptr.x, ptr.y);\n}\nint main(void) {\n    Point p = {3, 8};\n    print_point(&p);\n    return 0;\n}`,
            expectedOutput: '(3, 8)',
            hint: 'Replace ptr.x and ptr.y with ptr->x and ptr->y.',
            bugExplanation: 'The dot operator works on struct values, whereas struct pointers require ->.',
            solutionCode: `#include <stdio.h>\ntypedef struct { int x, y; } Point;\nvoid print_point(const Point *ptr) {\n    printf("(%d, %d)\\n", ptr->x, ptr->y);\n}\nint main(void) {\n    Point p = {3, 8};\n    print_point(&p);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which operator accesses a field through a struct pointer p?',
                options: ['p->field', 'p.field', 'p::field', 'p&field'],
                correctAnswer: 'p->field',
                explanation: 'p->field is equivalent to (*p).field.'
            }
        ],
        revisionNotes: [
            'Always end struct definitions with a semicolon ;.',
            'Pass large structs by const Struct* pointer for speed.'
        ]
    },
    {
        slug: 'c-unions',
        title: 'Unions',
        language: 'c',
        difficulty: 'Intermediate',
        moduleSlug: 'c-intermediate',
        moduleTitle: 'Pointers, Memory & Structures',
        estimatedMinutes: 14,
        xpReward: 70,
        introduction: 'A union looks like a struct, except ALL members share the exact same memory location—sized to the largest member—making unions ideal for memory-tight embedded systems and tagged variants.',
        simpleExplanation: 'In a struct, int + double takes ~12–16 bytes because every field gets its own space. In a union, they overlap on the same 8 bytes—so you store ONLY one active field at a time!',
        realLifeAnalogy: 'A multi-purpose convertible desk: it can hold either a chessboard OR a dining tray on top at one moment, saving floor space compared to owning two separate tables.',
        concepts: [
            { term: 'Shared Memory', definition: 'sizeof(union) equals the size of its largest field (plus alignment).' },
            { term: 'Tagged Union', definition: 'Pairing an enum tag with a union safely tracks which field is currently active.' }
        ],
        syntaxExplanation: 'union Value { int i; double d; };',
        codeExample: {
            title: 'Memory-Saving Tagged Union',
            code: `#include <stdio.h>\n\ntypedef enum { TYPE_INT, TYPE_DOUBLE } Kind;\ntypedef struct {\n    Kind kind;\n    union { int i; double d; } data;\n} Variant;\n\nint main(void) {\n    Variant v;\n    v.kind = TYPE_INT;\n    v.data.i = 42;\n    printf("Int variant: %d\\n", v.data.i);\n    v.kind = TYPE_DOUBLE;\n    v.data.d = 3.14;\n    printf("Double variant: %.2f (union bytes=%zu)\\n", v.data.d, sizeof(v.data));\n    return 0;\n}`,
            expectedOutput: 'Int variant: 42\nDouble variant: 3.14 (union bytes=8)',
            explanation: 'Shows overlapping storage inside a tagged union.'
        },
        lineByLine: [
            { line: 6, code: 'union { int i; double d; } data;', explanation: 'i and d share the same 8-byte slot.' },
            { line: 14, code: 'v.data.d = 3.14;', explanation: 'Overwrites the shared slot with double 3.14.' }
        ],
        keywords: pickKeywords('c', ['union', 'struct', 'enum', 'typedef', 'sizeof']),
        expectedOutput: 'Int variant: 42\nDouble variant: 3.14 (union bytes=8)',
        commonMistakes: [
            'Writing to one union member and reading a different member simultaneously (undefined / type-punning trap).',
            'Forgetting an enum tag to track which union field holds valid data.'
        ],
        practicalExercise: {
            title: 'Create Int/Char Union',
            prompt: 'Define union Box { int num; char ch; }; assign b.ch = \'Z\'; and print %c.',
            starterCode: `#include <stdio.h>\nunion Box { int num; char ch; };\nint main(void) {\n    union Box b;\n    // Set b.ch = 'Z' and print it\n    return 0;\n}`,
            expectedOutput: 'Z',
            hint: 'b.ch = \'Z\'; printf("%c\\n", b.ch);'
        },
        debuggingExercise: {
            title: 'Fix Stale Union Member Read',
            prompt: 'Reading u.i after overwriting u.f prints garbage float bits as an int! Read the currently active member u.f.',
            buggyCode: `#include <stdio.h>\nunion Data { int i; float f; };\nint main(void) {\n    union Data d;\n    d.i = 10;\n    d.f = 2.5f;\n    printf("%.1f\\n", (double)d.i);\n    return 0;\n}`,
            expectedOutput: '2.5',
            hint: 'Print d.f because d.f was the last member written.',
            bugExplanation: 'Writing d.f overwrote the shared bytes of d.i.',
            solutionCode: `#include <stdio.h>\nunion Data { int i; float f; };\nint main(void) {\n    union Data d;\n    d.i = 10;\n    d.f = 2.5f;\n    printf("%.1f\\n", d.f);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What determines the size of a union in C?',
                options: ['The size of its largest member (with alignment)', 'The sum of all member sizes', 'Always 4 bytes', 'Number of fields x 2'],
                correctAnswer: 'The size of its largest member (with alignment)',
                explanation: 'All union members overlap starting at offset 0.'
            }
        ],
        revisionNotes: [
            'Struct = sum of members; Union = max member size (shared memory).',
            'Always pair unions with a tag enum in production code.'
        ]
    },
    {
        slug: 'c-enumerations',
        title: 'Enumerations',
        language: 'c',
        difficulty: 'Intermediate',
        moduleSlug: 'c-intermediate',
        moduleTitle: 'Pointers, Memory & Structures',
        estimatedMinutes: 13,
        xpReward: 65,
        introduction: 'Enumerations (enum) assign readable names to integer constants—eliminating mysterious magic numbers like status == 2 in switch statements and state machines.',
        simpleExplanation: 'By default enum values start at 0 and increment by 1 (0, 1, 2...), or you can assign explicit integers like HTTP_OK = 200, HTTP_NOT_FOUND = 404.',
        realLifeAnalogy: 'Traffic light states RED, YELLOW, GREEN are vastly clearer to read in code than writing if (light == 1).',
        concepts: [
            { term: 'Auto-Incrementing Constants', definition: 'First enumerator defaults to 0 unless explicitly set.' },
            { term: 'Self-Documenting Code', definition: 'Makes state machines and error codes instantly readable.' }
        ],
        syntaxExplanation: 'typedef enum { BEGINNER, INTERMEDIATE, ADVANCED } Level;',
        codeExample: {
            title: 'Status Enum with Switch',
            code: `#include <stdio.h>\n\ntypedef enum { PENDING = 1, RUNNING, PASSED } Status;\n\nint main(void) {\n    Status s = PASSED;\n    printf("Status code: %d\\n", s);\n    if (s == PASSED) printf("All tests green!\\n");\n    return 0;\n}`,
            expectedOutput: 'Status code: 3\nAll tests green!',
            explanation: 'PENDING=1 causes RUNNING=2 and PASSED=3 automatically.'
        },
        lineByLine: [
            { line: 3, code: 'typedef enum { PENDING = 1, RUNNING, PASSED } Status;', explanation: 'Assigns 1, 2, 3 sequentially.' }
        ],
        keywords: pickKeywords('c', ['enum', 'typedef', 'if', 'int', 'return']),
        expectedOutput: 'Status code: 3\nAll tests green!',
        commonMistakes: [
            'Trying to assign a string to an enum value (C enums are strictly integers!).',
            'Reusing the same enumerator identifier name in two different enums in the same scope.'
        ],
        practicalExercise: {
            title: 'Define Weekday Enum',
            prompt: 'Create enum Day { MON = 1, TUE, WED }; and print WED (3).',
            starterCode: `#include <stdio.h>\nenum Day { MON = 1, TUE, WED };\nint main(void) {\n    // Print WED\n    return 0;\n}`,
            expectedOutput: '3',
            hint: 'printf("%d\\n", WED);'
        },
        debuggingExercise: {
            title: 'Fix Duplicate Enum Value Name Collision',
            prompt: 'Two enums in the same scope share the name OK, causing a redeclaration error! Prefix names cleanly.',
            buggyCode: `#include <stdio.h>\nenum Net { OK = 200, ERR = 500 };\nenum File { OK = 0, FAIL = 1 };\nint main(void) {\n    printf("%d\\n", 200);\n    return 0;\n}`,
            expectedOutput: '200',
            hint: 'Prefix with NET_OK and FILE_OK so enum constants stay globally unique.',
            bugExplanation: 'C enum constants leak into the enclosing namespace, so names must be unique.',
            solutionCode: `#include <stdio.h>\nenum Net { NET_OK = 200, NET_ERR = 500 };\nenum File { FILE_OK = 0, FILE_FAIL = 1 };\nint main(void) {\n    printf("%d\\n", NET_OK);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'output_prediction',
                prompt: 'In enum Color { RED, GREEN = 5, BLUE }; what is the integer value of BLUE?',
                options: ['6', '2', '5', '0'],
                correctAnswer: '6',
                explanation: 'RED=0, GREEN=5, and BLUE auto-increments to 6.'
            }
        ],
        revisionNotes: [
            'Prefix C enum constants (e.g., STATUS_OK) to prevent name collisions.',
            'C enums are backed by integer constants.'
        ]
    },
    {
        slug: 'c-storage-classes',
        title: 'Storage Classes',
        language: 'c',
        difficulty: 'Intermediate',
        moduleSlug: 'c-intermediate',
        moduleTitle: 'Pointers, Memory & Structures',
        estimatedMinutes: 15,
        xpReward: 70,
        introduction: 'Storage classes (auto, static, extern, register) control a variable’s lifetime, initial value, memory placement, and visibility across files.',
        simpleExplanation: 'Normal local (auto) variables vanish when a function exits. A static local variable is initialized ONCE, survives between calls, and remembers its value! extern shares globals across .c files.',
        realLifeAnalogy: 'A normal local variable is a scratchpad erased after each phone call; a static local variable is a private tally counter inside the function’s locked drawer that stays intact between calls.',
        concepts: [
            { term: 'auto (default local)', definition: 'Lives only inside its block; uninitialized by default.' },
            { term: 'static local', definition: 'Zero-initialized once; retains state across repeated calls.' },
            { term: 'extern', definition: 'Declares a global variable defined in another translation unit.' }
        ],
        syntaxExplanation: 'void tick(void) { static int count = 0; count++; }',
        codeExample: {
            title: 'Persistent Local State with static',
            code: `#include <stdio.h>\n\nint next_id(void) {\n    static int counter = 0;\n    counter++;\n    return counter;\n}\n\nint main(void) {\n    printf("IDs: %d, %d, %d\\n", next_id(), next_id(), next_id());\n    return 0;\n}`,
            expectedOutput: 'IDs: 1, 2, 3',
            explanation: 'counter retains its incremented value across three separate function calls.'
        },
        lineByLine: [
            { line: 4, code: 'static int counter = 0;', explanation: 'Initialized only once before first execution; survives returns.' }
        ],
        keywords: pickKeywords('c', ['static', 'int', 'void', 'return']),
        expectedOutput: 'IDs: 1, 2, 3',
        commonMistakes: [
            'Initializing a static variable with a non-constant runtime variable (in C, static initializers must be compile-time constants!).',
            'Overusing mutable globals instead of clean function parameters.'
        ],
        practicalExercise: {
            title: 'Track Function Call Count',
            prompt: 'Make visits() use static int c = 0 and print 1, 2 on two calls.',
            starterCode: `#include <stdio.h>\nvoid visits(void) {\n    // Add static counter and print\n}\nint main(void) {\n    visits();\n    visits();\n    return 0;\n}`,
            expectedOutput: '1\n2',
            hint: 'static int c = 0; printf("%d\\n", ++c);'
        },
        debuggingExercise: {
            title: 'Fix Lost Counter Across Calls',
            prompt: 'Without static, calls resets to 0 on every invocation and always prints 1!',
            buggyCode: `#include <stdio.h>\nint hit(void) {\n    int calls = 0;\n    return ++calls;\n}\nint main(void) {\n    printf("%d %d\\n", hit(), hit());\n    return 0;\n}`,
            expectedOutput: '1 2',
            hint: 'Add static before int calls = 0;.',
            bugExplanation: 'Automatic local variables are recreated fresh on every stack frame.',
            solutionCode: `#include <stdio.h>\nint hit(void) {\n    static int calls = 0;\n    return ++calls;\n}\nint main(void) {\n    printf("%d %d\\n", hit(), hit());\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What does static do to a local variable inside a C function?',
                options: [
                    'Preserves its value between function calls for the entire program lifetime',
                    'Makes it accessible from other functions by name',
                    'Prevents modification (makes it const)',
                    'Stores it on the heap automatically'
                ],
                correctAnswer: 'Preserves its value between function calls for the entire program lifetime',
                explanation: 'static local variables persist in static storage across calls while remaining scoped to the function.'
            }
        ],
        revisionNotes: [
            'static local = persistent state across calls; static global = file-private symbol.',
            'extern links global declarations across multiple .c source files.'
        ]
    },
    {
        slug: 'c-dynamic-memory-allocation',
        title: 'Dynamic Memory Allocation',
        language: 'c',
        difficulty: 'Intermediate',
        moduleSlug: 'c-intermediate',
        moduleTitle: 'Pointers, Memory & Structures',
        estimatedMinutes: 20,
        xpReward: 85,
        introduction: 'When array sizes aren’t known at compile time—or data must outlive a function—C lets you allocate heap memory dynamically via <stdlib.h>: malloc, calloc, realloc, and free.',
        simpleExplanation: 'malloc(n * sizeof(int)) reserves raw uninitialized bytes; calloc(n, sizeof(int)) reserves zeroed bytes; realloc grows or shrinks an existing block; and free(ptr) ALWAYS returns it when done!',
        realLifeAnalogy: 'Renting warehouse space on demand: request exact square footage (malloc), expand your rental later (realloc), and hand the keys back when finished (free) so memory never leaks.',
        concepts: [
            { term: 'malloc vs calloc', definition: 'malloc leaves memory uninitialized; calloc zeroes all bytes.' },
            { term: 'NULL Check', definition: 'Always verify ptr != NULL in case allocation fails.' },
            { term: 'free() & Dangling Pointers', definition: 'Call free(ptr) exactly once, then set ptr = NULL.' }
        ],
        syntaxExplanation: 'int *arr = malloc(n * sizeof(*arr));\nif (!arr) return 1;\n...\nfree(arr); arr = NULL;',
        codeExample: {
            title: 'Dynamic Array with calloc, realloc & free',
            code: `#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *arr = calloc(3, sizeof(int));\n    if (!arr) return 1;\n    arr[0] = 10; arr[1] = 20; arr[2] = 30;\n\n    int *bigger = realloc(arr, 4 * sizeof(int));\n    if (!bigger) { free(arr); return 1; }\n    arr = bigger;\n    arr[3] = 40;\n\n    printf("Items: %d %d %d %d\\n", arr[0], arr[1], arr[2], arr[3]);\n    free(arr);\n    arr = NULL;\n    return 0;\n}`,
            expectedOutput: 'Items: 10 20 30 40',
            explanation: 'Allocates zeroed heap memory, safely resizes via temporary pointer, and frees cleanly.'
        },
        lineByLine: [
            { line: 5, code: 'int *arr = calloc(3, sizeof(int));', explanation: 'Allocates 3 zero-initialized ints on the heap.' },
            { line: 9, code: 'int *bigger = realloc(arr, 4 * sizeof(int));', explanation: 'Assigns realloc to temp variable so original arr isn’t lost on failure.' },
            { line: 15, code: 'free(arr);', explanation: 'Returns heap allocation cleanly without memory leak.' }
        ],
        keywords: pickKeywords('c', ['int', 'sizeof', 'if', 'return']),
        expectedOutput: 'Items: 10 20 30 40',
        commonMistakes: [
            'Forgetting * sizeof(int) inside malloc(n) — allocating 5 bytes instead of 5 integers!',
            'Double-freeing or using memory after calling free(ptr) (use-after-free bug).'
        ],
        practicalExercise: {
            title: 'Allocate & Sum Heap Array',
            prompt: 'Allocate 3 ints with malloc, store 5, 10, 15, print sum 30, and free the pointer.',
            starterCode: `#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    // malloc 3 ints, set 5, 10, 15, print sum, free\n    return 0;\n}`,
            expectedOutput: '30',
            hint: 'int *p = malloc(3 * sizeof(int)); p[0]=5; p[1]=10; p[2]=15; printf("%d\\n", p[0]+p[1]+p[2]); free(p);'
        },
        debuggingExercise: {
            title: 'Fix Missing sizeof Multiplier in malloc',
            prompt: 'malloc(4) only reserves 4 bytes (one int!), overflowing when writing 4 integers!',
            buggyCode: `#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *a = malloc(4);\n    if (!a) return 1;\n    for (int i = 0; i < 4; i++) a[i] = i + 1;\n    printf("%d\\n", a[3]);\n    free(a);\n    return 0;\n}`,
            expectedOutput: '4',
            hint: 'Multiply element count by sizeof(int): malloc(4 * sizeof(int)).',
            bugExplanation: 'malloc takes byte count, not element count.',
            solutionCode: `#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *a = malloc(4 * sizeof(int));\n    if (!a) return 1;\n    for (int i = 0; i < 4; i++) a[i] = i + 1;\n    printf("%d\\n", a[3]);\n    free(a);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which <stdlib.h> function initializes all allocated heap bytes to zero?',
                options: ['calloc', 'malloc', 'realloc', 'free'],
                correctAnswer: 'calloc',
                explanation: 'calloc(count, size) zero-initializes the allocated block.'
            }
        ],
        revisionNotes: [
            'Every malloc/calloc must have a matching free() and NULL check.',
            'Always assign realloc() to a temporary pointer first.'
        ]
    },
    {
        slug: 'c-file-handling',
        title: 'File Handling',
        language: 'c',
        difficulty: 'Intermediate',
        moduleSlug: 'c-intermediate',
        moduleTitle: 'Pointers, Memory & Structures',
        estimatedMinutes: 17,
        xpReward: 75,
        introduction: 'C reads and writes files via FILE* streams in <stdio.h>: fopen(), fprintf(), fgets(), fread(), fwrite(), and fclose().',
        simpleExplanation: 'Always check if fopen() returned NULL (file missing or permission denied), use fgets() to read lines safely without buffer overflow, and always call fclose(fp)!',
        realLifeAnalogy: 'Opening a filing cabinet: check that the drawer actually opened (fp != NULL), read/write pages carefully, and shut the drawer (fclose) so changes flush to disk.',
        concepts: [
            { term: 'FILE *fp', definition: 'Stream handle returned by fopen(path, mode).' },
            { term: 'Safe Reading (fgets)', definition: 'Reads at most size - 1 chars, preventing buffer overflows.' },
            { term: 'fclose(fp)', definition: 'Flushes output buffers and releases the OS file descriptor.' }
        ],
        syntaxExplanation: 'FILE *fp = fopen("data.txt", "w");\nif (fp) { fprintf(fp, "Hi\\n"); fclose(fp); }',
        codeExample: {
            title: 'Write, Read & Remove File Safely',
            code: `#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen("c_notes.txt", "w");\n    if (!fp) return 1;\n    fprintf(fp, "CodeMaster C File IO\\n");\n    fclose(fp);\n\n    fp = fopen("c_notes.txt", "r");\n    if (!fp) return 1;\n    char buf[64];\n    if (fgets(buf, sizeof(buf), fp)) {\n        printf("Read: %s", buf);\n    }\n    fclose(fp);\n    remove("c_notes.txt");\n    return 0;\n}`,
            expectedOutput: 'Read: CodeMaster C File IO',
            explanation: 'Demonstrates safe fopen NULL checks, fprintf, fgets, fclose, and cleanup.'
        },
        lineByLine: [
            { line: 5, code: 'if (!fp) return 1;', explanation: 'Guards against file open failures.' },
            { line: 12, code: 'if (fgets(buf, sizeof(buf), fp)) {', explanation: 'Bounds-safe line read capped at sizeof(buf).' }
        ],
        keywords: pickKeywords('c', ['char', 'if', 'sizeof', 'return']),
        expectedOutput: 'Read: CodeMaster C File IO',
        commonMistakes: [
            'Calling fprintf or fgets when fopen returned NULL (Segfault!).',
            'Forgetting fclose(fp) before reopening the same file for reading.'
        ],
        practicalExercise: {
            title: 'Write & Read Integer from File',
            prompt: 'Write 777 to "num.txt" with fprintf, read it back with fscanf, print it, and remove("num.txt").',
            starterCode: `#include <stdio.h>\nint main(void) {\n    // Write 777 to num.txt, read back with fscanf, print, remove\n    return 0;\n}`,
            expectedOutput: '777',
            hint: 'FILE *f = fopen("num.txt","w"); fprintf(f,"%d",777); fclose(f); f=fopen("num.txt","r"); int v; fscanf(f,"%d",&v); printf("%d\\n",v); fclose(f); remove("num.txt");'
        },
        debuggingExercise: {
            title: 'Fix Missing NULL Check & Unclosed File',
            prompt: 'Writing to a file opened in "r" (read-only) fails or ignores writes; open in "w" first and close before reading!',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen("test.txt", "r");\n    if (!fp) { printf("Open failed\\n"); return 0; }\n    fclose(fp);\n    return 0;\n}`,
            expectedOutput: 'OK',
            hint: 'Open "test.txt" with "w" mode, write "OK", close, read back, and remove.',
            bugExplanation: 'Opening a nonexistent file in "r" mode returns NULL instead of creating it.',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen("test.txt", "w");\n    if (!fp) return 1;\n    fprintf(fp, "OK\\n");\n    fclose(fp);\n    fp = fopen("test.txt", "r");\n    char b[16];\n    if (fp && fgets(b, sizeof(b), fp)) printf("%s", b);\n    if (fp) fclose(fp);\n    remove("test.txt");\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What does fopen() return when it fails to open a file?',
                options: ['NULL', '-1', '0', 'Empty string'],
                correctAnswer: 'NULL',
                explanation: 'Always check if (fp == NULL) before reading/writing.'
            }
        ],
        revisionNotes: [
            'Always check fp != NULL after fopen().',
            'Prefer fgets() over unsafe unbounded reads, and always call fclose(fp).'
        ]
    },
    {
        slug: 'c-preprocessor-directives',
        title: 'Preprocessor Directives',
        language: 'c',
        difficulty: 'Intermediate',
        moduleSlug: 'c-intermediate',
        moduleTitle: 'Pointers, Memory & Structures',
        estimatedMinutes: 15,
        xpReward: 70,
        introduction: 'Before C compiles, the preprocessor runs text transformations: #include inserts headers, #define creates constants or inline macros, and #ifdef / #ifndef control conditional compilation and header guards.',
        simpleExplanation: 'Function-like macros like #define MAX(a, b) ((a) > (b) ? (a) : (b)) MUST wrap every parameter and the whole expression in parentheses so math operator precedence doesn’t break!',
        realLifeAnalogy: 'Find-and-Replace on steroids before sending a manuscript to the printer, plus conditional switches to print English or Spanish editions.',
        concepts: [
            { term: '#include & Header Guards', definition: '#ifndef HEADER_H / #define HEADER_H / #endif prevents duplicate inclusion.' },
            { term: 'Macro Parentheses Rule', definition: 'Wrap every macro parameter (x) and full body ((x)*(x)).' },
            { term: 'Conditional Compilation', definition: '#ifdef DEBUG ... #endif enables debug logs only in dev builds.' }
        ],
        syntaxExplanation: '#define SQUARE(x) ((x) * (x))',
        codeExample: {
            title: 'Safe Macros & Conditional Compilation',
            code: `#include <stdio.h>\n\n#define SQUARE(x) ((x) * (x))\n#define ENABLE_LOGS 1\n\nint main(void) {\n#if ENABLE_LOGS\n    printf("Log: Debug enabled\\n");\n#endif\n    printf("Square(2+3) = %d\\n", SQUARE(2 + 3));\n    return 0;\n}`,
            expectedOutput: 'Log: Debug enabled\nSquare(2+3) = 25',
            explanation: 'Parentheses in SQUARE(x) ensure 2+3 evaluates to 5 before squaring (25).'
        },
        lineByLine: [
            { line: 3, code: '#define SQUARE(x) ((x) * (x))', explanation: 'Parentheses safeguard compound expressions like 2 + 3.' },
            { line: 7, code: '#if ENABLE_LOGS', explanation: 'Includes debug printf only if ENABLE_LOGS is non-zero.' }
        ],
        keywords: pickKeywords('c', ['int', 'void', 'return']),
        expectedOutput: 'Log: Debug enabled\nSquare(2+3) = 25',
        commonMistakes: [
            'Writing #define SQ(x) x * x — then SQ(2 + 3) expands to 2 + 3 * 2 + 3 = 11 instead of 25!',
            'Passing side-effect expressions like SQ(i++) to macros (evaluates i++ twice!).'
        ],
        practicalExercise: {
            title: 'Write Safe MAX Macro',
            prompt: 'Define #define MAX(a, b) (((a) > (b)) ? (a) : (b)) and print MAX(10 + 5, 12).',
            starterCode: `#include <stdio.h>\n// Define MAX(a, b)\nint main(void) {\n    printf("%d\\n", MAX(10 + 5, 12));\n    return 0;\n}`,
            expectedOutput: '15',
            hint: '#define MAX(a, b) (((a) > (b)) ? (a) : (b))'
        },
        debuggingExercise: {
            title: 'Fix Unparenthesized Macro Precedence Bug',
            prompt: 'DOUBLE(3 + 2) expands to 2 * 3 + 2 = 8 instead of 10! Add parentheses around (x) and the body.',
            buggyCode: `#include <stdio.h>\n#define DOUBLE(x) 2 * x\nint main(void) {\n    printf("%d\\n", DOUBLE(3 + 2));\n    return 0;\n}`,
            expectedOutput: '10',
            hint: 'Change macro to #define DOUBLE(x) (2 * (x)).',
            bugExplanation: '2 * 3 + 2 runs multiplication before addition unless x is wrapped in parentheses.',
            solutionCode: `#include <stdio.h>\n#define DOUBLE(x) (2 * (x))\nint main(void) {\n    printf("%d\\n", DOUBLE(3 + 2));\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'output_prediction',
                prompt: 'Given #define MUL(a, b) a * b, what does MUL(1 + 2, 3 + 4) evaluate to?',
                options: ['11', '21', '9', '15'],
                correctAnswer: '11',
                explanation: 'It expands verbatim to 1 + 2 * 3 + 4 = 1 + 6 + 4 = 11!'
            }
        ],
        revisionNotes: [
            'Wrap all macro arguments and bodies in parentheses.',
            'Prefer static inline functions in C11 for type-safe helpers without macro side-effect traps.'
        ]
    }
];
