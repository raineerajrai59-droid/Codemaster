import { pickKeywords } from './helpers.js';
export const javaIntermediateLessons = [
    {
        slug: 'java-object-oriented-programming',
        title: 'Object-Oriented Programming',
        language: 'java',
        difficulty: 'Intermediate',
        moduleSlug: 'java-intermediate',
        moduleTitle: 'Object-Oriented Java & Core APIs',
        estimatedMinutes: 18,
        xpReward: 75,
        introduction: 'Object-Oriented Programming (OOP) organizes complex software around real-world entities called objects that bundle state (data) and behavior (methods).',
        simpleExplanation: 'Instead of loose variables and standalone functions scattered everywhere, OOP groups related properties and actions together—so a BankAccount object knows both its balance and how to deposit or withdraw safely.',
        realLifeAnalogy: 'A smartphone is an object: it encapsulates internal circuitry (private state) and exposes buttons and touch gestures (public methods) without requiring you to solder wires manually.',
        concepts: [
            { term: 'Four Pillars of OOP', definition: 'Encapsulation, Inheritance, Polymorphism, and Abstraction.' },
            { term: 'State & Behavior', definition: 'Fields store state; methods define behavior on that state.' },
            { term: 'Modularity', definition: 'Self-contained objects are easier to test, reuse, and debug.' }
        ],
        syntaxExplanation: 'Define a class blueprint with fields and methods, then instantiate objects with new.',
        codeExample: {
            title: 'OOP Account Model',
            code: `class BankAccount {\n    String owner;\n    double balance;\n\n    void deposit(double amount) {\n        if (amount > 0) balance += amount;\n    }\n    void summary() {\n        System.out.println(owner + ": $" + balance);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        BankAccount acc = new BankAccount();\n        acc.owner = "Maya";\n        acc.deposit(250.0);\n        acc.summary();\n    }\n}`,
            expectedOutput: 'Maya: $250.0',
            explanation: 'Models a bank account with bundled owner, balance, and deposit behavior.'
        },
        lineByLine: [
            { line: 1, code: 'class BankAccount {', explanation: 'Declares an object blueprint for bank accounts.' },
            { line: 5, code: 'void deposit(double amount) {', explanation: 'Behavior operating directly on the account balance.' },
            { line: 15, code: 'BankAccount acc = new BankAccount();', explanation: 'Creates a concrete object instance on the heap.' },
            { line: 17, code: 'acc.deposit(250.0);', explanation: 'Invokes the object method to safely mutate state.' }
        ],
        keywords: pickKeywords('java', ['class', 'new', 'void', 'double', 'if']),
        expectedOutput: 'Maya: $250.0',
        commonMistakes: [
            'Confusing a class (blueprint) with an object (instance).',
            'Forgetting to initialize objects with new before calling methods (causing NullPointerException).'
        ],
        practicalExercise: {
            title: 'Add Withdraw Behavior',
            prompt: 'Add a withdraw(double amount) method to BankAccount, deposit 200, withdraw 75, and call summary().',
            starterCode: `class BankAccount {\n    String owner = "Liam";\n    double balance = 0;\n    void deposit(double a) { balance += a; }\n    // Add withdraw method\n    void summary() { System.out.println(owner + ": $" + balance); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        BankAccount acc = new BankAccount();\n        acc.deposit(200);\n        // Call withdraw(75)\n        acc.summary();\n    }\n}`,
            expectedOutput: 'Liam: $125.0',
            hint: 'void withdraw(double a) { if (a <= balance) balance -= a; }'
        },
        debuggingExercise: {
            title: 'Fix Null Object Reference',
            prompt: 'This code forgets to instantiate the Car object with new, throwing a NullPointerException.',
            buggyCode: `class Car {\n    String model;\n    void honk() { System.out.println(model + " beep!"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Car c = null;\n        c.model = "Civic";\n        c.honk();\n    }\n}`,
            expectedOutput: 'Civic beep!',
            hint: 'Replace null with new Car().',
            bugExplanation: 'Calling fields or methods on a null reference triggers NullPointerException at runtime.',
            solutionCode: `class Car {\n    String model;\n    void honk() { System.out.println(model + " beep!"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.model = "Civic";\n        c.honk();\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which of these is NOT one of the four pillars of OOP?',
                options: ['Compilation', 'Encapsulation', 'Polymorphism', 'Abstraction'],
                correctAnswer: 'Compilation',
                explanation: 'The four OOP pillars are Encapsulation, Inheritance, Polymorphism, and Abstraction.'
            }
        ],
        revisionNotes: [
            'OOP models software around objects combining state and behavior.',
            'Four pillars: Encapsulation, Inheritance, Polymorphism, Abstraction.'
        ]
    },
    {
        slug: 'java-classes-and-objects',
        title: 'Classes and Objects',
        language: 'java',
        difficulty: 'Intermediate',
        moduleSlug: 'java-intermediate',
        moduleTitle: 'Object-Oriented Java & Core APIs',
        estimatedMinutes: 16,
        xpReward: 70,
        introduction: 'A class defines the structure and capabilities of a type, while objects are independent runtime instances created from that blueprint.',
        simpleExplanation: 'Each object created with new gets its own copy of instance fields (so Student s1 and Student s2 hold separate names and scores), while static fields are shared by all instances.',
        realLifeAnalogy: 'A cookie cutter is the class; each baked cookie is a separate object—if you bite one cookie, the others remain whole.',
        concepts: [
            { term: 'Instance Fields', definition: 'Variables belonging separately to each created object.' },
            { term: 'Static Fields', definition: 'Variables shared across every object of the class.' },
            { term: 'Heap Allocation', definition: 'new reserves object memory on the heap and returns a reference.' }
        ],
        syntaxExplanation: 'Access members using dot notation: objectReference.field or objectReference.method().',
        codeExample: {
            title: 'Multiple Independent Objects',
            code: `class Student {\n    String name;\n    int xp;\n    static int count = 0;\n\n    void enroll(String n, int startXp) {\n        name = n;\n        xp = startXp;\n        count++;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s1 = new Student();\n        s1.enroll("Zara", 120);\n        Student s2 = new Student();\n        s2.enroll("Omar", 240);\n        System.out.println(s1.name + " XP: " + s1.xp);\n        System.out.println(s2.name + " XP: " + s2.xp);\n        System.out.println("Total students: " + Student.count);\n    }\n}`,
            expectedOutput: 'Zara XP: 120\nOmar XP: 240\nTotal students: 2',
            explanation: 'Demonstrates instance isolation vs shared static count.'
        },
        lineByLine: [
            { line: 4, code: 'static int count = 0;', explanation: 'Shared across all Student objects.' },
            { line: 15, code: 'Student s1 = new Student();', explanation: 'Allocates first Student instance.' },
            { line: 17, code: 'Student s2 = new Student();', explanation: 'Allocates second independent Student instance.' },
            { line: 21, code: 'System.out.println("Total students: " + Student.count);', explanation: 'Reads shared counter via class name.' }
        ],
        keywords: pickKeywords('java', ['class', 'static', 'new', 'int']),
        expectedOutput: 'Zara XP: 120\nOmar XP: 240\nTotal students: 2',
        commonMistakes: [
            'Assigning two variables to the same object reference (s2 = s1) thinking it makes a copy.',
            'Declaring an instance field static unintentionally, causing objects to overwrite each other.'
        ],
        practicalExercise: {
            title: 'Create Two Book Objects',
            prompt: 'Create class Book with String title and int pages, instantiate two books, and print both titles.',
            starterCode: `class Book {\n    String title;\n    int pages;\n}\npublic class Main {\n    public static void main(String[] args) {\n        Book b1 = new Book();\n        b1.title = "Clean Code";\n        // Add b2 and print both\n    }\n}`,
            expectedOutput: 'Clean Code\nJava Core',
            hint: 'Create Book b2 = new Book(); b2.title = "Java Core"; and print both.'
        },
        debuggingExercise: {
            title: 'Fix Accidental Static Field Sharing',
            prompt: 'Because name is marked static, setting p2 overwrites p1’s name! Fix the field declaration.',
            buggyCode: `class Player {\n    static String name;\n}\npublic class Main {\n    public static void main(String[] args) {\n        Player p1 = new Player(); p1.name = "Alex";\n        Player p2 = new Player(); p2.name = "Sam";\n        System.out.println(p1.name + " vs " + p2.name);\n    }\n}`,
            expectedOutput: 'Alex vs Sam',
            hint: 'Remove static from String name so each Player keeps its own name.',
            bugExplanation: 'A static field belongs to the class, so all instances share one value.',
            solutionCode: `class Player {\n    String name;\n}\npublic class Main {\n    public static void main(String[] args) {\n        Player p1 = new Player(); p1.name = "Alex";\n        Player p2 = new Player(); p2.name = "Sam";\n        System.out.println(p1.name + " vs " + p2.name);\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Where are Java objects stored in memory when created with new?',
                options: ['Heap memory', 'CPU register only', 'CSS cache', 'Method parameter stack'],
                correctAnswer: 'Heap memory',
                explanation: 'Objects live on the heap; local variables hold references to them on the stack.'
            }
        ],
        revisionNotes: [
            'A class is a template; an object is a runtime instance.',
            'Instance fields are per-object; static fields are per-class.'
        ]
    },
    {
        slug: 'java-constructors',
        title: 'Constructors',
        language: 'java',
        difficulty: 'Intermediate',
        moduleSlug: 'java-intermediate',
        moduleTitle: 'Object-Oriented Java & Core APIs',
        estimatedMinutes: 16,
        xpReward: 70,
        introduction: 'A constructor is a special initialization block that runs automatically whenever you create an object with new, guaranteeing objects start in a valid state.',
        simpleExplanation: 'Constructors share the exact same name as their class and have no return type (not even void). You can overload multiple constructors and use this(...) to chain them.',
        realLifeAnalogy: 'When buying a new phone, the initial setup wizard runs automatically to set language and Wi-Fi before you start using apps.',
        concepts: [
            { term: 'Default vs Parameterized', definition: 'Java creates a no-arg constructor only if you define zero constructors yourself.' },
            { term: 'this Keyword', definition: 'Disambiguates field names from constructor parameter names.' },
            { term: 'Constructor Overloading', definition: 'Multiple constructors accepting different argument sets.' }
        ],
        syntaxExplanation: 'ClassName(Type param) { this.param = param; }',
        codeExample: {
            title: 'Parameterized & Chained Constructors',
            code: `class Course {\n    String name;\n    int modules;\n\n    Course(String name) {\n        this(name, 3);\n    }\n\n    Course(String name, int modules) {\n        this.name = name;\n        this.modules = modules;\n    }\n\n    void show() {\n        System.out.println(name + " (" + modules + " modules)");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Course c1 = new Course("Java");\n        Course c2 = new Course("Algorithms", 5);\n        c1.show();\n        c2.show();\n    }\n}`,
            expectedOutput: 'Java (3 modules)\nAlgorithms (5 modules)',
            explanation: 'Demonstrates constructor overloading and this(...) delegation.'
        },
        lineByLine: [
            { line: 5, code: 'Course(String name) {', explanation: 'Single-argument constructor delegating to the 2-arg constructor.' },
            { line: 6, code: 'this(name, 3);', explanation: 'Must be the very first statement when chaining constructors.' },
            { line: 10, code: 'this.name = name;', explanation: 'Assigns parameter to instance field using this.' }
        ],
        keywords: pickKeywords('java', ['class', 'this', 'new']),
        expectedOutput: 'Java (3 modules)\nAlgorithms (5 modules)',
        commonMistakes: [
            'Putting void before a constructor (which turns it into a regular method!).',
            'Forgetting that adding a parameterized constructor removes the implicit no-arg constructor.'
        ],
        practicalExercise: {
            title: 'Build a Point Constructor',
            prompt: 'Create class Point with int x, int y initialized via constructor and print "Point(3, 4)".',
            starterCode: `class Point {\n    int x, y;\n    // Write constructor\n}\npublic class Main {\n    public static void main(String[] args) {\n        Point p = new Point(3, 4);\n        System.out.println("Point(" + p.x + ", " + p.y + ")");\n    }\n}`,
            expectedOutput: 'Point(3, 4)',
            hint: 'Point(int x, int y) { this.x = x; this.y = y; }'
        },
        debuggingExercise: {
            title: 'Fix Void Constructor Trap',
            prompt: 'Adding void before User(...) prevents Java from calling it during new User("Kai"). Fix it.',
            buggyCode: `class User {\n    String name;\n    void User(String name) {\n        this.name = name;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        User u = new User("Kai");\n        System.out.println(u.name);\n    }\n}`,
            expectedOutput: 'Kai',
            hint: 'Remove void from the constructor signature.',
            bugExplanation: 'Constructors never declare a return type, not even void.',
            solutionCode: `class User {\n    String name;\n    User(String name) {\n        this.name = name;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        User u = new User("Kai");\n        System.out.println(u.name);\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What happens if you give a constructor a void return type?',
                options: [
                    'Java treats it as an ordinary method, not a constructor',
                    'Code runs faster',
                    'Java automatically removes void',
                    'It creates a static object'
                ],
                correctAnswer: 'Java treats it as an ordinary method, not a constructor',
                explanation: 'Adding a return type turns a constructor into a normal method.'
            }
        ],
        revisionNotes: [
            'Constructors match the class name and have zero return type.',
            'Use this.field = field to prevent variable shadowing.',
            'Use this(...) on line 1 to chain overloaded constructors.'
        ]
    },
    {
        slug: 'java-inheritance',
        title: 'Inheritance',
        language: 'java',
        difficulty: 'Intermediate',
        moduleSlug: 'java-intermediate',
        moduleTitle: 'Object-Oriented Java & Core APIs',
        estimatedMinutes: 18,
        xpReward: 75,
        introduction: 'Inheritance lets a new child class (subclass) reuse fields and methods from an existing parent class (superclass) using extends.',
        simpleExplanation: 'If Dog, Cat, and Bird all share name and sleep(), put those in an Animal parent class once and have each specific animal extend Animal to add its own unique behavior.',
        realLifeAnalogy: 'A smartphone inherits basic calling and texting from a classic mobile phone, while adding cameras and apps on top.',
        concepts: [
            { term: 'extends', definition: 'Creates an IS-A relationship (Dog IS-A Animal).' },
            { term: 'super', definition: 'Calls the parent class constructor super(...) or overridden method super.method().' },
            { term: 'Single Class Inheritance', definition: 'A Java class can extend only one superclass directly (unlike interfaces).' }
        ],
        syntaxExplanation: 'class Child extends Parent { Child() { super(); } }',
        codeExample: {
            title: 'Superclass & Subclass with super()',
            code: `class Vehicle {\n    String brand;\n    Vehicle(String brand) { this.brand = brand; }\n    void start() { System.out.println(brand + " engine started"); }\n}\n\nclass ElectricCar extends Vehicle {\n    int rangeKm;\n    ElectricCar(String brand, int rangeKm) {\n        super(brand);\n        this.rangeKm = rangeKm;\n    }\n    void info() {\n        start();\n        System.out.println("Range: " + rangeKm + " km");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        ElectricCar ev = new ElectricCar("Rivian", 500);\n        ev.info();\n    }\n}`,
            expectedOutput: 'Rivian engine started\nRange: 500 km',
            explanation: 'ElectricCar inherits brand and start() from Vehicle and passes brand via super().'
        },
        lineByLine: [
            { line: 7, code: 'class ElectricCar extends Vehicle {', explanation: 'Inherits fields and methods of Vehicle.' },
            { line: 10, code: 'super(brand);', explanation: 'Invokes parent Vehicle constructor first.' },
            { line: 14, code: 'start();', explanation: 'Calls inherited method directly.' }
        ],
        keywords: pickKeywords('java', ['extends', 'class', 'this']),
        expectedOutput: 'Rivian engine started\nRange: 500 km',
        commonMistakes: [
            'Trying to extend multiple classes (class C extends A, B) — Java only allows single class inheritance.',
            'Calling super(...) after other statements in a constructor (it must be first!).'
        ],
        practicalExercise: {
            title: 'Extend Employee into Developer',
            prompt: 'Create Developer extending Employee with String lang = "Java", and print name + " codes " + lang.',
            starterCode: `class Employee {\n    String name;\n    Employee(String name) { this.name = name; }\n}\n// Create Developer class here\npublic class Main {\n    public static void main(String[] args) {\n        Developer d = new Developer("Nia", "Java");\n        System.out.println(d.name + " codes " + d.lang);\n    }\n}`,
            expectedOutput: 'Nia codes Java',
            hint: 'class Developer extends Employee { String lang; Developer(String n, String l) { super(n); this.lang = l; } }'
        },
        debuggingExercise: {
            title: 'Fix Missing super() Call',
            prompt: 'Parent Animal has only a parameterized constructor, so Child Dog fails to compile without super(name).',
            buggyCode: `class Animal {\n    String name;\n    Animal(String name) { this.name = name; }\n}\nclass Dog extends Animal {\n    Dog(String name) {\n        System.out.println("Dog ready");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Dog d = new Dog("Rex");\n        System.out.println(d.name);\n    }\n}`,
            expectedOutput: 'Dog ready\nRex',
            hint: 'Call super(name); as the very first line inside Dog constructor.',
            bugExplanation: 'When the parent has no zero-arg constructor, the child must explicitly invoke super(args) on line 1.',
            solutionCode: `class Animal {\n    String name;\n    Animal(String name) { this.name = name; }\n}\nclass Dog extends Animal {\n    Dog(String name) {\n        super(name);\n        System.out.println("Dog ready");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Dog d = new Dog("Rex");\n        System.out.println(d.name);\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which keyword invokes a parent class constructor from a subclass?',
                options: ['super()', 'this()', 'parent()', 'base()'],
                correctAnswer: 'super()',
                explanation: 'super(...) invokes the superclass constructor and must appear first.'
            }
        ],
        revisionNotes: [
            'extends establishes an IS-A inheritance hierarchy.',
            'Java supports single class inheritance (one parent class) but multiple interface implementations.',
            'super(...) initializes parent state before child initialization.'
        ]
    },
    {
        slug: 'java-polymorphism',
        title: 'Polymorphism',
        language: 'java',
        difficulty: 'Intermediate',
        moduleSlug: 'java-intermediate',
        moduleTitle: 'Object-Oriented Java & Core APIs',
        estimatedMinutes: 18,
        xpReward: 75,
        introduction: 'Polymorphism ("many forms") lets a single parent reference point to different subclass objects and automatically execute the right specialized method at runtime.',
        simpleExplanation: 'When you call shape.draw(), a Circle draws a circle and a Square draws a square—even if both are stored inside a Shape[] array.',
        realLifeAnalogy: 'Pressing the universal "Play" button behaves differently depending on whether the object is a MusicTrack, a VideoClip, or a Game.',
        concepts: [
            { term: 'Method Overriding', definition: 'Subclass redefines a parent method with identical signature using @Override.' },
            { term: 'Dynamic Dispatch', definition: 'JVM picks the runtime object’s overridden method, not the reference variable type.' },
            { term: 'Compile-Time vs Runtime', definition: 'Overloading resolves at compile time; overriding resolves at runtime.' }
        ],
        syntaxExplanation: 'Parent ref = new Child(); ref.overriddenMethod();',
        codeExample: {
            title: 'Runtime Polymorphism with @Override',
            code: `class Notification {\n    void send() { System.out.println("Generic alert"); }\n}\nclass EmailNotification extends Notification {\n    @Override void send() { System.out.println("Sending Email..."); }\n}\nclass SmsNotification extends Notification {\n    @Override void send() { System.out.println("Sending SMS..."); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Notification[] queue = { new EmailNotification(), new SmsNotification() };\n        for (Notification n : queue) {\n            n.send();\n        }\n    }\n}`,
            expectedOutput: 'Sending Email...\nSending SMS...',
            explanation: 'Loops over a Notification[] array and invokes each subclass’s overridden send() automatically.'
        },
        lineByLine: [
            { line: 5, code: '@Override void send() { System.out.println("Sending Email..."); }', explanation: 'Overrides parent send() method cleanly.' },
            { line: 13, code: 'Notification[] queue = { new EmailNotification(), new SmsNotification() };', explanation: 'Stores distinct subclasses under one parent array type.' },
            { line: 15, code: 'n.send();', explanation: 'JVM dispatches to EmailNotification or SmsNotification dynamically.' }
        ],
        keywords: pickKeywords('java', ['extends', 'class', 'for', 'void']),
        expectedOutput: 'Sending Email...\nSending SMS...',
        commonMistakes: [
            'Changing method parameters by accident when trying to override (use @Override so javac catches it!).',
            'Trying to override static or final methods.'
        ],
        practicalExercise: {
            title: 'Override speak() on Cat',
            prompt: 'Create Cat extending Animal overriding speak() to print "Meow" and call it through an Animal reference.',
            starterCode: `class Animal { void speak() { System.out.println("..."); } }\n// Add Cat subclass here\npublic class Main {\n    public static void main(String[] args) {\n        Animal pet = new Cat();\n        pet.speak();\n    }\n}`,
            expectedOutput: 'Meow',
            hint: 'class Cat extends Animal { @Override void speak() { System.out.println("Meow"); } }'
        },
        debuggingExercise: {
            title: 'Fix Broken Override Signature',
            prompt: 'Print method in Child accidentally took an unused int parameter, so @Override fails compilation.',
            buggyCode: `class Base {\n    void render() { System.out.println("Base"); }\n}\nclass Card extends Base {\n    @Override\n    void render(int mode) { System.out.println("Card"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Base b = new Card();\n        b.render();\n    }\n}`,
            expectedOutput: 'Card',
            hint: 'Overriding methods must match the exact parameter list of Base.render().',
            bugExplanation: 'Adding int mode created an overload instead of an override, caught by @Override.',
            solutionCode: `class Base {\n    void render() { System.out.println("Base"); }\n}\nclass Card extends Base {\n    @Override\n    void render() { System.out.println("Card"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Base b = new Card();\n        b.render();\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Why should you always annotate overridden methods with @Override?',
                options: [
                    'The compiler verifies you actually matched a parent method signature',
                    'It makes the method run asynchronously',
                    'It turns private methods public',
                    'It is required by the JVM bytecode specification'
                ],
                correctAnswer: 'The compiler verifies you actually matched a parent method signature',
                explanation: '@Override prevents silent typos or wrong parameter lists.'
            }
        ],
        revisionNotes: [
            'Overriding = same signature in child class (runtime polymorphism).',
            'Always use @Override for compiler-checked safety.'
        ]
    },
    {
        slug: 'java-encapsulation',
        title: 'Encapsulation',
        language: 'java',
        difficulty: 'Intermediate',
        moduleSlug: 'java-intermediate',
        moduleTitle: 'Object-Oriented Java & Core APIs',
        estimatedMinutes: 15,
        xpReward: 70,
        introduction: 'Encapsulation protects an object’s internal data by marking fields private and exposing controlled public getters and setters with validation.',
        simpleExplanation: 'Never let external code directly set account.balance = -5000. Hide balance as private and force callers through deposit() or setBalance() where rules can block invalid changes.',
        realLifeAnalogy: 'An ATM machine protects the cash vault inside (private field) and only dispenses money through validated PIN & balance checks (public methods).',
        concepts: [
            { term: 'private Access Modifier', definition: 'Restricts field visibility exclusively to inside the declaring class.' },
            { term: 'Getters & Setters', definition: 'Controlled methods for safely reading and validating updates to private fields.' }
        ],
        syntaxExplanation: 'private int age; public int getAge() { return age; } public void setAge(int age) { if (age >= 0) this.age = age; }',
        codeExample: {
            title: 'Protected Wallet Balance',
            code: `class Wallet {\n    private double balance;\n\n    public double getBalance() { return balance; }\n\n    public void addFunds(double amount) {\n        if (amount > 0) balance += amount;\n        else System.out.println("Invalid amount ignored");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Wallet w = new Wallet();\n        w.addFunds(100);\n        w.addFunds(-50);\n        System.out.println("Balance: " + w.getBalance());\n    }\n}`,
            expectedOutput: 'Invalid amount ignored\nBalance: 100.0',
            explanation: 'Encapsulates balance and rejects negative deposits.'
        },
        lineByLine: [
            { line: 2, code: 'private double balance;', explanation: 'Blocks external classes from tampering with balance directly.' },
            { line: 4, code: 'public double getBalance() { return balance; }', explanation: 'Read-only accessor method.' },
            { line: 6, code: 'public void addFunds(double amount) {', explanation: 'Validates inputs before modifying internal state.' }
        ],
        keywords: pickKeywords('java', ['public', 'class', 'double', 'if', 'return']),
        expectedOutput: 'Invalid amount ignored\nBalance: 100.0',
        commonMistakes: [
            'Leaving fields public and wondering how invalid data entered the object.',
            'Returning mutable internal arrays directly without copying if strict immutability is needed.'
        ],
        practicalExercise: {
            title: 'Validate Age Setter',
            prompt: 'Make setAge reject negative ages and only accept >= 0, then test setAge(-5) and setAge(22).',
            starterCode: `class Person {\n    private int age;\n    public int getAge() { return age; }\n    public void setAge(int a) {\n        // Validate a >= 0\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Person p = new Person();\n        p.setAge(22);\n        p.setAge(-5);\n        System.out.println(p.getAge());\n    }\n}`,
            expectedOutput: '22',
            hint: 'if (a >= 0) this.age = a;'
        },
        debuggingExercise: {
            title: 'Fix Private Access Error',
            prompt: 'Main tries to access private field s.score directly. Use the getter instead.',
            buggyCode: `class ScoreCard {\n    private int score = 95;\n    public int getScore() { return score; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        ScoreCard s = new ScoreCard();\n        System.out.println(s.score);\n    }\n}`,
            expectedOutput: '95',
            hint: 'Replace s.score with s.getScore().',
            bugExplanation: 'private fields cannot be read directly outside their own class.',
            solutionCode: `class ScoreCard {\n    private int score = 95;\n    public int getScore() { return score; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        ScoreCard s = new ScoreCard();\n        System.out.println(s.getScore());\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which access modifier hides a field from all other classes?',
                options: ['private', 'public', 'protected', 'static'],
                correctAnswer: 'private',
                explanation: 'private members are visible only within the declaring class.'
            }
        ],
        revisionNotes: [
            'Encapsulation = private fields + validated public methods.',
            'Prevents corrupt states and lets internal implementation evolve safely.'
        ]
    },
    {
        slug: 'java-abstraction',
        title: 'Abstraction',
        language: 'java',
        difficulty: 'Intermediate',
        moduleSlug: 'java-intermediate',
        moduleTitle: 'Object-Oriented Java & Core APIs',
        estimatedMinutes: 16,
        xpReward: 75,
        introduction: 'Abstraction hides complex implementation details behind simple high-level contracts using abstract classes and abstract methods.',
        simpleExplanation: 'An abstract class defines WHAT subclasses must do (e.g., calculateArea()) without forcing every subclass to share the exact same math formula.',
        realLifeAnalogy: 'Driving a car uses a simple steering wheel and pedal abstraction—you don’t need to know fuel injection physics to turn left.',
        concepts: [
            { term: 'abstract class', definition: 'Cannot be instantiated with new; serves as an incomplete base class.' },
            { term: 'abstract method', definition: 'Declares signature with a semicolon and no body; subclasses must override it.' }
        ],
        syntaxExplanation: 'abstract class Shape { abstract double area(); }',
        codeExample: {
            title: 'Abstract Shape Hierarchy',
            code: `abstract class Shape {\n    abstract double area();\n    void printArea() {\n        System.out.println("Area = " + area());\n    }\n}\n\nclass Rectangle extends Shape {\n    double w, h;\n    Rectangle(double w, double h) { this.w = w; this.h = h; }\n    @Override double area() { return w * h; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape s = new Rectangle(4, 5);\n        s.printArea();\n    }\n}`,
            expectedOutput: 'Area = 20.0',
            explanation: 'Shape defines concrete printArea() relying on abstract area() implemented by Rectangle.'
        },
        lineByLine: [
            { line: 1, code: 'abstract class Shape {', explanation: 'Declares an incomplete blueprint class.' },
            { line: 2, code: 'abstract double area();', explanation: 'Forces subclasses to provide an area formula.' },
            { line: 16, code: 'Shape s = new Rectangle(4, 5);', explanation: 'Instantiates concrete Rectangle stored in Shape reference.' }
        ],
        keywords: pickKeywords('java', ['abstract', 'class', 'extends', 'double', 'return']),
        expectedOutput: 'Area = 20.0',
        commonMistakes: [
            'Trying to call new AbstractClass() directly.',
            'Forgetting to implement every abstract method inside a concrete subclass.'
        ],
        practicalExercise: {
            title: 'Implement Square Subclass',
            prompt: 'Create Square extending Shape with double side = 6 and printArea().',
            starterCode: `abstract class Shape {\n    abstract double area();\n    void printArea() { System.out.println(area()); }\n}\n// Create Square\npublic class Main {\n    public static void main(String[] args) {\n        Shape sq = new Square(6);\n        sq.printArea();\n    }\n}`,
            expectedOutput: '36.0',
            hint: 'class Square extends Shape { double side; Square(double s) { this.side = s; } double area() { return side * side; } }'
        },
        debuggingExercise: {
            title: 'Fix Instantiating Abstract Class',
            prompt: 'Main tries to instantiate abstract class Report directly instead of PdfReport.',
            buggyCode: `abstract class Report {\n    abstract void generate();\n}\nclass PdfReport extends Report {\n    void generate() { System.out.println("PDF Generated"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Report r = new Report();\n        r.generate();\n    }\n}`,
            expectedOutput: 'PDF Generated',
            hint: 'Instantiate new PdfReport() instead of new Report().',
            bugExplanation: 'Abstract classes cannot be directly instantiated with new.',
            solutionCode: `abstract class Report {\n    abstract void generate();\n}\nclass PdfReport extends Report {\n    void generate() { System.out.println("PDF Generated"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Report r = new PdfReport();\n        r.generate();\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Can an abstract class contain regular (non-abstract) concrete methods with bodies?',
                options: ['Yes, it can mix abstract and concrete methods', 'No, all methods must be abstract', 'Only static methods', 'Only constructors'],
                correctAnswer: 'Yes, it can mix abstract and concrete methods',
                explanation: 'Abstract classes often share concrete helper methods alongside abstract contracts.'
            }
        ],
        revisionNotes: [
            'abstract classes cannot be instantiated directly.',
            'Concrete subclasses must implement all inherited abstract methods.'
        ]
    },
    {
        slug: 'java-interfaces',
        title: 'Interfaces',
        language: 'java',
        difficulty: 'Intermediate',
        moduleSlug: 'java-intermediate',
        moduleTitle: 'Object-Oriented Java & Core APIs',
        estimatedMinutes: 17,
        xpReward: 75,
        introduction: 'An interface defines a pure capability contract (like Comparable, Runnable, or Flyable) that any unrelated class can implement—and a class can implement multiple interfaces.',
        simpleExplanation: 'Unlike extends (only one parent class), implements lets a single class wear many hats: a Drone can implement both Flyable and Recordable.',
        realLifeAnalogy: 'USB-C is an interface standard: laptops, phones, and lamps made by different companies all work together if they implement the USB-C contract.',
        concepts: [
            { term: 'implements', definition: 'Class agrees to implement all abstract methods of one or more interfaces.' },
            { term: 'Multiple Interfaces', definition: 'class SmartPhone implements Camera, Gps, Phone { ... }.' },
            { term: 'default Methods', definition: 'Interfaces can optionally provide default method implementations.' }
        ],
        syntaxExplanation: 'interface Payable { void pay(double amount); }',
        codeExample: {
            title: 'Multiple Capability Interfaces',
            code: `interface Playable {\n    void play();\n}\ninterface Saveable {\n    void save();\n}\n\nclass AudioLesson implements Playable, Saveable {\n    public void play() { System.out.println("Playing lesson audio..."); }\n    public void save() { System.out.println("Saved offline!"); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        AudioLesson lesson = new AudioLesson();\n        lesson.play();\n        lesson.save();\n    }\n}`,
            expectedOutput: 'Playing lesson audio...\nSaved offline!',
            explanation: 'AudioLesson implements two separate contracts cleanly.'
        },
        lineByLine: [
            { line: 1, code: 'interface Playable {', explanation: 'Declares Playable capability contract.' },
            { line: 8, code: 'class AudioLesson implements Playable, Saveable {', explanation: 'Implements multiple comma-separated interfaces.' },
            { line: 9, code: 'public void play() { System.out.println("Playing lesson audio..."); }', explanation: 'Interface methods must be implemented as public.' }
        ],
        keywords: pickKeywords('java', ['interface', 'implements', 'public', 'void', 'class']),
        expectedOutput: 'Playing lesson audio...\nSaved offline!',
        commonMistakes: [
            'Forgetting public when implementing an interface method (interface methods are implicitly public!).',
            'Using extends instead of implements on a class.'
        ],
        practicalExercise: {
            title: 'Implement Printable',
            prompt: 'Make Invoice implement Printable so printDoc() prints "Invoice #101".',
            starterCode: `interface Printable { void printDoc(); }\n// Implement Invoice here\npublic class Main {\n    public static void main(String[] args) {\n        Printable doc = new Invoice();\n        doc.printDoc();\n    }\n}`,
            expectedOutput: 'Invoice #101',
            hint: 'class Invoice implements Printable { public void printDoc() { System.out.println("Invoice #101"); } }'
        },
        debuggingExercise: {
            title: 'Fix Reduced Visibility Error',
            prompt: 'Implementing interface method without public lowers visibility from public to package-private, causing a compile error.',
            buggyCode: `interface Logger { void log(String msg); }\nclass ConsoleLogger implements Logger {\n    void log(String msg) { System.out.println(msg); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Logger l = new ConsoleLogger();\n        l.log("Ready");\n    }\n}`,
            expectedOutput: 'Ready',
            hint: 'Add public before void log(String msg).',
            bugExplanation: 'Interface methods are implicitly public, so implementing classes cannot give them narrower visibility.',
            solutionCode: `interface Logger { void log(String msg); }\nclass ConsoleLogger implements Logger {\n    public void log(String msg) { System.out.println(msg); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Logger l = new ConsoleLogger();\n        l.log("Ready");\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'How many interfaces can a single Java class implement?',
                options: ['Unlimited (multiple comma-separated)', 'Only one', 'Maximum two', 'Zero'],
                correctAnswer: 'Unlimited (multiple comma-separated)',
                explanation: 'A class can extend one superclass and implement any number of interfaces.'
            }
        ],
        revisionNotes: [
            'Interfaces define pure capability contracts.',
            'Implementing methods in a class must always be public.'
        ]
    },
    {
        slug: 'java-exception-handling',
        title: 'Exception Handling',
        language: 'java',
        difficulty: 'Intermediate',
        moduleSlug: 'java-intermediate',
        moduleTitle: 'Object-Oriented Java & Core APIs',
        estimatedMinutes: 18,
        xpReward: 75,
        introduction: 'Exceptions signal unexpected runtime errors like dividing by zero, invalid number parsing, or missing files. Handling them with try-catch-finally keeps programs resilient instead of crashing.',
        simpleExplanation: 'Wrap risky code in try { ... }. If an exception happens, Java jumps immediately to the matching catch block. The optional finally block always runs afterward for cleanup.',
        realLifeAnalogy: 'A safety net under a trapeze artist: if a slip happens (exception), the net (catch) catches it gracefully instead of ending the show.',
        concepts: [
            { term: 'Checked vs Unchecked', definition: 'Checked exceptions (IOException) must be caught or declared; unchecked (NullPointerException, ArithmeticException) happen at runtime.' },
            { term: 'try / catch / finally', definition: 'Structured blocks to attempt, handle, and always clean up.' },
            { term: 'throw & throws', definition: 'throw triggers an exception; throws warns callers a method may raise one.' }
        ],
        syntaxExplanation: 'try { ... } catch (ArithmeticException e) { ... } finally { ... }',
        codeExample: {
            title: 'Safe Division & Number Parsing',
            code: `public class Main {\n    public static void main(String[] args) {\n        try {\n            int result = 10 / 0;\n            System.out.println(result);\n        } catch (ArithmeticException e) {\n            System.out.println("Caught math error: " + e.getMessage());\n        } finally {\n            System.out.println("Cleanup complete.");\n        }\n    }\n}`,
            expectedOutput: 'Caught math error: / by zero\nCleanup complete.',
            explanation: 'Catches divide-by-zero cleanly and runs finally cleanup.'
        },
        lineByLine: [
            { line: 3, code: 'try {', explanation: 'Starts guarded execution block.' },
            { line: 4, code: 'int result = 10 / 0;', explanation: 'Throws ArithmeticException at runtime.' },
            { line: 6, code: '} catch (ArithmeticException e) {', explanation: 'Catches the exact error and prevents a crash.' },
            { line: 8, code: '} finally {', explanation: 'Executes whether an exception occurred or not.' }
        ],
        keywords: pickKeywords('java', ['try', 'catch', 'int']),
        expectedOutput: 'Caught math error: / by zero\nCleanup complete.',
        commonMistakes: [
            'Swallowing exceptions with an empty catch block (silent bugs!).',
            'Catching broad Exception before a more specific exception subclass (unreachable catch block).'
        ],
        practicalExercise: {
            title: 'Handle Bad Integer Input',
            prompt: 'Parse "abc" with Integer.parseInt("abc") inside try-catch (NumberFormatException) and print "Invalid number".',
            starterCode: `public class Main {\n    public static void main(String[] args) {\n        String input = "abc";\n        // Wrap Integer.parseInt(input) in try-catch\n    }\n}`,
            expectedOutput: 'Invalid number',
            hint: 'try { Integer.parseInt(input); } catch (NumberFormatException e) { System.out.println("Invalid number"); }'
        },
        debuggingExercise: {
            title: 'Fix Catch Block Order',
            prompt: 'Catching Exception before ArithmeticException causes a compile error because the second catch is unreachable.',
            buggyCode: `public class Main {\n    public static void main(String[] args) {\n        try {\n            int x = 5 / 0;\n        } catch (Exception e) {\n            System.out.println("General");\n        } catch (ArithmeticException e) {\n            System.out.println("Divide by zero");\n        }\n    }\n}`,
            expectedOutput: 'Divide by zero',
            hint: 'Place the specific ArithmeticException catch block before the general Exception block.',
            bugExplanation: 'More specific exception subclasses must come before parent Exception catches.',
            solutionCode: `public class Main {\n    public static void main(String[] args) {\n        try {\n            int x = 5 / 0;\n        } catch (ArithmeticException e) {\n            System.out.println("Divide by zero");\n        } catch (Exception e) {\n            System.out.println("General");\n        }\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which block executes regardless of whether an exception was thrown or caught?',
                options: ['finally', 'catch', 'throw', 'else'],
                correctAnswer: 'finally',
                explanation: 'finally always executes after try/catch finishes.'
            }
        ],
        revisionNotes: [
            'Always order catch blocks from most specific subclass to general Exception.',
            'Use try-with-resources for AutoCloseable resources like files and scanners.'
        ]
    },
    {
        slug: 'java-collections-framework',
        title: 'Collections Framework',
        language: 'java',
        difficulty: 'Intermediate',
        moduleSlug: 'java-intermediate',
        moduleTitle: 'Object-Oriented Java & Core APIs',
        estimatedMinutes: 20,
        xpReward: 80,
        introduction: 'Unlike fixed-size arrays, Java’s Collections Framework provides dynamic data structures like ArrayList, HashSet, and HashMap to grow, deduplicate, and look up data effortlessly.',
        simpleExplanation: 'Use ArrayList for ordered lists that grow dynamically, HashSet for unique elements without duplicates, and HashMap for instant key-to-value lookup.',
        realLifeAnalogy: 'ArrayList is an expandable shopping list; HashSet is a guest list that rejects duplicate names; HashMap is a dictionary mapping each word directly to its meaning.',
        concepts: [
            { term: 'ArrayList<T>', definition: 'Resizable ordered list supporting .add(), .get(i), .remove(), .size().' },
            { term: 'HashSet<T>', definition: 'Fast unordered collection automatically rejecting duplicate items.' },
            { term: 'HashMap<K, V>', definition: 'Stores key-value pairs for O(1) average lookup by key.' }
        ],
        syntaxExplanation: 'import java.util.*; List<String> items = new ArrayList<>(); Map<String, Integer> scores = new HashMap<>();',
        codeExample: {
            title: 'ArrayList, HashSet & HashMap Together',
            code: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> langs = new ArrayList<>(Arrays.asList("Java", "Python", "C", "Java"));\n        Set<String> unique = new LinkedHashSet<>(langs);\n        Map<String, Integer> xpMap = new HashMap<>();\n        xpMap.put("Java", 500);\n        xpMap.put("Python", 650);\n\n        System.out.println("Unique count: " + unique.size());\n        System.out.println("Python XP: " + xpMap.get("Python"));\n    }\n}`,
            expectedOutput: 'Unique count: 3\nPython XP: 650',
            explanation: 'Deduplicates a list via LinkedHashSet and queries values in a HashMap.'
        },
        lineByLine: [
            { line: 5, code: 'List<String> langs = new ArrayList<>(Arrays.asList("Java", "Python", "C", "Java"));', explanation: 'Creates a dynamic list containing 4 items with a duplicate.' },
            { line: 6, code: 'Set<String> unique = new LinkedHashSet<>(langs);', explanation: 'Eliminates duplicates while preserving insertion order.' },
            { line: 8, code: 'xpMap.put("Java", 500);', explanation: 'Stores key "Java" mapped to integer value 500.' }
        ],
        keywords: pickKeywords('java', ['import', 'new', 'public', 'class']),
        expectedOutput: 'Unique count: 3\nPython XP: 650',
        commonMistakes: [
            'Using primitive int inside generics like ArrayList<int> instead of wrapper ArrayList<Integer>.',
            'Modifying a collection inside a standard for-each loop (causes ConcurrentModificationException).'
        ],
        practicalExercise: {
            title: 'Count Word Frequencies',
            prompt: 'Store scores in a HashMap<String, Integer> for "Alice"->90 and "Bob"->85, then print Bob’s score.',
            starterCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        // Create HashMap and print Bob's score\n    }\n}`,
            expectedOutput: '85',
            hint: 'Map<String, Integer> m = new HashMap<>(); m.put("Bob", 85); System.out.println(m.get("Bob"));'
        },
        debuggingExercise: {
            title: 'Fix Primitive Generic Type Error',
            prompt: 'Java generics require wrapper classes like Integer instead of primitive int.',
            buggyCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<int> nums = new ArrayList<>();\n        nums.add(10);\n        nums.add(20);\n        System.out.println(nums.size());\n    }\n}`,
            expectedOutput: '2',
            hint: 'Replace int inside <> with Integer.',
            bugExplanation: 'Java generics only accept reference types (Integer, Double, String), not primitive types.',
            solutionCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Integer> nums = new ArrayList<>();\n        nums.add(10);\n        nums.add(20);\n        System.out.println(nums.size());\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which collection guarantees no duplicate elements?',
                options: ['HashSet', 'ArrayList', 'LinkedList', 'Vector'],
                correctAnswer: 'HashSet',
                explanation: 'Set implementations reject duplicates.'
            }
        ],
        revisionNotes: [
            'List = ordered & allows duplicates; Set = unique items; Map = key-value pairs.',
            'Use wrapper classes (Integer, Double, Boolean) inside generics.'
        ]
    },
    {
        slug: 'java-file-handling',
        title: 'File Handling',
        language: 'java',
        difficulty: 'Intermediate',
        moduleSlug: 'java-intermediate',
        moduleTitle: 'Object-Oriented Java & Core APIs',
        estimatedMinutes: 18,
        xpReward: 75,
        introduction: 'File handling allows Java programs to save data persistently to disk and read files back using java.nio.file.Files or BufferedReader/FileWriter.',
        simpleExplanation: 'Variables vanish when your program stops. Writing to a file stores data permanently; try-with-resources ensures files automatically close even if an error happens.',
        realLifeAnalogy: 'RAM variables are like writing on a whiteboard (erased when powered off); Files are like writing into a notebook you can reopen tomorrow.',
        concepts: [
            { term: 'try-with-resources', definition: 'try (FileWriter fw = ...) automatically closes streams when leaving the block.' },
            { term: 'NIO Files API', definition: 'Modern Files.writeString() and Files.readString() for concise file I/O.' },
            { term: 'Buffered Streams', definition: 'Reads or writes chunks efficiently instead of 1 byte at a time.' }
        ],
        syntaxExplanation: 'Files.writeString(Path.of("note.txt"), "data"); String content = Files.readString(Path.of("note.txt"));',
        codeExample: {
            title: 'Write & Read File with NIO + Try-With-Resources',
            code: `import java.nio.file.*;\nimport java.io.IOException;\n\npublic class Main {\n    public static void main(String[] args) {\n        Path file = Path.of("lesson_log.txt");\n        try {\n            Files.writeString(file, "CodeMaster File I/O\\nLine 2 Ready");\n            String content = Files.readString(file);\n            System.out.println(content);\n            Files.deleteIfExists(file);\n        } catch (IOException e) {\n            System.out.println("IO Error: " + e.getMessage());\n        }\n    }\n}`,
            expectedOutput: 'CodeMaster File I/O\nLine 2 Ready',
            explanation: 'Safely writes a file in the sandbox directory, reads it back, and cleans up.'
        },
        lineByLine: [
            { line: 6, code: 'Path file = Path.of("lesson_log.txt");', explanation: 'Creates a platform-independent Path object.' },
            { line: 8, code: 'Files.writeString(file, "CodeMaster File I/O\\nLine 2 Ready");', explanation: 'Writes UTF-8 text and closes file automatically.' },
            { line: 9, code: 'String content = Files.readString(file);', explanation: 'Reads the full file back into a String.' }
        ],
        keywords: pickKeywords('java', ['import', 'try', 'catch', 'public']),
        expectedOutput: 'CodeMaster File I/O\nLine 2 Ready',
        commonMistakes: [
            'Forgetting to close FileWriter/BufferedReader, causing locked files or empty flushed buffers.',
            'Not handling checked IOException.'
        ],
        practicalExercise: {
            title: 'Write and Read a Score Log',
            prompt: 'Write "Score: 100" to "score.txt", read it back with Files.readString, and print it.',
            starterCode: `import java.nio.file.*;\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path p = Path.of("score.txt");\n        // Write, read, print, delete\n    }\n}`,
            expectedOutput: 'Score: 100',
            hint: 'Files.writeString(p, "Score: 100"); System.out.println(Files.readString(p)); Files.deleteIfExists(p);'
        },
        debuggingExercise: {
            title: 'Fix Unclosed BufferedWriter / Missing Exception Handling',
            prompt: 'Files.writeString throws checked IOException, which must be caught or declared.',
            buggyCode: `import java.nio.file.*;\npublic class Main {\n    public static void main(String[] args) {\n        Path p = Path.of("temp.txt");\n        Files.writeString(p, "Hello");\n        System.out.println(Files.readString(p));\n        Files.deleteIfExists(p);\n    }\n}`,
            expectedOutput: 'Hello',
            hint: 'Wrap file operations in try-catch (Exception e) or add throws Exception to main.',
            bugExplanation: 'IOException is a checked exception in Java; the compiler enforces handling or declaring it.',
            solutionCode: `import java.nio.file.*;\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path p = Path.of("temp.txt");\n        Files.writeString(p, "Hello");\n        System.out.println(Files.readString(p));\n        Files.deleteIfExists(p);\n    }\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What advantage does try-with-resources provide when reading or writing files?',
                options: [
                    'Automatically closes the stream even if an exception occurs',
                    'Encrypts the file automatically',
                    'Doubles CPU clock speed',
                    'Converts binary files into JSON'
                ],
                correctAnswer: 'Automatically closes the stream even if an exception occurs',
                explanation: 'Any AutoCloseable resource declared in try(...) is closed cleanly on exit.'
            }
        ],
        revisionNotes: [
            'Prefer java.nio.file.Files and Path.of() in modern Java.',
            'Always use try-with-resources for streams so handles never leak.'
        ]
    }
];
