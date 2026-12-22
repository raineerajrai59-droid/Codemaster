export const challengesSeeds = [
    {
        slug: 'two-sum-indices',
        title: 'Two Sum Pair',
        difficulty: 'Easy',
        category: 'Arrays',
        description: 'Given an integer N, N space-separated integers, and a target integer T, find two distinct indices i < j such that nums[i] + nums[j] == T. Print "i j" (0-indexed). Exactly one valid pair is guaranteed.',
        constraints: ['2 <= N <= 1000', '-10^6 <= nums[i] <= 10^6', 'Exactly one solution exists'],
        examples: [
            { input: '4\n2 7 11 15\n9', output: '0 1', explanation: 'nums[0] + nums[1] = 2 + 7 = 9.' },
            { input: '3\n3 2 4\n6', output: '1 2', explanation: 'nums[1] + nums[2] = 2 + 4 = 6.' }
        ],
        starterCode: {
            java: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        // Find indices i < j where nums[i] + nums[j] == target\n        \n    }\n}`,
            python: `n = int(input())\nnums = list(map(int, input().split()))\ntarget = int(input())\n\n# Print "i j" for the pair summing to target\n`,
            c: `#include <stdio.h>\n\nint main(void) {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    int nums[1005];\n    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);\n    int target;\n    scanf("%d", &target);\n    // Print "%d %d\\n", i, j\n    return 0;\n}`
        },
        xpReward: 70,
        testCases: [
            { inputData: '4\n2 7 11 15\n9', expectedOutput: '0 1', isHidden: false, explanation: '2 + 7 = 9' },
            { inputData: '3\n3 2 4\n6', expectedOutput: '1 2', isHidden: false, explanation: '2 + 4 = 6' },
            { inputData: '5\n1 5 8 12 3\n15', expectedOutput: '3 4', isHidden: true, explanation: '12 + 3 = 15 at indices 3 and 4' }
        ]
    },
    {
        slug: 'valid-palindrome-text',
        title: 'Palindrome Word Validator',
        difficulty: 'Easy',
        category: 'Strings',
        description: 'Given a string S on one line, ignore case and non-alphanumeric characters. Print "YES" if S is a palindrome, otherwise print "NO".',
        constraints: ['1 <= length(S) <= 1000', 'Printable ASCII characters'],
        examples: [
            { input: 'RaceCar', output: 'YES', explanation: '"racecar" reads the same forward and backward.' },
            { input: 'CodeMaster', output: 'NO', explanation: '"codemaster" != "retsamedoc".' }
        ],
        starterCode: {
            java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine();\n        // Print YES or NO\n    }\n}`,
            python: `s = input().strip()\n# Print YES or NO\n`,
            c: `#include <stdio.h>\n#include <ctype.h>\n#include <string.h>\nint main(void) {\n    char s[1005];\n    if (!fgets(s, sizeof(s), stdin)) return 0;\n    // Print YES or NO\n    return 0;\n}`
        },
        xpReward: 70,
        testCases: [
            { inputData: 'RaceCar', expectedOutput: 'YES', isHidden: false, explanation: 'Case-insensitive palindrome' },
            { inputData: 'CodeMaster', expectedOutput: 'NO', isHidden: false, explanation: 'Not a palindrome' },
            { inputData: 'A man, a plan, a canal: Panama', expectedOutput: 'YES', isHidden: true, explanation: 'Punctuation and spaces ignored' }
        ]
    },
    {
        slug: 'fizzbuzz-sequence',
        title: 'FizzBuzz Generator',
        difficulty: 'Easy',
        category: 'Loops',
        description: 'Given integer N, print numbers from 1 to N (one per line). For multiples of 3 print "Fizz", for multiples of 5 print "Buzz", and for multiples of both 3 and 5 print "FizzBuzz".',
        constraints: ['1 <= N <= 100'],
        examples: [{ input: '5', output: '1\n2\nFizz\n4\nBuzz', explanation: '3 -> Fizz, 5 -> Buzz.' }],
        starterCode: {
            java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Loop 1..n\n    }\n}`,
            python: `n = int(input())\n# Loop 1..n\n`,
            c: `#include <stdio.h>\nint main(void) {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    // Loop 1..n\n    return 0;\n}`
        },
        xpReward: 60,
        testCases: [
            { inputData: '5', expectedOutput: '1\n2\nFizz\n4\nBuzz', isHidden: false, explanation: 'Up to 5' },
            { inputData: '15', expectedOutput: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz', isHidden: true, explanation: 'Includes 15 -> FizzBuzz' }
        ]
    },
    {
        slug: 'prime-range-counter',
        title: 'Count Primes in Range',
        difficulty: 'Easy',
        category: 'Functions',
        description: 'Write a helper function isPrime(k) and count how many prime numbers exist between L and R inclusive. Input: two integers L and R.',
        constraints: ['1 <= L <= R <= 10000'],
        examples: [{ input: '1 10', output: '4', explanation: 'Primes in [1, 10] are 2, 3, 5, 7.' }],
        starterCode: {
            java: `import java.util.*;\npublic class Main {\n    static boolean isPrime(int k) {\n        if (k < 2) return false;\n        for (int i = 2; i * i <= k; i++) if (k % i == 0) return false;\n        return true;\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int l = sc.nextInt(), r = sc.nextInt();\n        // Count primes in [l, r]\n    }\n}`,
            python: `def is_prime(k):\n    if k < 2:\n        return False\n    for i in range(2, int(k ** 0.5) + 1):\n        if k % i == 0:\n            return False\n    return True\n\nl, r = map(int, input().split())\n# Count primes in [l, r]\n`,
            c: `#include <stdio.h>\nint is_prime(int k) {\n    if (k < 2) return 0;\n    for (int i = 2; i * i <= k; i++) if (k % i == 0) return 0;\n    return 1;\n}\nint main(void) {\n    int l, r;\n    if (scanf("%d %d", &l, &r) != 2) return 0;\n    // Count primes\n    return 0;\n}`
        },
        xpReward: 75,
        testCases: [
            { inputData: '1 10', expectedOutput: '4', isHidden: false, explanation: '2, 3, 5, 7' },
            { inputData: '10 30', expectedOutput: '6', isHidden: true, explanation: '11, 13, 17, 19, 23, 29' }
        ]
    },
    {
        slug: 'recursive-power-modulo',
        title: 'Recursive Staircase Ways',
        difficulty: 'Easy',
        category: 'Recursion',
        description: 'You are climbing a staircase with N steps. Each time you can climb 1 or 2 steps. Using recursion (or memoized recursion), print how many distinct ways you can reach the top.',
        constraints: ['1 <= N <= 30'],
        examples: [{ input: '4', output: '5', explanation: '1+1+1+1, 1+1+2, 1+2+1, 2+1+1, 2+2.' }],
        starterCode: {
            java: `import java.util.*;\npublic class Main {\n    static int ways(int n) {\n        // Base cases and recursive return\n        return 0;\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(ways(sc.nextInt()));\n    }\n}`,
            python: `def ways(n):\n    # Implement staircase ways\n    pass\n\nprint(ways(int(input())))`,
            c: `#include <stdio.h>\nint ways(int n) {\n    // Implement ways\n    return 0;\n}\nint main(void) {\n    int n;\n    if (scanf("%d", &n) == 1) printf("%d\\n", ways(n));\n    return 0;\n}`
        },
        xpReward: 80,
        testCases: [
            { inputData: '4', expectedOutput: '5', isHidden: false, explanation: '5 distinct ways for 4 steps' },
            { inputData: '6', expectedOutput: '13', isHidden: true, explanation: '13 distinct ways for 6 steps' }
        ]
    },
    {
        slug: 'binary-search-target',
        title: 'Binary Search Index',
        difficulty: 'Easy',
        category: 'Searching',
        description: 'Given N, a sorted array of N distinct integers, and target X, return the 0-based index of X using O(log N) binary search, or -1 if X is not found.',
        constraints: ['1 <= N <= 10000', 'Array is strictly increasing'],
        examples: [{ input: '5\n10 20 30 40 50\n30', output: '2', explanation: '30 is at index 2.' }],
        starterCode: {
            java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        int target = sc.nextInt();\n        // Print index or -1\n    }\n}`,
            python: `n = int(input())\na = list(map(int, input().split()))\ntarget = int(input())\n# Binary search\n`,
            c: `#include <stdio.h>\nint main(void) {\n    int n, target;\n    if (scanf("%d", &n) != 1) return 0;\n    int a[10005];\n    for (int i = 0; i < n; i++) scanf("%d", &a[i]);\n    scanf("%d", &target);\n    // Print index or -1\n    return 0;\n}`
        },
        xpReward: 75,
        testCases: [
            { inputData: '5\n10 20 30 40 50\n30', expectedOutput: '2', isHidden: false, explanation: 'Found at 2' },
            { inputData: '4\n2 4 6 8\n5', expectedOutput: '-1', isHidden: true, explanation: 'Not found' }
        ]
    },
    {
        slug: 'merge-sort-intervals-kth',
        title: 'Kth Largest After Sorting',
        difficulty: 'Medium',
        category: 'Sorting',
        description: 'Given N, an unsorted array of N integers, and K (1 <= K <= N), sort the array and print the Kth largest element.',
        constraints: ['1 <= K <= N <= 5000'],
        examples: [{ input: '5\n3 2 1 5 6\n2', output: '5', explanation: 'Sorted desc: [6, 5, 3, 2, 1]; 2nd largest is 5.' }],
        starterCode: {
            java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        int k = sc.nextInt();\n        // Sort and print kth largest\n    }\n}`,
            python: `n = int(input())\na = list(map(int, input().split()))\nk = int(input())\n# Sort and print kth largest\n`,
            c: `#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int n, k, a[5005];\n    if (scanf("%d", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf("%d", &a[i]);\n    scanf("%d", &k);\n    // Sort and print kth largest\n    return 0;\n}`
        },
        xpReward: 95,
        testCases: [
            { inputData: '5\n3 2 1 5 6\n2', expectedOutput: '5', isHidden: false, explanation: '2nd largest is 5' },
            { inputData: '6\n3 2 3 1 2 4\n4', expectedOutput: '2', isHidden: true, explanation: '4th largest in [4, 3, 3, 2, 2, 1] is 2' }
        ]
    },
    {
        slug: 'oop-bank-ledger-simulation',
        title: 'OOP Account Ledger Simulator',
        difficulty: 'Medium',
        category: 'OOP',
        description: 'Design a clean Account entity (class/struct) initialized with balance 0. Read Q operations ("DEP X" or "WDR X" where WDR only deducts if balance >= X). Print the final balance.',
        constraints: ['1 <= Q <= 100', 'X >= 0'],
        examples: [{ input: '3\nDEP 100\nWDR 40\nWDR 90', output: '60', explanation: '100 - 40 = 60; WDR 90 rejected.' }],
        starterCode: {
            java: `import java.util.*;\nclass Account {\n    private int balance = 0;\n    void deposit(int x) { balance += x; }\n    void withdraw(int x) { if (balance >= x) balance -= x; }\n    int getBalance() { return balance; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int q = sc.nextInt();\n        Account acc = new Account();\n        // Process Q commands and print acc.getBalance()\n    }\n}`,
            python: `class Account:\n    def __init__(self):\n        self.balance = 0\n    def deposit(self, x):\n        self.balance += x\n    def withdraw(self, x):\n        if self.balance >= x:\n            self.balance -= x\n\nq = int(input())\nacc = Account()\n# Process Q commands and print acc.balance\n`,
            c: `#include <stdio.h>\n#include <string.h>\ntypedef struct { int balance; } Account;\nint main(void) {\n    int q;\n    if (scanf("%d", &q) != 1) return 0;\n    Account acc = {0};\n    // Read op and x, print acc.balance\n    return 0;\n}`
        },
        xpReward: 95,
        testCases: [
            { inputData: '3\nDEP 100\nWDR 40\nWDR 90', expectedOutput: '60', isHidden: false, explanation: 'Rejects overdraft' },
            { inputData: '4\nDEP 50\nDEP 75\nWDR 25\nWDR 100', expectedOutput: '0', isHidden: true, explanation: 'Exact withdrawal to 0' }
        ]
    },
    {
        slug: 'reverse-linked-list-values',
        title: 'Reverse a Singly Linked List',
        difficulty: 'Medium',
        category: 'Linked Lists',
        description: 'Given N and N node values in order, construct a linked list, reverse the linked list in-place (or node pointers), and print the reversed space-separated values.',
        constraints: ['1 <= N <= 1000'],
        examples: [{ input: '4\n1 2 3 4', output: '4 3 2 1', explanation: 'Reversed list is 4 -> 3 -> 2 -> 1.' }],
        starterCode: {
            java: `import java.util.*;\npublic class Main {\n    static class Node { int val; Node next; Node(int v){ val = v; } }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Build, reverse, and print space-separated values\n    }\n}`,
            python: `class Node:\n    def __init__(self, val, nxt=None):\n        self.val = val\n        self.next = nxt\n\nn = int(input())\nvals = list(map(int, input().split()))\n# Build, reverse linked list, and print space-separated\n`,
            c: `#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node { int val; struct Node *next; } Node;\nint main(void) {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    // Build, reverse, print, and free nodes\n    return 0;\n}`
        },
        xpReward: 100,
        testCases: [
            { inputData: '4\n1 2 3 4', expectedOutput: '4 3 2 1', isHidden: false, explanation: 'Standard reversal' },
            { inputData: '1\n99', expectedOutput: '99', isHidden: true, explanation: 'Single node' }
        ]
    },
    {
        slug: 'balanced-brackets-stack',
        title: 'Balanced Parentheses Validator',
        difficulty: 'Medium',
        category: 'Stacks',
        description: 'Given a string containing (), {}, and [], use a Stack to determine whether all brackets are validly opened and closed in matching order. Print "VALID" or "INVALID".',
        constraints: ['1 <= length <= 1000'],
        examples: [
            { input: '{[()]}', output: 'VALID', explanation: 'All nested brackets match properly.' },
            { input: '([)]', output: 'INVALID', explanation: 'Crossed nesting order.' }
        ],
        starterCode: {
            java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine().trim();\n        // Use Deque/Stack to check validity and print VALID or INVALID\n    }\n}`,
            python: `s = input().strip()\n# Use list stack to print VALID or INVALID\n`,
            c: `#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[1005];\n    if (scanf("%1000s", s) != 1) return 0;\n    // Stack validation\n    return 0;\n}`
        },
        xpReward: 100,
        testCases: [
            { inputData: '{[()]}', expectedOutput: 'VALID', isHidden: false, explanation: 'Nested balanced' },
            { inputData: '([)]', expectedOutput: 'INVALID', isHidden: false, explanation: 'Mismatched order' },
            { inputData: '((()', expectedOutput: 'INVALID', isHidden: true, explanation: 'Unclosed brackets left on stack' }
        ]
    },
    {
        slug: 'circular-queue-simulation',
        title: 'Task Queue Processor',
        difficulty: 'Medium',
        category: 'Queues',
        description: 'Simulate a FIFO queue with N commands: "ENQ x" adds integer x, "DEQ" removes and prints the front element (or "EMPTY" if empty).',
        constraints: ['1 <= N <= 500'],
        examples: [{ input: '4\nENQ 10\nENQ 20\nDEQ\nDEQ', output: '10\n20', explanation: 'FIFO outputs 10 then 20.' }],
        starterCode: {
            java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        Queue<Integer> q = new ArrayDeque<>();\n        // Process commands\n    }\n}`,
            python: `from collections import deque\nq = deque()\nn = int(input())\n# Process commands\n`,
            c: `#include <stdio.h>\n#include <string.h>\nint main(void) {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    // Implement FIFO queue\n    return 0;\n}`
        },
        xpReward: 95,
        testCases: [
            { inputData: '4\nENQ 10\nENQ 20\nDEQ\nDEQ', expectedOutput: '10\n20', isHidden: false, explanation: 'Basic FIFO' },
            { inputData: '3\nDEQ\nENQ 5\nDEQ', expectedOutput: 'EMPTY\n5', isHidden: true, explanation: 'Handles empty dequeue' }
        ]
    },
    {
        slug: 'bst-inorder-sum-trees',
        title: 'BST Range Sum & Inorder',
        difficulty: 'Hard',
        category: 'Trees',
        description: 'Insert N integers sequentially into a Binary Search Tree, then print its Inorder traversal (sorted space-separated integers) on line 1 and the sum of nodes in [L, R] on line 2.',
        constraints: ['1 <= N <= 500', 'All inserted values are distinct'],
        examples: [{ input: '5\n10 5 15 3 7\n7 15', output: '3 5 7 10 15\n32', explanation: '7 + 10 + 15 = 32.' }],
        starterCode: {
            java: `import java.util.*;\npublic class Main {\n    static class Node { int v; Node l, r; Node(int v){ this.v=v; } }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Insert N nodes, read L R, print inorder and range sum\n    }\n}`,
            python: `class Node:\n    def __init__(self, v):\n        self.v = v\n        self.l = None\n        self.r = None\n\nn = int(input())\nvals = list(map(int, input().split()))\nl, r = map(int, input().split())\n# Insert into BST, print inorder and sum in [l, r]\n`,
            c: `#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node { int v; struct Node *l, *r; } Node;\nint main(void) {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    // Insert into BST, read L R, print inorder and range sum\n    return 0;\n}`
        },
        xpReward: 130,
        testCases: [
            { inputData: '5\n10 5 15 3 7\n7 15', expectedOutput: '3 5 7 10 15\n32', isHidden: false, explanation: 'Inorder + sum [7, 15]' },
            { inputData: '4\n8 4 12 2\n1 8', expectedOutput: '2 4 8 12\n14', isHidden: true, explanation: 'Sum 2+4+8=14' }
        ]
    },
    {
        slug: 'coin-change-min-dp',
        title: 'Minimum Coins (Dynamic Programming)',
        difficulty: 'Hard',
        category: 'Dynamic Programming',
        description: 'Given N coin denominations and target amount A, compute the minimum number of coins required to make exact amount A using Dynamic Programming (or print -1 if impossible).',
        constraints: ['1 <= N <= 20', '0 <= A <= 5000'],
        examples: [
            { input: '3\n1 2 5\n11', output: '3', explanation: '11 = 5 + 5 + 1 (3 coins).' },
            { input: '1\n2\n3', output: '-1', explanation: 'Cannot form 3 using only coin 2.' }
        ],
        starterCode: {
            java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] coins = new int[n];\n        for (int i = 0; i < n; i++) coins[i] = sc.nextInt();\n        int amount = sc.nextInt();\n        // Bottom-up DP\n    }\n}`,
            python: `n = int(input())\ncoins = list(map(int, input().split()))\namount = int(input())\n# Compute min coins or -1\n`,
            c: `#include <stdio.h>\nint main(void) {\n    int n, coins[25], amount;\n    if (scanf("%d", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf("%d", &coins[i]);\n    scanf("%d", &amount);\n    // Bottom-up DP\n    return 0;\n}`
        },
        xpReward: 150,
        testCases: [
            { inputData: '3\n1 2 5\n11', expectedOutput: '3', isHidden: false, explanation: '5 + 5 + 1' },
            { inputData: '1\n2\n3', expectedOutput: '-1', isHidden: false, explanation: 'Impossible' },
            { inputData: '4\n1 3 4 5\n7', expectedOutput: '2', isHidden: true, explanation: '3 + 4 = 7 (better than greedy 5+1+1)' }
        ]
    }
];
