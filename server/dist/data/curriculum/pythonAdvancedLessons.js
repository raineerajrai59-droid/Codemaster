import { pickKeywords } from './helpers.js';
export const pythonAdvancedLessons = [
    {
        slug: 'python-decorators',
        title: 'Decorators',
        language: 'python',
        difficulty: 'Advanced',
        moduleSlug: 'python-advanced',
        moduleTitle: 'Advanced & Production Python',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'Decorators let you wrap existing functions with extra behavior—like logging, timing, caching, or authentication checks—without modifying the original function body.',
        simpleExplanation: 'A decorator is simply a function that accepts another function, wraps it inside an inner wrapper(*args, **kwargs) function, and returns the wrapper. Writing @my_decorator above def foo(): applies it cleanly.',
        realLifeAnalogy: 'Gift wrapping a box: the gift inside (your function) stays unchanged, while the wrapper adds extra security seal, tag, or timing check around it.',
        concepts: [
            { term: 'Higher-Order Function', definition: 'Functions in Python are objects that can be passed and returned.' },
            { term: '@functools.wraps(func)', definition: 'Preserves the wrapped function’s original __name__ and docstring.' },
            { term: '@lru_cache', definition: 'Built-in Python decorator that memoizes expensive function calls.' }
        ],
        syntaxExplanation: 'def timer(fn):\n    @functools.wraps(fn)\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs)\n    return wrapper',
        codeExample: {
            title: 'Custom Audit Decorator with @wraps',
            code: `from functools import wraps\n\ndef log_call(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        print(f"[LOG] Calling {fn.__name__}")\n        return fn(*args, **kwargs)\n    return wrapper\n\n@log_call\ndef add(a, b):\n    return a + b\n\nprint("Result:", add(10, 25))`,
            expectedOutput: '[LOG] Calling add\nResult: 35',
            explanation: 'Wraps add() cleanly while forwarding arguments and returning its result.'
        },
        lineByLine: [
            { line: 4, code: '@wraps(fn)', explanation: 'Preserves original function metadata like __name__.' },
            { line: 7, code: 'return fn(*args, **kwargs)', explanation: 'Forwards arguments and returns original function output.' },
            { line: 10, code: '@log_call', explanation: 'Equivalent to add = log_call(add).' }
        ],
        keywords: pickKeywords('python', ['def', 'return', 'from']),
        expectedOutput: '[LOG] Calling add\nResult: 35',
        commonMistakes: [
            'Forgetting return inside wrapper(*args, **kwargs) so decorated functions return None!',
            'Omitting *args, **kwargs in wrapper, breaking functions that accept arguments.'
        ],
        practicalExercise: {
            title: 'Write an Uppercase Output Decorator',
            prompt: 'Complete shout(fn) so calling greet() returns "HELLO!" in uppercase.',
            starterCode: `def shout(fn):\n    def wrapper(*args, **kwargs):\n        # Return fn result in .upper()\n        pass\n    return wrapper\n\n@shout\ndef greet():\n    return "hello!"\n\nprint(greet())`,
            expectedOutput: 'HELLO!',
            hint: 'return fn(*args, **kwargs).upper()'
        },
        debuggingExercise: {
            title: 'Fix Wrapper Returning None',
            prompt: 'The decorator wrapper calls fn(*args) without returning its value, making multiply(3, 4) return None.',
            buggyCode: `def trace(fn):\n    def wrapper(*args, **kwargs):\n        print("Running", fn.__name__)\n        fn(*args, **kwargs)\n    return wrapper\n\n@trace\ndef multiply(a, b):\n    return a * b\n\nprint(multiply(3, 4))`,
            expectedOutput: 'Running multiply\n12',
            hint: 'Add return before fn(*args, **kwargs).',
            bugExplanation: 'A decorator wrapper must explicitly return the result of calling the wrapped function.',
            solutionCode: `def trace(fn):\n    def wrapper(*args, **kwargs):\n        print("Running", fn.__name__)\n        return fn(*args, **kwargs)\n    return wrapper\n\n@trace\ndef multiply(a, b):\n    return a * b\n\nprint(multiply(3, 4))`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What does @functools.wraps(fn) preserve on a decorated function?',
                options: ['Original __name__ and __doc__ metadata', 'Execution speed', 'Private variables', 'Memory address'],
                correctAnswer: 'Original __name__ and __doc__ metadata',
                explanation: '@wraps copies __name__, __doc__, and annotations onto the wrapper.'
            }
        ],
        revisionNotes: [
            'Decorators are syntactic sugar for fn = decorator(fn).',
            'Always use @functools.wraps and forward *args, **kwargs + return result.'
        ]
    },
    {
        slug: 'python-advanced-oop',
        title: 'Advanced OOP',
        language: 'python',
        difficulty: 'Advanced',
        moduleSlug: 'python-advanced',
        moduleTitle: 'Advanced & Production Python',
        estimatedMinutes: 19,
        xpReward: 95,
        introduction: 'Advanced Python OOP uses @property getters/setters, @classmethod & @staticmethod, @dataclass boilerplate elimination, and Abstract Base Classes (ABC) for clean enterprise design.',
        simpleExplanation: '@dataclass writes __init__ and __repr__ for you automatically. @property turns validation methods into clean attribute syntax (user.age = 25). ABC enforces abstract method contracts.',
        realLifeAnalogy: '@property is like an automatic smart door: to visitors it looks like walking through a doorway (obj.temp = 20), while hidden sensors validate safety rules behind the scenes.',
        concepts: [
            { term: '@dataclass', definition: 'Auto-generates __init__, __repr__, and __eq__ from type annotations.' },
            { term: '@property', definition: 'Exposes validated getters/setters via normal attribute access.' },
            { term: 'ABC & @abstractmethod', definition: 'Prevents instantiating incomplete base classes.' }
        ],
        syntaxExplanation: 'from dataclasses import dataclass\n@dataclass\nclass Item: name: str; price: float',
        codeExample: {
            title: 'Dataclasses, Properties & Abstract Base Classes',
            code: `from abc import ABC, abstractmethod\nfrom dataclasses import dataclass\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self) -> float:\n        pass\n\n@dataclass\nclass Circle(Shape):\n    radius: float\n    def area(self) -> float:\n        return round(3.14159 * self.radius ** 2, 2)\n\nc = Circle(3)\nprint(c)\nprint("Area:", c.area())`,
            expectedOutput: 'Circle(radius=3)\nArea: 28.27',
            explanation: 'Combines ABC interface safety with @dataclass automatic constructor and __repr__.'
        },
        lineByLine: [
            { line: 4, code: 'class Shape(ABC):', explanation: 'Marks Shape as an Abstract Base Class.' },
            { line: 9, code: '@dataclass', explanation: 'Auto-generates __init__(self, radius) and readable __repr__.' }
        ],
        keywords: pickKeywords('python', ['class', 'def', 'return', 'from']),
        expectedOutput: 'Circle(radius=3)\nArea: 28.27',
        commonMistakes: [
            'Trying to instantiate an ABC subclass without overriding all @abstractmethod methods.',
            'Forgetting type annotations in @dataclass fields (fields without types are ignored!).'
        ],
        practicalExercise: {
            title: 'Create a @dataclass Student',
            prompt: 'Define @dataclass Student with name: str and xp: int = 0, then print Student("Kai", 120).',
            starterCode: `from dataclasses import dataclass\n# Define Student dataclass\n\nprint(Student("Kai", 120))`,
            expectedOutput: 'Student(name=\'Kai\', xp=120)',
            hint: '@dataclass\nclass Student:\n    name: str\n    xp: int = 0'
        },
        debuggingExercise: {
            title: 'Fix Infinite Recursion in @property Setter',
            prompt: 'Setting self.score = val inside @score.setter calls the setter infinitely! Use private _score.',
            buggyCode: `class Player:\n    def __init__(self, s): self.score = s\n    @property\n    def score(self): return self._score\n    @score.setter\n    def score(self, val):\n        self.score = max(0, val)\n\np = Player(50)\nprint(p.score)`,
            expectedOutput: '50',
            hint: 'Store the backing attribute in self._score instead of self.score inside the setter.',
            bugExplanation: 'Writing self.score inside @score.setter recursively invokes the setter itself until RecursionError.',
            solutionCode: `class Player:\n    def __init__(self, s): self.score = s\n    @property\n    def score(self): return self._score\n    @score.setter\n    def score(self, val):\n        self._score = max(0, val)\n\np = Player(50)\nprint(p.score)`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which decorator automatically generates __init__, __repr__, and __eq__ from annotated fields?',
                options: ['@dataclass', '@property', '@abstractmethod', '@staticmethod'],
                correctAnswer: '@dataclass',
                explanation: 'dataclasses eliminates repetitive class boilerplate.'
            }
        ],
        revisionNotes: [
            'Use @dataclass for clean data containers.',
            'Use _backing_attr inside @property setters to avoid infinite recursion.'
        ]
    },
    {
        slug: 'python-multithreading-and-multiprocessing',
        title: 'Multithreading and Multiprocessing',
        language: 'python',
        difficulty: 'Advanced',
        moduleSlug: 'python-advanced',
        moduleTitle: 'Advanced & Production Python',
        estimatedMinutes: 19,
        xpReward: 100,
        introduction: 'Python offers threading (concurrent I/O tasks sharing memory, coordinated by the GIL) and multiprocessing (parallel CPU tasks across separate cores).',
        simpleExplanation: 'Because CPython’s Global Interpreter Lock (GIL) lets one thread run Python bytecode at a time, use threading/ThreadPoolExecutor for I/O-bound tasks (web calls, timers) and multiprocessing for heavy CPU math!',
        realLifeAnalogy: 'Threading is one fast chef watching 4 boiling pots (great for waiting/I/O); multiprocessing is hiring 4 separate chefs in 4 kitchens for heavy chopping (CPU work).',
        concepts: [
            { term: 'GIL (Global Interpreter Lock)', definition: 'Ensures thread-safe CPython memory management; released during I/O.' },
            { term: 'threading.Lock', definition: 'Protects shared data updated by multiple threads.' },
            { term: 'I/O-Bound vs CPU-Bound', definition: 'Threads shine on I/O waits; separate processes shine on CPU computations.' }
        ],
        syntaxExplanation: 'with concurrent.futures.ThreadPoolExecutor() as pool: results = list(pool.map(fn, items))',
        codeExample: {
            title: 'Thread-Safe Counter & ThreadPoolExecutor',
            code: `import threading\nfrom concurrent.futures import ThreadPoolExecutor\n\nlock = threading.Lock()\ntotal = 0\n\ndef add_chunk(n):\n    global total\n    with lock:\n        total += n\n    return n * 2\n\nwith ThreadPoolExecutor(max_workers=3) as pool:\n    doubled = list(pool.map(add_chunk, [10, 20, 30]))\n\nprint("Doubled:", doubled)\nprint("Safe total:", total)`,
            expectedOutput: 'Doubled: [20, 40, 60]\nSafe total: 60',
            explanation: 'Runs tasks concurrently across a ThreadPoolExecutor with Lock synchronization.'
        },
        lineByLine: [
            { line: 9, code: 'with lock:', explanation: 'Acquires and safely releases the thread lock.' },
            { line: 13, code: 'with ThreadPoolExecutor(max_workers=3) as pool:', explanation: 'Manages worker threads and waits for completion on exit.' }
        ],
        keywords: pickKeywords('python', ['import', 'from', 'def', 'with', 'return']),
        expectedOutput: 'Doubled: [20, 40, 60]\nSafe total: 60',
        commonMistakes: [
            'Using threading expecting CPU speedup on heavy pure-Python math loops (use multiprocessing instead!).',
            'Mutating shared dicts/lists across threads without locks.'
        ],
        practicalExercise: {
            title: 'Compute Squares with ThreadPoolExecutor',
            prompt: 'Use ThreadPoolExecutor to map lambda x: x * x over [2, 3, 4] and print [4, 9, 16].',
            starterCode: `from concurrent.futures import ThreadPoolExecutor\n# Map square over [2, 3, 4] and print list\n`,
            expectedOutput: '[4, 9, 16]',
            hint: 'with ThreadPoolExecutor() as p: print(list(p.map(lambda x: x*x, [2, 3, 4])))'
        },
        debuggingExercise: {
            title: 'Fix Unjoined Thread Race Condition',
            prompt: 'Main prints done_items before the background thread finishes unless .join() is called.',
            buggyCode: `import threading\nresults = []\ndef work(): results.append("Done")\nt = threading.Thread(target=work)\nt.start()\nprint(results)`,
            expectedOutput: "['Done']",
            hint: 'Call t.join() before print(results).',
            bugExplanation: 'Without join(), the main thread reads results before the worker thread finishes.',
            solutionCode: `import threading\nresults = []\ndef work(): results.append("Done")\nt = threading.Thread(target=work)\nt.start()\nt.join()\nprint(results)`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which concurrency tool bypasses Python’s GIL for true multi-core CPU computation?',
                options: ['multiprocessing', 'threading', 'asyncio single-thread loop', 'time.sleep'],
                correctAnswer: 'multiprocessing',
                explanation: 'Each process gets its own Python interpreter and memory space across CPU cores.'
            }
        ],
        revisionNotes: [
            'I/O-bound: threading or asyncio. CPU-bound: multiprocessing.',
            'Always join threads or use ThreadPoolExecutor context manager.'
        ]
    },
    {
        slug: 'python-asynchronous-programming',
        title: 'Asynchronous Programming',
        language: 'python',
        difficulty: 'Advanced',
        moduleSlug: 'python-advanced',
        moduleTitle: 'Advanced & Production Python',
        estimatedMinutes: 19,
        xpReward: 100,
        introduction: 'Asynchronous programming with asyncio, async def, and await lets a single Python thread handle thousands of concurrent I/O operations cleanly without blocking.',
        simpleExplanation: 'When a coroutine awaits a network call or timer, Python switches immediately to run other ready coroutines instead of sitting idle. asyncio.gather() runs multiple coroutines concurrently!',
        realLifeAnalogy: 'A chess master playing 10 boards at once: make one move on Board 1, and while Opponent 1 thinks (await), move immediately to Board 2!',
        concepts: [
            { term: 'Coroutine (async def)', definition: 'A suspendable function that must be awaited or scheduled.' },
            { term: 'await', definition: 'Yields control back to the event loop until the awaited task completes.' },
            { term: 'asyncio.gather()', definition: 'Runs multiple coroutines concurrently and collects all results.' }
        ],
        syntaxExplanation: 'import asyncio\nasync def main():\n    res = await asyncio.gather(task1(), task2())\nasyncio.run(main())',
        codeExample: {
            title: 'Concurrent Coroutines with asyncio.gather',
            code: `import asyncio\n\nasync def fetch_lesson(name, delay):\n    await asyncio.sleep(delay)\n    return f"Loaded {name}"\n\nasync def main():\n    results = await asyncio.gather(\n        fetch_lesson("Java", 0.02),\n        fetch_lesson("Python", 0.01)\n    )\n    print(" | ".join(results))\n\nasyncio.run(main())`,
            expectedOutput: 'Loaded Java | Loaded Python',
            explanation: 'Concurrently awaits two coroutines and preserves result order via gather().'
        },
        lineByLine: [
            { line: 3, code: 'async def fetch_lesson(name, delay):', explanation: 'Declares an asynchronous coroutine function.' },
            { line: 4, code: 'await asyncio.sleep(delay)', explanation: 'Non-blocking pause letting other tasks run.' },
            { line: 8, code: 'results = await asyncio.gather(...)', explanation: 'Runs both coroutines concurrently.' }
        ],
        keywords: pickKeywords('python', ['async', 'await', 'def', 'return', 'import']),
        expectedOutput: 'Loaded Java | Loaded Python',
        commonMistakes: [
            'Calling an async def function without await (returns an unawaited coroutine object!).',
            'Using blocking time.sleep() inside async def instead of await asyncio.sleep(), freezing the entire event loop.'
        ],
        practicalExercise: {
            title: 'Await Two Async Tasks',
            prompt: 'Run compute(3) and compute(4) concurrently with asyncio.gather and print their sum (14).',
            starterCode: `import asyncio\nasync def compute(x):\n    await asyncio.sleep(0.01)\n    return x * 2\nasync def main():\n    # Use asyncio.gather and print sum\n    pass\nasyncio.run(main())`,
            expectedOutput: '14',
            hint: 'vals = await asyncio.gather(compute(3), compute(4)); print(sum(vals))'
        },
        debuggingExercise: {
            title: 'Fix Unawaited Coroutine Bug',
            prompt: 'Calling get_status() without await prints "<coroutine object...>" instead of "Ready".',
            buggyCode: `import asyncio\nasync def get_status():\n    return "Ready"\nasync def main():\n    res = get_status()\n    print(res)\nasyncio.run(main())`,
            expectedOutput: 'Ready',
            hint: 'Add await before get_status().',
            bugExplanation: 'Calling an async function only returns a coroutine object until awaited.',
            solutionCode: `import asyncio\nasync def get_status():\n    return "Ready"\nasync def main():\n    res = await get_status()\n    print(res)\nasyncio.run(main())`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Why should you NEVER call time.sleep(2) inside an async def coroutine?',
                options: [
                    'It blocks the entire event loop thread, stalling all concurrent coroutines',
                    'It deletes local variables',
                    'It raises SyntaxError',
                    'It converts async to multiprocessing'
                ],
                correctAnswer: 'It blocks the entire event loop thread, stalling all concurrent coroutines',
                explanation: 'Always use await asyncio.sleep(...) inside async code.'
            }
        ],
        revisionNotes: [
            'Always await coroutines; never block the event loop with sync sleep/I/O.',
            'Use asyncio.gather() for concurrent fan-out.'
        ]
    },
    {
        slug: 'python-apis',
        title: 'APIs',
        language: 'python',
        difficulty: 'Advanced',
        moduleSlug: 'python-advanced',
        moduleTitle: 'Advanced & Production Python',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'Modern applications communicate over RESTful HTTP APIs using JSON payloads, HTTP methods (GET, POST, PUT, DELETE), query parameters, status codes, and headers.',
        simpleExplanation: 'Consuming or building an API means serializing Python dicts into JSON strings, parsing URL query strings cleanly with urllib.parse, and validating HTTP status codes (200 OK, 201 Created, 400 Bad Request, 404 Not Found).',
        realLifeAnalogy: 'A restaurant waiter (API) takes your structured order (HTTP request + JSON), delivers it to the kitchen (backend server), and brings back your plated meal (JSON response + 200 OK).',
        concepts: [
            { term: 'JSON Serialization', definition: 'json.dumps(dict) encodes JSON; json.loads(str) parses JSON.' },
            { term: 'HTTP Status Codes', definition: '2xx Success, 4xx Client Error (401 Unauthorized, 404 Not Found), 5xx Server Error.' },
            { term: 'URL Encoding', definition: 'urllib.parse.urlencode safely encodes query parameters.' }
        ],
        syntaxExplanation: 'from urllib.parse import urlencode, urlparse; import json',
        codeExample: {
            title: 'Building & Parsing REST API Payloads',
            code: `import json\nfrom urllib.parse import urlencode\n\nparams = urlencode({"language": "python", "level": "advanced"})\nendpoint = f"https://api.codemaster.dev/lessons?{params}"\n\nraw_response = '{"status": 200, "data": {"course": "Python", "xp": 100}}'\npayload = json.loads(raw_response)\n\nprint("Request URL:", endpoint)\nif payload["status"] == 200:\n    print("Course XP:", payload["data"]["xp"])`,
            expectedOutput: 'Request URL: https://api.codemaster.dev/lessons?language=python&level=advanced\nCourse XP: 100',
            explanation: 'Safely encodes query parameters and parses a structured JSON API response.'
        },
        lineByLine: [
            { line: 4, code: 'params = urlencode({"language": "python", "level": "advanced"})', explanation: 'Escapes query parameters safely.' },
            { line: 8, code: 'payload = json.loads(raw_response)', explanation: 'Deserializes JSON string into nested Python dicts.' }
        ],
        keywords: pickKeywords('python', ['import', 'from', 'if']),
        expectedOutput: 'Request URL: https://api.codemaster.dev/lessons?language=python&level=advanced\nCourse XP: 100',
        commonMistakes: [
            'Hand-concatenating URL query strings without encoding spaces/special chars.',
            'Not checking response status code before accessing response JSON fields.'
        ],
        practicalExercise: {
            title: 'Parse JSON User Payload',
            prompt: 'Parse \'{"user": "Maya", "badges": ["BugHunter", "Streak7"]}\' and print the first badge.',
            starterCode: `import json\nraw = '{"user": "Maya", "badges": ["BugHunter", "Streak7"]}'\n# Parse and print first badge\n`,
            expectedOutput: 'BugHunter',
            hint: 'data = json.loads(raw); print(data["badges"][0])'
        },
        debuggingExercise: {
            title: 'Fix Invalid Single-Quoted JSON',
            prompt: 'JSON strictly requires double quotes around keys and strings, not Python single quotes.',
            buggyCode: `import json\nraw = "{'ok': True}"\nprint(json.loads(raw)["ok"])`,
            expectedOutput: 'True',
            hint: 'Use valid JSON double quotes and lowercase true: \'{"ok": true}\'.',
            bugExplanation: 'JSON syntax requires double quotes (") and lowercase true/false/null.',
            solutionCode: `import json\nraw = '{"ok": true}'\nprint(json.loads(raw)["ok"])`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which HTTP status code family indicates client input or authorization errors?',
                options: ['4xx (e.g., 400, 401, 404)', '2xx (e.g., 200, 201)', '1xx', '3xx'],
                correctAnswer: '4xx (e.g., 400, 401, 404)',
                explanation: '4xx responses indicate client-side request issues (bad payload, unauthenticated, not found).'
            }
        ],
        revisionNotes: [
            'Never hardcode API keys in frontend JS—proxy LLM and paid APIs through your backend.',
            'Always validate JSON payloads and set HTTP request timeouts.'
        ]
    },
    {
        slug: 'python-database-connectivity',
        title: 'Database Connectivity',
        language: 'python',
        difficulty: 'Advanced',
        moduleSlug: 'python-advanced',
        moduleTitle: 'Advanced & Production Python',
        estimatedMinutes: 19,
        xpReward: 100,
        introduction: 'Python connects seamlessly to SQL databases (SQLite via built-in sqlite3, PostgreSQL via psycopg) using DB-API 2.0 connections, cursors, transactions, and parameterized queries.',
        simpleExplanation: 'Always pass query parameters as a tuple (cursor.execute("... WHERE id = ?", (user_id,))) instead of string formatting—blocking SQL injection completely.',
        realLifeAnalogy: 'A bank teller window with a numbered deposit slip: you fill your numbers into designated slots (parameters) so nobody can slip forged instructions into the ledger command.',
        concepts: [
            { term: 'Parameterized Queries', definition: 'Separates SQL code from untrusted input values (? or %s).' },
            { term: 'Transactions (commit / rollback)', definition: 'Ensures multi-step DB changes succeed together or roll back cleanly.' },
            { term: 'sqlite3 (:memory:)', definition: 'Built-in relational SQL engine ideal for local apps and unit tests.' }
        ],
        syntaxExplanation: 'cur.execute("INSERT INTO users (name, xp) VALUES (?, ?)", ("Maya", 120))',
        codeExample: {
            title: 'Live In-Memory SQLite Database Operations',
            code: `import sqlite3\n\nwith sqlite3.connect(":memory:") as conn:\n    cur = conn.cursor()\n    cur.execute("CREATE TABLE learners (id INTEGER PRIMARY KEY, name TEXT, xp INTEGER)")\n    cur.execute("INSERT INTO learners (name, xp) VALUES (?, ?)", ("Maya", 250))\n    cur.execute("INSERT INTO learners (name, xp) VALUES (?, ?)", ("Leo", 180))\n    rows = cur.execute("SELECT name, xp FROM learners ORDER BY xp DESC").fetchall()\n\nfor name, xp in rows:\n    print(f"{name}: {xp} XP")`,
            expectedOutput: 'Maya: 250 XP\nLeo: 180 XP',
            explanation: 'Runs a real SQL table creation, parameterized inserts, and ordered SELECT query in memory.'
        },
        lineByLine: [
            { line: 3, code: 'with sqlite3.connect(":memory:") as conn:', explanation: 'Opens an isolated in-memory SQLite database and auto-commits.' },
            { line: 6, code: 'cur.execute("INSERT INTO learners (name, xp) VALUES (?, ?)", ("Maya", 250))', explanation: 'Safely binds parameters using ? placeholders.' },
            { line: 8, code: 'rows = cur.execute("SELECT name, xp FROM learners ORDER BY xp DESC").fetchall()', explanation: 'Fetches sorted results.' }
        ],
        keywords: pickKeywords('python', ['import', 'with', 'for']),
        expectedOutput: 'Maya: 250 XP\nLeo: 180 XP',
        commonMistakes: [
            'Using f-strings in SQL queries (cur.execute(f"... {user_input}")) — huge SQL injection vulnerability!',
            'Forgetting the trailing comma in a 1-element parameter tuple: (user_id,) not (user_id).'
        ],
        practicalExercise: {
            title: 'Query Filtered Rows in SQLite',
            prompt: 'Insert ("Java", 33) and ("Python", 31) into courses(lang, lessons) and query lessons where lang = ?.',
            starterCode: `import sqlite3\nwith sqlite3.connect(":memory:") as conn:\n    c = conn.cursor()\n    c.execute("CREATE TABLE courses (lang TEXT, lessons INT)")\n    c.execute("INSERT INTO courses VALUES (?, ?)", ("Java", 33))\n    c.execute("INSERT INTO courses VALUES (?, ?)", ("Python", 31))\n    # Query Python lessons count using parameterized ?\n`,
            expectedOutput: '31',
            hint: 'row = c.execute("SELECT lessons FROM courses WHERE lang = ?", ("Python",)).fetchone(); print(row[0])'
        },
        debuggingExercise: {
            title: 'Fix Single-Element Parameter Tuple Bug',
            prompt: 'Passing ("Maya") without a comma passes a string of 4 characters instead of a 1-tuple!',
            buggyCode: `import sqlite3\nwith sqlite3.connect(":memory:") as conn:\n    c = conn.cursor()\n    c.execute("CREATE TABLE u (name TEXT)")\n    c.execute("INSERT INTO u VALUES (?)", ("Maya"))\n    print(c.execute("SELECT name FROM u").fetchone()[0])`,
            expectedOutput: 'Maya',
            hint: 'Add a comma to make ("Maya",) a single-element tuple.',
            bugExplanation: 'In Python, ("Maya") is just parentheses around a string; ("Maya",) is a 1-element tuple.',
            solutionCode: `import sqlite3\nwith sqlite3.connect(":memory:") as conn:\n    c = conn.cursor()\n    c.execute("CREATE TABLE u (name TEXT)")\n    c.execute("INSERT INTO u VALUES (?)", ("Maya",))\n    print(c.execute("SELECT name FROM u").fetchone()[0])`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'How do you pass a single parameter value safely to sqlite3 cursor.execute()?',
                options: ['(value,)', '(value)', 'f"{value}"', '[value] inside SQL string'],
                correctAnswer: '(value,)',
                explanation: 'A trailing comma creates a 1-element tuple required by DB-API execute().'
            }
        ],
        revisionNotes: [
            'Always parameterize SQL queries (? in sqlite3, %s in psycopg2, $1 in asyncpg).',
            'Use transactions when updating multiple related rows.'
        ]
    },
    {
        slug: 'python-web-development-fundamentals',
        title: 'Web Development Fundamentals',
        language: 'python',
        difficulty: 'Advanced',
        moduleSlug: 'python-advanced',
        moduleTitle: 'Advanced & Production Python',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'Python powers major web frameworks like FastAPI, Django, and Flask—all built around the core request-routing-middleware-response lifecycle over HTTP.',
        simpleExplanation: 'Every web server matches an incoming HTTP method + path (like GET /lessons/python) to a handler function, runs validation/auth middleware, and returns JSON or HTML with a status code.',
        realLifeAnalogy: 'A hotel concierge desk: guests arrive with a request path ("Check-in" or "Room Service"), security checks their keycard (auth middleware), and the right staff handles it.',
        concepts: [
            { term: 'Routing', definition: 'Maps HTTP method + URL pattern to a Python handler function.' },
            { term: 'Middleware', definition: 'Runs before/after handlers for logging, CORS, auth, and rate limiting.' },
            { term: 'WSGI / ASGI', definition: 'Standard Python interfaces linking web servers (Uvicorn/Gunicorn) to FastAPI/Flask/Django.' }
        ],
        syntaxExplanation: 'Dispatch dictionary or decorator routes request paths cleanly to handler functions.',
        codeExample: {
            title: 'Mini HTTP Router & Middleware Engine',
            code: `ROUTES = {}\n\ndef route(path):\n    def decorator(fn):\n        ROUTES[path] = fn\n        return fn\n    return decorator\n\n@route("/health")\ndef health():\n    return {"status": 200, "body": {"ok": True}}\n\n@route("/courses")\ndef courses():\n    return {"status": 200, "body": ["Java", "Python", "C"]}\n\ndef dispatch(path):\n    handler = ROUTES.get(path)\n    return handler() if handler else {"status": 404, "body": "Not Found"}\n\nprint(dispatch("/courses"))\nprint(dispatch("/unknown"))`,
            expectedOutput: "{'status': 200, 'body': ['Java', 'Python', 'C']}\n{'status': 404, 'body': 'Not Found'}",
            explanation: 'Shows how Flask/FastAPI @route decorators map URL paths to handler functions.'
        },
        lineByLine: [
            { line: 3, code: 'def route(path):', explanation: 'Decorator factory registering URL handlers in ROUTES dict.' },
            { line: 17, code: 'def dispatch(path):', explanation: 'Simulates an ASGI/WSGI web router returning 200 or 404.' }
        ],
        keywords: pickKeywords('python', ['def', 'return', 'True']),
        expectedOutput: "{'status': 200, 'body': ['Java', 'Python', 'C']}\n{'status': 404, 'body': 'Not Found'}",
        commonMistakes: [
            'Returning 200 OK on validation or missing-resource errors instead of proper 400/404 status codes.',
            'Running heavy synchronous tasks inside an async FastAPI route.'
        ],
        practicalExercise: {
            title: 'Add /ping Route',
            prompt: 'Register a /ping handler in ROUTES returning {"status": 200, "pong": True} and print dispatch("/ping").',
            starterCode: `ROUTES = {}\ndef route(p):\n    def dec(fn): ROUTES[p] = fn; return fn\n    return dec\n# Register /ping\n\nprint(ROUTES["/ping"]())`,
            expectedOutput: "{'status': 200, 'pong': True}",
            hint: '@route("/ping")\ndef ping(): return {"status": 200, "pong": True}'
        },
        debuggingExercise: {
            title: 'Fix Missing 404 Fallback',
            prompt: 'Looking up an unregistered path with ROUTES[path] crashes with KeyError instead of returning 404.',
            buggyCode: `ROUTES = {"/": lambda: "Home"}\ndef handle(path):\n    return ROUTES[path]()\nprint(handle("/missing"))`,
            expectedOutput: '404 Not Found',
            hint: 'Use ROUTES.get(path) and return "404 Not Found" when None.',
            bugExplanation: 'Unknown web routes should return a clean 404 response rather than crashing with KeyError.',
            solutionCode: `ROUTES = {"/": lambda: "Home"}\ndef handle(path):\n    fn = ROUTES.get(path)\n    return fn() if fn else "404 Not Found"\nprint(handle("/missing"))`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which Python web specification supports asynchronous async/await request handling (used by FastAPI)?',
                options: ['ASGI', 'JDBC', 'JVM', 'SMTP'],
                correctAnswer: 'ASGI',
                explanation: 'ASGI (Asynchronous Server Gateway Interface) powers async Python frameworks like FastAPI and Starlette.'
            }
        ],
        revisionNotes: [
            'Web frameworks map Method + Path -> Middleware -> Handler -> Status + JSON/HTML.',
            'FastAPI uses ASGI + type hints; Flask/Django support WSGI (and Django also supports ASGI).'
        ]
    },
    {
        slug: 'python-data-processing',
        title: 'Data Processing',
        language: 'python',
        difficulty: 'Advanced',
        moduleSlug: 'python-advanced',
        moduleTitle: 'Advanced & Production Python',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'Python excels at cleaning, grouping, aggregating, and summarizing structured datasets—from CSV logs to analytics pipelines.',
        simpleExplanation: 'Using csv, io.StringIO, statistics, and collections.defaultdict, you can parse raw records, filter out dirty data, group metrics by category, and compute averages cleanly.',
        realLifeAnalogy: 'Taking raw cash register receipts from 5 stores, discarding cancelled orders, grouping sales by product category, and printing the daily summary.',
        concepts: [
            { term: 'csv.DictReader', definition: 'Reads CSV rows directly as dictionaries keyed by header names.' },
            { term: 'defaultdict / Counter', definition: 'Simplifies grouping and frequency aggregation.' },
            { term: 'Pipeline Transformation', definition: 'Parse -> Clean/Validate -> Aggregate -> Output.' }
        ],
        syntaxExplanation: 'from collections import defaultdict; groups = defaultdict(list)',
        codeExample: {
            title: 'CSV Parsing & Group Aggregation Pipeline',
            code: `import csv, io\nfrom collections import defaultdict\nfrom statistics import mean\n\ncsv_data = "lang,score\\nPython,90\\nJava,80\\nPython,100\\nC,85"\nreader = csv.DictReader(io.StringIO(csv_data))\n\ngrouped = defaultdict(list)\nfor row in reader:\n    grouped[row["lang"]].append(int(row["score"]))\n\nfor lang, scores in grouped.items():\n    print(f"{lang} avg: {mean(scores):.1f}")`,
            expectedOutput: 'Python avg: 95.0\nJava avg: 80.0\nC avg: 85.0',
            explanation: 'Parses CSV strings, groups scores by language, and computes clean averages.'
        },
        lineByLine: [
            { line: 6, code: 'reader = csv.DictReader(io.StringIO(csv_data))', explanation: 'Parses text CSV into dictionary rows.' },
            { line: 8, code: 'grouped = defaultdict(list)', explanation: 'Auto-creates empty lists for unseen keys.' },
            { line: 13, code: 'print(f"{lang} avg: {mean(scores):.1f}")', explanation: 'Computes average per group.' }
        ],
        keywords: pickKeywords('python', ['import', 'from', 'for']),
        expectedOutput: 'Python avg: 95.0\nJava avg: 80.0\nC avg: 85.0',
        commonMistakes: [
            'Forgetting that CSV values always parse as strings—convert numeric fields with int() or float().',
            'Dividing by zero when computing averages on an empty filtered list.'
        ],
        practicalExercise: {
            title: 'Sum Valid Records Only',
            prompt: 'Filter out None/negative values from [10, None, -5, 25, 15] and print the sum (50).',
            starterCode: `raw = [10, None, -5, 25, 15]\n# Clean and sum positive integers\n`,
            expectedOutput: '50',
            hint: 'print(sum(x for x in raw if isinstance(x, int) and x > 0))'
        },
        debuggingExercise: {
            title: 'Fix String Concatenation in Numeric Aggregation',
            prompt: 'Scores parsed from text remain strings unless cast to int before summing.',
            buggyCode: `rows = [{"xp": "40"}, {"xp": "60"}]\ntotal = 0\nfor r in rows:\n    total += r["xp"]\nprint(total)`,
            expectedOutput: '100',
            hint: 'Cast r["xp"] with int(r["xp"]).',
            bugExplanation: 'Adding a string to an integer raises TypeError in Python.',
            solutionCode: `rows = [{"xp": "40"}, {"xp": "60"}]\ntotal = 0\nfor r in rows:\n    total += int(r["xp"])\nprint(total)`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What data type does csv.DictReader produce for numeric columns like "95"?',
                options: ['str (must be explicitly cast to int/float)', 'int automatically', 'float automatically', 'tuple'],
                correctAnswer: 'str (must be explicitly cast to int/float)',
                explanation: 'All CSV text fields are returned as strings until explicitly converted.'
            }
        ],
        revisionNotes: [
            'Validate and cast types early at ingestion.',
            'defaultdict and statistics make aggregation concise without extra libraries.'
        ]
    },
    {
        slug: 'python-testing-and-debugging',
        title: 'Testing and Debugging',
        language: 'python',
        difficulty: 'Advanced',
        moduleSlug: 'python-advanced',
        moduleTitle: 'Advanced & Production Python',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'Automated unit tests using unittest (or pytest) verify edge cases continuously so refactoring never silently breaks working behavior.',
        simpleExplanation: 'Write small focused tests checking normal inputs, empty inputs, and boundary cases. If a bug appears, write a failing test first, fix the bug, and watch the test turn green!',
        realLifeAnalogy: 'Flight checklists before takeoff: pilots verify every instrument systematically rather than guessing in mid-air.',
        concepts: [
            { term: 'unittest.TestCase', definition: 'Standard library testing framework with assertEqual, assertRaises, assertTrue.' },
            { term: 'Edge Cases', definition: 'Empty lists, zero, negative numbers, duplicates, single-element inputs.' },
            { term: 'Assertions', definition: 'Verify expected outcomes automatically and pinpoint exact mismatches.' }
        ],
        syntaxExplanation: 'class TestMath(unittest.TestCase):\n    def test_add(self): self.assertEqual(add(2, 3), 5)',
        codeExample: {
            title: 'Automated Unit Testing with unittest',
            code: `import unittest\n\ndef is_palindrome(s: str) -> bool:\n    cleaned = "".join(ch.lower() for ch in s if ch.isalnum())\n    return cleaned == cleaned[::-1]\n\nclass TestPalindrome(unittest.TestCase):\n    def test_valid(self):\n        self.assertTrue(is_palindrome("Race car"))\n    def test_invalid(self):\n        self.assertFalse(is_palindrome("Python"))\n\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(TestPalindrome)\nres = unittest.TextTestRunner(verbosity=0).run(suite)\nprint("Tests run:", res.testsRun, "| All passed:", res.wasSuccessful())`,
            expectedOutput: 'Tests run: 2 | All passed: True',
            explanation: 'Runs an automated unittest suite checking normal and punctuation cases.'
        },
        lineByLine: [
            { line: 7, code: 'class TestPalindrome(unittest.TestCase):', explanation: 'Groups test cases for is_palindrome.' },
            { line: 9, code: 'self.assertTrue(is_palindrome("Race car"))', explanation: 'Verifies case-insensitive space-ignoring palindrome logic.' }
        ],
        keywords: pickKeywords('python', ['import', 'def', 'class', 'return']),
        expectedOutput: 'Tests run: 2 | All passed: True',
        commonMistakes: [
            'Naming test methods without the test_ prefix (test runners only discover methods starting with test_!).',
            'Testing only happy-path inputs and forgetting empty strings or zero.'
        ],
        practicalExercise: {
            title: 'Write Edge-Case Assertions',
            prompt: 'Use assert statements to test safe_avg([10, 20]) == 15.0 and safe_avg([]) == 0.0, then print "Passed!".',
            starterCode: `def safe_avg(nums):\n    return sum(nums) / len(nums) if nums else 0.0\n\n# Add assert checks and print "Passed!"\n`,
            expectedOutput: 'Passed!',
            hint: 'assert safe_avg([10, 20]) == 15.0; assert safe_avg([]) == 0.0; print("Passed!")'
        },
        debuggingExercise: {
            title: 'Fix Broken Division Edge Case',
            prompt: 'average([]) crashes with ZeroDivisionError! Guard empty lists to return 0.',
            buggyCode: `def average(nums):\n    return sum(nums) / len(nums)\n\nprint(average([]))`,
            expectedOutput: '0',
            hint: 'Return 0 when not nums.',
            bugExplanation: 'Calling len([]) produces 0, causing ZeroDivisionError.',
            solutionCode: `def average(nums):\n    if not nums:\n        return 0\n    return sum(nums) / len(nums)\n\nprint(average([]))`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'How must test methods be named so unittest and pytest discover them automatically?',
                options: ['Starting with test_ (e.g., test_login)', 'Starting with check_', 'Ending with _run', 'Any uppercase name'],
                correctAnswer: 'Starting with test_ (e.g., test_login)',
                explanation: 'Test discovery scans for test_* functions and methods.'
            }
        ],
        revisionNotes: [
            'Always test empty inputs, boundaries, and error paths.',
            'Reproduce bugs with a failing test first before patching code.'
        ]
    },
    {
        slug: 'python-advanced-projects',
        title: 'Advanced Projects',
        language: 'python',
        difficulty: 'Advanced',
        moduleSlug: 'python-advanced',
        moduleTitle: 'Advanced & Production Python',
        estimatedMinutes: 25,
        xpReward: 120,
        introduction: 'Combine dataclasses, decorators, SQLite persistence, and clean analytics into a complete Python Learning Progress & Leaderboard Engine.',
        simpleExplanation: 'Real Python backend services integrate structured data models, persistent storage, input validation, and analytical queries into clean testable functions.',
        realLifeAnalogy: 'Building a complete arcade leaderboard cabinet combining player profiles, score validation, database storage, and live rankings.',
        concepts: [
            { term: 'Modular Architecture', definition: 'Separate models, storage, and reporting logic.' },
            { term: 'Context-Managed Persistence', definition: 'Safe SQLite transactions.' },
            { term: 'Decorated Validation', definition: 'Enforce invariants cleanly.' }
        ],
        syntaxExplanation: 'Combine @dataclass, sqlite3, and list comprehensions into an end-to-end engine.',
        codeExample: {
            title: 'Mini-Project: CodeMaster XP Tracker',
            code: `from dataclasses import dataclass\nimport sqlite3\n\n@dataclass\nclass Submission:\n    user: str\n    xp: int\n\ndef record_all(subs):\n    with sqlite3.connect(":memory:") as conn:\n        c = conn.cursor()\n        c.execute("CREATE TABLE scores (user TEXT, xp INT)")\n        for s in subs:\n            if s.xp > 0:\n                c.execute("INSERT INTO scores VALUES (?, ?)", (s.user, s.xp))\n        top = c.execute("SELECT user, SUM(xp) as total FROM scores GROUP BY user ORDER BY total DESC").fetchall()\n        return top\n\nboard = record_all([Submission("Ava", 60), Submission("Leo", 80), Submission("Ava", 50)])\nprint("Leader:", board[0][0], board[0][1])`,
            expectedOutput: 'Leader: Ava 110',
            explanation: 'Combines @dataclass, input filtering, SQLite aggregation, and leaderboard ranking.'
        },
        lineByLine: [
            { line: 5, code: 'class Submission:', explanation: 'Clean typed data model for XP events.' },
            { line: 16, code: 'top = c.execute("SELECT user, SUM(xp) as total ...").fetchall()', explanation: 'Aggregates XP per student directly in SQL.' }
        ],
        keywords: pickKeywords('python', ['from', 'class', 'def', 'with', 'for', 'if', 'return']),
        expectedOutput: 'Leader: Ava 110',
        commonMistakes: [
            'Mixing SQL logic, input validation, and display formatting inside one giant loop without functions.'
        ],
        practicalExercise: {
            title: 'Print Full Leaderboard',
            prompt: 'Print each (user, total) from [("Ava", 110), ("Leo", 80)] formatted as "1. Ava - 110 XP".',
            starterCode: `board = [("Ava", 110), ("Leo", 80)]\n# Loop with enumerate(..., start=1)\n`,
            expectedOutput: '1. Ava - 110 XP\n2. Leo - 80 XP',
            hint: 'for i, (u, x) in enumerate(board, start=1): print(f"{i}. {u} - {x} XP")'
        },
        debuggingExercise: {
            title: 'Fix SQL GROUP BY Aggregation Bug',
            prompt: 'Sorting ascending instead of descending puts the lowest XP user first! Add DESC.',
            buggyCode: `import sqlite3\nwith sqlite3.connect(":memory:") as c:\n    c.execute("CREATE TABLE s (u TEXT, xp INT)")\n    c.executemany("INSERT INTO s VALUES (?,?)", [("Ava", 120), ("Leo", 40)])\n    top = c.execute("SELECT u FROM s ORDER BY xp ASC").fetchone()[0]\n    print("Top:", top)`,
            expectedOutput: 'Top: Ava',
            hint: 'Change ASC to DESC in ORDER BY.',
            bugExplanation: 'ASC sorts smallest to largest; leaderboards require DESC (highest first).',
            solutionCode: `import sqlite3\nwith sqlite3.connect(":memory:") as c:\n    c.execute("CREATE TABLE s (u TEXT, xp INT)")\n    c.executemany("INSERT INTO s VALUES (?,?)", [("Ava", 120), ("Leo", 40)])\n    top = c.execute("SELECT u FROM s ORDER BY xp DESC").fetchone()[0]\n    print("Top:", top)`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which combination makes a Python backend project easiest to maintain and scale?',
                options: [
                    'Typed models (dataclasses), parameterized SQL, and automated unit tests',
                    'Global variables everywhere with zero tests',
                    'Bare except: pass blocks',
                    'String-concatenated SQL'
                ],
                correctAnswer: 'Typed models (dataclasses), parameterized SQL, and automated unit tests',
                explanation: 'Clean modeling, safe DB access, and unit tests create production-grade Python services.'
            }
        ],
        revisionNotes: [
            'You have completed the full Python track from fundamentals to production backends!',
            'Keep practicing in the Debugging Lab and Coding Challenges.'
        ]
    }
];
