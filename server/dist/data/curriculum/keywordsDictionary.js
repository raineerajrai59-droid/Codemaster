export const KEYWORDS_DICTIONARY = {
    java: {
        public: {
            keyword: 'public',
            meaning: 'An access modifier that makes a class, method, or variable visible everywhere in your program.',
            whyUsed: 'The Java Virtual Machine (JVM) must be able to access your main method from outside the class to start execution.',
            syntax: 'public class ClassName { public static void main(String[] args) { ... } }',
            example: 'public int score = 100;'
        },
        static: {
            keyword: 'static',
            meaning: 'Belongs to the class itself rather than to any single object created from that class.',
            whyUsed: 'Allows calling methods (like main or Math.sqrt) and sharing counters without creating an object with new.',
            syntax: 'static returnType methodName() { ... }',
            example: 'static int totalUsers = 0;\npublic static void greet() { System.out.println("Hi!"); }'
        },
        void: {
            keyword: 'void',
            meaning: 'Indicates that a method performs an action and does not return any value back to the caller.',
            whyUsed: 'Java requires every method to declare what type of value it returns; void explicitly means "returns nothing".',
            syntax: 'public void methodName() { ... }',
            example: 'void printBanner() { System.out.println("=== CodeMaster ==="); }'
        },
        class: {
            keyword: 'class',
            meaning: 'A blueprint or template used to group data (fields) and behavior (methods) into objects.',
            whyUsed: 'Java is object-oriented, so every piece of executable code lives inside a class.',
            syntax: 'public class Student { ... }',
            example: 'class Car {\n    String brand = "Tesla";\n}'
        },
        int: {
            keyword: 'int',
            meaning: 'A 32-bit signed whole number primitive data type (range approx. -2.14B to +2.14B).',
            whyUsed: 'Stores integers like counters, ages, indices, and scores efficiently in memory.',
            syntax: 'int variableName = 42;',
            example: 'int lives = 3;\nint sum = lives + 7;'
        },
        double: {
            keyword: 'double',
            meaning: 'A 64-bit floating-point data type for numbers with decimals.',
            whyUsed: 'Provides high precision for averages, prices, scientific formulas, and percentages.',
            syntax: 'double price = 19.99;',
            example: 'double average = (90 + 95) / 2.0;'
        },
        boolean: {
            keyword: 'boolean',
            meaning: 'A data type that can hold only two values: true or false.',
            whyUsed: 'Controls decisions in if statements, loops, and status flags.',
            syntax: 'boolean isReady = true;',
            example: 'boolean passed = score >= 60;'
        },
        if: {
            keyword: 'if',
            meaning: 'A conditional keyword that executes a block of code only when its boolean condition is true.',
            whyUsed: 'Lets your program make decisions based on changing inputs or values.',
            syntax: 'if (condition) { /* runs when true */ }',
            example: 'if (age >= 18) {\n    System.out.println("Eligible");\n}'
        },
        else: {
            keyword: 'else',
            meaning: 'Defines the fallback code block that runs when the preceding if condition evaluates to false.',
            whyUsed: 'Handles the alternative branch so your program always responds clearly.',
            syntax: 'if (cond) { ... } else { ... }',
            example: 'if (n % 2 == 0) System.out.println("Even"); else System.out.println("Odd");'
        },
        for: {
            keyword: 'for',
            meaning: 'A loop keyword ideal when you know how many times you want to repeat an action.',
            whyUsed: 'Combines initialization, loop condition, and counter update in one readable header.',
            syntax: 'for (init; condition; update) { ... }',
            example: 'for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}'
        },
        while: {
            keyword: 'while',
            meaning: 'Repeats a block of code as long as a boolean condition remains true.',
            whyUsed: 'Best when the number of iterations depends on a condition rather than a fixed count.',
            syntax: 'while (condition) { ... }',
            example: 'while (energy > 0) {\n    energy--;\n}'
        },
        return: {
            keyword: 'return',
            meaning: 'Exits the current method immediately and optionally sends a value back to the caller.',
            whyUsed: 'Delivers computed results from helper methods or stops early on invalid inputs.',
            syntax: 'return expression;',
            example: 'int add(int a, int b) {\n    return a + b;\n}'
        },
        new: {
            keyword: 'new',
            meaning: 'Allocates memory on the heap and invokes a constructor to create an object or array.',
            whyUsed: 'Turns a class blueprint into a real usable object instance in memory.',
            syntax: 'ClassName obj = new ClassName();',
            example: 'int[] scores = new int[5];'
        },
        this: {
            keyword: 'this',
            meaning: 'A reference variable pointing to the current object instance inside a method or constructor.',
            whyUsed: 'Resolves ambiguity when constructor parameters share the same name as class fields.',
            syntax: 'this.fieldName = fieldName;',
            example: 'this.name = name;'
        },
        extends: {
            keyword: 'extends',
            meaning: 'Declares that a subclass inherits fields and methods from a parent superclass.',
            whyUsed: 'Enables code reuse and polymorphic class hierarchies.',
            syntax: 'class Dog extends Animal { ... }',
            example: 'class ElectricCar extends Car { int batteryKwh; }'
        },
        implements: {
            keyword: 'implements',
            meaning: 'States that a class commits to providing concrete implementations for all methods in an interface.',
            whyUsed: 'Achieves abstraction and multiple-capability contracts in Java.',
            syntax: 'class PayPal implements PaymentGateway { ... }',
            example: 'class Circle implements Drawable { public void draw() {} }'
        },
        abstract: {
            keyword: 'abstract',
            meaning: 'Marks a class as incomplete (cannot be instantiated directly) or a method without a body.',
            whyUsed: 'Defines shared base contracts that subclasses must complete.',
            syntax: 'abstract class Shape { abstract double area(); }',
            example: 'abstract void makeSound();'
        },
        interface: {
            keyword: 'interface',
            meaning: 'A pure contract specifying method signatures that implementing classes must define.',
            whyUsed: 'Decouples what an object can do from how it does it.',
            syntax: 'interface Printable { void print(); }',
            example: 'interface Flyable { void fly(); }'
        },
        final: {
            keyword: 'final',
            meaning: 'Locks a variable (constant), prevents a method from being overridden, or prevents a class from being inherited.',
            whyUsed: 'Protects invariants, constants, and critical designs from accidental modification.',
            syntax: 'final double PI = 3.14159;',
            example: 'final int MAX_RETRIES = 3;'
        },
        try: {
            keyword: 'try',
            meaning: 'Wraps code that might throw a runtime exception so errors can be handled safely.',
            whyUsed: 'Prevents unexpected crashes when dividing, reading files, or parsing user input.',
            syntax: 'try { riskyCode(); } catch (Exception e) { handle(e); }',
            example: 'try { int x = 10 / 0; } catch (ArithmeticException e) { ... }'
        },
        catch: {
            keyword: 'catch',
            meaning: 'Defines the handler block that executes if a matching exception occurs inside the try block.',
            whyUsed: 'Allows graceful recovery and clear error messages instead of program termination.',
            syntax: 'catch (ExceptionType e) { ... }',
            example: 'catch (NumberFormatException e) { System.out.println("Invalid number"); }'
        },
        synchronized: {
            keyword: 'synchronized',
            meaning: 'Acquires a mutual-exclusion lock so only one thread executes a method or block at a time.',
            whyUsed: 'Prevents race conditions when multiple threads update shared data concurrently.',
            syntax: 'public synchronized void increment() { count++; }',
            example: 'synchronized(lock) { balance += amount; }'
        },
        import: {
            keyword: 'import',
            meaning: 'Makes classes and packages from the Java standard library or external modules available by short name.',
            whyUsed: 'Avoids typing full package paths like java.util.ArrayList everywhere.',
            syntax: 'import java.util.ArrayList;',
            example: 'import java.util.*;'
        }
    },
    python: {
        def: {
            keyword: 'def',
            meaning: 'Defines a reusable function block with a name and optional parameters.',
            whyUsed: 'Breaks complex programs into small, testable, reusable operations.',
            syntax: 'def function_name(param1, param2):',
            example: 'def greet(name):\n    return f"Hello, {name}!"'
        },
        return: {
            keyword: 'return',
            meaning: 'Ends a function and sends a result object back to the caller.',
            whyUsed: 'Lets functions produce computed values for variables or further expressions.',
            syntax: 'return value',
            example: 'def square(n):\n    return n * n'
        },
        if: {
            keyword: 'if',
            meaning: 'Starts a conditional branch that runs its indented block when the condition is truthy.',
            whyUsed: 'Enables branching logic and decision making.',
            syntax: 'if condition:',
            example: 'if score >= 90:\n    grade = "A"'
        },
        elif: {
            keyword: 'elif',
            meaning: 'Short for "else if"; checks another condition only when previous if/elif conditions were False.',
            whyUsed: 'Chains mutually exclusive conditions cleanly without deep indentation.',
            syntax: 'elif another_condition:',
            example: 'if x > 0:\n    print("+")\nelif x < 0:\n    print("-")'
        },
        else: {
            keyword: 'else',
            meaning: 'Fallback branch executed when all preceding if/elif checks fail (or when a loop finishes without break).',
            whyUsed: 'Guarantees a default behavior when no specific case matches.',
            syntax: 'else:',
            example: 'else:\n    print("Zero")'
        },
        for: {
            keyword: 'for',
            meaning: 'Iterates directly over items of any sequence or iterable (lists, strings, ranges, dicts).',
            whyUsed: 'Cleanly processes every element without manually managing index counters.',
            syntax: 'for item in iterable:',
            example: 'for num in range(1, 4):\n    print(num)'
        },
        while: {
            keyword: 'while',
            meaning: 'Repeats its indented block while a condition stays True.',
            whyUsed: 'Great for retry loops, state machines, or unknown iteration counts.',
            syntax: 'while condition:',
            example: 'while count > 0:\n    count -= 1'
        },
        class: {
            keyword: 'class',
            meaning: 'Defines a custom object blueprint bundling attributes and methods.',
            whyUsed: 'Models real-world entities cleanly in object-oriented Python.',
            syntax: 'class ClassName:',
            example: 'class User:\n    def __init__(self, name):\n        self.name = name'
        },
        import: {
            keyword: 'import',
            meaning: 'Loads a module or library so you can use its functions, classes, and constants.',
            whyUsed: 'Reuses Python standard library tools like math, json, re, and asyncio.',
            syntax: 'import module_name',
            example: 'import math\nprint(math.sqrt(25))'
        },
        from: {
            keyword: 'from',
            meaning: 'Selectively imports specific names from a module or raises an exception cause.',
            whyUsed: 'Keeps imports concise, e.g. from math import pi.',
            syntax: 'from module import symbol',
            example: 'from datetime import date'
        },
        try: {
            keyword: 'try',
            meaning: 'Guards code that may raise runtime exceptions.',
            whyUsed: 'Lets programs catch invalid inputs, missing keys, or division by zero safely.',
            syntax: 'try:\n    ...\nexcept ValueError:\n    ...',
            example: 'try:\n    val = int("abc")\nexcept ValueError:\n    print("Not a number")'
        },
        except: {
            keyword: 'except',
            meaning: 'Catches and handles a specific exception raised in the matching try block.',
            whyUsed: 'Prevents crashes and provides meaningful fallback behavior.',
            syntax: 'except ExceptionType as err:',
            example: 'except ZeroDivisionError:\n    print("Cannot divide by zero")'
        },
        lambda: {
            keyword: 'lambda',
            meaning: 'Creates a tiny anonymous single-expression function inline.',
            whyUsed: 'Ideal for short sorting keys, map/filter transforms, and callbacks.',
            syntax: 'lambda args: expression',
            example: 'double = lambda x: x * 2'
        },
        yield: {
            keyword: 'yield',
            meaning: 'Pauses a generator function, emits a value, and resumes from the exact spot on next request.',
            whyUsed: 'Streams huge datasets lazily without loading everything into RAM.',
            syntax: 'yield value',
            example: 'def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1'
        },
        with: {
            keyword: 'with',
            meaning: 'Opens a context manager and guarantees cleanup (like closing files or locks) automatically.',
            whyUsed: 'Prevents resource leaks even when errors occur inside the block.',
            syntax: 'with resource() as alias:',
            example: 'with open("notes.txt", "w") as f:\n    f.write("Hello")'
        },
        async: {
            keyword: 'async',
            meaning: 'Declares a coroutine function capable of pausing at await points for non-blocking I/O.',
            whyUsed: 'Lets Python handle thousands of concurrent network or timer tasks efficiently.',
            syntax: 'async def fetch(): ...',
            example: 'async def greet():\n    return "Ready"'
        },
        await: {
            keyword: 'await',
            meaning: 'Suspends the current coroutine until an awaitable task finishes, letting other tasks run.',
            whyUsed: 'Writes asynchronous code that reads cleanly like synchronous code.',
            syntax: 'result = await async_call()',
            example: 'await asyncio.sleep(0.1)'
        },
        True: {
            keyword: 'True',
            meaning: 'The boolean truth literal in Python (note the capital T).',
            whyUsed: 'Represents yes/valid/active states in conditions.',
            syntax: 'is_active = True',
            example: 'while True:\n    break'
        },
        False: {
            keyword: 'False',
            meaning: 'The boolean falsehood literal in Python (note the capital F).',
            whyUsed: 'Represents no/inactive states in conditions.',
            syntax: 'is_admin = False',
            example: 'if not is_admin: print("Student")'
        },
        None: {
            keyword: 'None',
            meaning: 'Represents the intentional absence of a value (Python’s null object).',
            whyUsed: 'Used as a default return value or optional parameter sentinel.',
            syntax: 'result = None',
            example: 'if user is None: print("Guest")'
        }
    },
    c: {
        int: {
            keyword: 'int',
            meaning: 'Declares a signed integer variable (typically 4 bytes / 32 bits) or integer return type.',
            whyUsed: 'Core numeric type in C, including the standard return type of main().',
            syntax: 'int count = 10;',
            example: 'int age = 21;\nint next = age + 1;'
        },
        char: {
            keyword: 'char',
            meaning: 'A 1-byte integer type used to store a single ASCII character or small byte value.',
            whyUsed: 'Forms the building block of C strings (null-terminated char arrays).',
            syntax: "char grade = 'A';",
            example: 'char name[] = "CodeMaster";'
        },
        float: {
            keyword: 'float',
            meaning: 'A 32-bit single-precision decimal number type.',
            whyUsed: 'Stores real numbers with decimal points using compact memory.',
            syntax: 'float temp = 36.6f;',
            example: 'float ratio = 5.0f / 2.0f;'
        },
        double: {
            keyword: 'double',
            meaning: 'A 64-bit double-precision decimal number type.',
            whyUsed: 'Preferred over float when mathematical accuracy matters.',
            syntax: 'double pi = 3.14159265;',
            example: 'double area = pi * r * r;'
        },
        void: {
            keyword: 'void',
            meaning: 'Means "no type" — used for functions returning nothing, empty parameter lists, or generic void* pointers.',
            whyUsed: 'Explicitly tells the compiler no return value exists or a pointer is untyped.',
            syntax: 'void printLine(void) { ... }',
            example: 'void swap(int *a, int *b);'
        },
        return: {
            keyword: 'return',
            meaning: 'Terminates the current function and optionally returns a value (0 in main means success).',
            whyUsed: 'Signals exit status to the OS from main() or passes results from helper functions.',
            syntax: 'return 0;',
            example: 'int square(int n) { return n * n; }'
        },
        if: {
            keyword: 'if',
            meaning: 'Executes a statement or block if the numeric condition evaluates to non-zero (true).',
            whyUsed: 'In C, 0 is false and any non-zero integer is true.',
            syntax: 'if (condition) { ... }',
            example: 'if (x > 0) { printf("Positive\\n"); }'
        },
        else: {
            keyword: 'else',
            meaning: 'Runs when the preceding if condition evaluates to 0 (false).',
            whyUsed: 'Provides the alternative execution branch.',
            syntax: 'if (cond) { ... } else { ... }',
            example: 'else { printf("Non-positive\\n"); }'
        },
        for: {
            keyword: 'for',
            meaning: 'Count-controlled loop with initialization, test condition, and step expression.',
            whyUsed: 'Standard loop for traversing C arrays by index.',
            syntax: 'for (int i = 0; i < n; i++) { ... }',
            example: 'for (int i = 0; i < 5; i++) printf("%d ", i);'
        },
        while: {
            keyword: 'while',
            meaning: 'Repeats a block while the condition evaluates to non-zero.',
            whyUsed: 'Used when reading streams, traversing linked lists until NULL, or waiting on conditions.',
            syntax: 'while (ptr != NULL) { ... }',
            example: 'while (n > 0) { n /= 10; }'
        },
        struct: {
            keyword: 'struct',
            meaning: 'Groups multiple variables of potentially different types under one composite record.',
            whyUsed: 'Models complex entities like Student, Node, or Point in C.',
            syntax: 'struct Point { int x; int y; };',
            example: 'struct Node { int data; struct Node *next; };'
        },
        union: {
            keyword: 'union',
            meaning: 'A special data type where all members share the exact same memory address.',
            whyUsed: 'Saves memory when only one of several fields is active at a time.',
            syntax: 'union Value { int i; float f; };',
            example: 'union Data d; d.i = 10;'
        },
        enum: {
            keyword: 'enum',
            meaning: 'Defines a set of named integer constants for readable state codes.',
            whyUsed: 'Replaces cryptic magic numbers (0, 1, 2) with clear names (LOW, MEDIUM, HIGH).',
            syntax: 'enum Status { OK = 0, ERR = 1 };',
            example: 'enum Day { MON, TUE, WED };'
        },
        typedef: {
            keyword: 'typedef',
            meaning: 'Creates a shorter, cleaner alias for an existing data type or struct.',
            whyUsed: 'Avoids repeating "struct Node" everywhere in C code.',
            syntax: 'typedef struct Node Node;',
            example: 'typedef unsigned long ulong;'
        },
        sizeof: {
            keyword: 'sizeof',
            meaning: 'A compile-time operator returning the exact size in bytes of a type or variable.',
            whyUsed: 'Essential for portable malloc() calls and calculating array element counts.',
            syntax: 'sizeof(type_or_var)',
            example: 'int *arr = malloc(5 * sizeof(int));'
        },
        const: {
            keyword: 'const',
            meaning: 'Marks a variable or pointer target as read-only after initialization.',
            whyUsed: 'Prevents accidental mutation of constants or array inputs in functions.',
            syntax: 'const int MAX = 100;',
            example: 'void printStr(const char *s);'
        },
        static: {
            keyword: 'static',
            meaning: 'Preserves a local variable’s value across function calls, or limits global/function visibility to one file.',
            whyUsed: 'Maintains persistent internal state without polluting global scope.',
            syntax: 'static int calls = 0;',
            example: 'void counter() { static int n = 0; printf("%d", ++n); }'
        }
    }
};
