import { pickKeywords } from './helpers.js';
export const pythonBeginnerLessons = [
    {
        slug: 'python-introduction-to-python',
        title: 'Introduction to Python',
        language: 'python',
        difficulty: 'Beginner',
        moduleSlug: 'python-beginner',
        moduleTitle: 'Python Foundations',
        estimatedMinutes: 12,
        xpReward: 50,
        introduction: 'Python is famous for its clean, human-readable syntax—powering web backends, AI & machine learning, automation scripts, and data science.',
        simpleExplanation: 'Unlike Java or C, Python doesn’t need semicolons or curly braces to start. You write straightforward English-like statements and Python’s interpreter runs them directly.',
        realLifeAnalogy: 'Think of Python like writing a clear recipe in plain English instead of filling out a complex engineering blueprint just to boil water.',
        concepts: [
            { term: 'Interpreted Language', definition: 'Python reads and executes your code line by line via the Python interpreter.' },
            { term: 'Indentation Matters', definition: 'Python uses 4 spaces of indentation—not { }—to group code blocks.' },
            { term: 'Batteries Included', definition: 'Python ships with a huge built-in standard library ready out of the box.' }
        ],
        syntaxExplanation: 'Use print("text") to display output and # for single-line comments.',
        codeExample: {
            title: 'Your First Python Script',
            code: `# Welcome to Python on CodeMaster\nplatform = "CodeMaster"\nyear = 2026\nprint(f"Welcome to {platform} Python!")\nprint("Simplicity meets power in", year)`,
            expectedOutput: 'Welcome to CodeMaster Python!\nSimplicity meets power in 2026',
            explanation: 'Creates two variables and prints formatted output with an f-string.'
        },
        lineByLine: [
            { line: 1, code: '# Welcome to Python on CodeMaster', explanation: 'Comment ignored by Python, helpful for human readers.' },
            { line: 2, code: 'platform = "CodeMaster"', explanation: 'Creates a string variable without needing a type keyword.' },
            { line: 4, code: 'print(f"Welcome to {platform} Python!")', explanation: 'f-string embeds variable values cleanly inside { }.' }
        ],
        keywords: pickKeywords('python', ['True', 'False', 'None']),
        expectedOutput: 'Welcome to CodeMaster Python!\nSimplicity meets power in 2026',
        commonMistakes: [
            'Capitalizing Print() instead of lowercase print().',
            'Adding unnecessary spaces at the start of top-level lines (IndentationError).'
        ],
        practicalExercise: {
            title: 'Print Two Python Lines',
            prompt: 'Print "Python is awesome!" on line 1 and "Let us build!" on line 2.',
            starterCode: `# Write two print statements below\nprint("Python is awesome!")\n`,
            expectedOutput: 'Python is awesome!\nLet us build!',
            hint: 'Add print("Let us build!") on the next line.'
        },
        debuggingExercise: {
            title: 'Fix Capitalized Print & Quotes',
            prompt: 'Python functions are case-sensitive and strings must have matching quotes.',
            buggyCode: `Print("Hello Python')\n`,
            expectedOutput: 'Hello Python',
            hint: 'Use lowercase print and matching double quotes.',
            bugExplanation: 'Python is case-sensitive (print, not Print) and string quotes must match.',
            solutionCode: `print("Hello Python")`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'How does Python group code blocks (inside if statements, loops, and functions)?',
                options: ['Indentation (whitespace)', 'Curly braces { }', 'Semicolons ;', 'BEGIN / END keywords'],
                correctAnswer: 'Indentation (whitespace)',
                explanation: 'Consistent indentation defines block scope in Python.'
            }
        ],
        revisionNotes: [
            'Python uses indentation instead of { } and needs no semicolons.',
            'f-strings (f"Value: {x}") make formatting clean and readable.'
        ]
    },
    {
        slug: 'python-installation-and-setup',
        title: 'Installation and Setup',
        language: 'python',
        difficulty: 'Beginner',
        moduleSlug: 'python-beginner',
        moduleTitle: 'Python Foundations',
        estimatedMinutes: 10,
        xpReward: 40,
        introduction: 'Setting up Python properly involves installing Python 3, verifying your interpreter, and learning virtual environments (venv) + pip to isolate project dependencies.',
        simpleExplanation: 'Always install Python 3.x, check "Add Python to PATH" on Windows, and use python -m venv .venv so each project keeps its own clean package sandbox.',
        realLifeAnalogy: 'Virtual environments are like separate toolboxes for carpentry and plumbing—tools for one job never clutter or break another.',
        concepts: [
            { term: 'sys.version', definition: 'Inspects your running Python 3 interpreter version.' },
            { term: 'pip', definition: 'Python’s official package installer for libraries like requests, numpy, or fastapi.' },
            { term: 'venv', definition: 'Creates isolated project environments so library versions never clash.' }
        ],
        syntaxExplanation: 'Run python --version in terminal, or import sys in code to inspect runtime details.',
        codeExample: {
            title: 'Check Active Python Runtime',
            code: `import sys\nimport platform\n\nmajor = sys.version_info.major\nprint(f"Python {major}.x ready: {major == 3}")\nprint("Implementation:", platform.python_implementation())`,
            expectedOutput: 'Python 3.x ready: True\nImplementation: CPython',
            explanation: 'Uses Python standard modules sys and platform to verify the active environment.'
        },
        lineByLine: [
            { line: 1, code: 'import sys', explanation: 'Loads Python’s built-in system module.' },
            { line: 4, code: 'major = sys.version_info.major', explanation: 'Reads major Python version (3).' },
            { line: 6, code: 'print(f"Python {major}.{minor} ready!")', explanation: 'Prints confirmed Python version.' }
        ],
        keywords: pickKeywords('python', ['import']),
        expectedOutput: 'Python 3.x ready: True\nImplementation: CPython',
        commonMistakes: [
            'Forgetting "Add python.exe to PATH" during Windows installation.',
            'Installing packages globally instead of activating a virtual environment.'
        ],
        practicalExercise: {
            title: 'Verify Python 3 Version',
            prompt: 'Import sys and print sys.version_info.major == 3.',
            starterCode: `import sys\n# Print True if running Python 3\n`,
            expectedOutput: 'True',
            hint: 'print(sys.version_info.major == 3)'
        },
        debuggingExercise: {
            title: 'Fix Missing Import',
            prompt: 'sys is used without importing it first, raising NameError.',
            buggyCode: `print("Major version:", sys.version_info.major)`,
            expectedOutput: 'Major version: 3',
            hint: 'Add import sys at the top.',
            bugExplanation: 'Standard library modules like sys must be imported before referencing them.',
            solutionCode: `import sys\nprint("Major version:", sys.version_info.major)`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which built-in Python module creates isolated project environments?',
                options: ['venv', 'gcc', 'npm', 'maven'],
                correctAnswer: 'venv',
                explanation: 'python -m venv .venv creates a dedicated virtual environment.'
            }
        ],
        revisionNotes: [
            'Use Python 3.10+ for modern typing and pattern matching features.',
            'Create per-project environments with python -m venv .venv.'
        ]
    },
    {
        slug: 'python-variables-and-data-types',
        title: 'Variables and Data Types',
        language: 'python',
        difficulty: 'Beginner',
        moduleSlug: 'python-beginner',
        moduleTitle: 'Python Foundations',
        estimatedMinutes: 14,
        xpReward: 50,
        introduction: 'Python is dynamically typed: variables automatically take the type of the value assigned to them, while still strongly enforcing valid operations between types.',
        simpleExplanation: 'You write age = 21 instead of int age = 21. Core types are int (whole numbers), float (decimals), str (text), bool (True/False), and NoneType (None).',
        realLifeAnalogy: 'Python variables are sticky labels you attach to objects in memory—move the label to a new object anytime, and type(var) reveals what it currently points to.',
        concepts: [
            { term: 'Dynamic Typing', definition: 'Types attach to runtime values rather than variable declarations.' },
            { term: 'Type Conversion', definition: 'int("42"), float("3.5"), str(100), bool(1).' },
            { term: 'type()', definition: 'Built-in function returning the exact class/type of any value.' }
        ],
        syntaxExplanation: 'name = "Ada"   count = 10   ratio = 2.5   active = True',
        codeExample: {
            title: 'Core Python Types & Casting',
            code: `name = "CodeMaster"\nlessons = 31\nrating = 4.9\nis_free = True\n\nprint(type(name).__name__, "->", name)\nprint(type(lessons).__name__, "->", lessons)\nprint("Converted sum:", int("15") + float("2.5"))`,
            expectedOutput: 'str -> CodeMaster\nint -> 31\nConverted sum: 17.5',
            explanation: 'Shows str, int, float, bool and explicit string-to-number conversion.'
        },
        lineByLine: [
            { line: 1, code: 'name = "CodeMaster"', explanation: 'Creates a str object and binds name to it.' },
            { line: 6, code: 'print(type(name).__name__, "->", name)', explanation: 'Inspects the runtime type name.' },
            { line: 8, code: 'print("Converted sum:", int("15") + float("2.5"))', explanation: 'Converts text into numbers before adding.' }
        ],
        keywords: pickKeywords('python', ['True', 'False', 'None']),
        expectedOutput: 'str -> CodeMaster\nint -> 31\nConverted sum: 17.5',
        commonMistakes: [
            'Trying to concatenate "Score: " + 100 directly (raises TypeError—use f-strings or str(100)).',
            'Writing lowercase true/false instead of capitalized True/False.'
        ],
        practicalExercise: {
            title: 'Convert & Sum Strings',
            prompt: 'Convert a = "25" and b = "15" to integers and print their sum (40).',
            starterCode: `a = "25"\nb = "15"\n# Convert to int and print sum\n`,
            expectedOutput: '40',
            hint: 'print(int(a) + int(b))'
        },
        debuggingExercise: {
            title: 'Fix String + Int TypeError',
            prompt: 'Adding a string and an integer directly raises TypeError in Python.',
            buggyCode: `xp = 150\nprint("XP earned: " + xp)`,
            expectedOutput: 'XP earned: 150',
            hint: 'Convert xp with str(xp) or use an f-string.',
            bugExplanation: 'Python does not implicitly convert int to str with +.',
            solutionCode: `xp = 150\nprint(f"XP earned: {xp}")`
        },
        quizQuestions: [
            {
                questionType: 'output_prediction',
                prompt: 'What is type(10 / 2).__name__ in Python 3?',
                options: ['float', 'int', 'str', 'bool'],
                correctAnswer: 'float',
                explanation: 'True division / in Python 3 always produces a float (5.0).'
            }
        ],
        revisionNotes: [
            'Core scalar types: int, float, str, bool, NoneType.',
            'True, False, and None are always capitalized in Python.'
        ]
    },
    {
        slug: 'python-keywords-and-identifiers',
        title: 'Keywords and Identifiers',
        language: 'python',
        difficulty: 'Beginner',
        moduleSlug: 'python-beginner',
        moduleTitle: 'Python Foundations',
        estimatedMinutes: 12,
        xpReward: 45,
        introduction: 'Python reserves 35+ keywords like def, if, class, yield, and async. Everything you name—variables, functions, modules—must follow identifier rules and PEP 8 style.',
        simpleExplanation: 'Identifiers use letters, digits, and underscores (never starting with a digit). PEP 8 recommends snake_case for variables/functions and PascalCase for classes.',
        realLifeAnalogy: 'Like license plate rules: letters and numbers are allowed, certain official codes ("POLICE") are reserved, and everyone follows a readable format.',
        concepts: [
            { term: 'PEP 8 Naming', definition: 'snake_case for variables/functions, PascalCase for classes, UPPER_CASE for constants.' },
            { term: 'Reserved Keywords', definition: 'Inspectable anytime via import keyword; keyword.kwlist.' }
        ],
        syntaxExplanation: 'Valid: user_score, _temp, item2. Invalid: 2nd_item, my-var, def.',
        codeExample: {
            title: 'PEP 8 Identifiers & Keyword Inspection',
            code: `import keyword\n\nMAX_RETRIES = 3\nstudent_score = 98\nprint("Is 'def' keyword?", keyword.iskeyword("def"))\nprint("Is 'score' keyword?", keyword.iskeyword("score"))\nprint(f"Score: {student_score}, Max retries: {MAX_RETRIES}")`,
            expectedOutput: "Is 'def' keyword? True\nIs 'score' keyword? False\nScore: 98, Max retries: 3",
            explanation: 'Demonstrates Python’s keyword module and PEP 8 naming conventions.'
        },
        lineByLine: [
            { line: 1, code: 'import keyword', explanation: 'Loads Python’s built-in keyword inspector.' },
            { line: 3, code: 'MAX_RETRIES = 3', explanation: 'Conventionally marks constants in UPPER_SNAKE_CASE.' },
            { line: 5, code: 'print("Is \'def\' keyword?", keyword.iskeyword("def"))', explanation: 'Checks if a string is reserved.' }
        ],
        keywords: pickKeywords('python', ['import', 'True', 'False']),
        expectedOutput: "Is 'def' keyword? True\nIs 'score' keyword? False\nScore: 98, Max retries: 3",
        commonMistakes: [
            'Naming variables after built-in functions like list = [1, 2] or str = "hi" (shadows the built-in!).',
            'Using hyphens instead of underscores in variable names.'
        ],
        practicalExercise: {
            title: 'Check Reserved Keywords',
            prompt: 'Use keyword.iskeyword("lambda") and print the boolean result.',
            starterCode: `import keyword\n# Print whether "lambda" is a Python keyword\n`,
            expectedOutput: 'True',
            hint: 'print(keyword.iskeyword("lambda"))'
        },
        debuggingExercise: {
            title: 'Fix Built-in Shadowing & Invalid Identifier',
            prompt: 'Avoid using reserved word "from" and shadowing built-in list.',
            buggyCode: `from = "CodeMaster"\nprint(from)`,
            expectedOutput: 'CodeMaster',
            hint: 'Rename "from" to source_name.',
            bugExplanation: '"from" is a reserved Python keyword and cannot be used as a variable name.',
            solutionCode: `source_name = "CodeMaster"\nprint(source_name)`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which naming style does PEP 8 recommend for Python functions and variables?',
                options: ['snake_case', 'camelCase', 'kebab-case', 'SCREAMING-KEBAB'],
                correctAnswer: 'snake_case',
                explanation: 'PEP 8 uses lowercase words separated by underscores (e.g., calculate_average).'
            }
        ],
        revisionNotes: [
            'Never shadow built-ins (avoid naming variables list, dict, str, id, sum).',
            'Follow PEP 8: snake_case functions/vars, PascalCase classes.'
        ]
    },
    {
        slug: 'python-operators',
        title: 'Operators',
        language: 'python',
        difficulty: 'Beginner',
        moduleSlug: 'python-beginner',
        moduleTitle: 'Python Foundations',
        estimatedMinutes: 14,
        xpReward: 50,
        introduction: 'Python provides expressive operators for math (including floor division // and exponentiation **), comparisons, logical operations (and, or, not), and membership checks (in).',
        simpleExplanation: 'Python distinguishes / (decimal division: 7 / 2 = 3.5) from // (floor division: 7 // 2 = 3), uses ** for powers (2 ** 3 = 8), and writes readable English words: and, or, not.',
        realLifeAnalogy: 'Checking "if \'python\' in skills and years >= 1:" reads almost like a spoken sentence.',
        concepts: [
            { term: '/ vs // vs %', definition: '/ returns float, // floors to integer quotient, % returns remainder.' },
            { term: '** Power', definition: 'Exponentiation: 3 ** 2 = 9.' },
            { term: 'in & is', definition: 'in tests membership inside a sequence; is tests exact object identity (mainly for None).' }
        ],
        syntaxExplanation: 'Chained comparisons work naturally: 10 <= score <= 100.',
        codeExample: {
            title: 'Pythonic Math & Membership Operators',
            code: `a, b = 17, 5\nprint("True div:", a / b)\nprint("Floor div:", a // b, "Mod:", a % b)\nprint("Power 2^5:", 2 ** 5)\nprint("In range 10..20:", 10 <= a <= 20)\nprint("'Code' in 'CodeMaster':", "Code" in "CodeMaster")`,
            expectedOutput: "True div: 3.4\nFloor div: 3 Mod: 2\nPower 2^5: 32\nIn range 10..20: True\n'Code' in 'CodeMaster': True",
            explanation: 'Showcases /, //, %, **, chained comparisons, and in.'
        },
        lineByLine: [
            { line: 2, code: 'print("True div:", a / b)', explanation: 'Produces floating-point 3.4.' },
            { line: 3, code: 'print("Floor div:", a // b, "Mod:", a % b)', explanation: 'Produces integer quotient 3 and remainder 2.' },
            { line: 5, code: 'print("In range 10..20:", 10 <= a <= 20)', explanation: 'Python supports chained comparisons cleanly.' }
        ],
        keywords: pickKeywords('python', ['True', 'False']),
        expectedOutput: "True div: 3.4\nFloor div: 3 Mod: 2\nPower 2^5: 32\nIn range 10..20: True\n'Code' in 'CodeMaster': True",
        commonMistakes: [
            'Using ^ expecting exponentiation (in Python ^ is bitwise XOR; use ** for powers!).',
            'Using && or || instead of Python’s and / or keywords.'
        ],
        practicalExercise: {
            title: 'Powers & Floor Division',
            prompt: 'Print 3 ** 4 on line 1 and 29 // 6 on line 2.',
            starterCode: `# Print 3 to the 4th power and 29 floor-divided by 6\n`,
            expectedOutput: '81\n4',
            hint: 'print(3 ** 4); print(29 // 6)'
        },
        debuggingExercise: {
            title: 'Fix ^ vs ** Power Bug & && Syntax Error',
            prompt: 'Fix C-style && and ^ operator so it computes 2 cubed and checks bounds.',
            buggyCode: `power = 2 ^ 3\nvalid = power > 5 && power < 20\nprint(power, valid)`,
            expectedOutput: '8 True',
            hint: 'Replace ^ with ** and && with and.',
            bugExplanation: '^ is bitwise XOR in Python (2 ^ 3 = 1), and Python uses "and" instead of &&.',
            solutionCode: `power = 2 ** 3\nvalid = power > 5 and power < 20\nprint(power, valid)`
        },
        quizQuestions: [
            {
                questionType: 'output_prediction',
                prompt: 'What does 2 ** 4 return in Python?',
                options: ['16', '6', '8', '2'],
                correctAnswer: '16',
                explanation: '** is Python’s exponentiation operator: 2^4 = 16.'
            }
        ],
        revisionNotes: [
            'Use ** for exponents, // for floor division, / for float division.',
            'Logical keywords are lowercase: and, or, not.'
        ]
    },
    {
        slug: 'python-input-and-output',
        title: 'Input and Output',
        language: 'python',
        difficulty: 'Beginner',
        moduleSlug: 'python-beginner',
        moduleTitle: 'Python Foundations',
        estimatedMinutes: 13,
        xpReward: 50,
        introduction: 'Programs interact with users via input() to read text from standard input and print() / f-strings to format clear output.',
        simpleExplanation: 'input() ALWAYS returns a string—even if the user types 42—so wrap it in int() or float() whenever doing math. Use print() formatting like sep, end, and f-strings (:.2f) for polished output.',
        realLifeAnalogy: 'Think of input() as a receptionist handing you a written form: even if someone wrote "25", it’s ink on paper (string) until you convert it to a number for math.',
        concepts: [
            { term: 'input()', definition: 'Reads one line from stdin and returns a str.' },
            { term: 'f-string Format Specs', definition: 'f"{price:.2f}" rounds and pads decimals cleanly to 2 digits.' },
            { term: 'print(sep=..., end=...)', definition: 'Customize separators between arguments and trailing newline behavior.' }
        ],
        syntaxExplanation: 'val = int(input())  # or with fallback when stdin is optional',
        codeExample: {
            title: 'Formatted Output & Stream Reading',
            code: `item = "Course Pro"\nprice = 49.5\ndiscount = 0.2\nfinal_price = price * (1 - discount)\nprint(f"{item}: \${final_price:.2f}")\nprint("Java", "Python", "C", sep=" | ")`,
            expectedOutput: 'Course Pro: $39.60\nJava | Python | C',
            explanation: 'Demonstrates f-string decimal precision and custom sep in print().'
        },
        lineByLine: [
            { line: 5, code: 'print(f"{item}: ${final_price:.2f}")', explanation: 'Formats final_price to exactly 2 decimal places.' },
            { line: 6, code: 'print("Java", "Python", "C", sep=" | ")', explanation: 'Joins printed arguments with " | " instead of spaces.' }
        ],
        keywords: pickKeywords('python', ['import']),
        expectedOutput: 'Course Pro: $39.60\nJava | Python | C',
        commonMistakes: [
            'Forgetting int(input()) and trying to multiply a string: "5" * 3 prints "555" instead of 15!',
            'Using print(a, b) when exact spacing requires f-strings.'
        ],
        practicalExercise: {
            title: 'Format Currency to 2 Decimals',
            prompt: 'Print total = 19.4 formatted as "Total: 19.40" using an f-string.',
            starterCode: `total = 19.4\n# Format total to 2 decimal places\n`,
            expectedOutput: 'Total: 19.40',
            hint: 'print(f"Total: {total:.2f}")'
        },
        debuggingExercise: {
            title: 'Fix String Repetition Bug from Input',
            prompt: 'Multiplying string num by 2 repeats "7" as "77" instead of calculating 14.',
            buggyCode: `raw_num = "7"\nresult = raw_num * 2\nprint("Doubled:", result)`,
            expectedOutput: 'Doubled: 14',
            hint: 'Convert raw_num to int before multiplying.',
            bugExplanation: 'In Python, multiplying a string by an int repeats the text ("7" * 2 == "77").',
            solutionCode: `raw_num = "7"\nresult = int(raw_num) * 2\nprint("Doubled:", result)`
        },
        quizQuestions: [
            {
                questionType: 'output_prediction',
                prompt: 'What does print("5" * 3) output in Python?',
                options: ['555', '15', 'TypeError', '5 5 5'],
                correctAnswer: '555',
                explanation: 'Multiplying a str by an integer repeats the string.'
            }
        ],
        revisionNotes: [
            'input() always returns str; wrap with int() or float() for math.',
            'Use f"{val:.2f}" for clean fixed-decimal output.'
        ]
    },
    {
        slug: 'python-conditional-statements',
        title: 'Conditional Statements',
        language: 'python',
        difficulty: 'Beginner',
        moduleSlug: 'python-beginner',
        moduleTitle: 'Python Foundations',
        estimatedMinutes: 14,
        xpReward: 50,
        introduction: 'Conditionals control program flow in Python using if, elif, and else—making decisions readable with colons and clean indentation.',
        simpleExplanation: 'Remember two golden rules in Python conditionals: put a colon : at the end of if/elif/else lines, and indent the body consistently by 4 spaces.',
        realLifeAnalogy: 'A smart thermostat: if temp < 18 turn on heat; elif temp > 26 turn on AC; else keep fan off.',
        concepts: [
            { term: 'if / elif / else', definition: 'Python uses elif instead of "else if".' },
            { term: 'Truthy & Falsy', definition: 'Empty strings "", 0, [], {}, None are falsy; non-empty values are truthy.' },
            { term: 'Ternary Expression', definition: 'status = "Pass" if score >= 50 else "Retry".' }
        ],
        syntaxExplanation: 'if condition:\n    do_something()\nelif other:\n    do_other()\nelse:\n    fallback()',
        codeExample: {
            title: 'Tiered XP Rank Classifier',
            code: `xp = 420\nif xp >= 1000:\n    rank = "Master"\nelif xp >= 300:\n    rank = "Apprentice"\nelse:\n    rank = "Novice"\n\nlabel = "High" if xp > 400 else "Normal"\nprint(f"Rank: {rank} ({label})")`,
            expectedOutput: 'Rank: Apprentice (High)',
            explanation: 'Combines if/elif/else ladder and an inline conditional expression.'
        },
        lineByLine: [
            { line: 2, code: 'if xp >= 1000:', explanation: 'Colon begins indented block.' },
            { line: 4, code: 'elif xp >= 300:', explanation: 'Matches 420 >= 300 and skips remaining else branch.' },
            { line: 9, code: 'label = "High" if xp > 400 else "Normal"', explanation: 'Pythonic single-line ternary expression.' }
        ],
        keywords: pickKeywords('python', ['if', 'elif', 'else']),
        expectedOutput: 'Rank: Apprentice (High)',
        commonMistakes: [
            'Writing "else if" instead of "elif" (SyntaxError).',
            'Forgetting the trailing colon : on if / elif / else lines.'
        ],
        practicalExercise: {
            title: 'Sign Checker',
            prompt: 'Given n = -5, print "Positive", "Negative", or "Zero" using if/elif/else.',
            starterCode: `n = -5\n# Write if/elif/else\n`,
            expectedOutput: 'Negative',
            hint: 'if n > 0: print("Positive") elif n < 0: print("Negative") else: print("Zero")'
        },
        debuggingExercise: {
            title: 'Fix Missing Colon & "else if" Syntax',
            prompt: 'Fix Java-style "else if" and missing colons.',
            buggyCode: `score = 75\nif score >= 90:\n    print("A")\nelse if score >= 70\n    print("B")\nelse:\n    print("C")`,
            expectedOutput: 'B',
            hint: 'Use elif score >= 70: with a colon at the end.',
            bugExplanation: 'Python requires elif (not else if) and a trailing colon on every conditional header.',
            solutionCode: `score = 75\nif score >= 90:\n    print("A")\nelif score >= 70:\n    print("B")\nelse:\n    print("C")`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which of these values evaluates to False (falsy) in a Python if condition?',
                options: ['[] (empty list)', '[0]', '"False"', '1'],
                correctAnswer: '[] (empty list)',
                explanation: 'Empty containers ([], "", {}) are falsy; non-empty strings like "False" are truthy!'
            }
        ],
        revisionNotes: [
            'Always use elif (never else if) and end headers with :.',
            'Use if items: cleanly instead of if len(items) > 0:.'
        ]
    },
    {
        slug: 'python-loops',
        title: 'Loops',
        language: 'python',
        difficulty: 'Beginner',
        moduleSlug: 'python-beginner',
        moduleTitle: 'Python Foundations',
        estimatedMinutes: 15,
        xpReward: 55,
        introduction: 'Python loops iterate directly over sequences with for ... in ... and range(), or repeat until conditions change with while.',
        simpleExplanation: 'range(start, stop) stops BEFORE stop! So range(1, 5) generates 1, 2, 3, 4. Need both index and item? Use enumerate(items).',
        realLifeAnalogy: 'enumerate() is like calling attendance with row numbers: "Seat 0: Maya, Seat 1: Leo".',
        concepts: [
            { term: 'range(start, stop, step)', definition: 'Generates integers lazily from start up to stop - 1.' },
            { term: 'enumerate()', definition: 'Yields (index, value) pairs cleanly during for loops.' },
            { term: 'break & continue', definition: 'Exit loop early or jump straight to the next iteration.' }
        ],
        syntaxExplanation: 'for i in range(5): ...  and  for idx, val in enumerate(items): ...',
        codeExample: {
            title: 'Range, Enumerate & While Loop',
            code: `total = 0\nfor num in range(1, 6):\n    total += num\nprint("Sum 1..5:", total)\n\nlangs = ["Java", "Python", "C"]\nfor idx, lang in enumerate(langs, start=1):\n    print(f"{idx}. {lang}")`,
            expectedOutput: 'Sum 1..5: 15\n1. Java\n2. Python\n3. C',
            explanation: 'Demonstrates range(1, 6) inclusive of 5 and enumerate with start=1.'
        },
        lineByLine: [
            { line: 2, code: 'for num in range(1, 6):', explanation: 'Iterates 1, 2, 3, 4, 5 (stops before 6).' },
            { line: 7, code: 'for idx, lang in enumerate(langs, start=1):', explanation: 'Unpacks 1-based position and element simultaneously.' }
        ],
        keywords: pickKeywords('python', ['for', 'while']),
        expectedOutput: 'Sum 1..5: 15\n1. Java\n2. Python\n3. C',
        commonMistakes: [
            'Forgetting range(1, 5) excludes 5 (use range(1, 6) to include 5).',
            'Modifying a list while iterating directly over it.'
        ],
        practicalExercise: {
            title: 'Print Multiples of 3',
            prompt: 'Use range(3, 16, 3) to print 3 6 9 12 15 on one line.',
            starterCode: `# Print multiples of 3 from 3 to 15 separated by spaces\n`,
            expectedOutput: '3 6 9 12 15',
            hint: 'print(*range(3, 16, 3)) or loop with end=" "'
        },
        debuggingExercise: {
            title: 'Fix Off-By-One Range & Infinite While',
            prompt: 'This loop stops at 4 instead of 5 because range(1, 5) excludes 5.',
            buggyCode: `nums = []\nfor i in range(1, 5):\n    nums.append(i)\nprint(nums)`,
            expectedOutput: '[1, 2, 3, 4, 5]',
            hint: 'Change stop argument from 5 to 6.',
            bugExplanation: 'range(start, stop) generates numbers strictly less than stop.',
            solutionCode: `nums = []\nfor i in range(1, 6):\n    nums.append(i)\nprint(nums)`
        },
        quizQuestions: [
            {
                questionType: 'output_prediction',
                prompt: 'What numbers does list(range(2, 8, 2)) produce?',
                options: ['[2, 4, 6]', '[2, 4, 6, 8]', '[2, 3, 4, 5, 6, 7]', '[0, 2, 4, 6]'],
                correctAnswer: '[2, 4, 6]',
                explanation: 'Starts at 2, steps by 2, stops before 8.'
            }
        ],
        revisionNotes: [
            'range(n) gives 0..n-1; range(a, b) gives a..b-1.',
            'Prefer enumerate() over manual i = 0 counters.'
        ]
    },
    {
        slug: 'python-strings',
        title: 'Strings',
        language: 'python',
        difficulty: 'Beginner',
        moduleSlug: 'python-beginner',
        moduleTitle: 'Python Foundations',
        estimatedMinutes: 15,
        xpReward: 50,
        introduction: 'Python strings support powerful slicing (s[start:end:step]), negative indexing (s[-1]), and rich built-in methods like .strip(), .split(), .join(), and .replace().',
        simpleExplanation: 'Python lets you reverse any string in 7 characters with text[::-1], split sentences into words with .split(), and join lists back cleanly with ", ".join(words).',
        realLifeAnalogy: 'Slicing is like scissors cutting a ribbon at exact tick marks—even counting backward from the tail using negative numbers!',
        concepts: [
            { term: 'Slicing [start:stop:step]', definition: 'Extracts substrings; text[::-1] reverses text.' },
            { term: 'split() & join()', definition: 'Converts between strings and lists of words.' },
            { term: 'Immutability', definition: 'String methods always return new strings without changing the original.' }
        ],
        syntaxExplanation: 's = "CodeMaster"  ->  s[0:4] == "Code",  s[-1] == "r",  s[::-1] == "retsaMedoC"',
        codeExample: {
            title: 'Slicing, Splitting & Joining',
            code: `raw = "  python,java,c  "\nclean = raw.strip().upper()\nparts = clean.split(",")\nprint("List:", parts)\nprint("Joined:", " -> ".join(parts))\nprint("Reversed first:", parts[0][::-1])`,
            expectedOutput: "List: ['PYTHON', 'JAVA', 'C']\nJoined: PYTHON -> JAVA -> C\nReversed first: NOHTYP",
            explanation: 'Demonstrates strip(), upper(), split(), join(), and reverse slicing.'
        },
        lineByLine: [
            { line: 2, code: 'clean = raw.strip().upper()', explanation: 'Strips whitespace and converts to uppercase.' },
            { line: 3, code: 'parts = clean.split(",")', explanation: 'Splits comma-separated string into a Python list.' },
            { line: 6, code: 'print("Reversed first:", parts[0][::-1])', explanation: 'Uses step -1 slicing to reverse "PYTHON".' }
        ],
        keywords: pickKeywords('python', ['True', 'False']),
        expectedOutput: "List: ['PYTHON', 'JAVA', 'C']\nJoined: PYTHON -> JAVA -> C\nReversed first: NOHTYP",
        commonMistakes: [
            'Trying to assign s[0] = "J" (strings are immutable—raises TypeError).',
            'Forgetting separator.join(list) takes the list as argument, not list.join(separator).'
        ],
        practicalExercise: {
            title: 'Palindrome Check',
            prompt: 'Check if word = "racecar" equals its reverse word[::-1] and print True.',
            starterCode: `word = "racecar"\n# Print True if word is a palindrome\n`,
            expectedOutput: 'True',
            hint: 'print(word == word[::-1])'
        },
        debuggingExercise: {
            title: 'Fix Immutable String Assignment',
            prompt: 'Trying s[0] = "C" crashes because Python strings cannot be mutated in place.',
            buggyCode: `s = "kava"\ns[0] = "j"\nprint(s)`,
            expectedOutput: 'java',
            hint: 'Build a new string using slicing: "j" + s[1:].',
            bugExplanation: 'Strings are immutable in Python; create a new string instead of assigning to an index.',
            solutionCode: `s = "kava"\ns = "j" + s[1:]\nprint(s)`
        },
        quizQuestions: [
            {
                questionType: 'output_prediction',
                prompt: 'What does "CodeMaster"[4:] return?',
                options: ['"Master"', '"Code"', '"Master "', '"eMaster"'],
                correctAnswer: '"Master"',
                explanation: 'Index 4 is M; omitting stop slices all the way to the end.'
            }
        ],
        revisionNotes: [
            'Strings are immutable; methods return modified copies.',
            's[::-1] reverses any string; sep.join(list) combines strings efficiently.'
        ]
    },
    {
        slug: 'python-lists-tuples-and-sets',
        title: 'Lists, Tuples and Sets',
        language: 'python',
        difficulty: 'Beginner',
        moduleSlug: 'python-beginner',
        moduleTitle: 'Python Foundations',
        estimatedMinutes: 18,
        xpReward: 60,
        introduction: 'Python’s three core sequence/collection containers each solve a distinct job: Lists (ordered & mutable), Tuples (ordered & immutable), and Sets (unordered & unique).',
        simpleExplanation: 'Use a List [1, 2, 3] when order matters and items change. Use a Tuple (x, y) for fixed records like coordinates. Use a Set {1, 2, 3} for instant membership checks and removing duplicates.',
        realLifeAnalogy: 'List = editable playlist; Tuple = birth certificate coordinates (never edited); Set = bag of unique collectible stamps (duplicates automatically discarded).',
        concepts: [
            { term: 'List []', definition: 'Mutable dynamic array: .append(), .pop(), .sort(), indexing, slicing.' },
            { term: 'Tuple ()', definition: 'Immutable ordered sequence; supports clean unpacking: x, y = (10, 20).' },
            { term: 'Set {}', definition: 'Hash-based unique collection supporting union |, intersection &, difference -.' }
        ],
        syntaxExplanation: 'nums = [1, 2]; coords = (10, 20); unique = {1, 2, 3}; empty_set = set()',
        codeExample: {
            title: 'Lists, Tuples & Sets Compared',
            code: `tasks = ["Learn", "Code"]\ntasks.append("Debug")\npoint = (10, 25)\nx, y = point\ntags = {"java", "python", "java", "c"}\n\nprint("Tasks:", tasks)\nprint(f"Coords: x={x}, y={y}")\nprint("Unique count:", len(tags))`,
            expectedOutput: "Tasks: ['Learn', 'Code', 'Debug']\nCoords: x=10, y=25\nUnique count: 3",
            explanation: 'Demonstrates list mutation, tuple unpacking, and automatic set deduplication.'
        },
        lineByLine: [
            { line: 2, code: 'tasks.append("Debug")', explanation: 'Adds a new element to the end of the mutable list.' },
            { line: 4, code: 'x, y = point', explanation: 'Unpacks tuple elements directly into variables.' },
            { line: 5, code: 'tags = {"java", "python", "java", "c"}', explanation: 'Duplicate "java" is automatically removed.' }
        ],
        keywords: pickKeywords('python', ['True', 'False']),
        expectedOutput: "Tasks: ['Learn', 'Code', 'Debug']\nCoords: x=10, y=25\nUnique count: 3",
        commonMistakes: [
            'Writing empty = {} thinking it makes an empty set (it creates an empty dict! Use set() for an empty set).',
            'Trying to call .append() on an immutable tuple.'
        ],
        practicalExercise: {
            title: 'Deduplicate & Sort Numbers',
            prompt: 'Remove duplicates from [4, 2, 4, 1, 2] using set(), sort them with sorted(), and print [1, 2, 4].',
            starterCode: `nums = [4, 2, 4, 1, 2]\n# Deduplicate and sort\n`,
            expectedOutput: '[1, 2, 4]',
            hint: 'print(sorted(set(nums)))'
        },
        debuggingExercise: {
            title: 'Fix Empty Set & Tuple Mutation Error',
            prompt: 'Creating {} makes a dict which lacks .add(). Use set() instead.',
            buggyCode: `seen = {}\nseen.add("python")\nprint(len(seen))`,
            expectedOutput: '1',
            hint: 'Initialize seen = set() instead of {}.',
            bugExplanation: '{} creates an empty dictionary; empty sets must be initialized with set().',
            solutionCode: `seen = set()\nseen.add("python")\nprint(len(seen))`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What type does empty = {} create in Python?',
                options: ['dict', 'set', 'tuple', 'list'],
                correctAnswer: 'dict',
                explanation: 'Empty curly braces {} create an empty dictionary; use set() for an empty set.'
            }
        ],
        revisionNotes: [
            'List = [ ] mutable; Tuple = ( ) immutable; Set = { } unique items.',
            'Use set()—never {}—to create an empty set.'
        ]
    },
    {
        slug: 'python-dictionaries',
        title: 'Dictionaries',
        language: 'python',
        difficulty: 'Beginner',
        moduleSlug: 'python-beginner',
        moduleTitle: 'Python Foundations',
        estimatedMinutes: 16,
        xpReward: 60,
        introduction: 'Dictionaries store key-value pairs for instant O(1) lookup—the foundation of JSON data, configs, frequency counters, and user profiles.',
        simpleExplanation: 'Instead of searching a list by index 0, 1, 2, a dictionary lets you look up user["email"] directly by meaningful key name. Use .get("key", default) to avoid crashes when keys are missing.',
        realLifeAnalogy: 'A phone contacts book: look up "Maya" (the key) to immediately get her number (the value), without reading every page sequentially.',
        concepts: [
            { term: 'Key-Value Mapping', definition: 'Keys must be immutable/hashable (str, int, tuple); values can be anything.' },
            { term: '.get(key, default)', definition: 'Safely retrieves a value without raising KeyError if missing.' },
            { term: '.items()', definition: 'Iterates cleanly over both keys and values: for k, v in d.items().' }
        ],
        syntaxExplanation: 'student = {"name": "Liam", "xp": 150}; student.get("streak", 0)',
        codeExample: {
            title: 'Word Counter & Safe Lookup',
            code: `scores = {"Java": 85, "Python": 95}\nscores["C"] = 88\nprint("Python:", scores.get("Python"))\nprint("Go:", scores.get("Go", 0))\n\nfor lang, val in scores.items():\n    print(f"{lang} -> {val}")`,
            expectedOutput: 'Python: 95\nGo: 0\nJava -> 85\nPython -> 95\nC -> 88',
            explanation: 'Adds a new key, safely queries a missing key with default 0, and loops via .items().'
        },
        lineByLine: [
            { line: 2, code: 'scores["C"] = 88', explanation: 'Inserts or updates key "C".' },
            { line: 4, code: 'print("Go:", scores.get("Go", 0))', explanation: 'Returns fallback 0 instead of crashing with KeyError.' },
            { line: 6, code: 'for lang, val in scores.items():', explanation: 'Unpacks each key and value pair.' }
        ],
        keywords: pickKeywords('python', ['for']),
        expectedOutput: 'Python: 95\nGo: 0\nJava -> 85\nPython -> 95\nC -> 88',
        commonMistakes: [
            'Indexing missing keys with d["missing"] causing KeyError instead of d.get("missing").',
            'Using a mutable list as a dictionary key (unhashable TypeError).'
        ],
        practicalExercise: {
            title: 'Frequency Counter Dict',
            prompt: 'Count letters in "aba" into counts = {} so counts prints {\'a\': 2, \'b\': 1}.',
            starterCode: `text = "aba"\ncounts = {}\n# Count characters using counts.get(ch, 0) + 1\nprint(counts)`,
            expectedOutput: "{'a': 2, 'b': 1}",
            hint: 'for ch in text: counts[ch] = counts.get(ch, 0) + 1'
        },
        debuggingExercise: {
            title: 'Fix KeyError on Optional Key',
            prompt: 'Accessing user["bio"] crashes because "bio" is absent. Use .get() with default "No bio".',
            buggyCode: `user = {"name": "Zara"}\nprint(user["bio"])`,
            expectedOutput: 'No bio',
            hint: 'Replace user["bio"] with user.get("bio", "No bio").',
            bugExplanation: 'Square-bracket lookup raises KeyError when a key is not present.',
            solutionCode: `user = {"name": "Zara"}\nprint(user.get("bio", "No bio"))`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which method avoids KeyError when a dictionary key might not exist?',
                options: ['dict.get(key, default)', 'dict.find(key)', 'dict[key]', 'dict.pop(key)'],
                correctAnswer: 'dict.get(key, default)',
                explanation: '.get() returns None or the supplied default when the key is missing.'
            }
        ],
        revisionNotes: [
            'Dictionaries preserve insertion order in Python 3.7+.',
            'Use .get(key, default) and .items() for clean, crash-free dict code.'
        ]
    },
    {
        slug: 'python-functions',
        title: 'Functions',
        language: 'python',
        difficulty: 'Beginner',
        moduleSlug: 'python-beginner',
        moduleTitle: 'Python Foundations',
        estimatedMinutes: 16,
        xpReward: 60,
        introduction: 'Functions let you encapsulate reusable logic using def, supporting default parameter values, keyword arguments, and multiple return values.',
        simpleExplanation: 'Write def function_name(params): once, return your answer with return, and call it anywhere. Functions without a return statement automatically return None.',
        realLifeAnalogy: 'A blender: drop ingredients (arguments) inside, press Blend (call), and pour out the smoothie (return value).',
        concepts: [
            { term: 'Default Parameters', definition: 'def greet(name="Learner"): supplies a fallback if omitted.' },
            { term: '*args & **kwargs', definition: 'Accept arbitrary positional or keyword arguments flexibly.' },
            { term: 'return vs print', definition: 'print displays to screen; return hands the value back to your code!' }
        ],
        syntaxExplanation: 'def calculate_area(width, height=1):\n    return width * height',
        codeExample: {
            title: 'Default Parameters & Multiple Returns',
            code: `def stats(nums):\n    return min(nums), max(nums), sum(nums)\n\ndef greet(name, role="Student"):\n    return f"Welcome {name} ({role})"\n\nlo, hi, total = stats([4, 9, 2, 7])\nprint(f"Min={lo}, Max={hi}, Sum={total}")\nprint(greet("Alex"))\nprint(greet("Maya", role="Mentor"))`,
            expectedOutput: 'Min=2, Max=9, Sum=22\nWelcome Alex (Student)\nWelcome Maya (Mentor)',
            explanation: 'Returns a 3-tuple unpacked on call and demonstrates default/keyword arguments.'
        },
        lineByLine: [
            { line: 2, code: 'return min(nums), max(nums), sum(nums)', explanation: 'Returns multiple values packed automatically as a tuple.' },
            { line: 4, code: 'def greet(name, role="Student"):', explanation: 'Provides default value "Student" when role is omitted.' },
            { line: 7, code: 'lo, hi, total = stats([4, 9, 2, 7])', explanation: 'Unpacks returned tuple directly into three variables.' }
        ],
        keywords: pickKeywords('python', ['def', 'return']),
        expectedOutput: 'Min=2, Max=9, Sum=22\nWelcome Alex (Student)\nWelcome Maya (Mentor)',
        commonMistakes: [
            'Using print() inside a function instead of return, causing callers to receive None.',
            'Using a mutable default argument like def add(item, items=[]) (use items=None instead!).'
        ],
        practicalExercise: {
            title: 'Write a Celsius-to-Fahrenheit Function',
            prompt: 'Define c_to_f(c) returning c * 9 / 5 + 32, and print c_to_f(25).',
            starterCode: `# Define c_to_f(c)\n\nprint(c_to_f(25))`,
            expectedOutput: '77.0',
            hint: 'def c_to_f(c): return c * 9 / 5 + 32'
        },
        debuggingExercise: {
            title: 'Fix Missing Return & Mutable Default Trap',
            prompt: 'This function prints the sum instead of returning it, making total equal None.',
            buggyCode: `def add(a, b):\n    print(a + b)\n\nresult = add(10, 5)\nprint("Result:", result * 2)`,
            expectedOutput: 'Result: 30',
            hint: 'Return a + b instead of printing inside add().',
            bugExplanation: 'Without return, a Python function returns None, and None * 2 raises TypeError.',
            solutionCode: `def add(a, b):\n    return a + b\n\nresult = add(10, 5)\nprint("Result:", result * 2)`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What does a Python function return if it has no return statement?',
                options: ['None', '0', 'False', 'Empty string ""'],
                correctAnswer: 'None',
                explanation: 'All Python functions implicitly return None unless a return value is specified.'
            }
        ],
        revisionNotes: [
            'Use return to send values back; print is only for display.',
            'Never use mutable objects ([], {}) as default parameter values—default to None.'
        ]
    }
];
