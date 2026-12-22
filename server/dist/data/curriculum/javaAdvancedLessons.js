import { pickKeywords } from './helpers.js';
export const javaAdvancedLessons = [
    {
        slug: 'java-generics',
        title: 'Generics',
        language: 'java',
        difficulty: 'Advanced',
        moduleSlug: 'java-advanced',
        moduleTitle: 'Modern & Enterprise Java',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'Generics let you write type-safe classes and methods that work across any object type while catching type mismatches at compile time instead of crashing at runtime.',
        simpleExplanation: 'A Box<T> acts like a reusable container template where T can become String, Integer, or User—and Java guarantees you can’t accidentally drop a Dog into a Box<String>.',
        realLifeAnalogy: 'Like customizable shipping crates with a clear slot label: once labeled "Fragile Glass", the warehouse scanner stops anyone from putting bricks inside.',
        concepts: [
            { term: 'Type Parameter <T>', definition: 'Placeholder replaced with a concrete type when instantiated.' },
            { term: 'Bounded Types <T extends Number>', definition: 'Restricts type arguments to subclasses of Number.' },
            { term: 'Wildcards (? extends / ? super)', definition: 'Supports flexible covariance and contravariance in APIs.' }
        ],
        syntaxExplanation: 'class Box<T> { private T item; public void set(T item) { this.item = item; } public T get() { return item; } }',
        codeExample: {
            title: 'Generic Container & Generic Method',
            code: `class Box<T> {\n    private T value;\n    Box(T value) { this.value = value; }\n    T get() { return value; }\n}\n\npublic class Main {\n    static <E> void printFirst(E[] arr) {\n        if (arr.length > 0) System.out.println("First: " + arr[0]);\n    }\n    public static void main(String[] args) {\n        Box<String> strBox = new Box<>("Generics");\n        Box<Integer> numBox = new Box<>(42);\n        System.out.println(strBox.get() + " -> " + numBox.get());\n        Integer[] nums = {10, 20, 30};\n        printFirst(nums);\n    }\n}`,
            expectedOutput: 'Generics -> 42\nFirst: 10',
            explanation: 'Shows both a generic Box<T> class and a generic <E> method.'
        },
        lineByLine: [
            { line: 1, code: 'class Box<T> {', explanation: 'Declares type parameter T for the class.' },
            { line: 8, code: 'static <E> void printFirst(E[] arr) {', explanation: 'Declares generic method parameter E before return type.' },
            { line: 12, code: 'Box<String> strBox = new Box<>("Generics");', explanation: 'Diamond operator <> infers String automatically.' }
        ],
        keywords: pickKeywords('java', ['class', 'static', 'void', 'return']),
        expectedOutput: 'Generics -> 42\nFirst: 10',
        commonMistakes: [
            'Trying to instantiate new T() directly (Java erases generic type info at runtime).',
            'Using raw types (Box b) instead of Box<String>.'
        ],
        practicalExercise: {
            title: 'Create Generic Pair<A, B>',
            prompt: 'Complete Pair<K, V> storing key and value and print "Java: 23".',
            starterCode: `class Pair<K, V> {\n    K key; V val;\n    Pair(K k, V v) { key = k; val = v; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        // Instantiate Pair<String, Integer> and print\n    }\n}`,
            expectedOutput: 'Java: 23',
            hint: 'Pair<String, Integer> p = new Pair<>("Java", 23); System.out.println(p.key + ": " + p.val);'
        },
        debuggingExercise: {
            title: 'Fix Raw List Cast Crash',
            prompt: 'Raw List allowed adding an Integer into a String list, causing ClassCastException. Parameterize with <String>.',
            buggyCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List items = new ArrayList();\n        items.add("CodeMaster");\n        String first = (String) items.get(0);\n        System.out.println(first.toUpperCase());\n    }\n}`,
            expectedOutput: 'CODEMASTER',
            hint: 'Use List<String> items = new ArrayList<>(); so no cast is needed.',
            bugExplanation: 'Generic lists eliminate unsafe casts and enforce compile-time element types.',
            solutionCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> items = new ArrayList<>();\n        items.add("CodeMaster");\n        String first = items.get(0);\n        System.out.println(first.toUpperCase());\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'When does Java check generic type safety?',
                options: ['At compile time', 'Only in garbage collection', 'Only during network I/O', 'Never'],
                correctAnswer: 'At compile time',
                explanation: 'Generics provide compile-time type checking and type erasure emits safe bytecode.'
            }
        ],
        revisionNotes: [
            'Generics move runtime ClassCastExceptions into compile-time errors.',
            'Java implements generics via type erasure at compile time.'
        ]
    },
    {
        slug: 'java-multithreading',
        title: 'Multithreading',
        language: 'java',
        difficulty: 'Advanced',
        moduleSlug: 'java-advanced',
        moduleTitle: 'Modern & Enterprise Java',
        estimatedMinutes: 20,
        xpReward: 100,
        introduction: 'Multithreading lets a Java program execute multiple tasks concurrently—such as handling web requests, animations, and background calculations simultaneously.',
        simpleExplanation: 'A single-threaded program does one task at a time in line. Multiple threads let different workers run concurrently; calling .start() spawns a new thread, while .join() waits for it to finish.',
        realLifeAnalogy: 'Instead of one chef cooking every dish sequentially, a restaurant kitchen assigns one chef to pasta and another to dessert at the same time.',
        concepts: [
            { term: 'Thread vs Runnable', definition: 'Implement Runnable (or lambda) so your class remains free to extend other classes.' },
            { term: '.start() vs .run()', definition: '.start() launches a separate OS/JVM thread; calling .run() directly executes synchronously on the current thread!' },
            { term: '.join()', definition: 'Blocks the caller until the target thread finishes execution.' }
        ],
        syntaxExplanation: 'Thread t = new Thread(() -> { ... }); t.start(); t.join();',
        codeExample: {
            title: 'Concurrent Worker Threads with join()',
            code: `public class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Thread worker = new Thread(() -> {\n            System.out.println("Worker task completed");\n        });\n        worker.start();\n        worker.join();\n        System.out.println("Main finished cleanly");\n    }\n}`,
            expectedOutput: 'Worker task completed\nMain finished cleanly',
            explanation: 'Spawns a worker thread using a Runnable lambda and waits with join().'
        },
        lineByLine: [
            { line: 3, code: 'Thread worker = new Thread(() -> {', explanation: 'Creates a Thread wrapping a Runnable lambda.' },
            { line: 6, code: 'worker.start();', explanation: 'Requests JVM to schedule and execute the new thread.' },
            { line: 7, code: 'worker.join();', explanation: 'Ensures worker completes before Main prints its final message.' }
        ],
        keywords: pickKeywords('java', ['new', 'public', 'static', 'void']),
        expectedOutput: 'Worker task completed\nMain finished cleanly',
        commonMistakes: [
            'Calling worker.run() instead of worker.start(), which does NOT start a new thread.',
            'Sharing mutable variables across threads without synchronization.'
        ],
        practicalExercise: {
            title: 'Run Two Joined Threads',
            prompt: 'Create a thread printing "Step 1", start and join it, then print "Step 2" in main.',
            starterCode: `public class Main {\n    public static void main(String[] args) throws Exception {\n        // Create, start, join thread\n        System.out.println("Step 2");\n    }\n}`,
            expectedOutput: 'Step 1\nStep 2',
            hint: 'Thread t = new Thread(() -> System.out.println("Step 1")); t.start(); t.join();'
        },
        debuggingExercise: {
            title: 'Fix .run() vs .start() Mistake',
            prompt: 'This code invokes task.run() directly on main instead of launching a new thread via start().',
            buggyCode: `public class Main {\n    public static void main(String[] args) throws Exception {\n        Thread t = new Thread(() -> System.out.println("Async OK"));\n        t.run();\n        t.join();\n    }\n}`,
            expectedOutput: 'Async OK',
            hint: 'Use t.start(); to launch the thread.',
            bugExplanation: 'Calling run() directly executes on the main thread; start() creates an actual concurrent thread.',
            solutionCode: `public class Main {\n    public static void main(String[] args) throws Exception {\n        Thread t = new Thread(() -> System.out.println("Async OK"));\n        t.start();\n        t.join();\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which method properly launches a Thread object as a new concurrent execution path?',
                options: ['start()', 'run()', 'join()', 'execute()'],
                correctAnswer: 'start()',
                explanation: 'start() allocates thread resources and triggers run() on the new thread.'
            }
        ],
        revisionNotes: [
            'Always launch threads with .start(), never .run().',
            'Prefer Runnable / ExecutorService over subclassing Thread.'
        ]
    },
    {
        slug: 'java-synchronization',
        title: 'Synchronization',
        language: 'java',
        difficulty: 'Advanced',
        moduleSlug: 'java-advanced',
        moduleTitle: 'Modern & Enterprise Java',
        estimatedMinutes: 20,
        xpReward: 100,
        introduction: 'When multiple threads read and modify shared variables simultaneously, race conditions corrupt data. Synchronization coordinates thread access so shared state stays consistent.',
        simpleExplanation: 'count++ is not one atomic step—it reads count, adds 1, and writes back. Without synchronized or AtomicInteger, two threads can read 5 at the same time and overwrite each other with 6 instead of 7.',
        realLifeAnalogy: 'A single-person restroom with a lock: only one person enters at a time (synchronized), preventing chaos inside.',
        concepts: [
            { term: 'Race Condition', definition: 'Unpredictable output when threads interleave read-modify-write operations unsafely.' },
            { term: 'synchronized', definition: 'Acquires an intrinsic monitor lock before entering a method or block.' },
            { term: 'AtomicInteger', definition: 'Lock-free thread-safe counter for high-performance increments.' }
        ],
        syntaxExplanation: 'public synchronized void increment() { count++; }',
        codeExample: {
            title: 'Thread-Safe Counter with synchronized',
            code: `class Counter {\n    private int count = 0;\n    public synchronized void increment() { count++; }\n    public synchronized int get() { return count; }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Counter c = new Counter();\n        Runnable task = () -> { for (int i = 0; i < 1000; i++) c.increment(); };\n        Thread t1 = new Thread(task);\n        Thread t2 = new Thread(task);\n        t1.start(); t2.start();\n        t1.join(); t2.join();\n        System.out.println("Final count: " + c.get());\n    }\n}`,
            expectedOutput: 'Final count: 2000',
            explanation: 'Two threads each increment 1,000 times safely to reach exactly 2000.'
        },
        lineByLine: [
            { line: 3, code: 'public synchronized void increment() { count++; }', explanation: 'Ensures only one thread executes increment() on this Counter at once.' },
            { line: 13, code: 't1.join(); t2.join();', explanation: 'Waits for both worker threads before reading final total.' }
        ],
        keywords: pickKeywords('java', ['synchronized', 'public', 'void', 'int']),
        expectedOutput: 'Final count: 2000',
        commonMistakes: [
            'Locking on different objects across threads (each thread needs the SAME lock monitor).',
            'Holding locks in opposite orders across two threads, causing deadlock.'
        ],
        practicalExercise: {
            title: 'Protect Shared Bank Balance',
            prompt: 'Make deposit synchronized so two threads adding 500 each reach 1000.',
            starterCode: `class Vault {\n    int total = 0;\n    void addOne() { total++; }\n}\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Vault v = new Vault();\n        Runnable r = () -> { for (int i = 0; i < 500; i++) v.addOne(); };\n        Thread a = new Thread(r), b = new Thread(r);\n        a.start(); b.start(); a.join(); b.join();\n        System.out.println(v.total);\n    }\n}`,
            expectedOutput: '1000',
            hint: 'Add synchronized to void addOne().'
        },
        debuggingExercise: {
            title: 'Fix Lost Increments',
            prompt: 'Add synchronized to SafeCounter.inc() so 1000 + 1000 reliably outputs 2000.',
            buggyCode: `class SafeCounter {\n    int val = 0;\n    public void inc() { val++; }\n}\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        SafeCounter sc = new SafeCounter();\n        Runnable work = () -> { for (int i = 0; i < 1000; i++) sc.inc(); };\n        Thread t1 = new Thread(work), t2 = new Thread(work);\n        t1.start(); t2.start(); t1.join(); t2.join();\n        System.out.println(sc.val);\n    }\n}`,
            expectedOutput: '2000',
            hint: 'Mark public synchronized void inc().',
            bugExplanation: 'Unsynchronized val++ drops updates under concurrent execution.',
            solutionCode: `class SafeCounter {\n    int val = 0;\n    public synchronized void inc() { val++; }\n}\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        SafeCounter sc = new SafeCounter();\n        Runnable work = () -> { for (int i = 0; i < 1000; i++) sc.inc(); };\n        Thread t1 = new Thread(work), t2 = new Thread(work);\n        t1.start(); t2.start(); t1.join(); t2.join();\n        System.out.println(sc.val);\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What problem does the synchronized keyword prevent?',
                options: ['Race conditions on shared mutable state', 'Syntax errors', 'NullPointerExceptions', 'Slow disk I/O'],
                correctAnswer: 'Race conditions on shared mutable state',
                explanation: 'Synchronization enforces mutual exclusion around critical sections.'
            }
        ],
        revisionNotes: [
            'Critical sections accessing shared mutable state must be synchronized.',
            'Keep synchronized blocks as short as possible to maximize concurrency.'
        ]
    },
    {
        slug: 'java-lambda-expressions',
        title: 'Lambda Expressions',
        language: 'java',
        difficulty: 'Advanced',
        moduleSlug: 'java-advanced',
        moduleTitle: 'Modern & Enterprise Java',
        estimatedMinutes: 16,
        xpReward: 90,
        introduction: 'Lambda expressions introduced concise functional syntax to Java, allowing you to pass behavior directly as arguments without bulky anonymous inner classes.',
        simpleExplanation: 'Instead of writing 6 lines of anonymous class boilerplate just to define how to sort two numbers, write (a, b) -> a - b in one line!',
        realLifeAnalogy: 'Like writing a quick sticky-note instruction ("double every price") instead of drafting a formal multi-page legal contract.',
        concepts: [
            { term: 'Functional Interface', definition: 'An interface with exactly one abstract method (@FunctionalInterface).' },
            { term: 'Arrow Syntax ->', definition: 'Separates parameter list (x, y) from expression body x + y.' },
            { term: 'Built-in Functional Interfaces', definition: 'Predicate<T>, Function<T,R>, Consumer<T>, Supplier<T> in java.util.function.' }
        ],
        syntaxExplanation: '(params) -> expression  OR  (params) -> { statements; return val; }',
        codeExample: {
            title: 'Custom Functional Interface & Sorting Lambda',
            code: `import java.util.*;\nimport java.util.function.*;\n\n@FunctionalInterface\ninterface MathOp {\n    int apply(int a, int b);\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        MathOp multiply = (a, b) -> a * b;\n        Predicate<Integer> isEven = n -> n % 2 == 0;\n        List<String> names = new ArrayList<>(Arrays.asList("Zoe", "Alex", "Maya"));\n        names.sort((a, b) -> a.compareTo(b));\n\n        System.out.println("6 * 7 = " + multiply.apply(6, 7));\n        System.out.println("10 even? " + isEven.test(10));\n        System.out.println("Sorted: " + names);\n    }\n}`,
            expectedOutput: '6 * 7 = 42\n10 even? true\nSorted: [Alex, Maya, Zoe]',
            explanation: 'Demonstrates custom @FunctionalInterface, Predicate, and Comparator lambda.'
        },
        lineByLine: [
            { line: 4, code: '@FunctionalInterface', explanation: 'Guarantees the interface has one single abstract method.' },
            { line: 11, code: 'MathOp multiply = (a, b) -> a * b;', explanation: 'Implements MathOp.apply inline.' },
            { line: 12, code: 'Predicate<Integer> isEven = n -> n % 2 == 0;', explanation: 'Tests integer parity concisely.' }
        ],
        keywords: pickKeywords('java', ['interface', 'import', 'public', 'int']),
        expectedOutput: '6 * 7 = 42\n10 even? true\nSorted: [Alex, Maya, Zoe]',
        commonMistakes: [
            'Trying to modify a non-final local variable inside a lambda (captured variables must be effectively final).',
            'Forgetting return when wrapping lambda body in curly braces { return a + b; }.'
        ],
        practicalExercise: {
            title: 'Write a Greeting Function',
            prompt: 'Use Function<String, String> greeter = name -> "Hi, " + name + "!"; and print greeter.apply("Dev").',
            starterCode: `import java.util.function.*;\npublic class Main {\n    public static void main(String[] args) {\n        // Define Function and print result\n    }\n}`,
            expectedOutput: 'Hi, Dev!',
            hint: 'Function<String, String> greeter = n -> "Hi, " + n + "!"; System.out.println(greeter.apply("Dev"));'
        },
        debuggingExercise: {
            title: 'Fix Missing Return in Block Lambda',
            prompt: 'When a lambda uses curly braces { }, Java requires an explicit return statement.',
            buggyCode: `import java.util.function.Function;\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> dbl = x -> { x * 2; };\n        System.out.println(dbl.apply(9));\n    }\n}`,
            expectedOutput: '18',
            hint: 'Either write x -> x * 2 or { return x * 2; }.',
            bugExplanation: 'Block lambdas with { } do not implicitly return values unless return is stated.',
            solutionCode: `import java.util.function.Function;\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> dbl = x -> x * 2;\n        System.out.println(dbl.apply(9));\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What kind of interface can a Java lambda expression implement?',
                options: [
                    'An interface with exactly one abstract method (Functional Interface)',
                    'Any class with a constructor',
                    'Only interfaces with 3+ methods',
                    'Abstract classes with state'
                ],
                correctAnswer: 'An interface with exactly one abstract method (Functional Interface)',
                explanation: 'A lambda provides the single implementation for a Functional Interface.'
            }
        ],
        revisionNotes: [
            'Lambdas eliminate boilerplate for Functional Interfaces.',
            'Variables captured from enclosing methods must be effectively final.'
        ]
    },
    {
        slug: 'java-stream-api',
        title: 'Stream API',
        language: 'java',
        difficulty: 'Advanced',
        moduleSlug: 'java-advanced',
        moduleTitle: 'Modern & Enterprise Java',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'The Stream API lets you process collections declaratively using pipelines of filter, map, sorted, and reduce/collect operations—without mutating the original list.',
        simpleExplanation: 'Think of a Stream as a factory conveyor belt: items flow through stations (filter only passing scores -> map bonus points -> collect into a final result).',
        realLifeAnalogy: 'An assembly line in a bottling plant: filter defective bottles, fill valid ones, cap them, and pack them into crates.',
        concepts: [
            { term: 'Intermediate Operations', definition: 'Lazy steps like filter(), map(), sorted() returning another Stream.' },
            { term: 'Terminal Operations', definition: 'Trigger execution: collect(), toList(), reduce(), count(), sum().' },
            { term: 'Immutability', definition: 'Streams do not modify the backing collection.' }
        ],
        syntaxExplanation: 'list.stream().filter(x -> x > 10).map(x -> x * 2).toList()',
        codeExample: {
            title: 'Filter, Map & Sum Pipeline',
            code: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> nums = List.of(3, 8, 12, 5, 20, 7);\n        int sum = nums.stream()\n                .filter(n -> n % 2 == 0)\n                .mapToInt(n -> n * 10)\n                .sum();\n\n        List<String> upper = List.of("java", "python", "c").stream()\n                .map(String::toUpperCase)\n                .toList();\n\n        System.out.println("Scaled even sum: " + sum);\n        System.out.println("Upper: " + upper);\n    }\n}`,
            expectedOutput: 'Scaled even sum: 400\nUpper: [JAVA, PYTHON, C]',
            explanation: 'Filters even numbers (8, 12, 20), multiplies by 10, sums to 400, and maps strings.'
        },
        lineByLine: [
            { line: 6, code: 'int sum = nums.stream()', explanation: 'Opens a sequential stream from the list.' },
            { line: 7, code: '.filter(n -> n % 2 == 0)', explanation: 'Keeps only even numbers (8, 12, 20).' },
            { line: 8, code: '.mapToInt(n -> n * 10)', explanation: 'Transforms each into an IntStream multiplied by 10.' },
            { line: 9, code: '.sum();', explanation: 'Terminal operation computing 80 + 120 + 200 = 400.' }
        ],
        keywords: pickKeywords('java', ['import', 'public', 'int']),
        expectedOutput: 'Scaled even sum: 400\nUpper: [JAVA, PYTHON, C]',
        commonMistakes: [
            'Trying to reuse a Stream after a terminal operation has consumed it.',
            'Forgetting a terminal operation—intermediate operations alone do nothing because Streams are lazy!'
        ],
        practicalExercise: {
            title: 'Filter Long Words',
            prompt: 'From List.of("cat", "elephant", "dog", "tiger"), filter words with length > 4 and print the list.',
            starterCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> animals = List.of("cat", "elephant", "dog", "tiger");\n        // Filter length > 4 and print\n    }\n}`,
            expectedOutput: '[elephant, tiger]',
            hint: 'System.out.println(animals.stream().filter(a -> a.length() > 4).toList());'
        },
        debuggingExercise: {
            title: 'Fix Stream Reuse Exception',
            prompt: 'A Stream can only be consumed once! Calling count() and toList() on the same Stream throws IllegalStateException.',
            buggyCode: `import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        Stream<Integer> s = List.of(1, 2, 3, 4).stream().filter(x -> x > 1);\n        System.out.println("Count: " + s.count());\n        System.out.println("Items: " + s.toList());\n    }\n}`,
            expectedOutput: 'Count: 3\nItems: [2, 3, 4]',
            hint: 'Collect into a List first, then print list.size() and list!',
            bugExplanation: 'Streams are single-use pipelines; once consumed by a terminal operation, reusing them throws IllegalStateException.',
            solutionCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> filtered = List.of(1, 2, 3, 4).stream().filter(x -> x > 1).toList();\n        System.out.println("Count: " + filtered.size());\n        System.out.println("Items: " + filtered);\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Why does filter() alone not execute until collect() or sum() is called?',
                options: [
                    'Intermediate operations in Java Streams are lazily evaluated',
                    'filter() runs on a 5 second timer',
                    'Streams require synchronized locks',
                    'filter() only works on arrays'
                ],
                correctAnswer: 'Intermediate operations in Java Streams are lazily evaluated',
                explanation: 'Pipelines begin processing elements only when a terminal operation triggers evaluation.'
            }
        ],
        revisionNotes: [
            'Streams are lazy, declarative, and single-use.',
            'Use filter/map/sorted -> collect/toList/sum/reduce.'
        ]
    },
    {
        slug: 'java-jdbc',
        title: 'JDBC',
        language: 'java',
        difficulty: 'Advanced',
        moduleSlug: 'java-advanced',
        moduleTitle: 'Modern & Enterprise Java',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'JDBC (Java Database Connectivity) is Java’s standard API for connecting applications to relational databases like PostgreSQL and MySQL, executing parameterized queries safely.',
        simpleExplanation: 'JDBC gives you Connection, PreparedStatement, and ResultSet objects. Always use PreparedStatement with ? placeholders instead of concatenating strings so SQL injection is impossible.',
        realLifeAnalogy: 'JDBC is a universal power adapter between your Java app and any SQL database brand (PostgreSQL, MySQL, Oracle) using the matching driver plug.',
        concepts: [
            { term: 'DriverManager / DataSource', definition: 'Establishes pooled or direct Connections to a database URL.' },
            { term: 'PreparedStatement', definition: 'Precompiles SQL with ? parameters to prevent SQL injection.' },
            { term: 'ResultSet', definition: 'Cursor iterating over returned rows column by column.' }
        ],
        syntaxExplanation: 'try (PreparedStatement ps = conn.prepareStatement("SELECT * FROM users WHERE id = ?")) { ps.setInt(1, 5); ... }',
        codeExample: {
            title: 'JDBC PreparedStatement Pattern (Sandbox-Safe Demo)',
            code: `import java.sql.*;\n\npublic class Main {\n    // Demonstrates core java.sql API types and safe SQL parameterization\n    static String buildSafeSqlTemplate() {\n        return "SELECT id, name, xp FROM users WHERE role = ? AND xp >= ?";\n    }\n    public static void main(String[] args) {\n        String sql = buildSafeSqlTemplate();\n        System.out.println("JDBC DriverManager available: " + (DriverManager.class != null));\n        System.out.println("Parameterized Query: " + sql);\n        System.out.println("SQL Injection Protected: true");\n    }\n}`,
            expectedOutput: 'JDBC DriverManager available: true\nParameterized Query: SELECT id, name, xp FROM users WHERE role = ? AND xp >= ?\nSQL Injection Protected: true',
            explanation: 'Demonstrates java.sql package readiness and parameterized PreparedStatement design (real connections use a PostgreSQL/MySQL JDBC driver JAR).'
        },
        lineByLine: [
            { line: 1, code: 'import java.sql.*;', explanation: 'Imports standard JDBC interfaces: Connection, PreparedStatement, ResultSet.' },
            { line: 6, code: 'return "SELECT id, name, xp FROM users WHERE role = ? AND xp >= ?";', explanation: 'Uses ? placeholders instead of unsafe string concatenation.' }
        ],
        keywords: pickKeywords('java', ['import', 'public', 'static', 'return']),
        expectedOutput: 'JDBC DriverManager available: true\nParameterized Query: SELECT id, name, xp FROM users WHERE role = ? AND xp >= ?\nSQL Injection Protected: true',
        commonMistakes: [
            'Building SQL queries with "SELECT ... WHERE email = \'" + input + "\'" (SQL injection vulnerability!).',
            'Forgetting try-with-resources, leaking database Connections and exhausting connection pools.'
        ],
        practicalExercise: {
            title: 'Write Parameterized Insert SQL',
            prompt: 'Print a valid PreparedStatement INSERT SQL string with two ? placeholders for table courses(title, language).',
            starterCode: `public class Main {\n    public static void main(String[] args) {\n        String sql = ""; // Set parameterized INSERT SQL\n        System.out.println(sql);\n    }\n}`,
            expectedOutput: 'INSERT INTO courses (title, language) VALUES (?, ?)',
            hint: 'String sql = "INSERT INTO courses (title, language) VALUES (?, ?)";'
        },
        debuggingExercise: {
            title: 'Fix SQL Injection Risk',
            prompt: 'This query concatenates user input directly into SQL! Rewrite it using ? parameter placeholders.',
            buggyCode: `public class Main {\n    static String findUserQuery(String email) {\n        return "SELECT * FROM users WHERE email = '" + email + "'";\n    }\n    public static void main(String[] args) {\n        System.out.println(findUserQuery("user@example.com"));\n    }\n}`,
            expectedOutput: 'SELECT * FROM users WHERE email = ?',
            hint: 'Replace string concatenation with a fixed ? placeholder template.',
            bugExplanation: 'Concatenating user input into SQL lets attackers inject malicious SQL commands; always bind parameters via PreparedStatement.',
            solutionCode: `public class Main {\n    static String findUserQuery() {\n        return "SELECT * FROM users WHERE email = ?";\n    }\n    public static void main(String[] args) {\n        System.out.println(findUserQuery());\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which JDBC interface prevents SQL injection when passing user inputs?',
                options: ['PreparedStatement', 'StringBuilder', 'Raw Statement concatenation', 'ResultSetMetaData'],
                correctAnswer: 'PreparedStatement',
                explanation: 'PreparedStatement separates SQL structure from bound parameter values.'
            }
        ],
        revisionNotes: [
            'Always use PreparedStatement (?) — never concatenate inputs into SQL.',
            'Close Connection, PreparedStatement, and ResultSet using try-with-resources.'
        ]
    },
    {
        slug: 'java-networking',
        title: 'Networking',
        language: 'java',
        difficulty: 'Advanced',
        moduleSlug: 'java-advanced',
        moduleTitle: 'Modern & Enterprise Java',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'Java networking APIs (java.net.URI, HttpClient, Socket, ServerSocket) let applications send HTTP requests, build REST clients, and communicate over TCP/UDP.',
        simpleExplanation: 'Every API request starts by parsing a structured URI/URL into scheme, host, port, and path, then sending requests over HTTP or TCP sockets.',
        realLifeAnalogy: 'A URI is a complete mailing address (Protocol = courier, Host = city/building, Port = apartment door, Path = room).',
        concepts: [
            { term: 'URI & URL', definition: 'Identifies network resources cleanly with scheme, host, port, and path.' },
            { term: 'TCP Sockets', definition: 'Reliable two-way byte stream over IP (Socket & ServerSocket).' },
            { term: 'java.net.http.HttpClient', definition: 'Modern HTTP/2 and async REST client introduced in Java 11.' }
        ],
        syntaxExplanation: 'URI uri = URI.create("https://api.codemaster.dev:443/v1/courses");',
        codeExample: {
            title: 'Inspecting URIs & Network Endpoints',
            code: `import java.net.URI;\n\npublic class Main {\n    public static void main(String[] args) {\n        URI api = URI.create("https://api.codemaster.dev:8443/v1/lessons?lang=java");\n        System.out.println("Scheme: " + api.getScheme());\n        System.out.println("Host: " + api.getHost());\n        System.out.println("Port: " + api.getPort());\n        System.out.println("Path: " + api.getPath());\n        System.out.println("Query: " + api.getQuery());\n    }\n}`,
            expectedOutput: 'Scheme: https\nHost: api.codemaster.dev\nPort: 8443\nPath: /v1/lessons\nQuery: lang=java',
            explanation: 'Parses and validates network endpoint components with java.net.URI.'
        },
        lineByLine: [
            { line: 5, code: 'URI api = URI.create("https://api.codemaster.dev:8443/v1/lessons?lang=java");', explanation: 'Parses URL safely without opening an outbound socket.' },
            { line: 7, code: 'System.out.println("Host: " + api.getHost());', explanation: 'Extracts hostname component.' }
        ],
        keywords: pickKeywords('java', ['import', 'public', 'static', 'void']),
        expectedOutput: 'Scheme: https\nHost: api.codemaster.dev\nPort: 8443\nPath: /v1/lessons\nQuery: lang=java',
        commonMistakes: [
            'Using deprecated new URL(string) constructor instead of URI.create(string) in Java 20+.',
            'Not closing Sockets or forgetting request timeouts on external network calls.'
        ],
        practicalExercise: {
            title: 'Parse a WebSocket URI',
            prompt: 'Parse "wss://stream.codemaster.dev:9000/events" with URI.create and print host and port.',
            starterCode: `import java.net.URI;\npublic class Main {\n    public static void main(String[] args) {\n        // Parse URI and print host + port\n    }\n}`,
            expectedOutput: 'stream.codemaster.dev\n9000',
            hint: 'URI u = URI.create("wss://stream.codemaster.dev:9000/events"); System.out.println(u.getHost()); System.out.println(u.getPort());'
        },
        debuggingExercise: {
            title: 'Fix Malformed URI Scheme',
            prompt: 'Missing colon after https causes IllegalArgumentException. Fix the URI string.',
            buggyCode: `import java.net.URI;\npublic class Main {\n    public static void main(String[] args) {\n        URI u = URI.create("https//codemaster.dev/api");\n        System.out.println(u.getHost());\n    }\n}`,
            expectedOutput: 'codemaster.dev',
            hint: 'Add : after https (https://).',
            bugExplanation: 'Valid URIs require scheme://host structure.',
            solutionCode: `import java.net.URI;\npublic class Main {\n    public static void main(String[] args) {\n        URI u = URI.create("https://codemaster.dev/api");\n        System.out.println(u.getHost());\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which modern Java class sends HTTP/1.1 and HTTP/2 requests natively?',
                options: ['java.net.http.HttpClient', 'java.io.FileReader', 'java.util.Scanner', 'java.lang.Thread'],
                correctAnswer: 'java.net.http.HttpClient',
                explanation: 'HttpClient replaced legacy HttpURLConnection with clean sync & async APIs.'
            }
        ],
        revisionNotes: [
            'Prefer URI.create() + HttpClient in modern Java.',
            'Always configure connection and read timeouts for reliability.'
        ]
    },
    {
        slug: 'java-jvm-architecture',
        title: 'JVM Architecture',
        language: 'java',
        difficulty: 'Advanced',
        moduleSlug: 'java-advanced',
        moduleTitle: 'Modern & Enterprise Java',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'Understanding JVM internals—ClassLoader subsystem, Runtime Data Areas (Heap, Stack, Metaspace), Execution Engine, and JIT compiler—turns you from a coder into a performance engineer.',
        simpleExplanation: 'When you run a Java app, the ClassLoader loads .class bytecode, stores objects in the Heap, puts method calls on each thread’s Stack, and the JIT compiler converts hot loops into native CPU machine code.',
        realLifeAnalogy: 'The JVM is like a smart live translator: it reads universal instructions line by line at first, notices phrases repeated 1,000 times, and memorizes instant native shortcuts (JIT!).',
        concepts: [
            { term: 'ClassLoader', definition: 'Bootstrap, Platform, and Application loaders verify and load .class files.' },
            { term: 'Stack vs Heap', definition: 'Each thread has its own Stack (local variables/frames); all threads share the Heap (objects).' },
            { term: 'JIT (Just-In-Time) Compiler', definition: 'Compiles hot bytecode paths directly into native machine instructions at runtime.' }
        ],
        syntaxExplanation: 'Inspect JVM runtime details via Runtime.getRuntime() and ClassLoader references.',
        codeExample: {
            title: 'Inspecting JVM Runtime & ClassLoader',
            code: `public class Main {\n    public static void main(String[] args) {\n        ClassLoader loader = Main.class.getClassLoader();\n        Runtime rt = Runtime.getRuntime();\n        System.out.println("App ClassLoader present: " + (loader != null));\n        System.out.println("String Boot ClassLoader (null = native): " + (String.class.getClassLoader() == null));\n        System.out.println("Available CPU cores >= 1: " + (rt.availableProcessors() >= 1));\n    }\n}`,
            expectedOutput: 'App ClassLoader present: true\nString Boot ClassLoader (null = native): true\nAvailable CPU cores >= 1: true',
            explanation: 'Demonstrates application vs bootstrap classloaders and JVM Runtime inspection.'
        },
        lineByLine: [
            { line: 3, code: 'ClassLoader loader = Main.class.getClassLoader();', explanation: 'User classes are loaded by the Application ClassLoader.' },
            { line: 6, code: 'String.class.getClassLoader() == null', explanation: 'Core JDK classes like String are loaded by the native Bootstrap ClassLoader (represented as null).' }
        ],
        keywords: pickKeywords('java', ['public', 'class', 'static', 'void']),
        expectedOutput: 'App ClassLoader present: true\nString Boot ClassLoader (null = native): true\nAvailable CPU cores >= 1: true',
        commonMistakes: [
            'Confusing JVM (runtime), JRE (JVM + libraries), and JDK (JRE + compiler/dev tools).',
            'Ignoring StackOverflowError caused by deep unbounded recursion overflowing thread stack frames.'
        ],
        practicalExercise: {
            title: 'Check JVM Heap Max Limit',
            prompt: 'Use Runtime.getRuntime().maxMemory() to verify maxMemory > 0 and print "JVM Heap OK".',
            starterCode: `public class Main {\n    public static void main(String[] args) {\n        Runtime rt = Runtime.getRuntime();\n        // Verify rt.maxMemory() > 0 and print "JVM Heap OK"\n    }\n}`,
            expectedOutput: 'JVM Heap OK',
            hint: 'if (rt.maxMemory() > 0) System.out.println("JVM Heap OK");'
        },
        debuggingExercise: {
            title: 'Fix Infinite Recursion StackOverflowError',
            prompt: 'countdown(5) lacks a base case, causing StackOverflowError on the JVM stack. Add a base case!',
            buggyCode: `public class Main {\n    static void countdown(int n) {\n        System.out.print(n + " ");\n        countdown(n - 1);\n    }\n    public static void main(String[] args) {\n        countdown(3);\n    }\n}`,
            expectedOutput: '3 2 1 ',
            hint: 'Stop recursion when n <= 0.',
            bugExplanation: 'Every recursive call pushes a frame onto the JVM thread stack; without a base case, the stack overflows.',
            solutionCode: `public class Main {\n    static void countdown(int n) {\n        if (n <= 0) return;\n        System.out.print(n + " ");\n        countdown(n - 1);\n    }\n    public static void main(String[] args) {\n        countdown(3);\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which JVM memory region holds objects created with new?',
                options: ['Heap', 'Thread Stack', 'Program Counter Register', 'CPU Cache L1'],
                correctAnswer: 'Heap',
                explanation: 'All Java object instances reside in the shared Heap.'
            }
        ],
        revisionNotes: [
            'Stack stores method call frames and primitives/references; Heap stores object instances.',
            'JIT compiler boosts Java speed by compiling frequently executed code to native CPU code.'
        ]
    },
    {
        slug: 'java-memory-management',
        title: 'Memory Management',
        language: 'java',
        difficulty: 'Advanced',
        moduleSlug: 'java-advanced',
        moduleTitle: 'Modern & Enterprise Java',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'Java automates memory deallocation via Garbage Collection (GC), freeing unreachable objects—yet memory leaks can still occur if unused references stay stored in long-lived lists or caches.',
        simpleExplanation: 'Unlike C where you call free(), Java’s Garbage Collector automatically reclaims objects that have zero active references pointing to them.',
        realLifeAnalogy: 'Think of a library cleaner: any book still checked out on someone’s desk stays put, while abandoned books with no borrowers are swept back onto shelves.',
        concepts: [
            { term: 'Garbage Collection (GC)', definition: 'Reclaims heap memory from unreachable objects automatically.' },
            { term: 'Generational Heap', definition: 'Splits heap into Young Generation (Eden/Survivor) and Old Generation for fast GC.' },
            { term: 'Memory Leak in Java', definition: 'Unintentional retention of object references (e.g. unbounded static Lists or unclosed listeners).' }
        ],
        syntaxExplanation: 'Clear stale references or bound caches; inspect memory using Runtime.getRuntime().totalMemory() and freeMemory().',
        codeExample: {
            title: 'Object Reachability & Memory Lifecycle',
            code: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> sessionCache = new ArrayList<>();\n        sessionCache.add("Lesson-1");\n        sessionCache.add("Lesson-2");\n        System.out.println("Active items: " + sessionCache.size());\n\n        sessionCache.clear(); // Releases object references for GC\n        System.out.println("After cleanup: " + sessionCache.size());\n    }\n}`,
            expectedOutput: 'Active items: 2\nAfter cleanup: 0',
            explanation: 'Demonstrates releasing references in long-lived structures so GC can reclaim them.'
        },
        lineByLine: [
            { line: 5, code: 'List<String> sessionCache = new ArrayList<>();', explanation: 'Retains references inside a list on the heap.' },
            { line: 10, code: 'sessionCache.clear();', explanation: 'Drops references so unused objects become eligible for Garbage Collection.' }
        ],
        keywords: pickKeywords('java', ['import', 'new', 'public', 'static']),
        expectedOutput: 'Active items: 2\nAfter cleanup: 0',
        commonMistakes: [
            'Growing static collections infinitely without eviction limits.',
            'Assuming System.gc() guarantees immediate garbage collection (it is only a hint!).'
        ],
        practicalExercise: {
            title: 'Bounded Cache Eviction',
            prompt: 'Add 3 items to a LinkedList, evict the oldest with removeFirst() when size > 2, and print remaining items.',
            starterCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> cache = new LinkedList<>();\n        // Add A, B, C keeping max size 2\n        System.out.println(cache);\n    }\n}`,
            expectedOutput: '[B, C]',
            hint: 'for (String s : List.of("A","B","C")) { cache.add(s); if (cache.size() > 2) cache.removeFirst(); }'
        },
        debuggingExercise: {
            title: 'Fix Unbounded Static Memory Leak',
            prompt: 'This cache keeps growing beyond its intended cap of 3 items. Enforce eviction inside addItem.',
            buggyCode: `import java.util.*;\npublic class Main {\n    static LinkedList<Integer> cache = new LinkedList<>();\n    static void addItem(int x) {\n        cache.add(x);\n    }\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) addItem(i);\n        System.out.println(cache);\n    }\n}`,
            expectedOutput: '[3, 4, 5]',
            hint: 'If cache.size() > 3, call cache.removeFirst().',
            bugExplanation: 'Unbounded static collections hold references forever, causing OutOfMemoryError over time.',
            solutionCode: `import java.util.*;\npublic class Main {\n    static LinkedList<Integer> cache = new LinkedList<>();\n    static void addItem(int x) {\n        cache.add(x);\n        if (cache.size() > 3) cache.removeFirst();\n    }\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) addItem(i);\n        System.out.println(cache);\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'When does an object become eligible for Java Garbage Collection?',
                options: [
                    'When no live thread or GC root holds a strong reference to it',
                    'Immediately after its constructor finishes',
                    'Only when System.exit(0) runs',
                    'After 60 seconds always'
                ],
                correctAnswer: 'When no live thread or GC root holds a strong reference to it',
                explanation: 'Reachability from GC roots determines object liveness.'
            }
        ],
        revisionNotes: [
            'Garbage Collection tracks reachability from GC roots (stack frames, static vars, active threads).',
            'Always bound caches and close resources to prevent Java memory leaks.'
        ]
    },
    {
        slug: 'java-design-patterns',
        title: 'Design Patterns',
        language: 'java',
        difficulty: 'Advanced',
        moduleSlug: 'java-advanced',
        moduleTitle: 'Modern & Enterprise Java',
        estimatedMinutes: 20,
        xpReward: 100,
        introduction: 'Design patterns are battle-tested reusable architectural blueprints for solving recurring software design problems—such as Singleton, Factory, Strategy, and Observer.',
        simpleExplanation: 'Instead of reinventing architecture from scratch, patterns give teams shared solutions: Factory hides object creation logic, Strategy swaps algorithms dynamically, and Singleton shares one config instance.',
        realLifeAnalogy: 'A Strategy pattern is like navigation apps letting you switch between Fastest Route, Shortest Route, or Avoid Tolls while keeping the same map UI.',
        concepts: [
            { term: 'Factory Pattern', definition: 'Centralizes object creation so callers depend only on interfaces.' },
            { term: 'Strategy Pattern', definition: 'Encapsulates interchangeable algorithms behind a common interface.' },
            { term: 'Singleton Pattern', definition: 'Ensures only one shared instance exists (e.g., configuration manager).' }
        ],
        syntaxExplanation: 'interface DiscountStrategy { double apply(double price); }',
        codeExample: {
            title: 'Strategy & Factory Patterns in Java',
            code: `interface PaymentStrategy {\n    void pay(int amount);\n}\n\nclass CardPayment implements PaymentStrategy {\n    public void pay(int amount) { System.out.println("Paid $" + amount + " via Card"); }\n}\n\nclass UpiPayment implements PaymentStrategy {\n    public void pay(int amount) { System.out.println("Paid $" + amount + " via UPI"); }\n}\n\nclass PaymentFactory {\n    static PaymentStrategy create(String type) {\n        return type.equalsIgnoreCase("card") ? new CardPayment() : new UpiPayment();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        PaymentStrategy p = PaymentFactory.create("card");\n        p.pay(120);\n    }\n}`,
            expectedOutput: 'Paid $120 via Card',
            explanation: 'Combines Factory creation with Strategy execution.'
        },
        lineByLine: [
            { line: 1, code: 'interface PaymentStrategy {', explanation: 'Defines interchangeable payment behavior contract.' },
            { line: 13, code: 'class PaymentFactory {', explanation: 'Decouples object instantiation from client Main.' },
            { line: 21, code: 'PaymentStrategy p = PaymentFactory.create("card");', explanation: 'Requests strategy cleanly by type name.' }
        ],
        keywords: pickKeywords('java', ['interface', 'implements', 'class', 'static', 'new']),
        expectedOutput: 'Paid $120 via Card',
        commonMistakes: [
            'Overusing Singleton as a hidden global variable everywhere.',
            'Forgetting thread-safety if implementing lazy Singletons.'
        ],
        practicalExercise: {
            title: 'Add CryptoPayment Strategy',
            prompt: 'Add a CryptoPayment strategy and return it when PaymentFactory.create("crypto") is called.',
            starterCode: `interface Pay { void run(int amt); }\nclass Card implements Pay { public void run(int a) { System.out.println("Card:" + a); } }\n// Add Crypto implementing Pay\npublic class Main {\n    public static void main(String[] args) {\n        Pay p = new Crypto();\n        p.run(50);\n    }\n}`,
            expectedOutput: 'Crypto:50',
            hint: 'class Crypto implements Pay { public void run(int a) { System.out.println("Crypto:" + a); } }'
        },
        debuggingExercise: {
            title: 'Fix Non-Unique Singleton',
            prompt: 'Singleton.getInstance() creates a new instance every time instead of reusing the single cached one.',
            buggyCode: `class Config {\n    private static Config instance;\n    private Config() {}\n    public static Config getInstance() {\n        return new Config();\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Config.getInstance() == Config.getInstance());\n    }\n}`,
            expectedOutput: 'true',
            hint: 'Initialize instance only if (instance == null) and return instance.',
            bugExplanation: 'Returning new Config() unconditionally breaks the Singleton guarantee of one shared instance.',
            solutionCode: `class Config {\n    private static Config instance;\n    private Config() {}\n    public static synchronized Config getInstance() {\n        if (instance == null) instance = new Config();\n        return instance;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Config.getInstance() == Config.getInstance());\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which design pattern lets you swap algorithms dynamically at runtime behind a shared interface?',
                options: ['Strategy Pattern', 'Singleton Pattern', 'Adapter Pattern', 'Builder Pattern'],
                correctAnswer: 'Strategy Pattern',
                explanation: 'Strategy encapsulates a family of interchangeable behaviors behind one interface.'
            }
        ],
        revisionNotes: [
            'Creational (Factory, Singleton, Builder), Structural (Adapter, Decorator), Behavioral (Strategy, Observer).',
            'Program to interfaces, not concrete implementations.'
        ]
    },
    {
        slug: 'java-advanced-projects',
        title: 'Advanced Projects',
        language: 'java',
        difficulty: 'Advanced',
        moduleSlug: 'java-advanced',
        moduleTitle: 'Modern & Enterprise Java',
        estimatedMinutes: 25,
        xpReward: 120,
        introduction: 'Put everything together—OOP, Collections, Generics, Streams, and Exception Handling—by building a modular Task & Leaderboard Engine right in Java.',
        simpleExplanation: 'Real-world Java engineering combines clean domain models, encapsulated collections, exception guards, and Stream analytics into maintainable multi-class systems.',
        realLifeAnalogy: 'Like constructing a complete house after mastering plumbing, electrical wiring, framing, and safety inspection.',
        concepts: [
            { term: 'Domain Modeling', definition: 'Representing entities like Task, Priority, and Manager cleanly.' },
            { term: 'Stream Analytics', definition: 'Filtering, sorting, and summarizing project metrics.' },
            { term: 'Defensive Validation', definition: 'Throwing IllegalArgumentException on invalid domain states.' }
        ],
        syntaxExplanation: 'Combine classes, enums, ArrayLists, Streams, and try-catch blocks into a complete mini-project.',
        codeExample: {
            title: 'Mini-Project: CodeMaster Task Tracker Engine',
            code: `import java.util.*;\n\nenum Priority { LOW, MEDIUM, HIGH }\n\nclass Task {\n    final String title;\n    final Priority priority;\n    boolean done;\n\n    Task(String title, Priority priority) {\n        if (title == null || title.isBlank()) throw new IllegalArgumentException("Empty title");\n        this.title = title;\n        this.priority = priority;\n    }\n    void complete() { this.done = true; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Task> tasks = List.of(\n            new Task("Build Auth API", Priority.HIGH),\n            new Task("Write Unit Tests", Priority.HIGH),\n            new Task("Polish UI Icons", Priority.LOW)\n        );\n        tasks.get(0).complete();\n        long highPending = tasks.stream()\n                .filter(t -> t.priority == Priority.HIGH && !t.done)\n                .count();\n        System.out.println("Total tasks: " + tasks.size());\n        System.out.println("Pending HIGH tasks: " + highPending);\n    }\n}`,
            expectedOutput: 'Total tasks: 3\nPending HIGH tasks: 1',
            explanation: 'Capstone combining enum, validation, OOP methods, and Streams.'
        },
        lineByLine: [
            { line: 3, code: 'enum Priority { LOW, MEDIUM, HIGH }', explanation: 'Type-safe constants for task urgency.' },
            { line: 11, code: 'if (title == null || title.isBlank()) throw new IllegalArgumentException("Empty title");', explanation: 'Validates invariants inside the constructor.' },
            { line: 26, code: 'long highPending = tasks.stream().filter(...).count();', explanation: 'Queries remaining high-priority tasks cleanly.' }
        ],
        keywords: pickKeywords('java', ['import', 'class', 'final', 'if', 'new']),
        expectedOutput: 'Total tasks: 3\nPending HIGH tasks: 1',
        commonMistakes: [
            'Putting all logic inside main() instead of modular classes and methods.',
            'Skipping validation on constructor arguments.'
        ],
        practicalExercise: {
            title: 'Extend Task Summary Report',
            prompt: 'Count how many tasks are completed (t.done) in the list and print "Completed: 1".',
            starterCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Boolean> statuses = List.of(true, false, false);\n        // Count true values with streams and print "Completed: 1"\n    }\n}`,
            expectedOutput: 'Completed: 1',
            hint: 'long c = statuses.stream().filter(s -> s).count(); System.out.println("Completed: " + c);'
        },
        debuggingExercise: {
            title: 'Fix Stream Filter Logic Inversion',
            prompt: 'The filter counts completed tasks instead of pending (!done) tasks.',
            buggyCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Boolean> done = List.of(true, false, false);\n        long pending = done.stream().filter(d -> d).count();\n        System.out.println("Pending: " + pending);\n    }\n}`,
            expectedOutput: 'Pending: 2',
            hint: 'Negate the condition to !d inside filter.',
            bugExplanation: 'filter(d -> d) kept completed items instead of pending (!d) items.',
            solutionCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Boolean> done = List.of(true, false, false);\n        long pending = done.stream().filter(d -> !d).count();\n        System.out.println("Pending: " + pending);\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which architectural practice improves maintainability in large Java projects?',
                options: [
                    'Separating domain models, business services, and validation cleanly',
                    'Writing 3,000 lines inside a single main() method',
                    'Ignoring exceptions silently',
                    'Using raw Object lists everywhere'
                ],
                correctAnswer: 'Separating domain models, business services, and validation cleanly',
                explanation: 'Clean separation of concerns keeps projects testable and scalable.'
            }
        ],
        revisionNotes: [
            'Combine OOP encapsulation, enums, generics, Streams, and defensive validation.',
            'Next step: explore Spring Boot REST APIs and JUnit testing!'
        ]
    }
];
