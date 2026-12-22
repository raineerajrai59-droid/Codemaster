import { pickKeywords } from './helpers.js';
export const cBeginnerLessons = [
    {
        slug: 'c-introduction-to-c',
        title: 'Introduction to C',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 12,
        xpReward: 50,
        introduction: 'Created by Dennis Ritchie at Bell Labs in 1972, C is the bedrock of modern computing—powering operating systems (Linux, Windows kernels), compilers, databases, and embedded firmware.',
        simpleExplanation: 'C gives you direct, high-speed control over CPU and memory without hiding how the machine works. Learning C makes you deeply understand pointers, memory, and performance in every other language.',
        realLifeAnalogy: 'If Python is driving an automatic car and Java is driving a luxury hybrid, C is driving a Formula-1 manual transmission where you feel every gear and control the engine directly.',
        concepts: [
            { term: 'Compiled Native Speed', definition: 'GCC translates C directly into machine CPU instructions.' },
            { term: 'Low-Level Control', definition: 'Direct access to bytes, pointers, structs, and heap memory.' },
            { term: 'Portability', definition: 'Standard C11 compiles cleanly across ARM, x86, servers, and microcontrollers.' }
        ],
        syntaxExplanation: '#include <stdio.h> loads standard input/output functions like printf(). Execution starts at int main(void).',
        codeExample: {
            title: 'Classic C Greeting',
            code: `#include <stdio.h>\n\nint main(void) {\n    printf("Welcome to C on CodeMaster!\\n");\n    printf("Year created: %d\\n", 1972);\n    return 0;\n}`,
            expectedOutput: 'Welcome to C on CodeMaster!\nYear created: 1972',
            explanation: 'Includes stdio.h, prints formatted strings with %d placeholder, and returns exit status 0.'
        },
        lineByLine: [
            { line: 1, code: '#include <stdio.h>', explanation: 'Imports Standard I/O header declaring printf().' },
            { line: 3, code: 'int main(void) {', explanation: 'Program entry point returning an integer status.' },
            { line: 4, code: 'printf("Welcome to C on CodeMaster!\\n");', explanation: 'Prints text; \\n inserts a newline.' },
            { line: 6, code: 'return 0;', explanation: 'Signals successful program exit to the operating system.' }
        ],
        keywords: pickKeywords('c', ['int', 'void', 'return']),
        expectedOutput: 'Welcome to C on CodeMaster!\nYear created: 1972',
        commonMistakes: [
            'Forgetting #include <stdio.h> when calling printf().',
            'Missing semicolons (;) or forgetting return 0; at the end of main.'
        ],
        practicalExercise: {
            title: 'Print Your C Milestone',
            prompt: 'Print "Learning C!" on line 1 and "Exit Ready" on line 2.',
            starterCode: `#include <stdio.h>\nint main(void) {\n    printf("Learning C!\\n");\n    // Add second printf\n    return 0;\n}`,
            expectedOutput: 'Learning C!\nExit Ready',
            hint: 'printf("Exit Ready\\n");'
        },
        debuggingExercise: {
            title: 'Fix Missing Header & Semicolon',
            prompt: 'This C code omits stdio.h and misses a semicolon.',
            buggyCode: `int main(void) {\n    printf("C Rocks!\\n")\n    return 0;\n}`,
            expectedOutput: 'C Rocks!',
            hint: 'Add #include <stdio.h> at top and ; after printf(...).',
            bugExplanation: 'printf is declared in <stdio.h>, and C statements require trailing semicolons.',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    printf("C Rocks!\\n");\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What does return 0; at the end of main() tell the operating system?',
                options: ['The program completed successfully without errors', 'The output is zero', 'Restart main()', 'Clear RAM'],
                correctAnswer: 'The program completed successfully without errors',
                explanation: 'Exit code 0 indicates success; non-zero exit codes indicate errors.'
            }
        ],
        revisionNotes: [
            'Include <stdio.h> for printf and scanf.',
            'main returns int (0 for success).'
        ]
    },
    {
        slug: 'c-structure-of-a-c-program',
        title: 'Structure of a C Program',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 12,
        xpReward: 45,
        introduction: 'Every C file follows a clear, predictable layout: preprocessor directives (#include, #define), global declarations/prototypes, the main() function, and helper functions.',
        simpleExplanation: 'C reads top-to-bottom. Header files go first so the compiler knows library functions, constants go next, then function declarations (or definitions), and main() orchestrates execution.',
        realLifeAnalogy: 'Like a formal book: Title & Table of Contents (#include / prototypes), Chapter 1 (main), and Appendix helper chapters (functions).',
        concepts: [
            { term: 'Preprocessor Section', definition: '#include <...> and #define MAX 100 run before compilation.' },
            { term: 'Function Prototypes', definition: 'Forward declarations telling the compiler a function’s signature before its body.' },
            { term: 'main() Function', definition: 'Mandatory entry point executed first when the compiled binary launches.' }
        ],
        syntaxExplanation: '#include <stdio.h>\n#define VERSION 1\nint helper(void);\nint main(void) { ... }',
        codeExample: {
            title: 'Complete Structured C Program',
            code: `#include <stdio.h>\n#define COURSE_COUNT 3\n\nvoid banner(void);\n\nint main(void) {\n    banner();\n    printf("Tracks available: %d\\n", COURSE_COUNT);\n    return 0;\n}\n\nvoid banner(void) {\n    printf("=== CodeMaster C ===\\n");\n}`,
            expectedOutput: '=== CodeMaster C ===\nTracks available: 3',
            explanation: 'Separates #include, #define constant, prototype, main(), and helper definition.'
        },
        lineByLine: [
            { line: 2, code: '#define COURSE_COUNT 3', explanation: 'Defines a symbolic preprocessor constant.' },
            { line: 4, code: 'void banner(void);', explanation: 'Prototype informing the compiler of banner() before main calls it.' },
            { line: 12, code: 'void banner(void) {', explanation: 'Actual function implementation placed below main.' }
        ],
        keywords: pickKeywords('c', ['int', 'void', 'return']),
        expectedOutput: '=== CodeMaster C ===\nTracks available: 3',
        commonMistakes: [
            'Calling a helper function placed below main() without declaring a prototype above main().',
            'Putting a semicolon after #define COURSE_COUNT 3; (injects an unexpected semicolon wherever used!).'
        ],
        practicalExercise: {
            title: 'Add a Prototype & Call Footer',
            prompt: 'Declare prototype void footer(void); above main, call it after printf, and define it below main printing "Done".',
            starterCode: `#include <stdio.h>\n// Declare prototype\nint main(void) {\n    printf("Start\\n");\n    // Call footer()\n    return 0;\n}\n// Define footer()\n`,
            expectedOutput: 'Start\nDone',
            hint: 'void footer(void); above main, footer(); inside main, void footer(void) { printf("Done\\n"); } below.'
        },
        debuggingExercise: {
            title: 'Fix #define Trailing Semicolon Bug',
            prompt: 'Putting ; at the end of #define RATE 10 expands RATE into "10;" inside an arithmetic expression!',
            buggyCode: `#include <stdio.h>\n#define RATE 10;\nint main(void) {\n    int total = RATE * 2;\n    printf("%d\\n", total);\n    return 0;\n}`,
            expectedOutput: '20',
            hint: 'Remove the semicolon on the #define line.',
            bugExplanation: 'Preprocessor macros perform raw text substitution, so RATE * 2 became 10; * 2.',
            solutionCode: `#include <stdio.h>\n#define RATE 10\nint main(void) {\n    int total = RATE * 2;\n    printf("%d\\n", total);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Why should #define constants NOT end with a semicolon?',
                options: [
                    'The preprocessor substitutes the macro text verbatim into expressions',
                    'Semicolons cause segmentation faults',
                    'GCC automatically adds semicolons',
                    'C forbids constants'
                ],
                correctAnswer: 'The preprocessor substitutes the macro text verbatim into expressions',
                explanation: 'A trailing ; breaks arithmetic or function arguments where the macro expands.'
            }
        ],
        revisionNotes: [
            'Order: #include/#define -> Prototypes -> main() -> Helper functions.',
            'Never add semicolons to #include or #define directives.'
        ]
    },
    {
        slug: 'c-compilation-process',
        title: 'Compilation Process',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 14,
        xpReward: 50,
        introduction: 'Understanding the 4 stages of C compilation—Preprocessing, Compiling, Assembling, and Linking—explains why compiler errors and linker errors are completely different!',
        simpleExplanation: '1) Preprocessor expands #include and #define (.i). 2) Compiler checks C syntax/types and emits assembly (.s). 3) Assembler converts assembly to object machine code (.o). 4) Linker combines your .o with libraries like printf or math (-lm) into an executable.',
        realLifeAnalogy: 'Building a car: 1) Unpack parts list (Preprocessor), 2) Draft precise part molds (Compiler), 3) Forge metal parts (Assembler), 4) Bolt engine, wheels, and external tires together (Linker).',
        concepts: [
            { term: 'Compiler Error', definition: 'Syntax or type mismatch caught before machine code generation.' },
            { term: 'Linker Error (undefined reference)', definition: 'Function prototype existed, but the actual function body or library (-lm) was missing.' },
            { term: 'GCC Flags', definition: '-Wall -Wextra -std=c11 turn on essential safety warnings.' }
        ],
        syntaxExplanation: 'gcc -Wall -std=c11 main.c -o program -lm',
        codeExample: {
            title: 'Linking Standard Math Library (<math.h>)',
            code: `#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double root = sqrt(81.0);\n    double power = pow(2.0, 5.0);\n    printf("sqrt(81) = %.0f, 2^5 = %.0f\\n", root, power);\n    return 0;\n}`,
            expectedOutput: 'sqrt(81) = 9, 2^5 = 32',
            explanation: 'Demonstrates using <math.h> functions linked cleanly with -lm.'
        },
        lineByLine: [
            { line: 2, code: '#include <math.h>', explanation: 'Includes declarations for sqrt() and pow() during preprocessing.' },
            { line: 5, code: 'double root = sqrt(81.0);', explanation: 'Calls linked math library implementation.' }
        ],
        keywords: pickKeywords('c', ['int', 'double', 'void', 'return']),
        expectedOutput: 'sqrt(81) = 9, 2^5 = 32',
        commonMistakes: [
            'Declaring a prototype void foo(void); and calling foo() without ever defining void foo(void) { ... } (Linker error!).',
            'Ignoring compiler warnings that pinpoint uninitialized variables.'
        ],
        practicalExercise: {
            title: 'Compute Hypotenuse with sqrt()',
            prompt: 'Use sqrt(3*3 + 4*4) from <math.h> and print "Hypotenuse: 5".',
            starterCode: `#include <stdio.h>\n#include <math.h>\nint main(void) {\n    // Compute sqrt(3*3 + 4*4) and print\n    return 0;\n}`,
            expectedOutput: 'Hypotenuse: 5',
            hint: 'printf("Hypotenuse: %.0f\\n", sqrt(3*3 + 4*4));'
        },
        debuggingExercise: {
            title: 'Fix Undefined Reference Linker Error',
            prompt: 'Prototype compute() is declared and called, but its function definition was never written!',
            buggyCode: `#include <stdio.h>\nint compute(int x);\nint main(void) {\n    printf("%d\\n", compute(6));\n    return 0;\n}`,
            expectedOutput: '36',
            hint: 'Implement int compute(int x) { return x * x; } below main.',
            bugExplanation: 'The compiler accepted the prototype, but the linker failed because compute() had no implementation.',
            solutionCode: `#include <stdio.h>\nint compute(int x);\nint main(void) {\n    printf("%d\\n", compute(6));\n    return 0;\n}\nint compute(int x) {\n    return x * x;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What is the correct order of the 4 stages of C compilation?',
                options: [
                    'Preprocessing -> Compilation -> Assembly -> Linking',
                    'Linking -> Assembly -> Compilation -> Preprocessing',
                    'Compilation -> Preprocessing -> Linking -> Assembly',
                    'Assembly -> Linking -> Preprocessing -> Compilation'
                ],
                correctAnswer: 'Preprocessing -> Compilation -> Assembly -> Linking',
                explanation: 'First # directives expand, then C compiles to assembly, assembles to .o, and links into an executable.'
            }
        ],
        revisionNotes: [
            '4 stages: Preprocess (.i) -> Compile (.s) -> Assemble (.o) -> Link (executable).',
            'Always compile with -Wall -Wextra to catch subtle bugs early.'
        ]
    },
    {
        slug: 'c-variables-and-constants',
        title: 'Variables and Constants',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 14,
        xpReward: 50,
        introduction: 'In C, local variables are NOT automatically zeroed—reading an uninitialized variable produces unpredictable garbage values. Always initialize variables and lock constants with const.',
        simpleExplanation: 'Declaring int x; reserves 4 bytes of RAM containing whatever leftover bits were there before! Always assign an initial value like int x = 0;, and use const for values that must never change.',
        realLifeAnalogy: 'Renting a hotel whiteboard: if you don’t wipe it clean when checking in (= 0), whatever the previous guest wrote is still there (garbage value)!',
        concepts: [
            { term: 'Uninitialized Memory', definition: 'Local automatic variables hold indeterminate garbage until assigned.' },
            { term: 'const Keyword', definition: 'Creates a typed, compiler-enforced read-only constant.' },
            { term: '#define vs const', definition: 'const has type checking and scope; #define is global text substitution.' }
        ],
        syntaxExplanation: 'const double TAX_RATE = 0.08;\nint count = 0;',
        codeExample: {
            title: 'Typed Constants & Safe Initialization',
            code: `#include <stdio.h>\n\nint main(void) {\n    const int MAX_LIVES = 3;\n    int current_lives = MAX_LIVES;\n    current_lives--;\n    printf("Lives left: %d / %d\\n", current_lives, MAX_LIVES);\n    return 0;\n}`,
            expectedOutput: 'Lives left: 2 / 3',
            explanation: 'Uses const for MAX_LIVES and safely initializes current_lives.'
        },
        lineByLine: [
            { line: 4, code: 'const int MAX_LIVES = 3;', explanation: 'Compiler prevents reassigning MAX_LIVES later.' },
            { line: 5, code: 'int current_lives = MAX_LIVES;', explanation: 'Initializes mutable copy to 3.' }
        ],
        keywords: pickKeywords('c', ['const', 'int', 'return']),
        expectedOutput: 'Lives left: 2 / 3',
        commonMistakes: [
            'Accumulating sum += x; when int sum; was never initialized to 0.',
            'Attempting to modify a const variable later in code.'
        ],
        practicalExercise: {
            title: 'Circle Area with Const PI',
            prompt: 'Declare const double PI = 3.14; and int r = 5; then print area (78.50).',
            starterCode: `#include <stdio.h>\nint main(void) {\n    // Declare const double PI = 3.14 and int r = 5\n    return 0;\n}`,
            expectedOutput: '78.50',
            hint: 'const double PI = 3.14; int r = 5; printf("%.2f\\n", PI * r * r);'
        },
        debuggingExercise: {
            title: 'Fix Uninitialized Accumulator & Const Mutation',
            prompt: 'sum starts uninitialized and code tries to reassign const LIMIT.',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    const int LIMIT = 10;\n    LIMIT = 20;\n    printf("%d\\n", LIMIT);\n    return 0;\n}`,
            expectedOutput: '20',
            hint: 'Remove const if LIMIT needs to change, or make a separate mutable variable.',
            bugExplanation: 'Reassigning a const-qualified variable causes a compilation error.',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    int limit = 10;\n    limit = 20;\n    printf("%d\\n", limit);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What initial value does an uninitialized local int x; contain in C?',
                options: ['Indeterminate garbage data from memory', 'Always 0', 'NULL', '-1'],
                correctAnswer: 'Indeterminate garbage data from memory',
                explanation: 'Local stack variables in C are not zero-initialized automatically.'
            }
        ],
        revisionNotes: [
            'Always initialize local variables before reading them.',
            'Prefer const over #define when you want type safety and scoping.'
        ]
    },
    {
        slug: 'c-data-types',
        title: 'Data Types',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 15,
        xpReward: 50,
        introduction: 'C gives you exact control over memory footprint and signedness via int, char, float, double, short, long, unsigned, and sizeof().',
        simpleExplanation: 'Choosing the right data type saves RAM on small devices and prevents overflow. sizeof(type) tells you the exact byte size on your system!',
        realLifeAnalogy: 'Packing luggage: you use a small pouch (char, 1 byte) for coins, a backpack (int, 4 bytes) for books, and a large suitcase (double, 8 bytes) for precision gear.',
        concepts: [
            { term: 'Basic Types', definition: 'char (1 byte), int (typically 4 bytes), float (4 bytes), double (8 bytes).' },
            { term: 'Type Modifiers', definition: 'short, long, signed, unsigned adjust range (e.g. unsigned int stores 0..4.29B).' },
            { term: 'sizeof Operator', definition: 'Returns size in bytes (printed with %zu format specifier).' }
        ],
        syntaxExplanation: 'printf("int bytes: %zu\\n", sizeof(int));',
        codeExample: {
            title: 'Inspecting C Data Type Sizes & Formats',
            code: `#include <stdio.h>\n\nint main(void) {\n    char letter = 'C';\n    int count = 42;\n    float ratio = 3.5f;\n    double exact = 99.125;\n\n    printf("char=%c (%zuB), int=%d (%zuB)\\n", letter, sizeof(letter), count, sizeof(count));\n    printf("float=%.1f, double=%.3f (%zuB)\\n", ratio, exact, sizeof(exact));\n    return 0;\n}`,
            expectedOutput: 'char=C (1B), int=42 (4B)\nfloat=3.5, double=99.125 (8B)',
            explanation: 'Shows format specifiers %c, %d, %f, %zu and exact byte sizes via sizeof.'
        },
        lineByLine: [
            { line: 4, code: "char letter = 'C';", explanation: '1-byte ASCII character.' },
            { line: 9, code: 'printf("char=%c (%zuB), int=%d (%zuB)\\n", ...);', explanation: 'Uses %zu for size_t returned by sizeof.' }
        ],
        keywords: pickKeywords('c', ['char', 'int', 'float', 'double', 'sizeof']),
        expectedOutput: 'char=C (1B), int=42 (4B)\nfloat=3.5, double=99.125 (8B)',
        commonMistakes: [
            'Using %d in printf to print a double (produces garbage!).',
            'Signed integer overflow or assigning negative values to unsigned int.'
        ],
        practicalExercise: {
            title: 'Print Double & Char Sizes',
            prompt: 'Print sizeof(char) and sizeof(double) as "1 8".',
            starterCode: `#include <stdio.h>\nint main(void) {\n    // Print sizeof(char) and sizeof(double)\n    return 0;\n}`,
            expectedOutput: '1 8',
            hint: 'printf("%zu %zu\\n", sizeof(char), sizeof(double));'
        },
        debuggingExercise: {
            title: 'Fix Wrong Format Specifier',
            prompt: 'Printing a double with %d prints corrupted integer bits instead of 4.75!',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    double gpa = 3.75;\n    printf("GPA: %d\\n", gpa);\n    return 0;\n}`,
            expectedOutput: 'GPA: 3.75',
            hint: 'Use %.2f for double in printf.',
            bugExplanation: '%d expects an int on the stack/register while gpa is an 8-byte double.',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    double gpa = 3.75;\n    printf("GPA: %.2f\\n", gpa);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which printf format specifier matches a single char value?',
                options: ['%c', '%s', '%d', '%f'],
                correctAnswer: '%c',
                explanation: '%c prints a single char; %s prints a null-terminated char array string.'
            }
        ],
        revisionNotes: [
            'Match printf specifiers strictly: %d (int), %c (char), %f (float/double), %s (string), %zu (size_t).',
            'Use sizeof() for portable memory calculations.'
        ]
    },
    {
        slug: 'c-keywords-and-identifiers',
        title: 'Keywords and Identifiers',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 12,
        xpReward: 45,
        introduction: 'ANSI C has 32 core reserved keywords (auto, break, case, char, const, continue, default, do, double, else, enum, extern, float, for, goto, if, int, long, register, return, short, signed, sizeof, static, struct, switch, typedef, union, unsigned, void, volatile, while).',
        simpleExplanation: 'You cannot name variables after any reserved keyword. Identifiers start with a letter or underscore (_) followed by letters, digits, or underscores—and C is strictly case-sensitive.',
        realLifeAnalogy: 'Reserved street signs cannot be used as shop names, and "Main" vs "main" are treated as completely separate labels.',
        concepts: [
            { term: '32 Core Keywords', definition: 'Plus C99/C11 additions like inline, restrict, _Bool.' },
            { term: 'Identifier Rules', definition: 'Start with [A-Za-z_]; avoid leading double underscores __ reserved for compilers.' }
        ],
        syntaxExplanation: 'Valid: item_count, maxValue, _index. Invalid: 9lives, float, my-var.',
        codeExample: {
            title: 'Clean C Identifiers & Keywords',
            code: `#include <stdio.h>\n\nint main(void) {\n    int total_score = 94;\n    int Total_Score = 100;\n    printf("Lower: %d, Title: %d\\n", total_score, Total_Score);\n    return 0;\n}`,
            expectedOutput: 'Lower: 94, Title: 100',
            explanation: 'Demonstrates case-sensitivity and snake_case naming in C.'
        },
        lineByLine: [
            { line: 4, code: 'int total_score = 94;', explanation: 'Standard snake_case identifier.' },
            { line: 5, code: 'int Total_Score = 100;', explanation: 'Distinct identifier because C is case-sensitive.' }
        ],
        keywords: pickKeywords('c', ['int', 'void', 'return']),
        expectedOutput: 'Lower: 94, Title: 100',
        commonMistakes: [
            'Using keywords like register, union, or switch as variable names.',
            'Starting names with _ followed by an uppercase letter (reserved by the C standard library!).'
        ],
        practicalExercise: {
            title: 'Declare Descriptive Identifiers',
            prompt: 'Declare int user_level = 5 and int max_xp = 500, then print "Level 5: 500".',
            starterCode: `#include <stdio.h>\nint main(void) {\n    // Declare variables and print\n    return 0;\n}`,
            expectedOutput: 'Level 5: 500',
            hint: 'int user_level = 5, max_xp = 500; printf("Level %d: %d\\n", user_level, max_xp);'
        },
        debuggingExercise: {
            title: 'Fix Keyword Used as Variable Name',
            prompt: '"return" and "default" are C keywords and cannot be used as variable names.',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    int default = 7;\n    printf("%d\\n", default);\n    return 0;\n}`,
            expectedOutput: '7',
            hint: 'Rename default to default_val.',
            bugExplanation: 'default is a reserved keyword in C (used in switch statements).',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    int default_val = 7;\n    printf("%d\\n", default_val);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which of these is a valid C identifier?',
                options: ['student_xp_2', '2student_xp', 'while', 'student-xp'],
                correctAnswer: 'student_xp_2',
                explanation: 'Identifiers start with letters/underscores and cannot contain hyphens or match keywords.'
            }
        ],
        revisionNotes: [
            'C has 32 classic keywords (all lowercase).',
            'Never start personal identifiers with double underscore __.'
        ]
    },
    {
        slug: 'c-operators',
        title: 'Operators',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 15,
        xpReward: 50,
        introduction: 'C operators cover arithmetic (+, -, *, /, %), increment/decrement (++i vs i++), relational (==, !=, <, >), logical (&&, ||, !), and ternary (?:).',
        simpleExplanation: 'In C, relational and logical operators return integer 1 for true and 0 for false! Also remember ++i increments BEFORE using the value, while i++ returns the old value first then increments.',
        realLifeAnalogy: 'Pre-increment (++i) is adding $1 to your wallet BEFORE buying lunch; post-increment (i++) is checking your balance first and adding $1 right after.',
        concepts: [
            { term: 'Pre vs Post Increment', definition: '++a increments then yields new value; a++ yields old value then increments.' },
            { term: 'Truth Values in C', definition: '0 is false; any non-zero value is true.' },
            { term: 'Explicit Cast (double)', definition: '(double) a / b avoids integer division truncation.' }
        ],
        syntaxExplanation: 'int x = 5; int y = ++x; // x=6, y=6  vs  int z = x++; // z=6, x=7',
        codeExample: {
            title: 'C Operators & Casting',
            code: `#include <stdio.h>\n\nint main(void) {\n    int a = 15, b = 4;\n    printf("Div: %d, Mod: %d, Float: %.2f\\n", a / b, a % b, (double)a / b);\n    int x = 5;\n    printf("Post: %d, Now: %d\\n", x++, x);\n    printf("Logic: %d\\n", (a > 10 && b < 10));\n    return 0;\n}`,
            expectedOutput: 'Div: 3, Mod: 3, Float: 3.75\nPost: 5, Now: 6\nLogic: 1',
            explanation: 'Note: prints "Div: 3, Mod: 3, Float: 3.75" — demonstrating integer vs double division, x++, and 1/0 boolean result.'
        },
        lineByLine: [
            { line: 5, code: 'printf("Div: %d, Mod: %d, Float: %.2f\\n", a / b, a % b, (double)a / b);', explanation: '15/4=3, 15%4=3, (double)15/4=3.75.' },
            { line: 7, code: 'printf("Post: %d, Now: %d\\n", x++, x);', explanation: 'Demonstrates post-increment evaluation.' }
        ],
        keywords: pickKeywords('c', ['int', 'double', 'return']),
        expectedOutput: 'Div: 3, Mod: 3, Float: 3.75\nPost: 5, Now: 6\nLogic: 1',
        commonMistakes: [
            'Writing if (x = 5) instead of if (x == 5) — C allows assignment inside if and treats 5 as true!',
            'Using ++x and x inside the same printf argument list (unspecified argument evaluation order — keep them in separate statements!).'
        ],
        practicalExercise: {
            title: 'Exact Average in C',
            prompt: 'Compute exact floating average of int a = 7, b = 2 and print "4.50".',
            starterCode: `#include <stdio.h>\nint main(void) {\n    int a = 7, b = 2;\n    // Print exact average %.2f\n    return 0;\n}`,
            expectedOutput: '4.50',
            hint: 'printf("%.2f\\n", (a + b) / 2.0);'
        },
        debuggingExercise: {
            title: 'Fix Assignment Inside Condition Bug',
            prompt: 'if (flag = 0) assigns 0 to flag instead of testing equality! Fix to ==.',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    int x = 10;\n    if (x = 5) {\n        printf("x is 5\\n");\n    } else {\n        printf("x is not 5\\n");\n    }\n    return 0;\n}`,
            expectedOutput: 'x is not 5',
            hint: 'Change x = 5 to x == 5.',
            bugExplanation: 'if (x = 5) overwrites x with 5 (which is non-zero / true) instead of comparing.',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    int x = 10;\n    if (x == 5) {\n        printf("x is 5\\n");\n    } else {\n        printf("x is not 5\\n");\n    }\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'output_prediction',
                prompt: 'What does (10 > 3 && 5 == 5) evaluate to in C?',
                options: ['1', '0', 'true', '5'],
                correctAnswer: '1',
                explanation: 'Logical expressions in C evaluate to integer 1 (true) or 0 (false).'
            }
        ],
        revisionNotes: [
            'Always use == inside conditions, never =.',
            'Cast to (double) before dividing two integers if decimals are needed.'
        ]
    },
    {
        slug: 'c-input-and-output',
        title: 'Input and Output',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 15,
        xpReward: 50,
        introduction: 'C handles formatted console I/O with printf() for output and scanf() / fgets() for safe input—requiring memory addresses (&variable) when reading values.',
        simpleExplanation: 'printf() needs the variable’s value, so you pass x. scanf() needs to write into memory, so you MUST pass the address of x using &x (except arrays/strings, which already decay to pointers)!',
        realLifeAnalogy: 'printf() is reading a letter aloud (you hand over the letter); scanf() is receiving mail (you hand over your street address &box so the carrier can put new mail inside).',
        concepts: [
            { term: 'Address-of Operator &', definition: 'Passes the variable’s memory address to scanf("%d", &num).' },
            { term: 'fgets() for Strings', definition: 'Safer than gets() or unbounded scanf("%s") because it caps max bytes read.' },
            { term: 'Format Specifiers', definition: '%d, %f, %lf (for scanf double!), %c, %s.' }
        ],
        syntaxExplanation: 'int n; scanf("%d", &n); printf("Value: %d\\n", n);',
        codeExample: {
            title: 'Formatted Output & Safe Input Parsing',
            code: `#include <stdio.h>\n\nint main(void) {\n    int score = 0;\n    double bonus = 4.5;\n    // Read from stdin if provided, else use safe default\n    if (scanf("%d", &score) != 1) {\n        score = 90;\n    }\n    printf("Score: %03d | Bonus: %.2f\\n", score, bonus);\n    return 0;\n}`,
            expectedOutput: 'Score: 090 | Bonus: 4.50',
            explanation: 'Safely checks scanf() return count and demonstrates padded %03d formatting.'
        },
        lineByLine: [
            { line: 7, code: 'if (scanf("%d", &score) != 1) {', explanation: 'Always check scanf return value to confirm how many items succeeded.' },
            { line: 10, code: 'printf("Score: %03d | Bonus: %.2f\\n", score, bonus);', explanation: '%03d zero-pads integers to width 3.' }
        ],
        keywords: pickKeywords('c', ['int', 'double', 'if', 'return']),
        expectedOutput: 'Score: 090 | Bonus: 4.50',
        commonMistakes: [
            'Forgetting & in scanf("%d", x) — writes to random address and causes Segmentation Fault!',
            'Using %f instead of %lf in scanf() when reading a double.'
        ],
        practicalExercise: {
            title: 'Format Table Columns',
            prompt: 'Print int id = 7 padded to 2 digits (07) and price = 12.5 to 2 decimals: "ID:07 $12.50".',
            starterCode: `#include <stdio.h>\nint main(void) {\n    int id = 7;\n    double price = 12.5;\n    // Print formatted string\n    return 0;\n}`,
            expectedOutput: 'ID:07 $12.50',
            hint: 'printf("ID:%02d $%.2f\\n", id, price);'
        },
        debuggingExercise: {
            title: 'Fix Missing & Address-Of in scanf',
            prompt: 'Passing x instead of &x to scanf causes undefined behavior / crash! Also check sscanf.',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    int num = 0;\n    sscanf("42", "%d", num);\n    printf("Parsed: %d\\n", num);\n    return 0;\n}`,
            expectedOutput: 'Parsed: 42',
            hint: 'Pass &num as the destination pointer.',
            bugExplanation: 'scanf/sscanf require memory addresses (&var) to store parsed values.',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    int num = 0;\n    sscanf("42", "%d", &num);\n    printf("Parsed: %d\\n", num);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Why must you pass &x (and not x) to scanf("%d", &x)?',
                options: [
                    'scanf needs the memory address of x so it can store the input value there',
                    '& doubles the integer range',
                    '& converts int to float',
                    'C requires & before every variable name'
                ],
                correctAnswer: 'scanf needs the memory address of x so it can store the input value there',
                explanation: 'C passes arguments by value, so functions modifying a variable must receive its pointer address.'
            }
        ],
        revisionNotes: [
            'Always check scanf() return value and pass &var addresses.',
            'Use %lf for double in scanf; %f or %.2f works in printf.'
        ]
    },
    {
        slug: 'c-conditional-statements',
        title: 'Conditional Statements',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 14,
        xpReward: 50,
        introduction: 'C controls branching via if, else if, else, switch, and the ternary operator ?:. Remember: in C, 0 is false and ANY non-zero integer is true!',
        simpleExplanation: 'Write clean conditions inside parentheses, always wrap multi-line blocks in { }, and end switch cases with break; unless fall-through is intentional.',
        realLifeAnalogy: 'A train switching yard: signal value 1 routes left, 2 routes right, and anything else goes to the default siding.',
        concepts: [
            { term: 'Zero vs Non-Zero', definition: 'if (5) is true; if (0) is false.' },
            { term: 'switch (int/char)', definition: 'Matches constant integral/char labels cleanly.' },
            { term: 'Dangling Else', definition: 'Use braces { } even on single-line branches so else always pairs as intended.' }
        ],
        syntaxExplanation: 'if (cond) { ... } else if (cond2) { ... } else { ... }',
        codeExample: {
            title: 'C Branching with If-Else & Switch',
            code: `#include <stdio.h>\n\nint main(void) {\n    int tier = 2;\n    if (tier == 1) {\n        printf("Beginner\\n");\n    } else if (tier == 2) {\n        printf("Intermediate\\n");\n    } else {\n        printf("Advanced\\n");\n    }\n\n    switch (tier) {\n        case 1: printf("XP x1\\n"); break;\n        case 2: printf("XP x2\\n"); break;\n        default: printf("XP x3\\n");\n    }\n    return 0;\n}`,
            expectedOutput: 'Intermediate\nXP x2',
            explanation: 'Demonstrates else if ladder and switch with proper break statements.'
        },
        lineByLine: [
            { line: 7, code: '} else if (tier == 2) {', explanation: 'Matches tier == 2.' },
            { line: 15, code: 'case 2: printf("XP x2\\n"); break;', explanation: 'Executes case 2 and exits switch.' }
        ],
        keywords: pickKeywords('c', ['if', 'else', 'int', 'return']),
        expectedOutput: 'Intermediate\nXP x2',
        commonMistakes: [
            'Putting ; right after if (a > b); causing the block to always run unconditionally.',
            'Forgetting break; in switch cases.'
        ],
        practicalExercise: {
            title: 'Leap Year Check',
            prompt: 'For year = 2024, print "Leap" if divisible by 4 and not 100 (or divisible by 400), else "Common".',
            starterCode: `#include <stdio.h>\nint main(void) {\n    int year = 2024;\n    // Write condition\n    return 0;\n}`,
            expectedOutput: 'Leap',
            hint: 'if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) printf("Leap\\n"); else printf("Common\\n");'
        },
        debuggingExercise: {
            title: 'Fix Semicolon After if Condition',
            prompt: 'A stray semicolon after if (score >= 90); makes "Top" print even when score is 40!',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    int score = 40;\n    if (score >= 90);\n    {\n        printf("Top\\n");\n    }\n    printf("Done\\n");\n    return 0;\n}`,
            expectedOutput: 'Done',
            hint: 'Remove the semicolon after if (score >= 90).',
            bugExplanation: 'The semicolon acts as an empty statement body for the if, leaving { printf("Top"); } unconditional.',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    int score = 40;\n    if (score >= 90) {\n        printf("Top\\n");\n    }\n    printf("Done\\n");\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'output_prediction',
                prompt: 'What prints in C: int x = -3; if (x) printf("Yes"); else printf("No");',
                options: ['Yes', 'No', 'Compilation error', 'Nothing'],
                correctAnswer: 'Yes',
                explanation: 'In C, any non-zero value (even negative numbers) evaluates to true.'
            }
        ],
        revisionNotes: [
            'Always wrap if/else bodies in { } to prevent dangling-else bugs.',
            'In C, 0 is false; non-zero is true.'
        ]
    },
    {
        slug: 'c-loops',
        title: 'Loops',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 15,
        xpReward: 55,
        introduction: 'C supports for, while, and do-while loops to repeat calculations, traverse arrays, and process input streams efficiently.',
        simpleExplanation: 'for (int i = 0; i < n; i++) handles counted loops cleanly; while runs as long as condition != 0; do-while checks the condition after executing at least one round.',
        realLifeAnalogy: 'Knocking on a door: do { knock(); } while (!answered); guarantees you knock at least once before checking if someone opened.',
        concepts: [
            { term: 'for Loop', definition: 'init; condition; update all in one compact header.' },
            { term: 'while vs do-while', definition: 'Pre-test vs post-test condition evaluation.' },
            { term: 'break & continue', definition: 'Terminate loop immediately or skip to next update step.' }
        ],
        syntaxExplanation: 'for (int i = 1; i <= 5; i++) { ... }',
        codeExample: {
            title: 'Nested Multiplication Row & Factorial Loop',
            code: `#include <stdio.h>\n\nint main(void) {\n    int fact = 1;\n    for (int i = 1; i <= 5; i++) {\n        fact *= i;\n    }\n    printf("5! = %d\\n", fact);\n\n    int n = 3;\n    do {\n        printf("%d ", n);\n        n--;\n    } while (n > 0);\n    printf("\\n");\n    return 0;\n}`,
            expectedOutput: '5! = 120\n3 2 1',
            explanation: 'Computes 5! with a for loop and counts down with do-while.'
        },
        lineByLine: [
            { line: 5, code: 'for (int i = 1; i <= 5; i++) {', explanation: 'C99/C11 allows declaring int i directly inside the for header.' },
            { line: 11, code: 'do { ... } while (n > 0);', explanation: 'Note the trailing semicolon after while(n > 0); in do-while!' }
        ],
        keywords: pickKeywords('c', ['for', 'while', 'int', 'return']),
        expectedOutput: '5! = 120\n3 2 1',
        commonMistakes: [
            'Forgetting the semicolon after do { ... } while (cond);.',
            'Writing while (i = 5) instead of while (i == 5), causing an infinite loop.'
        ],
        practicalExercise: {
            title: 'Sum Odd Numbers 1 to 9',
            prompt: 'Sum 1 + 3 + 5 + 7 + 9 using a for loop and print 25.',
            starterCode: `#include <stdio.h>\nint main(void) {\n    int sum = 0;\n    // Add odd numbers 1..9\n    printf("%d\\n", sum);\n    return 0;\n}`,
            expectedOutput: '25',
            hint: 'for (int i = 1; i <= 9; i += 2) sum += i;'
        },
        debuggingExercise: {
            title: 'Fix Infinite Loop from Unmodified Counter',
            prompt: 'The while loop prints 1 forever because i is never incremented.',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    int i = 1;\n    while (i <= 4) {\n        printf("%d ", i);\n    }\n    return 0;\n}`,
            expectedOutput: '1 2 3 4',
            hint: 'Add i++; inside the while loop body.',
            bugExplanation: 'Without updating i, i <= 4 stays true infinitely.',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    int i = 1;\n    while (i <= 4) {\n        printf("%d ", i);\n        i++;\n    }\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which C loop ends with a semicolon right after the condition?',
                options: ['do { ... } while (cond);', 'for (...) { ... }', 'while (cond) { ... }', 'if (cond) { ... }'],
                correctAnswer: 'do { ... } while (cond);',
                explanation: 'do-while syntax terminates with ; after while (condition);.'
            }
        ],
        revisionNotes: [
            'do-while always executes at least once and ends with a semicolon.',
            'Never leave loop control variables unmodified.'
        ]
    },
    {
        slug: 'c-arrays',
        title: 'Arrays',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 16,
        xpReward: 55,
        introduction: 'A C array stores fixed-size elements contiguously in memory. Unlike Java or Python, C performs ZERO bounds checking—making index discipline essential!',
        simpleExplanation: 'C arrays don’t carry a .length field! Calculate element count locally using sizeof(arr) / sizeof(arr[0]), and always pass the size n alongside the array to helper functions.',
        realLifeAnalogy: 'Row of lockers numbered 0..4 with no guard rail atlocker #5—if you open locker #5 anyway, you accidentally break into neighboring memory!',
        concepts: [
            { term: 'Contiguous Memory', definition: 'Elements sit back-to-back in RAM for O(1) index calculation.' },
            { term: 'sizeof(arr)/sizeof(arr[0])', definition: 'Idiomatic way to get array length inside the declaring scope.' },
            { term: 'Array Decay', definition: 'Passing an array to a function decays it to a pointer, losing sizeof length info.' }
        ],
        syntaxExplanation: 'int nums[5] = {10, 20, 30, 40, 50};\nsize_t n = sizeof(nums) / sizeof(nums[0]);',
        codeExample: {
            title: 'Array Length, Sum & Reversal',
            code: `#include <stdio.h>\n\nint main(void) {\n    int scores[] = {80, 95, 70, 88};\n    size_t n = sizeof(scores) / sizeof(scores[0]);\n    int total = 0;\n    for (size_t i = 0; i < n; i++) {\n        total += scores[i];\n    }\n    printf("Count: %zu, Avg: %.2f\\n", n, (double)total / n);\n    return 0;\n}`,
            expectedOutput: 'Count: 4, Avg: 83.25',
            explanation: 'Computes array length safely with sizeof and calculates average.'
        },
        lineByLine: [
            { line: 5, code: 'size_t n = sizeof(scores) / sizeof(scores[0]);', explanation: '16 bytes / 4 bytes = 4 elements.' },
            { line: 7, code: 'for (size_t i = 0; i < n; i++) {', explanation: 'Bounds-safe traversal from 0 to n - 1.' }
        ],
        keywords: pickKeywords('c', ['int', 'sizeof', 'for', 'return']),
        expectedOutput: 'Count: 4, Avg: 83.25',
        commonMistakes: [
            'Accessing arr[n] instead of arr[n - 1] (silent memory corruption / undefined behavior!).',
            'Using sizeof(arr) inside a helper function expecting array length (it only gives pointer size, 4 or 8 bytes!).'
        ],
        practicalExercise: {
            title: 'Find Minimum Element in Array',
            prompt: 'Find and print the smallest number in int a[] = {12, 5, 19, 3, 8}.',
            starterCode: `#include <stdio.h>\nint main(void) {\n    int a[] = {12, 5, 19, 3, 8};\n    // Find and print minimum\n    return 0;\n}`,
            expectedOutput: '3',
            hint: 'int min = a[0]; for (int i = 1; i < 5; i++) if (a[i] < min) min = a[i]; printf("%d\\n", min);'
        },
        debuggingExercise: {
            title: 'Fix Out-of-Bounds Array Access',
            prompt: 'Loop runs i <= 3 on a 3-element array, reading uninitialized garbage memory at index 3!',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    int arr[3] = {10, 20, 30};\n    int sum = 0;\n    for (int i = 0; i <= 3; i++) {\n        sum += arr[i];\n    }\n    printf("Sum: %d\\n", sum);\n    return 0;\n}`,
            expectedOutput: 'Sum: 60',
            hint: 'Change i <= 3 to i < 3.',
            bugExplanation: 'Valid indices for size 3 are 0, 1, 2; arr[3] reads out-of-bounds memory.',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    int arr[3] = {10, 20, 30};\n    int sum = 0;\n    for (int i = 0; i < 3; i++) {\n        sum += arr[i];\n    }\n    printf("Sum: %d\\n", sum);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What happens in C if you accidentally write beyond the end of an array (arr[10] on size 5)?',
                options: [
                    'Undefined behavior (silent memory corruption or crash—C has no automatic bounds check)',
                    'Compiler always rejects it',
                    'C automatically resizes the array',
                    'Throws ArrayIndexOutOfBoundsException'
                ],
                correctAnswer: 'Undefined behavior (silent memory corruption or crash—C has no automatic bounds check)',
                explanation: 'C prioritizes speed over runtime bounds checking, so developers must guard indices.'
            }
        ],
        revisionNotes: [
            'Always pass array length n as an extra parameter to functions.',
            'Valid indices are strictly 0 through n - 1.'
        ]
    },
    {
        slug: 'c-strings',
        title: 'Strings',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 16,
        xpReward: 55,
        introduction: 'C has no built-in String type! Instead, a C string is a character array terminated by a special null byte \'\\0\' (ASCII 0), manipulated via <string.h>.',
        simpleExplanation: 'To store "Hello" (5 letters), C needs at least 6 bytes: \'H\', \'e\', \'l\', \'l\', \'o\', \'\\0\'. Without \'\\0\', printf("%s") keeps reading RAM past your string until it hits a random zero byte!',
        realLifeAnalogy: 'Think of a freight train of letter cars where \'\\0\' is the red caboose signaling "end of train".',
        concepts: [
            { term: 'Null Terminator \'\\0\'', definition: 'Marks the end of every valid C string.' },
            { term: '<string.h> Functions', definition: 'strlen(s), strcmp(a, b) == 0, snprintf() / strncpy() for safe copying.' },
            { term: 'String Comparison', definition: 'Never compare strings with s1 == s2 (that compares memory addresses!); use strcmp(s1, s2) == 0.' }
        ],
        syntaxExplanation: 'char word[20] = "CodeMaster";\nsize_t len = strlen(word);\nif (strcmp(word, "CodeMaster") == 0) ...',
        codeExample: {
            title: 'Null-Terminated Strings & <string.h>',
            code: `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char lang[20] = "C ";\n    strcat(lang, "Language");\n    printf("Text: %s (len=%zu)\\n", lang, strlen(lang));\n    printf("Equal? %d\\n", strcmp(lang, "C Language") == 0);\n    return 0;\n}`,
            expectedOutput: 'Text: C Language (len=10)\nEqual? 1',
            explanation: 'Safely appends into a 20-byte buffer, checks length via strlen, and compares via strcmp.'
        },
        lineByLine: [
            { line: 5, code: 'char lang[20] = "C ";', explanation: 'Allocates enough room (20 chars) for concatenation + \\0.' },
            { line: 8, code: 'printf("Equal? %d\\n", strcmp(lang, "C Language") == 0);', explanation: 'strcmp returns 0 when two strings are identical.' }
        ],
        keywords: pickKeywords('c', ['char', 'int', 'return']),
        expectedOutput: 'Text: C Language (len=10)\nEqual? 1',
        commonMistakes: [
            'Comparing C strings with == instead of strcmp(a, b) == 0.',
            'Allocating char s[5] = "Hello"; (missing room for the 6th byte \'\\0\'!).'
        ],
        practicalExercise: {
            title: 'Check String Equality with strcmp',
            prompt: 'Use strcmp to compare char a[] = "code" and char b[] = "code", printing "Match" if equal.',
            starterCode: `#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char a[] = "code", b[] = "code";\n    // Check equality with strcmp\n    return 0;\n}`,
            expectedOutput: 'Match',
            hint: 'if (strcmp(a, b) == 0) printf("Match\\n");'
        },
        debuggingExercise: {
            title: 'Fix Missing Null Terminator & == Comparison',
            prompt: 'This char array manual init lacks \'\\0\', and uses == instead of strcmp.',
            buggyCode: `#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char word[3] = {'C', '+', '+'};\n    if (strcmp(word, "C++") == 0) printf("OK\\n");\n    return 0;\n}`,
            expectedOutput: 'OK',
            hint: 'Allocate char word[4] = {\'C\', \'+\', \'+\', \'\\0\'};.',
            bugExplanation: 'Manual brace character initialization without \'\\0\' creates an unterminated char array, breaking strcmp/printf.',
            solutionCode: `#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char word[4] = {'C', '+', '+', '\\0'};\n    if (strcmp(word, "C++") == 0) printf("OK\\n");\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What does strcmp("abc", "abc") return in C?',
                options: ['0', '1', '-1', '3'],
                correctAnswer: '0',
                explanation: 'strcmp returns 0 when both strings are identical, <0 if first is smaller, >0 if larger.'
            }
        ],
        revisionNotes: [
            'Always reserve +1 byte for the null terminator \'\\0\'.',
            'Compare strings with strcmp(a, b) == 0, never ==.'
        ]
    },
    {
        slug: 'c-functions',
        title: 'Functions',
        language: 'c',
        difficulty: 'Beginner',
        moduleSlug: 'c-beginner',
        moduleTitle: 'C Foundations & Syntax',
        estimatedMinutes: 16,
        xpReward: 60,
        introduction: 'Functions break C programs into clean, modular tasks. By default C passes arguments by value (a copy), and pointers allow functions to modify caller variables.',
        simpleExplanation: 'Passing int x to void doubleIt(int x) only edits a local copy inside doubleIt! To let a function swap or modify variables directly, pass their pointer addresses (&x).',
        realLifeAnalogy: 'Pass-by-value is handing someone a photocopy of your form (edits stay on their copy). Pass-by-pointer is handing them your notebook’s desk location so their edits change your actual page.',
        concepts: [
            { term: 'Pass by Value', definition: 'Default in C: function receives a separate copy of the argument.' },
            { term: 'Function Prototype', definition: 'Declares return type and parameter types before main().' },
            { term: 'void Return / Params', definition: 'Use void fn(void) when a function takes zero args and returns nothing.' }
        ],
        syntaxExplanation: 'int max_of(int a, int b) { return (a > b) ? a : b; }',
        codeExample: {
            title: 'Modular Helper Functions & Prototypes',
            code: `#include <stdio.h>\n\nint is_prime(int n);\n\nint main(void) {\n    printf("7 prime? %d\\n", is_prime(7));\n    printf("12 prime? %d\\n", is_prime(12));\n    return 0;\n}\n\nint is_prime(int n) {\n    if (n < 2) return 0;\n    for (int i = 2; i * i <= n; i++) {\n        if (n % i == 0) return 0;\n    }\n    return 1;\n}`,
            expectedOutput: '7 prime? 1\n12 prime? 0',
            explanation: 'Declares is_prime prototype, tests two numbers in main, and implements clean early returns.'
        },
        lineByLine: [
            { line: 3, code: 'int is_prime(int n);', explanation: 'Forward prototype declaration.' },
            { line: 13, code: 'for (int i = 2; i * i <= n; i++) {', explanation: 'Checks divisors only up to sqrt(n).' }
        ],
        keywords: pickKeywords('c', ['int', 'if', 'for', 'return', 'void']),
        expectedOutput: '7 prime? 1\n12 prime? 0',
        commonMistakes: [
            'Trying to return multiple values directly without a struct or pointer parameters.',
            'Mismatching prototype types vs definition types.'
        ],
        practicalExercise: {
            title: 'Write power_int(base, exp)',
            prompt: 'Implement int power_int(int base, int exp) returning base^exp and print power_int(2, 6).',
            starterCode: `#include <stdio.h>\n// Write power_int function\nint main(void) {\n    printf("%d\\n", power_int(2, 6));\n    return 0;\n}`,
            expectedOutput: '64',
            hint: 'int power_int(int b, int e) { int res = 1; while (e--) res *= b; return res; }'
        },
        debuggingExercise: {
            title: 'Fix Pass-by-Value Swap Bug',
            prompt: 'swap(a, b) only swaps local copies! Use pointers int *a, int *b so main’s values swap.',
            buggyCode: `#include <stdio.h>\nvoid swap(int a, int b) {\n    int tmp = a; a = b; b = tmp;\n}\nint main(void) {\n    int x = 3, y = 9;\n    swap(x, y);\n    printf("%d %d\\n", x, y);\n    return 0;\n}`,
            expectedOutput: '9 3',
            hint: 'Change parameters to int *a, int *b and call swap(&x, &y).',
            bugExplanation: 'C passes scalars by value, so modifying a and b inside swap did not affect x and y in main.',
            solutionCode: `#include <stdio.h>\nvoid swap(int *a, int *b) {\n    int tmp = *a; *a = *b; *b = tmp;\n}\nint main(void) {\n    int x = 3, y = 9;\n    swap(&x, &y);\n    printf("%d %d\\n", x, y);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'By default, how are integer arguments passed to functions in C?',
                options: ['By value (a copy)', 'By reference automatically', 'Via heap allocation', 'Via global variables'],
                correctAnswer: 'By value (a copy)',
                explanation: 'Functions receive copies unless you explicitly pass pointer addresses (&var).'
            }
        ],
        revisionNotes: [
            'C passes values by copy; pass pointers (&x) to mutate caller variables.',
            'Declare function prototypes above main() when definitions appear below.'
        ]
    }
];
