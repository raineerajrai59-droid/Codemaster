export const standaloneQuizSeeds = [
    // JAVA QUIZZES
    {
        language: 'java',
        difficulty: 'Beginner',
        topic: 'Java Fundamentals',
        questionType: 'output_prediction',
        prompt: 'What is the output of the following Java snippet?',
        codeSnippet: `int a = 9, b = 4;\nSystem.out.println(a / b + " " + (a % b));`,
        options: ['2 1', '2.25 1', '2 2', 'Compilation error'],
        correctAnswer: '2 1',
        explanation: 'Integer division 9 / 4 gives 2 and remainder 9 % 4 gives 1.'
    },
    {
        language: 'java',
        difficulty: 'Beginner',
        topic: 'Arrays & Strings',
        questionType: 'find_error',
        prompt: 'Find the bug in this Java loop summing an array:',
        codeSnippet: `int[] arr = {2, 4, 6};\nint sum = 0;\nfor (int i = 0; i <= arr.length; i++) {\n    sum += arr[i];\n}`,
        options: [
            'Condition i <= arr.length throws ArrayIndexOutOfBoundsException at i = 3',
            'arr.length must be arr.length()',
            'sum must be a double',
            'Missing break statement'
        ],
        correctAnswer: 'Condition i <= arr.length throws ArrayIndexOutOfBoundsException at i = 3',
        explanation: 'Valid array indices are 0 to arr.length - 1, so use i < arr.length.'
    },
    {
        language: 'java',
        difficulty: 'Intermediate',
        topic: 'OOP & Inheritance',
        questionType: 'fill_blank',
        prompt: 'Fill in the blank keyword so Dog inherits Animal in Java: class Dog ______ Animal { }',
        codeSnippet: `class Animal { void eat() {} }\nclass Dog ______ Animal {\n    void bark() {}\n}`,
        options: ['extends', 'implements', 'inherits', 'super'],
        correctAnswer: 'extends',
        explanation: 'Classes use extends to inherit a parent class; interfaces use implements.'
    },
    {
        language: 'java',
        difficulty: 'Intermediate',
        topic: 'Collections & Exceptions',
        questionType: 'mcq',
        prompt: 'Which Java collection stores unique elements with O(1) average lookup?',
        codeSnippet: '',
        options: ['HashSet', 'ArrayList', 'LinkedList', 'Stack'],
        correctAnswer: 'HashSet',
        explanation: 'HashSet hashes elements for fast membership testing and duplicate prevention.'
    },
    {
        language: 'java',
        difficulty: 'Advanced',
        topic: 'Streams & Concurrency',
        questionType: 'output_prediction',
        prompt: 'What does this Java Stream pipeline print?',
        codeSnippet: `int total = List.of(1, 2, 3, 4).stream()\n    .filter(x -> x % 2 == 1)\n    .mapToInt(x -> x * 10)\n    .sum();\nSystem.out.println(total);`,
        options: ['40', '60', '100', '20'],
        correctAnswer: '40',
        explanation: 'Odd numbers are 1 and 3 -> mapped to 10 and 30 -> summed to 40.'
    },
    // PYTHON QUIZZES
    {
        language: 'python',
        difficulty: 'Beginner',
        topic: 'Python Operators & Types',
        questionType: 'output_prediction',
        prompt: 'What does this Python code output?',
        codeSnippet: `x = [1, 2, 3]\ny = x\ny.append(4)\nprint(len(x))`,
        options: ['4', '3', 'Error', '1'],
        correctAnswer: '4',
        explanation: 'y = x binds another reference to the same list object, so appending via y mutates x too.'
    },
    {
        language: 'python',
        difficulty: 'Beginner',
        topic: 'Strings & Slicing',
        questionType: 'fill_blank',
        prompt: 'Fill in the slice step to reverse string s cleanly: s[______]',
        codeSnippet: `s = "CodeMaster"\nrev = s[______]`,
        options: ['::-1', ':1:-1', '-1::', '0:-1'],
        correctAnswer: '::-1',
        explanation: 's[::-1] slices the entire string with a step of -1 (backwards).'
    },
    {
        language: 'python',
        difficulty: 'Intermediate',
        topic: 'Functions & Comprehensions',
        questionType: 'find_error',
        prompt: 'What hidden bug affects this Python function across multiple calls?',
        codeSnippet: `def log_event(event, history=[]):\n    history.append(event)\n    return history`,
        options: [
            'Mutable default list [] is shared across every call that omits history',
            'append() does not return a value',
            'def cannot take two parameters',
            'Strings cannot be stored in lists'
        ],
        correctAnswer: 'Mutable default list [] is shared across every call that omits history',
        explanation: 'Default mutable arguments are evaluated once at function definition time; default to None instead.'
    },
    {
        language: 'python',
        difficulty: 'Advanced',
        topic: 'Asyncio & Decorators',
        questionType: 'mcq',
        prompt: 'What happens if you call an async def coroutine without using await (or asyncio.run)?',
        codeSnippet: '',
        options: [
            'It returns an unexecuted coroutine object without running its body',
            'It runs in a background thread automatically',
            'It converts into a generator using yield',
            'It blocks the OS process'
        ],
        correctAnswer: 'It returns an unexecuted coroutine object without running its body',
        explanation: 'Coroutines must be awaited or scheduled on the asyncio event loop to execute.'
    },
    // C QUIZZES
    {
        language: 'c',
        difficulty: 'Beginner',
        topic: 'C Syntax & I/O',
        questionType: 'find_error',
        prompt: 'Identify the critical bug in this C input snippet:',
        codeSnippet: `int age;\nscanf("%d", age);\nprintf("%d\\n", age);`,
        options: [
            'Missing & before age in scanf("%d", &age)',
            'printf needs &age',
            'int age must be float',
            '%d is for strings'
        ],
        correctAnswer: 'Missing & before age in scanf("%d", &age)',
        explanation: 'scanf requires the pointer address &age so it can write the parsed integer to memory.'
    },
    {
        language: 'c',
        difficulty: 'Intermediate',
        topic: 'Pointers & Memory',
        questionType: 'output_prediction',
        prompt: 'What does this C pointer program print?',
        codeSnippet: `int a = 10, b = 20;\nint *p = &a;\n*p = 35;\np = &b;\nprintf("%d %d\\n", a, *p);`,
        options: ['35 20', '10 20', '35 35', '10 35'],
        correctAnswer: '35 20',
        explanation: '*p = 35 changed a to 35; then p was repointed to &b (20).'
    },
    {
        language: 'c',
        difficulty: 'Intermediate',
        topic: 'Strings & Structs',
        questionType: 'fill_blank',
        prompt: 'Fill in the blank operator to read field xp from struct pointer Node *ptr: ptr______xp',
        codeSnippet: `typedef struct { int xp; } Learner;\nvoid show(Learner *ptr) {\n    printf("%d", ptr______xp);\n}`,
        options: ['->', '.', '::', '*'],
        correctAnswer: '->',
        explanation: 'Struct pointers access fields using the arrow operator (->).'
    },
    {
        language: 'c',
        difficulty: 'Advanced',
        topic: 'Dynamic Memory & Trees',
        questionType: 'mcq',
        prompt: 'In what order must nodes of a binary tree be freed in C to avoid use-after-free errors?',
        codeSnippet: '',
        options: [
            'Postorder (free left child, free right child, then free parent)',
            'Preorder (free parent first, then children)',
            'Level-order without queue',
            'Only free the root node'
        ],
        correctAnswer: 'Postorder (free left child, free right child, then free parent)',
        explanation: 'Freeing a parent before visiting its children accesses freed child pointers.'
    }
];
