export const debuggingSeeds = [
    // JAVA - Beginner
    {
        slug: 'java-missing-semicolon-syntax',
        title: 'Broken Greeting & Missing Semicolon',
        language: 'java',
        difficulty: 'Beginner',
        bugCategory: 'Missing semicolons',
        description: 'Read a single word name from standard input and print "Hello, <name>!". Currently the program fails to compile due to syntax and missing semicolon issues.',
        buggyCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String name = sc.next()\n        System.out.println("Hello, " + name + "!");\n    }\n}`,
        expectedOutput: 'Hello, Maya!',
        hints: [
            'Check the end of every Java variable declaration statement.',
            'Look closely at line 6: String name = sc.next()'
        ],
        bugExplanation: 'In Java, every statement must terminate with a semicolon (;). Missing the semicolon after sc.next() causes a compilation error.',
        correctedCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String name = sc.next();\n        System.out.println("Hello, " + name + "!");\n    }\n}`,
        xpReward: 50,
        testCases: [
            { inputData: 'Maya', expectedOutput: 'Hello, Maya!', isHidden: false, explanation: 'Standard greeting' },
            { inputData: 'CodeMaster', expectedOutput: 'Hello, CodeMaster!', isHidden: true, explanation: 'Hidden name check' }
        ]
    },
    {
        slug: 'java-wrong-data-type-average',
        title: 'Truncated Integer Average',
        language: 'java',
        difficulty: 'Beginner',
        bugCategory: 'Wrong data types',
        description: 'Read two integers a and b from stdin and print their exact decimal average (e.g., 5 and 2 -> 3.5). Fix the integer division / data type bug.',
        buggyCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        int avg = (a + b) / 2;\n        System.out.println(avg);\n    }\n}`,
        expectedOutput: '3.5',
        hints: [
            'What happens when Java divides two integers (7 / 2)?',
            'Use double for avg and divide by 2.0 instead of integer 2.'
        ],
        bugExplanation: 'Dividing an int sum by integer 2 truncates the fractional part before storing into int avg. Using double avg = (a + b) / 2.0; preserves decimal precision.',
        correctedCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        double avg = (a + b) / 2.0;\n        System.out.println(avg);\n    }\n}`,
        xpReward: 60,
        testCases: [
            { inputData: '5 2', expectedOutput: '3.5', isHidden: false, explanation: 'Odd sum decimal average' },
            { inputData: '10 3', expectedOutput: '6.5', isHidden: true, explanation: 'Hidden odd sum check' },
            { inputData: '4 6', expectedOutput: '5.0', isHidden: true, explanation: 'Even sum double check' }
        ]
    },
    {
        slug: 'java-array-index-bounds',
        title: 'Off-By-One Array Crash',
        language: 'java',
        difficulty: 'Beginner',
        bugCategory: 'Array index errors',
        description: 'Read N integers into an array and print their sum. Currently it crashes with ArrayIndexOutOfBoundsException.',
        buggyCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();\n        int sum = 0;\n        for (int i = 0; i <= arr.length; i++) {\n            sum += arr[i];\n        }\n        System.out.println(sum);\n    }\n}`,
        expectedOutput: '15',
        hints: [
            'Inspect the stopping condition in the summation for loop.',
            'Arrays of length n have valid indices 0 through n - 1.'
        ],
        bugExplanation: 'Using i <= arr.length causes the loop to access arr[n], which is one index past the end of the zero-indexed array.',
        correctedCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();\n        int sum = 0;\n        for (int i = 0; i < arr.length; i++) {\n            sum += arr[i];\n        }\n        System.out.println(sum);\n    }\n}`,
        xpReward: 60,
        testCases: [
            { inputData: '3\n4 5 6', expectedOutput: '15', isHidden: false, explanation: '3 elements sum' },
            { inputData: '4\n10 20 30 40', expectedOutput: '100', isHidden: true, explanation: '4 elements sum' }
        ]
    },
    // JAVA - Intermediate
    {
        slug: 'java-null-pointer-guard',
        title: 'Null Pointer Greeting Crash',
        language: 'java',
        difficulty: 'Intermediate',
        bugCategory: 'Null pointer errors in Java',
        description: 'Given an input token (or "NULL" representing a missing profile name), safely print uppercase name or "GUEST" without throwing NullPointerException.',
        buggyCode: `import java.util.Scanner;\n\npublic class Main {\n    static String formatName(String raw) {\n        return raw.trim().toUpperCase();\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String token = sc.hasNext() ? sc.next() : "NULL";\n        String name = token.equals("NULL") ? null : token;\n        System.out.println(formatName(name));\n    }\n}`,
        expectedOutput: 'GUEST',
        hints: [
            'What happens when raw is null and you call raw.trim()?',
            'Check if (raw == null || raw.isBlank()) inside formatName and return "GUEST".'
        ],
        bugExplanation: 'Calling an instance method like .trim() on a null String reference throws NullPointerException. Adding an explicit null guard prevents the crash.',
        correctedCode: `import java.util.Scanner;\n\npublic class Main {\n    static String formatName(String raw) {\n        if (raw == null || raw.isBlank()) return "GUEST";\n        return raw.trim().toUpperCase();\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String token = sc.hasNext() ? sc.next() : "NULL";\n        String name = token.equals("NULL") ? null : token;\n        System.out.println(formatName(name));\n    }\n}`,
        xpReward: 80,
        testCases: [
            { inputData: 'NULL', expectedOutput: 'GUEST', isHidden: false, explanation: 'Null fallback check' },
            { inputData: 'alice', expectedOutput: 'ALICE', isHidden: true, explanation: 'Valid lowercase name' }
        ]
    },
    {
        slug: 'java-incorrect-condition-string-eq',
        title: 'Broken String Comparison Condition',
        language: 'java',
        difficulty: 'Intermediate',
        bugCategory: 'Incorrect conditions',
        description: 'Read a password token from stdin and print "ACCESS GRANTED" if it matches "codemaster", else "DENIED". Fix why even matching input says DENIED!',
        buggyCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String input = sc.next();\n        String expected = new String("codemaster");\n        if (input == expected) {\n            System.out.println("ACCESS GRANTED");\n        } else {\n            System.out.println("DENIED");\n        }\n    }\n}`,
        expectedOutput: 'ACCESS GRANTED',
        hints: [
            'In Java, what does == compare when used on two String objects?',
            'Replace input == expected with input.equals(expected).'
        ],
        bugExplanation: '== compares object memory references rather than character contents; sc.next() and new String() are distinct String objects in memory.',
        correctedCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String input = sc.next();\n        String expected = new String("codemaster");\n        if (input.equals(expected)) {\n            System.out.println("ACCESS GRANTED");\n        } else {\n            System.out.println("DENIED");\n        }\n    }\n}`,
        xpReward: 75,
        testCases: [
            { inputData: 'codemaster', expectedOutput: 'ACCESS GRANTED', isHidden: false, explanation: 'Matching secret' },
            { inputData: 'wrongpass', expectedOutput: 'DENIED', isHidden: true, explanation: 'Non-matching secret' }
        ]
    },
    // JAVA - Advanced
    {
        slug: 'java-recursion-base-case-bug',
        title: 'Infinite Recursive Sum StackOverflow',
        language: 'java',
        difficulty: 'Advanced',
        bugCategory: 'Recursion errors',
        description: 'Compute the sum of digits of non-negative integer N recursively (e.g., 1234 -> 10). Fix the broken base case causing StackOverflowError.',
        buggyCode: `import java.util.Scanner;\n\npublic class Main {\n    static int sumDigits(int n) {\n        if (n < 0) return 0;\n        return (n % 10) + sumDigits(n / 10);\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(sumDigits(n));\n    }\n}`,
        expectedOutput: '10',
        hints: [
            'What does n / 10 evaluate to when n reaches 0?',
            '0 / 10 is still 0, which never becomes < 0! Change the base case to n == 0 (or n <= 0).'
        ],
        bugExplanation: 'Integer division 0 / 10 remains 0 forever, so if (n < 0) is never satisfied and recursion overflows the JVM stack.',
        correctedCode: `import java.util.Scanner;\n\npublic class Main {\n    static int sumDigits(int n) {\n        if (n <= 0) return 0;\n        return (n % 10) + sumDigits(n / 10);\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(sumDigits(n));\n    }\n}`,
        xpReward: 95,
        testCases: [
            { inputData: '1234', expectedOutput: '10', isHidden: false, explanation: '1+2+3+4 = 10' },
            { inputData: '905', expectedOutput: '14', isHidden: true, explanation: '9+0+5 = 14' },
            { inputData: '0', expectedOutput: '0', isHidden: true, explanation: 'Zero edge case' }
        ]
    },
    // PYTHON - Beginner
    {
        slug: 'python-indentation-error',
        title: 'Broken Loop Indentation',
        language: 'python',
        difficulty: 'Beginner',
        bugCategory: 'Indentation errors in Python',
        description: 'Read integer N from stdin and print numbers 1 through N each on a new line. Fix the Python IndentationError and syntax bug.',
        buggyCode: `n = int(input())\nfor i in range(1, n + 1):\nprint(i)`,
        expectedOutput: '1\n2\n3',
        hints: [
            'Python requires statements inside a for loop to be indented consistently.',
            'Indent print(i) by 4 spaces beneath the for line.'
        ],
        bugExplanation: 'After a colon (:) in Python, the body block must be indented (conventionally 4 spaces).',
        correctedCode: `n = int(input())\nfor i in range(1, n + 1):\n    print(i)`,
        xpReward: 50,
        testCases: [
            { inputData: '3', expectedOutput: '1\n2\n3', isHidden: false, explanation: '1 to 3' },
            { inputData: '5', expectedOutput: '1\n2\n3\n4\n5', isHidden: true, explanation: '1 to 5' }
        ]
    },
    {
        slug: 'python-syntax-elif-colon',
        title: 'Broken Conditional Syntax & Missing Colon',
        language: 'python',
        difficulty: 'Beginner',
        bugCategory: 'Syntax errors',
        description: 'Read an integer score and print "Pass" (>= 60) or "Fail" (< 60), or "Invalid" (< 0). Fix the syntax mistakes.',
        buggyCode: `score = int(input())\nif score < 0\n    print("Invalid")\nelse if score >= 60:\n    print("Pass")\nelse:\n    print("Fail")`,
        expectedOutput: 'Pass',
        hints: [
            'Look at the end of line 2 and the spelling of "else if" in Python.',
            'Python uses elif (not else if), and every if/elif/else header ends with a colon (:).'
        ],
        bugExplanation: 'Python syntax requires a trailing colon after if score < 0: and uses the keyword elif instead of else if.',
        correctedCode: `score = int(input())\nif score < 0:\n    print("Invalid")\nelif score >= 60:\n    print("Pass")\nelse:\n    print("Fail")`,
        xpReward: 50,
        testCases: [
            { inputData: '75', expectedOutput: 'Pass', isHidden: false, explanation: 'Passing score' },
            { inputData: '45', expectedOutput: 'Fail', isHidden: true, explanation: 'Failing score' },
            { inputData: '-1', expectedOutput: 'Invalid', isHidden: true, explanation: 'Negative invalid score' }
        ]
    },
    {
        slug: 'python-infinite-while-loop',
        title: 'Runaway Countdown Loop',
        language: 'python',
        difficulty: 'Beginner',
        bugCategory: 'Infinite loops',
        description: 'Read N and print countdown from N down to 1 separated by spaces. Currently the loop hangs until Time Limit Exceeded!',
        buggyCode: `n = int(input())\nout = []\nwhile n > 0:\n    out.append(str(n))\n    n += 1\nprint(" ".join(out))`,
        expectedOutput: '4 3 2 1',
        hints: [
            'Look at how n changes inside the while loop.',
            'n += 1 increases n away from 0 instead of counting down!'
        ],
        bugExplanation: 'Incrementing n += 1 keeps n > 0 true forever. Changing it to n -= 1 terminates cleanly at 0.',
        correctedCode: `n = int(input())\nout = []\nwhile n > 0:\n    out.append(str(n))\n    n -= 1\nprint(" ".join(out))`,
        xpReward: 60,
        testCases: [
            { inputData: '4', expectedOutput: '4 3 2 1', isHidden: false, explanation: 'Countdown from 4' },
            { inputData: '3', expectedOutput: '3 2 1', isHidden: true, explanation: 'Countdown from 3' }
        ]
    },
    // PYTHON - Intermediate
    {
        slug: 'python-function-mutable-default',
        title: 'Shared Mutable Default List Bug',
        language: 'python',
        difficulty: 'Intermediate',
        bugCategory: 'Function errors',
        description: 'Read two comma-separated batch inputs and call add_item(x) independently for each batch. Fix why the second call accidentally remembers items from the first call!',
        buggyCode: `def add_item(val, bucket=[]):\n    bucket.append(val)\n    return bucket\n\na = input().strip()\nb = input().strip()\nprint(add_item(a))\nprint(add_item(b))`,
        expectedOutput: "['apple']\n['banana']",
        hints: [
            'In Python, default parameter expressions like [] are evaluated ONCE at function definition time, not per call!',
            'Set bucket=None and initialize bucket = [] inside the function if bucket is None.'
        ],
        bugExplanation: 'Using a mutable list [] as a default argument shares that single list object across all calls that omit bucket.',
        correctedCode: `def add_item(val, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(val)\n    return bucket\n\na = input().strip()\nb = input().strip()\nprint(add_item(a))\nprint(add_item(b))`,
        xpReward: 85,
        testCases: [
            { inputData: 'apple\nbanana', expectedOutput: "['apple']\n['banana']", isHidden: false, explanation: 'Isolated lists' },
            { inputData: 'java\npython', expectedOutput: "['java']\n['python']", isHidden: true, explanation: 'Second batch check' }
        ]
    },
    {
        slug: 'python-logical-max-error',
        title: 'Broken Maximum Tracker Logic',
        language: 'python',
        difficulty: 'Intermediate',
        bugCategory: 'Logical errors',
        description: 'Find the largest number in a space-separated list of integers (which may all be negative!). Fix why all-negative inputs return 0 instead of the largest negative number.',
        buggyCode: `nums = list(map(int, input().split()))\nbest = 0\nfor x in nums:\n    if x > best:\n        best = x\nprint(best)`,
        expectedOutput: '-3',
        hints: [
            'What happens if nums is [-10, -3, -20] and best starts at 0?',
            'Initialize best = nums[0] instead of assuming 0 is smaller than every number.'
        ],
        bugExplanation: 'Initializing best = 0 fails whenever all numbers in the array are negative. Starting from nums[0] handles negative, zero, and positive inputs accurately.',
        correctedCode: `nums = list(map(int, input().split()))\nbest = nums[0]\nfor x in nums:\n    if x > best:\n        best = x\nprint(best)`,
        xpReward: 75,
        testCases: [
            { inputData: '-10 -3 -20', expectedOutput: '-3', isHidden: false, explanation: 'All negative numbers' },
            { inputData: '5 19 2 8', expectedOutput: '19', isHidden: true, explanation: 'Positive numbers' }
        ]
    },
    // PYTHON - Advanced
    {
        slug: 'python-recursion-memo-bug',
        title: 'Broken Recursive Power Function',
        language: 'python',
        difficulty: 'Advanced',
        bugCategory: 'Recursion errors',
        description: 'Compute fast power(base, exp) recursively for exp >= 0. Fix the logic bug where odd exponents drop a factor of base.',
        buggyCode: `def fast_pow(base, exp):\n    if exp == 0:\n        return 1\n    half = fast_pow(base, exp // 2)\n    return half * half\n\nb, e = map(int, input().split())\nprint(fast_pow(b, e))`,
        expectedOutput: '32',
        hints: [
            'When exp is odd (e.g., 5), exp // 2 is 2. What is half * half?',
            'If exp % 2 == 1, multiply by base: return half * half * base.'
        ],
        bugExplanation: 'Integer division exp // 2 rounds down odd exponents, omitting one multiplication by base unless handled when exp % 2 == 1.',
        correctedCode: `def fast_pow(base, exp):\n    if exp == 0:\n        return 1\n    half = fast_pow(base, exp // 2)\n    if exp % 2 == 1:\n        return half * half * base\n    return half * half\n\nb, e = map(int, input().split())\nprint(fast_pow(b, e))`,
        xpReward: 95,
        testCases: [
            { inputData: '2 5', expectedOutput: '32', isHidden: false, explanation: 'Odd exponent 2^5' },
            { inputData: '3 4', expectedOutput: '81', isHidden: true, explanation: 'Even exponent 3^4' },
            { inputData: '7 0', expectedOutput: '1', isHidden: true, explanation: 'Zero exponent' }
        ]
    },
    // C - Beginner
    {
        slug: 'c-incorrect-var-declaration-scanf',
        title: 'Uninitialized Variable & Broken scanf',
        language: 'c',
        difficulty: 'Beginner',
        bugCategory: 'Incorrect variable declarations',
        description: 'Read two integers from stdin, add them to an accumulator, and print their sum. Fix the uninitialized variable declaration and scanf bug.',
        buggyCode: `#include <stdio.h>\n\nint main(void) {\n    int a, b, sum;\n    scanf("%d %d", a, b);\n    sum += a + b;\n    printf("%d\\n", sum);\n    return 0;\n}`,
        expectedOutput: '17',
        hints: [
            'scanf requires memory addresses (&a, &b), not values!',
            'sum is uninitialized garbage before sum += ...; initialize sum = 0 or assign sum = a + b.'
        ],
        bugExplanation: 'Passing a, b without & causes undefined behavior / crash in scanf, and using += on an uninitialized local sum adds garbage RAM bits.',
        correctedCode: `#include <stdio.h>\n\nint main(void) {\n    int a = 0, b = 0, sum = 0;\n    scanf("%d %d", &a, &b);\n    sum = a + b;\n    printf("%d\\n", sum);\n    return 0;\n}`,
        xpReward: 55,
        testCases: [
            { inputData: '10 7', expectedOutput: '17', isHidden: false, explanation: '10 + 7' },
            { inputData: '25 15', expectedOutput: '40', isHidden: true, explanation: '25 + 15' }
        ]
    },
    // C - Intermediate
    {
        slug: 'c-pointer-dangling-swap',
        title: 'Broken Pointer Dereference in Reverse',
        language: 'c',
        difficulty: 'Intermediate',
        bugCategory: 'Pointer errors in C',
        description: 'Read N integers into an array, swap first and last using pointers, and print the resulting array. Fix why the pointer swap fails or crashes.',
        buggyCode: `#include <stdio.h>\n\nvoid swap_ends(int *left, int *right) {\n    int *temp = left;\n    left = right;\n    right = temp;\n}\n\nint main(void) {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    int arr[100];\n    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);\n    swap_ends(&arr[0], &arr[n - 1]);\n    for (int i = 0; i < n; i++) printf("%d%s", arr[i], i < n - 1 ? " " : "\\n");\n    return 0;\n}`,
        expectedOutput: '40 20 30 10',
        hints: [
            'swap_ends swaps the local pointer addresses left and right instead of the integers they point to!',
            'Dereference using *left and *right with an int temp = *left;.'
        ],
        bugExplanation: 'Swapping local pointer variables leaves the array values in main untouched. You must dereference *left and *right to swap the pointed values.',
        correctedCode: `#include <stdio.h>\n\nvoid swap_ends(int *left, int *right) {\n    int temp = *left;\n    *left = *right;\n    *right = temp;\n}\n\nint main(void) {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    int arr[100];\n    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);\n    if (n > 1) swap_ends(&arr[0], &arr[n - 1]);\n    for (int i = 0; i < n; i++) printf("%d%s", arr[i], i < n - 1 ? " " : "\\n");\n    return 0;\n}`,
        xpReward: 80,
        testCases: [
            { inputData: '4\n10 20 30 40', expectedOutput: '40 20 30 10', isHidden: false, explanation: 'Swap 10 and 40' },
            { inputData: '3\n5 9 1', expectedOutput: '1 9 5', isHidden: true, explanation: 'Swap 5 and 1' }
        ]
    },
    // C - Advanced
    {
        slug: 'c-memory-leak-string-copy',
        title: 'Heap Buffer Size & Null-Terminator Bug',
        language: 'c',
        difficulty: 'Advanced',
        bugCategory: 'Memory-related errors',
        description: 'Read a word, duplicate it into uppercase on the heap, print it, and free memory cleanly. Fix the off-by-one allocation size and missing null terminator.',
        buggyCode: `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <ctype.h>\n\nchar* to_upper_heap(const char *s) {\n    size_t len = strlen(s);\n    char *out = malloc(len);\n    if (!out) return NULL;\n    for (size_t i = 0; i < len; i++) {\n        out[i] = (char)toupper((unsigned char)s[i]);\n    }\n    return out;\n}\n\nint main(void) {\n    char word[128];\n    if (scanf("%127s", word) != 1) return 0;\n    char *up = to_upper_heap(word);\n    if (up) {\n        printf("%s\\n", up);\n        free(up);\n    }\n    return 0;\n}`,
        expectedOutput: 'CODEMASTER',
        hints: [
            'How many bytes does a C string of strlen(s) characters need including \'\\0\'?',
            'Allocate malloc(len + 1) and explicitly set out[len] = \'\\0\';.'
        ],
        bugExplanation: 'malloc(len) forgets the +1 byte for the null terminator, and the loop never writes \'\\0\', causing printf("%s") to read past the allocated heap block!',
        correctedCode: `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <ctype.h>\n\nchar* to_upper_heap(const char *s) {\n    size_t len = strlen(s);\n    char *out = malloc(len + 1);\n    if (!out) return NULL;\n    for (size_t i = 0; i < len; i++) {\n        out[i] = (char)toupper((unsigned char)s[i]);\n    }\n    out[len] = '\\0';\n    return out;\n}\n\nint main(void) {\n    char word[128];\n    if (scanf("%127s", word) != 1) return 0;\n    char *up = to_upper_heap(word);\n    if (up) {\n        printf("%s\\n", up);\n        free(up);\n    }\n    return 0;\n}`,
        xpReward: 100,
        testCases: [
            { inputData: 'codemaster', expectedOutput: 'CODEMASTER', isHidden: false, explanation: 'Uppercase codemaster' },
            { inputData: 'Pointers101', expectedOutput: 'POINTERS101', isHidden: true, explanation: 'Mixed alphanumeric string' }
        ]
    },
    {
        slug: 'c-infinite-loop-condition',
        title: 'Stuck While Loop in Digit Counter',
        language: 'c',
        difficulty: 'Beginner',
        bugCategory: 'Infinite loops',
        description: 'Count how many digits positive integer N has (e.g., 12345 -> 5). Currently the loop never divides n by 10, causing Time Limit Exceeded.',
        buggyCode: `#include <stdio.h>\n\nint main(void) {\n    long long n;\n    if (scanf("%lld", &n) != 1) return 0;\n    if (n == 0) { printf("1\\n"); return 0; }\n    int digits = 0;\n    while (n > 0) {\n        digits++;\n        n = n % 10;\n    }\n    printf("%d\\n", digits);\n    return 0;\n}`,
        expectedOutput: '5',
        hints: [
            'Check the operator used to strip the last digit of n.',
            '% gives the remainder (which stays > 0 forever if non-zero), whereas / 10 removes the last digit!'
        ],
        bugExplanation: 'Using n = n % 10 leaves a single digit in n forever when the last digit is non-zero. Dividing n /= 10 reduces n to 0 cleanly.',
        correctedCode: `#include <stdio.h>\n\nint main(void) {\n    long long n;\n    if (scanf("%lld", &n) != 1) return 0;\n    if (n == 0) { printf("1\\n"); return 0; }\n    int digits = 0;\n    while (n > 0) {\n        digits++;\n        n /= 10;\n    }\n    printf("%d\\n", digits);\n    return 0;\n}`,
        xpReward: 55,
        testCases: [
            { inputData: '12345', expectedOutput: '5', isHidden: false, explanation: '5-digit number' },
            { inputData: '908070', expectedOutput: '6', isHidden: true, explanation: '6-digit number with zeros' },
            { inputData: '0', expectedOutput: '1', isHidden: true, explanation: 'Zero has 1 digit' }
        ]
    },
    {
        slug: 'c-array-bounds-shift',
        title: 'Array Rotation Out-of-Bounds Bug',
        language: 'c',
        difficulty: 'Intermediate',
        bugCategory: 'Array index errors',
        description: 'Read N integers and shift every element left by 1 position (first element moves to the end). Fix the out-of-bounds loop read at arr[i + 1].',
        buggyCode: `#include <stdio.h>\n\nint main(void) {\n    int n;\n    if (scanf("%d", &n) != 1 || n <= 0) return 0;\n    int a[100];\n    for (int i = 0; i < n; i++) scanf("%d", &a[i]);\n    int first = a[0];\n    for (int i = 0; i < n; i++) {\n        a[i] = a[i + 1];\n    }\n    a[n - 1] = first;\n    for (int i = 0; i < n; i++) printf("%d%s", a[i], i < n - 1 ? " " : "\\n");\n    return 0;\n}`,
        expectedOutput: '20 30 40 10',
        hints: [
            'When i == n - 1, what index does a[i + 1] read?',
            'Stop the shift loop at i < n - 1 before restoring first into a[n - 1].'
        ],
        bugExplanation: 'Looping up to i < n reads a[n] (uninitialized memory) and writes a[n - 1] before restoring first.',
        correctedCode: `#include <stdio.h>\n\nint main(void) {\n    int n;\n    if (scanf("%d", &n) != 1 || n <= 0) return 0;\n    int a[100];\n    for (int i = 0; i < n; i++) scanf("%d", &a[i]);\n    int first = a[0];\n    for (int i = 0; i < n - 1; i++) {\n        a[i] = a[i + 1];\n    }\n    a[n - 1] = first;\n    for (int i = 0; i < n; i++) printf("%d%s", a[i], i < n - 1 ? " " : "\\n");\n    return 0;\n}`,
        xpReward: 75,
        testCases: [
            { inputData: '4\n10 20 30 40', expectedOutput: '20 30 40 10', isHidden: false, explanation: 'Rotate 4 elements' },
            { inputData: '3\n7 8 9', expectedOutput: '8 9 7', isHidden: true, explanation: 'Rotate 3 elements' }
        ]
    },
    {
        slug: 'c-function-pointer-comparator',
        title: 'Broken qsort Comparator Overflow & Logic',
        language: 'c',
        difficulty: 'Advanced',
        bugCategory: 'Function errors',
        description: 'Sort N integers in descending order using qsort(). Currently the comparator casts to wrong type / sorts ascending!',
        buggyCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint cmp_desc(const void *a, const void *b) {\n    int va = *(const int*)a;\n    int vb = *(const int*)b;\n    return va - vb;\n}\n\nint main(void) {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    int arr[100];\n    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);\n    qsort(arr, n, sizeof(int), cmp_desc);\n    for (int i = 0; i < n; i++) printf("%d%s", arr[i], i < n - 1 ? " " : "\\n");\n    return 0;\n}`,
        expectedOutput: '90 40 20 10',
        hints: [
            'qsort puts a before b when comparator returns negative (< 0).',
            'To sort descending (larger first), return (vb > va) - (vb < va).'
        ],
        bugExplanation: 'va - vb sorts in ascending order and risks signed overflow on large values; (vb > va) - (vb < va) sorts descending cleanly without overflow.',
        correctedCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint cmp_desc(const void *a, const void *b) {\n    int va = *(const int*)a;\n    int vb = *(const int*)b;\n    return (vb > va) - (vb < va);\n}\n\nint main(void) {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    int arr[100];\n    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);\n    qsort(arr, n, sizeof(int), cmp_desc);\n    for (int i = 0; i < n; i++) printf("%d%s", arr[i], i < n - 1 ? " " : "\\n");\n    return 0;\n}`,
        xpReward: 95,
        testCases: [
            { inputData: '4\n20 90 10 40', expectedOutput: '90 40 20 10', isHidden: false, explanation: 'Sort descending' },
            { inputData: '3\n-5 12 0', expectedOutput: '12 0 -5', isHidden: true, explanation: 'With negatives' }
        ]
    }
];
