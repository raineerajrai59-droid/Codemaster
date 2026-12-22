import { pickKeywords } from './helpers.js';
export const pythonIntermediateLessons = [
    {
        slug: 'python-recursion',
        title: 'Recursion',
        language: 'python',
        difficulty: 'Intermediate',
        moduleSlug: 'python-intermediate',
        moduleTitle: 'Intermediate Python & Idioms',
        estimatedMinutes: 17,
        xpReward: 75,
        introduction: 'Recursion solves big problems by having a function call itself on a smaller subproblem until reaching a simple stopping point called the base case.',
        simpleExplanation: 'Every recursive function needs two rules: 1) Base Case (when to stop immediately) and 2) Recursive Step (shrink the problem toward the base case).',
        realLifeAnalogy: 'Opening Russian nesting dolls: open one doll to reveal a slightly smaller doll inside until you reach the tiniest solid doll (base case).',
        concepts: [
            { term: 'Base Case', definition: 'Condition returning directly without further recursive calls.' },
            { term: 'Call Stack', definition: 'Each recursive call waits on the stack until deeper calls return.' },
            { term: 'RecursionError', definition: 'Raised in Python (~1,000 stack frames) if recursion never hits a base case.' }
        ],
        syntaxExplanation: 'def fact(n): return 1 if n <= 1 else n * fact(n - 1)',
        codeExample: {
            title: 'Recursive Factorial & Recursive Sum',
            code: `def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\ndef sum_list(nums):\n    if not nums:\n        return 0\n    return nums[0] + sum_list(nums[1:])\n\nprint("5! =", factorial(5))\nprint("Sum =", sum_list([10, 20, 30, 5]))`,
            expectedOutput: '5! = 120\nSum = 65',
            explanation: 'Demonstrates clean base cases and recursive reduction.'
        },
        lineByLine: [
            { line: 2, code: 'if n <= 1:', explanation: 'Base case stops recursion at 1.' },
            { line: 4, code: 'return n * factorial(n - 1)', explanation: 'Shrinks n by 1 each call.' }
        ],
        keywords: pickKeywords('python', ['def', 'if', 'return']),
        expectedOutput: '5! = 120\nSum = 65',
        commonMistakes: [
            'Missing or unreachable base case causing RecursionError.',
            'Not returning the result of the recursive call (missing return keyword).'
        ],
        practicalExercise: {
            title: 'Recursive Fibonacci',
            prompt: 'Implement fib(n) returning n if n <= 1 else fib(n-1) + fib(n-2), and print fib(7).',
            starterCode: `def fib(n):\n    # Write base case and recursive step\n    pass\nprint(fib(7))`,
            expectedOutput: '13',
            hint: 'if n <= 1: return n; return fib(n - 1) + fib(n - 2)'
        },
        debuggingExercise: {
            title: 'Fix Missing Return in Recursive Step',
            prompt: 'Recursive call runs without return, raising TypeError when adding int + None.',
            buggyCode: `def sum_to(n):\n    if n <= 0:\n        return 0\n    n + sum_to(n - 1)\n\nprint(sum_to(4))`,
            expectedOutput: '10',
            hint: 'Add return before n + sum_to(n - 1).',
            bugExplanation: 'Without return, the recursive branch returns None.',
            solutionCode: `def sum_to(n):\n    if n <= 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint(sum_to(4))`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What exception does Python raise if a recursive function lacks a valid base case?',
                options: ['RecursionError', 'IndexError', 'KeyError', 'SyntaxError'],
                correctAnswer: 'RecursionError',
                explanation: 'Python caps recursion depth (default 1000) and raises RecursionError.'
            }
        ],
        revisionNotes: [
            'Always define the base case first.',
            'For deep recursion or overlapping subproblems, use memoization (@functools.lru_cache) or loops.'
        ]
    },
    {
        slug: 'python-file-handling',
        title: 'File Handling',
        language: 'python',
        difficulty: 'Intermediate',
        moduleSlug: 'python-intermediate',
        moduleTitle: 'Intermediate Python & Idioms',
        estimatedMinutes: 16,
        xpReward: 70,
        introduction: 'Python makes reading and writing files effortless using the with context manager, automatically guaranteeing files close safely.',
        simpleExplanation: 'Use with open("data.txt", "w") as f: to write, "a" to append, and "r" to read. Never leave files manually open where an error could skip f.close().',
        realLifeAnalogy: 'with open(...) is like a refrigerator door with an auto-closer: grab what you need inside the indented block, and the door shuts automatically when you step out.',
        concepts: [
            { term: 'with Context Manager', definition: 'Closes file handles cleanly on exit or exception.' },
            { term: 'Modes: r, w, a, r+', definition: 'r reads, w overwrites/creates, a appends at end.' },
            { term: 'json / pathlib', definition: 'json.dump/load for structured JSON; pathlib.Path for clean cross-platform paths.' }
        ],
        syntaxExplanation: 'with open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("Hello")',
        codeExample: {
            title: 'Safe File Write, Read & Cleanup',
            code: `from pathlib import Path\n\np = Path("notes.txt")\nwith p.open("w", encoding="utf-8") as f:\n    f.write("Line 1: Python File I/O\\nLine 2: Context Managed")\n\nwith p.open("r", encoding="utf-8") as f:\n    lines = [line.strip() for line in f]\n\nprint("Read lines:", len(lines))\nprint(lines[0])\np.unlink(missing_ok=True)`,
            expectedOutput: 'Read lines: 2\nLine 1: Python File I/O',
            explanation: 'Uses pathlib and with open() to write, iterate lines, and clean up.'
        },
        lineByLine: [
            { line: 4, code: 'with p.open("w", encoding="utf-8") as f:', explanation: 'Opens file safely for writing in UTF-8.' },
            { line: 8, code: 'lines = [line.strip() for line in f]', explanation: 'Streams file line by line cleanly.' }
        ],
        keywords: pickKeywords('python', ['with', 'from', 'for']),
        expectedOutput: 'Read lines: 2\nLine 1: Python File I/O',
        commonMistakes: [
            'Opening in "w" mode when intending to append ("a")—w wipes existing file contents!',
            'Not specifying encoding="utf-8" across operating systems.'
        ],
        practicalExercise: {
            title: 'Write & Read JSON Config',
            prompt: 'Use json.dumps({"lang": "python", "level": 2}) and json.loads to print level (2).',
            starterCode: `import json\ndata = {"lang": "python", "level": 2}\n# Serialize to string then load back and print level\n`,
            expectedOutput: '2',
            hint: 'text = json.dumps(data); parsed = json.loads(text); print(parsed["level"])'
        },
        debuggingExercise: {
            title: 'Fix Overwriting File Instead of Appending',
            prompt: 'Second with open uses "w" instead of "a", erasing the first line!',
            buggyCode: `from pathlib import Path\np = Path("log.txt")\nwith p.open("w") as f: f.write("First\\n")\nwith p.open("w") as f: f.write("Second\\n")\nprint(p.read_text().strip())\np.unlink()`,
            expectedOutput: 'First\nSecond',
            hint: 'Change the second mode from "w" to "a" (append).',
            bugExplanation: 'Opening a file in "w" mode truncates existing contents to zero.',
            solutionCode: `from pathlib import Path\np = Path("log.txt")\nwith p.open("w") as f: f.write("First\\n")\nwith p.open("a") as f: f.write("Second\\n")\nprint(p.read_text().strip())\np.unlink()`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which file mode appends new content to the end without erasing existing content?',
                options: ['"a"', '"w"', '"r"', '"x"'],
                correctAnswer: '"a"',
                explanation: '"a" opens for appending at the end of the file.'
            }
        ],
        revisionNotes: [
            'Always use with open(..., encoding="utf-8") as f.',
            'Use "a" to append, "w" to overwrite, "r" to read.'
        ]
    },
    {
        slug: 'python-exception-handling',
        title: 'Exception Handling',
        language: 'python',
        difficulty: 'Intermediate',
        moduleSlug: 'python-intermediate',
        moduleTitle: 'Intermediate Python & Idioms',
        estimatedMinutes: 16,
        xpReward: 75,
        introduction: 'Python handles runtime errors cleanly using try, except, else, and finally blocks, and lets you raise custom validation errors.',
        simpleExplanation: 'Catch specific exceptions (like ValueError or ZeroDivisionError) instead of bare except:, use else for code that runs only when try succeeded, and finally for guaranteed cleanup.',
        realLifeAnalogy: 'A circuit breaker: when an overload occurs (ValueError), only that circuit trips safely (except) without burning down the house.',
        concepts: [
            { term: 'try / except / else / finally', definition: 'else runs if no exception occurred; finally always runs.' },
            { term: 'raise ValueError(...)', definition: 'Explicitly signals invalid inputs or states.' },
            { term: 'Specific Exception Catching', definition: 'Avoid bare except: which hides bugs and Ctrl+C.' }
        ],
        syntaxExplanation: 'try:\n    ...\nexcept ValueError as err:\n    print(err)',
        codeExample: {
            title: 'Safe Division with Try-Except-Else-Finally',
            code: `def safe_divide(a, b):\n    try:\n        result = a / b\n    except ZeroDivisionError:\n        return "Cannot divide by zero"\n    except TypeError:\n        return "Inputs must be numbers"\n    else:\n        return f"Result: {result}"\n    finally:\n        pass  # Cleanup hook always runs\n\nprint(safe_divide(10, 2))\nprint(safe_divide(10, 0))`,
            expectedOutput: 'Result: 5.0\nCannot divide by zero',
            explanation: 'Demonstrates handling multiple exception types with else.'
        },
        lineByLine: [
            { line: 4, code: 'except ZeroDivisionError:', explanation: 'Catches division by zero cleanly.' },
            { line: 8, code: 'else:', explanation: 'Runs only when try finishes without raising.' }
        ],
        keywords: pickKeywords('python', ['try', 'except', 'else', 'def', 'return']),
        expectedOutput: 'Result: 5.0\nCannot divide by zero',
        commonMistakes: [
            'Writing bare except: pass which silently hides real typos and logic bugs.',
            'Placing Exception before specific ValueError in except clauses.'
        ],
        practicalExercise: {
            title: 'Guard Integer Conversion',
            prompt: 'Convert text = "42x" with int(text) inside try-except ValueError and print "Bad int".',
            starterCode: `text = "42x"\n# Catch ValueError and print "Bad int"\n`,
            expectedOutput: 'Bad int',
            hint: 'try: print(int(text)) except ValueError: print("Bad int")'
        },
        debuggingExercise: {
            title: 'Fix Uncaught Exception & Broad Catch Order',
            prompt: 'Catch ValueError specifically when validating negative age.',
            buggyCode: `def check_age(age):\n    if age < 0:\n        raise ValueError("Age negative")\n    return age\n\nprint(check_age(-3))`,
            expectedOutput: 'Caught: Age negative',
            hint: 'Wrap check_age(-3) in try / except ValueError as e: print("Caught:", e).',
            bugExplanation: 'Unhandled raised ValueError terminates the program unless caught in try-except.',
            solutionCode: `def check_age(age):\n    if age < 0:\n        raise ValueError("Age negative")\n    return age\n\ntry:\n    print(check_age(-3))\nexcept ValueError as e:\n    print("Caught:", e)`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'In try / except / else / finally, when does the else block execute?',
                options: [
                    'Only when the try block completes with NO exception',
                    'Only when an exception is caught',
                    'Always, even after an exception',
                    'Only when finally fails'
                ],
                correctAnswer: 'Only when the try block completes with NO exception',
                explanation: 'else runs exclusively on the happy path of try.'
            }
        ],
        revisionNotes: [
            'Always catch specific exceptions (ValueError, KeyError, ZeroDivisionError).',
            'Never swallow errors silently with bare except: pass.'
        ]
    },
    {
        slug: 'python-object-oriented-programming',
        title: 'Object-Oriented Programming',
        language: 'python',
        difficulty: 'Intermediate',
        moduleSlug: 'python-intermediate',
        moduleTitle: 'Intermediate Python & Idioms',
        estimatedMinutes: 18,
        xpReward: 75,
        introduction: 'Python classes bundle attributes and methods using __init__ constructors, self instance references, inheritance, and dunder (magic) methods like __str__.',
        simpleExplanation: 'Every method inside a Python class takes self as its first parameter so the method knows which specific object instance it is operating on.',
        realLifeAnalogy: 'self is like the word "my" inside an instruction manual ("update MY battery level") so each phone updates its own battery, not someone else’s.',
        concepts: [
            { term: '__init__ & self', definition: '__init__ initializes instance attributes; self points to the instance.' },
            { term: 'Inheritance & super()', definition: 'class Child(Parent): reuses and extends Parent methods.' },
            { term: '__str__ / __repr__', definition: 'Controls readable print(obj) output.' }
        ],
        syntaxExplanation: 'class Hero:\n    def __init__(self, name):\n        self.name = name',
        codeExample: {
            title: 'Python Class, Inheritance & __str__',
            code: `class Learner:\n    def __init__(self, name, xp=0):\n        self.name = name\n        self.xp = xp\n    def earn(self, pts):\n        self.xp += pts\n    def __str__(self):\n        return f"{self.name}: {self.xp} XP"\n\nclass ProLearner(Learner):\n    def earn(self, pts):\n        super().earn(pts * 2)\n\na = Learner("Sam", 50)\nb = ProLearner("Maya", 50)\na.earn(25)\nb.earn(25)\nprint(a)\nprint(b)`,
            expectedOutput: 'Sam: 75 XP\nMaya: 100 XP',
            explanation: 'Models base and overridden subclass behavior using super().'
        },
        lineByLine: [
            { line: 2, code: 'def __init__(self, name, xp=0):', explanation: 'Constructor setting instance state.' },
            { line: 10, code: 'class ProLearner(Learner):', explanation: 'Inherits __init__ and __str__ from Learner.' },
            { line: 12, code: 'super().earn(pts * 2)', explanation: 'Calls parent earn() with doubled bonus.' }
        ],
        keywords: pickKeywords('python', ['class', 'def', 'return']),
        expectedOutput: 'Sam: 75 XP\nMaya: 100 XP',
        commonMistakes: [
            'Forgetting self as the first parameter of an instance method (TypeError: takes 0 positional arguments but 1 was given).',
            'Defining mutable class attributes (items = []) directly on the class body instead of inside __init__.'
        ],
        practicalExercise: {
            title: 'Create Rectangle Class',
            prompt: 'Write class Rectangle with width, height and area() returning width * height, and print Rectangle(4, 6).area().',
            starterCode: `class Rectangle:\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n    # Add area method\n\nprint(Rectangle(4, 6).area())`,
            expectedOutput: '24',
            hint: 'def area(self): return self.w * self.h'
        },
        debuggingExercise: {
            title: 'Fix Missing self Parameter',
            prompt: 'Method show() omits self, causing a TypeError when called on an instance.',
            buggyCode: `class Course:\n    def __init__(self, title):\n        self.title = title\n    def show():\n        print("Course:", self.title)\n\nc = Course("Python")\nc.show()`,
            expectedOutput: 'Course: Python',
            hint: 'Add self as the first parameter in def show(self):.',
            bugExplanation: 'Python automatically passes the instance as the first argument to instance methods.',
            solutionCode: `class Course:\n    def __init__(self, title):\n        self.title = title\n    def show(self):\n        print("Course:", self.title)\n\nc = Course("Python")\nc.show()`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What special method initializes a newly created Python object?',
                options: ['__init__', '__start__', 'constructor', '__main__'],
                correctAnswer: '__init__',
                explanation: '__init__(self, ...) initializes new instances.'
            }
        ],
        revisionNotes: [
            'Always include self as the first parameter of instance methods.',
            'Use super() to extend parent class behavior cleanly.'
        ]
    },
    {
        slug: 'python-modules-and-packages',
        title: 'Modules and Packages',
        language: 'python',
        difficulty: 'Intermediate',
        moduleSlug: 'python-intermediate',
        moduleTitle: 'Intermediate Python & Idioms',
        estimatedMinutes: 15,
        xpReward: 70,
        introduction: 'Modules are single .py files containing reusable code; packages are folders of modules organized with __init__.py so large projects stay clean and modular.',
        simpleExplanation: 'Instead of one giant 2,000-line script, split utilities into math_utils.py, auth.py, and import exactly what you need—or leverage Python’s rich standard library modules like math, collections, and datetime.',
        realLifeAnalogy: 'Modules are labeled chapters in a binder; packages are whole binders organized on a bookshelf.',
        concepts: [
            { term: 'import & from ... import', definition: 'Loads modules or specific symbols cleanly.' },
            { term: '__name__ == "__main__"', definition: 'Runs test/entry code only when executed directly, not when imported!' },
            { term: 'Standard Library', definition: 'Built-in gems: collections.Counter, itertools, math, statistics, datetime.' }
        ],
        syntaxExplanation: 'from collections import Counter\nif __name__ == "__main__":\n    ...',
        codeExample: {
            title: 'Standard Library Modules & Entry Guard',
            code: `import math\nfrom collections import Counter\n\ndef analyze(words):\n    return dict(Counter(words))\n\nif __name__ == "__main__":\n    print("Sqrt(49):", int(math.sqrt(49)))\n    print("Counts:", analyze(["py", "java", "py", "c"]))`,
            expectedOutput: "Sqrt(49): 7\nCounts: {'py': 2, 'java': 1, 'c': 1}",
            explanation: 'Imports math and collections.Counter inside a properly guarded module.'
        },
        lineByLine: [
            { line: 2, code: 'from collections import Counter', explanation: 'Imports Counter directly by name.' },
            { line: 7, code: 'if __name__ == "__main__":', explanation: 'Protects main execution when this file is imported elsewhere.' }
        ],
        keywords: pickKeywords('python', ['import', 'from', 'def', 'if']),
        expectedOutput: "Sqrt(49): 7\nCounts: {'py': 2, 'java': 1, 'c': 1}",
        commonMistakes: [
            'Naming your own script random.py or math.py, accidentally shadowing the Python standard library!',
            'Using wildcard from module import * which pollutes namespaces.'
        ],
        practicalExercise: {
            title: 'Use statistics.mean',
            prompt: 'Import mean from statistics and print mean([10, 20, 30]).',
            starterCode: `# Import mean from statistics and compute average\n`,
            expectedOutput: '20',
            hint: 'from statistics import mean; print(mean([10, 20, 30]))'
        },
        debuggingExercise: {
            title: 'Fix Missing Module Prefix',
            prompt: 'import math requires math.pow or math.pi; calling pi directly raises NameError.',
            buggyCode: `import math\nprint(round(pi, 2))`,
            expectedOutput: '3.14',
            hint: 'Use math.pi or change import to from math import pi.',
            bugExplanation: 'import math binds the module object "math", so attributes are accessed as math.pi.',
            solutionCode: `import math\nprint(round(math.pi, 2))`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Why do Python files use if __name__ == "__main__":?',
                options: [
                    'To run script entry logic only when executed directly, not when imported as a module',
                    'To declare private variables',
                    'To enable multi-core threading',
                    'To import external C libraries'
                ],
                correctAnswer: 'To run script entry logic only when executed directly, not when imported as a module',
                explanation: 'When imported, __name__ equals the module name instead of "__main__".'
            }
        ],
        revisionNotes: [
            'Avoid naming files the same as standard modules (e.g. json.py, math.py).',
            'Prefer explicit imports over from module import *.'
        ]
    },
    {
        slug: 'python-list-comprehension',
        title: 'List Comprehension',
        language: 'python',
        difficulty: 'Intermediate',
        moduleSlug: 'python-intermediate',
        moduleTitle: 'Intermediate Python & Idioms',
        estimatedMinutes: 15,
        xpReward: 70,
        introduction: 'List comprehensions provide a concise, expressive, and faster way to transform and filter collections in a single readable line.',
        simpleExplanation: 'Instead of initializing an empty list, writing a for loop, an if check, and .append(), write [expression for item in iterable if condition].',
        realLifeAnalogy: 'Like a smart conveyor filter: "Take every apple from the crate, if it’s ripe, slice it and drop it into the bowl"—all in one fluid rule.',
        concepts: [
            { term: 'List Comprehension', definition: '[x * 2 for x in nums if x > 0]' },
            { term: 'Dict & Set Comprehensions', definition: '{k: v*2 for k, v in d.items()} and {x % 3 for x in nums}.' },
            { term: 'Readability Rule', definition: 'Keep comprehensions concise; switch back to loops if logic needs 3+ nested clauses.' }
        ],
        syntaxExplanation: '[transform(x) for x in source if filter_cond(x)]',
        codeExample: {
            title: 'List & Dict Comprehensions',
            code: `nums = [1, 2, 3, 4, 5, 6]\neven_squares = [n ** 2 for n in nums if n % 2 == 0]\nword_lengths = {w: len(w) for w in ["java", "python", "c"]}\nprint("Even squares:", even_squares)\nprint("Lengths:", word_lengths)`,
            expectedOutput: "Even squares: [4, 16, 36]\nLengths: {'java': 4, 'python': 6, 'c': 1}",
            explanation: 'Filters even numbers and squares them, and maps words to lengths.'
        },
        lineByLine: [
            { line: 2, code: 'even_squares = [n ** 2 for n in nums if n % 2 == 0]', explanation: 'Filters n % 2 == 0 then computes n**2.' },
            { line: 3, code: 'word_lengths = {w: len(w) for w in ["java", "python", "c"]}', explanation: 'Dictionary comprehension mapping each word to its length.' }
        ],
        keywords: pickKeywords('python', ['for', 'if']),
        expectedOutput: "Even squares: [4, 16, 36]\nLengths: {'java': 4, 'python': 6, 'c': 1}",
        commonMistakes: [
            'Putting if-else after for instead of before for when transforming all items ([a if cond else b for x in items]).',
            'Nesting too many loops in one unreadable comprehension.'
        ],
        practicalExercise: {
            title: 'Uppercase Short Names',
            prompt: 'Use a list comprehension to uppercase names with length <= 4 from ["Alex", "Maya", "Leonardo", "Kai"].',
            starterCode: `names = ["Alex", "Maya", "Leonardo", "Kai"]\n# Build filtered uppercase list\n`,
            expectedOutput: "['ALEX', 'MAYA', 'KAI']",
            hint: 'print([n.upper() for n in names if len(n) <= 4])'
        },
        debuggingExercise: {
            title: 'Fix Comprehension If-Else Placement',
            prompt: 'An if-else ternary goes BEFORE the for clause, whereas a filter-only if goes AFTER for.',
            buggyCode: `nums = [1, 2, 3, 4]\nlabels = [n for n in nums if n % 2 == 0 else "odd"]\nprint(labels)`,
            expectedOutput: "['odd', 2, 'odd', 4]",
            hint: 'Move "n if n % 2 == 0 else \'odd\'" before "for n in nums".',
            bugExplanation: 'Conditional expressions (if-else) belong on the left transformation side; trailing if is purely a filter.',
            solutionCode: `nums = [1, 2, 3, 4]\nlabels = [n if n % 2 == 0 else "odd" for n in nums]\nprint(labels)`
        },
        quizQuestions: [
            {
                questionType: 'output_prediction',
                prompt: 'What does [x * 10 for x in range(3)] evaluate to?',
                options: ['[0, 10, 20]', '[10, 20, 30]', '[0, 10, 20, 30]', '(0, 10, 20)'],
                correctAnswer: '[0, 10, 20]',
                explanation: 'range(3) produces 0, 1, 2.'
            }
        ],
        revisionNotes: [
            'Filter only: [x for x in seq if cond].',
            'Transform with else: [a if cond else b for x in seq].'
        ]
    },
    {
        slug: 'python-lambda-functions',
        title: 'Lambda Functions',
        language: 'python',
        difficulty: 'Intermediate',
        moduleSlug: 'python-intermediate',
        moduleTitle: 'Intermediate Python & Idioms',
        estimatedMinutes: 14,
        xpReward: 70,
        introduction: 'Lambda functions are lightweight, single-expression anonymous functions commonly passed as key= arguments to sorted(), min(), max(), map(), and filter().',
        simpleExplanation: 'Whenever you need a quick throwaway function—like sorting students by their XP score instead of alphabetically—lambda s: s["xp"] saves defining a whole def block.',
        realLifeAnalogy: 'Like handing a valet a quick verbal instruction ("park by size") rather than writing an employee handbook.',
        concepts: [
            { term: 'lambda Syntax', definition: 'lambda params: single_expression (implicitly returned).' },
            { term: 'sorted(..., key=...)', definition: 'Most common real-world use of lambdas in Python.' },
            { term: 'map & filter', definition: 'Functional transforms (often paired with or replaced by comprehensions).' }
        ],
        syntaxExplanation: 'sorted(users, key=lambda u: u["xp"], reverse=True)',
        codeExample: {
            title: 'Sorting Records with Lambda Keys',
            code: `students = [\n    {"name": "Leo", "xp": 180},\n    {"name": "Ava", "xp": 320},\n    {"name": "Noah", "xp": 250}\n]\nranked = sorted(students, key=lambda s: s["xp"], reverse=True)\nprint("Top student:", ranked[0]["name"])\nprint("Names:", [s["name"] for s in ranked])`,
            expectedOutput: "Top student: Ava\nNames: ['Ava', 'Noah', 'Leo']",
            explanation: 'Sorts list of dictionaries descending by XP using a lambda key.'
        },
        lineByLine: [
            { line: 6, code: 'ranked = sorted(students, key=lambda s: s["xp"], reverse=True)', explanation: 'Extracts xp from each dict for comparison.' }
        ],
        keywords: pickKeywords('python', ['lambda', 'True']),
        expectedOutput: "Top student: Ava\nNames: ['Ava', 'Noah', 'Leo']",
        commonMistakes: [
            'Putting return or statements inside a lambda (lambdas only allow a single expression).',
            'Assigning a lambda to a variable for complex multi-step functions instead of using def.'
        ],
        practicalExercise: {
            title: 'Sort Tuples by Second Item',
            prompt: 'Sort [("C", 3), ("Python", 1), ("Java", 2)] by the number ascending and print the sorted list.',
            starterCode: `items = [("C", 3), ("Python", 1), ("Java", 2)]\n# Sort by second item using lambda\n`,
            expectedOutput: "[('Python', 1), ('Java', 2), ('C', 3)]",
            hint: 'print(sorted(items, key=lambda item: item[1]))'
        },
        debuggingExercise: {
            title: 'Fix Illegal Return Inside Lambda',
            prompt: 'Using the return keyword inside a lambda causes a SyntaxError.',
            buggyCode: `square = lambda x: return x * x\nprint(square(6))`,
            expectedOutput: '36',
            hint: 'Remove return—lambdas automatically return their expression.',
            bugExplanation: 'Python lambdas only evaluate and return a single expression; the return statement is invalid inside lambda.',
            solutionCode: `square = lambda x: x * x\nprint(square(6))`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which restriction applies to Python lambda functions?',
                options: [
                    'They can contain only a single expression (no multi-line statements)',
                    'They cannot take multiple parameters',
                    'They cannot be passed to sorted()',
                    'They run slower than loops in all cases'
                ],
                correctAnswer: 'They can contain only a single expression (no multi-line statements)',
                explanation: 'Use def whenever you need statements, docstrings, or multiple lines.'
            }
        ],
        revisionNotes: [
            'lambda args: expr implicitly returns expr.',
            'Ideal for key= in sorted(), min(), max().'
        ]
    },
    {
        slug: 'python-iterators-and-generators',
        title: 'Iterators and Generators',
        language: 'python',
        difficulty: 'Intermediate',
        moduleSlug: 'python-intermediate',
        moduleTitle: 'Intermediate Python & Idioms',
        estimatedMinutes: 18,
        xpReward: 80,
        introduction: 'Iterators produce items one at a time on demand using next(), and generators using yield let you build memory-efficient lazy sequences effortlessly.',
        simpleExplanation: 'A list of 10 million numbers takes hundreds of MB of RAM all at once. A generator yields one number at a time using almost zero memory!',
        realLifeAnalogy: 'A list is downloading an entire 4-hour movie before watching; a generator is streaming each frame only as you watch it.',
        concepts: [
            { term: 'yield', definition: 'Pauses a generator function, outputs a value, and remembers local variables for the next call.' },
            { term: 'Generator Expression', definition: '(x * x for x in range(10)) uses parentheses instead of [ ].' },
            { term: 'StopIteration', definition: 'Raised automatically when an iterator has no more items.' }
        ],
        syntaxExplanation: 'def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1',
        codeExample: {
            title: 'Lazy Generator Function & Generator Expression',
            code: `def fibonacci_gen(limit):\n    a, b = 0, 1\n    for _ in range(limit):\n        yield a\n        a, b = b, a + b\n\nfibs = list(fibonacci_gen(6))\nprint("First 6 fibs:", fibs)\nsum_sq = sum(x * x for x in range(1, 5))\nprint("Sum of squares 1..4:", sum_sq)`,
            expectedOutput: 'First 6 fibs: [0, 1, 1, 2, 3, 5]\nSum of squares 1..4: 30',
            explanation: 'Streams Fibonacci numbers via yield and sums a lazy generator expression.'
        },
        lineByLine: [
            { line: 4, code: 'yield a', explanation: 'Emits current number and suspends function state.' },
            { line: 9, code: 'sum_sq = sum(x * x for x in range(1, 5))', explanation: 'Sums values without allocating an intermediate list.' }
        ],
        keywords: pickKeywords('python', ['def', 'for', 'yield']),
        expectedOutput: 'First 6 fibs: [0, 1, 1, 2, 3, 5]\nSum of squares 1..4: 30',
        commonMistakes: [
            'Trying to iterate over an exhausted generator a second time (generators are single-pass!).',
            'Mixing return value with yield expecting it to yield that final value.'
        ],
        practicalExercise: {
            title: 'Create Even Number Generator',
            prompt: 'Write generator evens(n) yielding 0, 2, ..., up to n-1 and print list(evens(7)).',
            starterCode: `def evens(n):\n    # Yield even numbers < n\n    pass\nprint(list(evens(7)))`,
            expectedOutput: '[0, 2, 4, 6]',
            hint: 'for i in range(0, n, 2): yield i'
        },
        debuggingExercise: {
            title: 'Fix Exhausted Generator Reuse',
            prompt: 'Converting a generator to list twice yields empty [] the second time because it was already consumed!',
            buggyCode: `gen = (x * 2 for x in [1, 2, 3])\nprint("First:", list(gen))\nprint("Second:", list(gen))`,
            expectedOutput: 'First: [2, 4, 6]\nSecond: [2, 4, 6]',
            hint: 'Store data = list(gen) once if you need to iterate multiple times.',
            bugExplanation: 'Generators are single-pass iterators; once exhausted, subsequent loops receive zero elements.',
            solutionCode: `data = [x * 2 for x in [1, 2, 3]]\nprint("First:", data)\nprint("Second:", data)`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What key benefit does yield provide over returning a huge list?',
                options: [
                    'Lazy evaluation using minimal memory',
                    'Automatic multi-threading across GPUs',
                    'Persistent disk caching',
                    'Compile-time type checking'
                ],
                correctAnswer: 'Lazy evaluation using minimal memory',
                explanation: 'Generators compute and yield one item at a time on demand.'
            }
        ],
        revisionNotes: [
            'yield pauses execution state between next() calls.',
            'Generators are single-pass—cache into a list if you must reuse results.'
        ]
    },
    {
        slug: 'python-regular-expressions',
        title: 'Regular Expressions',
        language: 'python',
        difficulty: 'Intermediate',
        moduleSlug: 'python-intermediate',
        moduleTitle: 'Intermediate Python & Idioms',
        estimatedMinutes: 18,
        xpReward: 75,
        introduction: 'Regular Expressions (regex) via Python’s re module let you search, validate, extract, and replace complex text patterns like emails, dates, and error codes.',
        simpleExplanation: 'Regex uses concise pattern tokens: \\d matches digits, \\w matches word characters, + means "1 or more", and raw strings r"..." keep backslashes clean.',
        realLifeAnalogy: 'Regex is like a stencil template laid over a page of text: it instantly spots every phone number or ID matching the exact cutout pattern.',
        concepts: [
            { term: 're.search vs re.findall', definition: 'search finds first match object; findall returns a list of all matching strings.' },
            { term: 're.sub', definition: 'Finds and replaces pattern matches cleanly.' },
            { term: 'Raw Strings r"..."', definition: 'Always prefix regex strings with r so Python preserves backslashes like \\d.' }
        ],
        syntaxExplanation: 'import re; nums = re.findall(r"\\d+", text)',
        codeExample: {
            title: 'Extract Digits, Words & Validate Format',
            code: `import re\n\nlog = "Error 404 on line 12, retry 3"\nnumbers = re.findall(r"\\d+", log)\nhas_email = bool(re.match(r"^[\\w.-]+@[\\w.-]+\\.\\w+$", "alex@codemaster.dev"))\nmasked = re.sub(r"\\d+", "#", log)\n\nprint("Numbers:", numbers)\nprint("Valid email:", has_email)\nprint("Masked:", masked)`,
            expectedOutput: "Numbers: ['404', '12', '3']\nValid email: True\nMasked: Error # on line #, retry #",
            explanation: 'Demonstrates findall, match validation, and sub replacement.'
        },
        lineByLine: [
            { line: 4, code: 'numbers = re.findall(r"\\d+", log)', explanation: 'Extracts every multi-digit number sequence.' },
            { line: 5, code: 'has_email = bool(re.match(...))', explanation: 'Checks if string matches anchored email pattern.' },
            { line: 6, code: 'masked = re.sub(r"\\d+", "#", log)', explanation: 'Replaces digits with #.' }
        ],
        keywords: pickKeywords('python', ['import', 'True']),
        expectedOutput: "Numbers: ['404', '12', '3']\nValid email: True\nMasked: Error # on line #, retry #",
        commonMistakes: [
            'Forgetting r"..." raw string prefix, causing Python to interpret \\n or \\b as escape sequences.',
            'Forgetting ^ and $ anchors when validating an entire string.'
        ],
        practicalExercise: {
            title: 'Extract Hashtags',
            prompt: 'Use re.findall(r"#\\w+", text) on "Learn #Python and #Java today!" and print the list.',
            starterCode: `import re\ntext = "Learn #Python and #Java today!"\n# Extract hashtags\n`,
            expectedOutput: "['#Python', '#Java']",
            hint: 'print(re.findall(r"#\\w+", text))'
        },
        debuggingExercise: {
            title: 'Fix Unanchored Validation Bug',
            prompt: 're.search without ^ and $ matches "123abc" as valid digits! Anchor it properly.',
            buggyCode: `import re\ncode = "123abc"\nis_digits_only = bool(re.search(r"\\d+", code))\nprint(is_digits_only)`,
            expectedOutput: 'False',
            hint: 'Anchor with ^ and $: r"^\\d+$".',
            bugExplanation: 'Without ^ and $, re.search matches any substring containing digits.',
            solutionCode: `import re\ncode = "123abc"\nis_digits_only = bool(re.search(r"^\\d+$", code))\nprint(is_digits_only)`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Why should Python regex patterns always use raw strings r"..."?',
                options: [
                    'Prevents Python from interpreting backslashes like \\d or \\b as string escape codes',
                    'Makes regex run asynchronously',
                    'Automatically anchors ^ and $',
                    'Required by JSON parser'
                ],
                correctAnswer: 'Prevents Python from interpreting backslashes like \\d or \\b as string escape codes',
                explanation: 'Raw strings pass literal backslashes straight to the regex engine.'
            }
        ],
        revisionNotes: [
            'Always use raw strings r"..." for regex patterns.',
            're.findall() extracts all matches; re.sub() replaces; use ^...$ for full-string validation.'
        ]
    }
];
