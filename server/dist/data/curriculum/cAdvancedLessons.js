import { pickKeywords } from './helpers.js';
export const cAdvancedLessons = [
    {
        slug: 'c-function-pointers',
        title: 'Function Pointers',
        language: 'c',
        difficulty: 'Advanced',
        moduleSlug: 'c-advanced',
        moduleTitle: 'Systems C & Data Structures',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'In C, functions live in memory too! Function pointers let you store a function’s address in a variable, pass callbacks to qsort(), and build fast dispatch tables.',
        simpleExplanation: 'int (*op)(int, int) declares a pointer named op that can point to ANY function taking two ints and returning an int—just like Strategy callbacks in OOP!',
        realLifeAnalogy: 'A universal remote button programmed to trigger different appliances depending on which device function address you assign to it.',
        concepts: [
            { term: 'Declaration Syntax', definition: 'return_type (*ptr_name)(param_types); parentheses around *ptr_name are mandatory!' },
            { term: 'Callbacks (qsort)', definition: 'Standard library qsort() takes a comparator function pointer.' }
        ],
        syntaxExplanation: 'int (*calc)(int, int) = add;\nint res = calc(4, 5);',
        codeExample: {
            title: 'Callback Dispatch & qsort Comparator',
            code: `#include <stdio.h>\n#include <stdlib.h>\n\nint add(int a, int b) { return a + b; }\nint mul(int a, int b) { return a * b; }\n\nint cmp_asc(const void *a, const void *b) {\n    return (*(const int*)a - *(const int*)b);\n}\n\nint main(void) {\n    int (*op)(int, int) = mul;\n    printf("Callback 6*7 = %d\\n", op(6, 7));\n\n    int arr[] = {30, 10, 20};\n    qsort(arr, 3, sizeof(int), cmp_asc);\n    printf("Sorted: %d %d %d\\n", arr[0], arr[1], arr[2]);\n    return 0;\n}`,
            expectedOutput: 'Callback 6*7 = 42\nSorted: 10 20 30',
            explanation: 'Assigns a function pointer dynamically and passes cmp_asc callback to qsort.'
        },
        lineByLine: [
            { line: 12, code: 'int (*op)(int, int) = mul;', explanation: 'Points op to the mul function.' },
            { line: 16, code: 'qsort(arr, 3, sizeof(int), cmp_asc);', explanation: 'Passes comparator function pointer to stdlib qsort.' }
        ],
        keywords: pickKeywords('c', ['int', 'const', 'void', 'sizeof', 'return']),
        expectedOutput: 'Callback 6*7 = 42\nSorted: 10 20 30',
        commonMistakes: [
            'Omitting parentheses around (*op): int *op(int, int) declares a function returning int*, NOT a function pointer!',
            'Using subtraction (a - b) in qsort comparator when values can overflow INT_MIN/INT_MAX (prefer (x > y) - (x < y) for extreme values).'
        ],
        practicalExercise: {
            title: 'Apply Operation Callback',
            prompt: 'Write apply(int a, int b, int (*fn)(int, int)) returning fn(a, b), and pass subtract(10, 3) -> 7.',
            starterCode: `#include <stdio.h>\nint sub(int a, int b) { return a - b; }\n// Implement apply(a, b, fn)\nint main(void) {\n    printf("%d\\n", apply(10, 3, sub));\n    return 0;\n}`,
            expectedOutput: '7',
            hint: 'int apply(int a, int b, int (*fn)(int, int)) { return fn(a, b); }'
        },
        debuggingExercise: {
            title: 'Fix Missing Parentheses in Function Pointer Declaration',
            prompt: 'int *fn(int) means a function returning int*, not a pointer to a function!',
            buggyCode: `#include <stdio.h>\nint dbl(int x) { return x * 2; }\nint main(void) {\n    int *fn(int) = dbl;\n    printf("%d\\n", fn(8));\n    return 0;\n}`,
            expectedOutput: '16',
            hint: 'Wrap *fn in parentheses: int (*fn)(int) = dbl;.',
            bugExplanation: 'Without parentheses around *fn, C binds () tighter than *, declaring a prototype instead of a function pointer variable.',
            solutionCode: `#include <stdio.h>\nint dbl(int x) { return x * 2; }\nint main(void) {\n    int (*fn)(int) = dbl;\n    printf("%d\\n", fn(8));\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which correctly declares a pointer to a function taking (int, int) and returning void?',
                options: ['void (*fp)(int, int);', 'void *fp(int, int);', 'void (*)(int, int) fp;', 'func<void> fp;'],
                correctAnswer: 'void (*fp)(int, int);',
                explanation: 'Parentheses around (*fp) bind the pointer symbol to fp before parameter list (int, int).'
            }
        ],
        revisionNotes: [
            'Parentheses around (*name) are required for function pointers.',
            'Use typedef int (*BinaryOp)(int, int); to keep signatures readable.'
        ]
    },
    {
        slug: 'c-double-pointers',
        title: 'Double Pointers',
        language: 'c',
        difficulty: 'Advanced',
        moduleSlug: 'c-advanced',
        moduleTitle: 'Systems C & Data Structures',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'A double pointer (int **pp) stores the memory address of another pointer! It is essential when a function needs to update a caller’s pointer (like inserting at the head of a linked list) or allocate 2D dynamic grids.',
        simpleExplanation: 'If a function receives Node *head by value, changing head = new_node inside the function does NOT change the caller’s head! Passing Node **head (&head) lets the function modify the caller’s head pointer directly.',
        realLifeAnalogy: 'A single pointer is a locker key; a double pointer is the address of the hook holding that key—allowing someone to swap which key hangs on your hook.',
        concepts: [
            { term: 'Pointer-to-Pointer (T **)', definition: 'One dereference *pp accesses the inner pointer; **pp accesses the final value.' },
            { term: 'Head Insertion Pattern', definition: 'push(&head, val) modifies the caller’s head pointer in place.' }
        ],
        syntaxExplanation: 'int x = 5; int *p = &x; int **pp = &p; // **pp == 5',
        codeExample: {
            title: 'Modifying a Caller Pointer via Double Pointer',
            code: `#include <stdio.h>\n#include <stdlib.h>\n\nvoid allocate_int(int **out, int val) {\n    *out = malloc(sizeof(int));\n    if (*out) **out = val;\n}\n\nint main(void) {\n    int *ptr = NULL;\n    allocate_int(&ptr, 99);\n    if (ptr) {\n        printf("Allocated via double pointer: %d\\n", *ptr);\n        free(ptr);\n    }\n    return 0;\n}`,
            expectedOutput: 'Allocated via double pointer: 99',
            explanation: 'Passes &ptr as int** so allocate_int assigns a heap block back to caller ptr.'
        },
        lineByLine: [
            { line: 4, code: 'void allocate_int(int **out, int val) {', explanation: 'Accepts address of caller’s int*.' },
            { line: 5, code: '*out = malloc(sizeof(int));', explanation: 'Sets caller’s pointer directly.' },
            { line: 6, code: 'if (*out) **out = val;', explanation: 'Double dereference writes val into heap memory.' }
        ],
        keywords: pickKeywords('c', ['int', 'void', 'if', 'sizeof', 'return']),
        expectedOutput: 'Allocated via double pointer: 99',
        commonMistakes: [
            'Passing a single pointer when trying to reassign the caller’s pointer inside a function.',
            'Forgetting NULL checks before **pp dereferencing.'
        ],
        practicalExercise: {
            title: 'Reset Pointer to NULL Safely',
            prompt: 'Write void safe_free(int **pp) that frees *pp and sets *pp = NULL, and verify ptr == NULL.',
            starterCode: `#include <stdio.h>\n#include <stdlib.h>\nvoid safe_free(int **pp) {\n    // Free *pp if non-null and set *pp = NULL\n}\nint main(void) {\n    int *p = malloc(sizeof(int));\n    safe_free(&p);\n    printf("Null? %d\\n", p == NULL);\n    return 0;\n}`,
            expectedOutput: 'Null? 1',
            hint: 'if (pp && *pp) { free(*pp); *pp = NULL; }'
        },
        debuggingExercise: {
            title: 'Fix Lost Pointer Assignment (Single vs Double Pointer)',
            prompt: 'set_to_b takes Node* instead of int** so main’s p stays pointing to a!',
            buggyCode: `#include <stdio.h>\nvoid repoint(int *p, int *target) {\n    p = target;\n}\nint main(void) {\n    int a = 1, b = 2;\n    int *ptr = &a;\n    repoint(ptr, &b);\n    printf("%d\\n", *ptr);\n    return 0;\n}`,
            expectedOutput: '2',
            hint: 'Use int **p in repoint and call repoint(&ptr, &b).',
            bugExplanation: 'C passes ptr by value; modifying local parameter p does not modify ptr in main.',
            solutionCode: `#include <stdio.h>\nvoid repoint(int **p, int *target) {\n    *p = target;\n}\nint main(void) {\n    int a = 1, b = 2;\n    int *ptr = &a;\n    repoint(&ptr, &b);\n    printf("%d\\n", *ptr);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Why is Node **head often passed to linked list insertion functions in C?',
                options: [
                    'So the function can update the caller’s head pointer when inserting at the front',
                    'To double the speed of malloc()',
                    'Because structs cannot use single pointers',
                    'To convert linked lists into arrays'
                ],
                correctAnswer: 'So the function can update the caller’s head pointer when inserting at the front',
                explanation: 'Passing &head lets the function re-point head to a newly allocated node.'
            }
        ],
        revisionNotes: [
            'Use T** whenever a function must reassign a caller’s T* pointer.',
            'Free multi-row 2D arrays in reverse order: free each row first, then the outer pointer array.'
        ]
    },
    {
        slug: 'c-linked-lists',
        title: 'Linked Lists',
        language: 'c',
        difficulty: 'Advanced',
        moduleSlug: 'c-advanced',
        moduleTitle: 'Systems C & Data Structures',
        estimatedMinutes: 20,
        xpReward: 100,
        introduction: 'A singly linked list chains dynamically allocated Node structs together via next pointers—allowing O(1) insertion/deletion at the head without resizing a contiguous array.',
        simpleExplanation: 'Each Node stores data and struct Node *next pointing to the following node (or NULL at the tail). Always save curr->next BEFORE freeing curr!',
        realLifeAnalogy: 'A scavenger hunt: each clue card holds a value and points you to the hiding spot of the next clue, ending at NULL.',
        concepts: [
            { term: 'Self-Referential Struct', definition: 'typedef struct Node { int val; struct Node *next; } Node;' },
            { term: 'O(1) Front Push', definition: 'Create node, set node->next = *head, update *head = node.' },
            { term: 'Safe Traversal & Freeing', definition: 'Save next before free(curr) to avoid use-after-free.' }
        ],
        syntaxExplanation: 'while (curr != NULL) { Node *nxt = curr->next; free(curr); curr = nxt; }',
        codeExample: {
            title: 'Singly Linked List Push, Print & Free',
            code: `#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node *next;\n} Node;\n\nvoid push_front(Node **head, int val) {\n    Node *n = malloc(sizeof(Node));\n    if (!n) return;\n    n->data = val;\n    n->next = *head;\n    *head = n;\n}\n\nint main(void) {\n    Node *head = NULL;\n    push_front(&head, 30);\n    push_front(&head, 20);\n    push_front(&head, 10);\n\n    for (Node *c = head; c != NULL; c = c->next) {\n        printf("%d -> ", c->data);\n    }\n    printf("NULL\\n");\n\n    while (head) { Node *tmp = head->next; free(head); head = tmp; }\n    return 0;\n}`,
            expectedOutput: '10 -> 20 -> 30 -> NULL',
            explanation: 'Implements head insertion, traversal, and leak-free cleanup.'
        },
        lineByLine: [
            { line: 10, code: 'Node *n = malloc(sizeof(Node));', explanation: 'Allocates node on the heap.' },
            { line: 13, code: 'n->next = *head; *head = n;', explanation: 'Links new node ahead of current head.' },
            { line: 28, code: 'while (head) { Node *tmp = head->next; free(head); head = tmp; }', explanation: 'Safely captures next before freeing.' }
        ],
        keywords: pickKeywords('c', ['struct', 'typedef', 'int', 'void', 'while', 'return']),
        expectedOutput: '10 -> 20 -> 30 -> NULL',
        commonMistakes: [
            'Writing free(curr); curr = curr->next; (reads freed memory = use-after-free!).',
            'Losing the head pointer while traversing without a temporary cursor variable.'
        ],
        practicalExercise: {
            title: 'Count Nodes in Linked List',
            prompt: 'Write int count_nodes(Node *head) returning total nodes in a 2-node list and print 2.',
            starterCode: `#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node { int v; struct Node *next; } Node;\n// Write count_nodes\nint main(void) {\n    Node b = {2, NULL}, a = {1, &b};\n    printf("%d\\n", count_nodes(&a));\n    return 0;\n}`,
            expectedOutput: '2',
            hint: 'int count_nodes(Node *h) { int c = 0; while (h) { c++; h = h->next; } return c; }'
        },
        debuggingExercise: {
            title: 'Fix Use-After-Free During List Cleanup',
            prompt: 'free(curr) runs before reading curr->next! Save next pointer first.',
            buggyCode: `#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node { int v; struct Node *next; } Node;\nint main(void) {\n    Node *b = malloc(sizeof(Node)); b->v = 2; b->next = NULL;\n    Node *a = malloc(sizeof(Node)); a->v = 1; a->next = b;\n    Node *c = a;\n    while (c) {\n        free(c);\n        c = c->next;\n    }\n    printf("Freed\\n");\n    return 0;\n}`,
            expectedOutput: 'Freed',
            hint: 'Node *next = c->next; free(c); c = next;',
            bugExplanation: 'Accessing c->next after free(c) is undefined behavior (use-after-free).',
            solutionCode: `#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node { int v; struct Node *next; } Node;\nint main(void) {\n    Node *b = malloc(sizeof(Node)); b->v = 2; b->next = NULL;\n    Node *a = malloc(sizeof(Node)); a->v = 1; a->next = b;\n    Node *c = a;\n    while (c) {\n        Node *nxt = c->next;\n        free(c);\n        c = nxt;\n    }\n    printf("Freed\\n");\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What is the time complexity to insert a new node at the front of a singly linked list?',
                options: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'],
                correctAnswer: 'O(1)',
                explanation: 'Updating head and next takes constant time regardless of list length.'
            }
        ],
        revisionNotes: [
            'Always save curr->next before calling free(curr).',
            'Check for NULL before reading node->next or node->data.'
        ]
    },
    {
        slug: 'c-stacks-and-queues',
        title: 'Stacks and Queues',
        language: 'c',
        difficulty: 'Advanced',
        moduleSlug: 'c-advanced',
        moduleTitle: 'Systems C & Data Structures',
        estimatedMinutes: 19,
        xpReward: 95,
        introduction: 'Stacks follow LIFO (Last-In, First-Out: push/pop) for undo history, bracket matching, and call stacks; Queues follow FIFO (First-In, First-Out: enqueue/dequeue) for scheduling and BFS.',
        simpleExplanation: 'In C, implement a fast Stack with an array and top index (starting at -1), and implement a circular Queue using (rear + 1) % CAP so you never waste array slots!',
        realLifeAnalogy: 'Stack = pile of dinner plates (take the top plate you placed last). Queue = coffee shop line (first customer in line gets served first).',
        concepts: [
            { term: 'Stack (LIFO)', definition: 'push increments top; pop reads and decrements top; guard overflow/underflow.' },
            { term: 'Circular Queue (FIFO)', definition: 'Wraps front/rear indices modulo capacity with count tracking.' }
        ],
        syntaxExplanation: 'if (top < MAX - 1) stack[++top] = val;\nif (top >= 0) val = stack[top--];',
        codeExample: {
            title: 'Array Stack & Circular Queue in C',
            code: `#include <stdio.h>\n#define CAP 4\n\ntypedef struct { int data[CAP]; int top; } Stack;\nvoid push(Stack *s, int v) { if (s->top < CAP - 1) s->data[++s->top] = v; }\nint pop(Stack *s) { return s->top >= 0 ? s->data[s->top--] : -1; }\n\ntypedef struct { int data[CAP]; int front, rear, count; } Queue;\nvoid enqueue(Queue *q, int v) {\n    if (q->count == CAP) return;\n    q->data[q->rear] = v;\n    q->rear = (q->rear + 1) % CAP;\n    q->count++;\n}\nint dequeue(Queue *q) {\n    if (q->count == 0) return -1;\n    int v = q->data[q->front];\n    q->front = (q->front + 1) % CAP;\n    q->count--;\n    return v;\n}\n\nint main(void) {\n    Stack s = {.top = -1};\n    push(&s, 10); push(&s, 20);\n    printf("Stack pop (LIFO): %d\\n", pop(&s));\n\n    Queue q = {0};\n    enqueue(&q, 10); enqueue(&q, 20);\n    printf("Queue dequeue (FIFO): %d\\n", dequeue(&q));\n    return 0;\n}`,
            expectedOutput: 'Stack pop (LIFO): 20\nQueue dequeue (FIFO): 10',
            explanation: 'Contrasts LIFO stack pop (20) vs FIFO circular queue dequeue (10).'
        },
        lineByLine: [
            { line: 5, code: 'void push(Stack *s, int v) { if (s->top < CAP - 1) s->data[++s->top] = v; }', explanation: 'Pre-increments top with overflow check.' },
            { line: 12, code: 'q->rear = (q->rear + 1) % CAP;', explanation: 'Wraps rear index around circular buffer.' }
        ],
        keywords: pickKeywords('c', ['struct', 'typedef', 'int', 'void', 'if', 'return']),
        expectedOutput: 'Stack pop (LIFO): 20\nQueue dequeue (FIFO): 10',
        commonMistakes: [
            'Initializing stack top to 0 instead of -1, confusing empty vs 1-element stack.',
            'Not checking underflow/overflow before accessing data[top].'
        ],
        practicalExercise: {
            title: 'Check Stack Peek',
            prompt: 'Push 5 and 9 onto Stack s and print top element without popping (9).',
            starterCode: `#include <stdio.h>\nint main(void) {\n    int stk[5], top = -1;\n    stk[++top] = 5;\n    stk[++top] = 9;\n    // Print peek value and stack size\n    return 0;\n}`,
            expectedOutput: '9',
            hint: 'printf("%d\\n", stk[top]);'
        },
        debuggingExercise: {
            title: 'Fix Stack Underflow & Off-by-One Top',
            prompt: 'pop reads data[top--] when top starts at 0 before anything is pushed, or initializes top wrong!',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    int data[3], top = 0;\n    data[++top] = 42;\n    printf("Size=%d Top=%d\\n", top, data[top]);\n    return 0;\n}`,
            expectedOutput: 'Size=1 Top=42',
            hint: 'Initialize top = -1 so pushing 1 item sets top = 0 and size = top + 1.',
            bugExplanation: 'With top = -1 as empty sentinel, size is top + 1 and first element sits at data[0].',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    int data[3], top = -1;\n    data[++top] = 42;\n    printf("Size=%d Top=%d\\n", top + 1, data[top]);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Why do array queues use (index + 1) % capacity?',
                options: [
                    'To wrap around and reuse freed slots at the front (circular buffer)',
                    'To sort elements automatically',
                    'To convert FIFO into LIFO',
                    'To double array capacity'
                ],
                correctAnswer: 'To wrap around and reuse freed slots at the front (circular buffer)',
                explanation: 'Modulo arithmetic turns a fixed array into a ring buffer.'
            }
        ],
        revisionNotes: [
            'Stack = LIFO (top = -1 when empty); Queue = FIFO (circular index modulo CAP).',
            'Always check empty/full conditions before pop/dequeue or push/enqueue.'
        ]
    },
    {
        slug: 'c-trees',
        title: 'Trees',
        language: 'c',
        difficulty: 'Advanced',
        moduleSlug: 'c-advanced',
        moduleTitle: 'Systems C & Data Structures',
        estimatedMinutes: 20,
        xpReward: 100,
        introduction: 'Binary Search Trees (BST) organize hierarchical data so left descendants are smaller and right descendants are larger—enabling fast search and sorted inorder traversal.',
        simpleExplanation: 'Each TreeNode holds val, left*, and right*. Walking Left -> Root -> Right (Inorder traversal) visits every BST node in ascending sorted order automatically!',
        realLifeAnalogy: 'A "Higher or Lower" guessing game: every node splits remaining possibilities in half left (smaller) or right (larger).',
        concepts: [
            { term: 'BST Invariant', definition: 'left->val < root->val < right->val.' },
            { term: 'Traversals', definition: 'Inorder (sorted!), Preorder (root first), Postorder (free children before parent!).' }
        ],
        syntaxExplanation: 'typedef struct TreeNode { int val; struct TreeNode *left, *right; } TreeNode;',
        codeExample: {
            title: 'Binary Search Tree Insert, Inorder & Postorder Free',
            code: `#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int val;\n    struct Node *left, *right;\n} Node;\n\nNode* insert(Node *root, int v) {\n    if (!root) {\n        Node *n = malloc(sizeof(Node));\n        n->val = v; n->left = n->right = NULL;\n        return n;\n    }\n    if (v < root->val) root->left = insert(root->left, v);\n    else if (v > root->val) root->right = insert(root->right, v);\n    return root;\n}\n\nvoid inorder(Node *r) {\n    if (!r) return;\n    inorder(r->left);\n    printf("%d ", r->val);\n    inorder(r->right);\n}\n\nvoid free_tree(Node *r) {\n    if (!r) return;\n    free_tree(r->left);\n    free_tree(r->right);\n    free(r);\n}\n\nint main(void) {\n    Node *root = NULL;\n    int vals[] = {20, 10, 30, 5, 15};\n    for (int i = 0; i < 5; i++) root = insert(root, vals[i]);\n    inorder(root);\n    printf("\\n");\n    free_tree(root);\n    return 0;\n}`,
            expectedOutput: '5 10 15 20 30',
            explanation: 'Inserts into a BST, prints sorted inorder sequence, and frees with postorder traversal.'
        },
        lineByLine: [
            { line: 20, code: 'void inorder(Node *r) {', explanation: 'Visits left subtree, prints node, visits right subtree.' },
            { line: 27, code: 'void free_tree(Node *r) {', explanation: 'Postorder frees children before freeing the parent node.' }
        ],
        keywords: pickKeywords('c', ['struct', 'typedef', 'if', 'return', 'void']),
        expectedOutput: '5 10 15 20 30',
        commonMistakes: [
            'Using preorder instead of postorder when freeing tree nodes (freeing root loses pointers to left/right children!).',
            'Forgetting to assign root = insert(root, val);.'
        ],
        practicalExercise: {
            title: 'Count Leaves or Total Nodes in Tree',
            prompt: 'Complete tree_height(Node *r) returning 0 if !r else 1 + max(left, right) and print height (3).',
            starterCode: `#include <stdio.h>\ntypedef struct Node { int v; struct Node *left, *right; } Node;\nint height(Node *r) {\n    if (!r) return 0;\n    int lh = height(r->left), rh = height(r->right);\n    return 1 + (lh > rh ? lh : rh);\n}\nint main(void) {\n    Node leaf = {5, NULL, NULL}, mid = {10, &leaf, NULL}, root = {20, &mid, NULL};\n    printf("%d\\n", height(&root));\n    return 0;\n}`,
            expectedOutput: '3',
            hint: 'Verify base case and run to confirm height 3!'
        },
        debuggingExercise: {
            title: 'Fix Preorder Free Memory Leak / Use-After-Free',
            prompt: 'Freeing r before r->left and r->right accesses freed memory! Move free(r) to the end (postorder).',
            buggyCode: `#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node { int v; struct Node *left, *right; } Node;\nvoid cleanup(Node *r) {\n    if (!r) return;\n    free(r);\n    cleanup(r->left);\n    cleanup(r->right);\n}\nint main(void) {\n    Node *n = malloc(sizeof(Node)); n->v = 1; n->left = n->right = NULL;\n    cleanup(n);\n    printf("Cleaned\\n");\n    return 0;\n}`,
            expectedOutput: 'Cleaned',
            hint: 'Call cleanup(r->left); cleanup(r->right); BEFORE free(r);.',
            bugExplanation: 'Children must be recursively freed before freeing the parent node.',
            solutionCode: `#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node { int v; struct Node *left, *right; } Node;\nvoid cleanup(Node *r) {\n    if (!r) return;\n    cleanup(r->left);\n    cleanup(r->right);\n    free(r);\n}\nint main(void) {\n    Node *n = malloc(sizeof(Node)); n->v = 1; n->left = n->right = NULL;\n    cleanup(n);\n    printf("Cleaned\\n");\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Which BST traversal visits nodes in ascending sorted order?',
                options: ['Inorder (Left, Root, Right)', 'Preorder (Root, Left, Right)', 'Postorder (Left, Right, Root)', 'Level-order'],
                correctAnswer: 'Inorder (Left, Root, Right)',
                explanation: 'Visiting smaller left values, then root, then larger right values yields sorted order.'
            }
        ],
        revisionNotes: [
            'Inorder traversal prints a BST in sorted order.',
            'Always free trees using postorder traversal.'
        ]
    },
    {
        slug: 'c-searching-and-sorting',
        title: 'Searching and Sorting',
        language: 'c',
        difficulty: 'Advanced',
        moduleSlug: 'c-advanced',
        moduleTitle: 'Systems C & Data Structures',
        estimatedMinutes: 20,
        xpReward: 100,
        introduction: 'Efficient searching (Binary Search O(log n)) and sorting (Insertion Sort, Merge Sort, Quick Sort O(n log n)) are core algorithmic skills in C.',
        simpleExplanation: 'Binary search halves the search range at every step on a sorted array—finding an item among 1,000,000 elements in just ~20 comparisons! Use mid = low + (high - low) / 2 to avoid integer overflow.',
        realLifeAnalogy: 'Looking up a word in a physical dictionary by opening straight to the middle and discarding the half where the word cannot be.',
        concepts: [
            { term: 'Binary Search O(log n)', definition: 'Requires a sorted array; compares target with mid element.' },
            { term: 'Safe Midpoint Formula', definition: 'low + (high - low) / 2 prevents (low + high) integer overflow.' },
            { term: 'Sorting Tradeoffs', definition: 'Insertion Sort O(n^2) is fast for tiny/nearly-sorted arrays; Merge/Quick Sort is O(n log n).' }
        ],
        syntaxExplanation: 'int mid = low + (high - low) / 2;',
        codeExample: {
            title: 'Insertion Sort + Binary Search',
            code: `#include <stdio.h>\n\nvoid insertion_sort(int a[], int n) {\n    for (int i = 1; i < n; i++) {\n        int key = a[i], j = i - 1;\n        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }\n        a[j + 1] = key;\n    }\n}\n\nint binary_search(const int a[], int n, int target) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == target) return mid;\n        if (a[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}\n\nint main(void) {\n    int arr[] = {40, 10, 50, 20, 30};\n    insertion_sort(arr, 5);\n    printf("Sorted index of 30: %d\\n", binary_search(arr, 5, 30));\n    return 0;\n}`,
            expectedOutput: 'Sorted index of 30: 2',
            explanation: 'Sorts array to {10, 20, 30, 40, 50} and locates 30 at index 2 via binary search.'
        },
        lineByLine: [
            { line: 14, code: 'int mid = lo + (hi - lo) / 2;', explanation: 'Overflow-safe midpoint calculation.' },
            { line: 15, code: 'if (a[mid] == target) return mid;', explanation: 'Returns zero-based index when found.' }
        ],
        keywords: pickKeywords('c', ['int', 'for', 'while', 'if', 'else', 'return']),
        expectedOutput: 'Sorted index of 30: 2',
        commonMistakes: [
            'Running binary search on an unsorted array.',
            'Using while (lo < hi) with hi = n - 1 and skipping the final single-element check when lo == hi.'
        ],
        practicalExercise: {
            title: 'Binary Search Missing Target',
            prompt: 'Search for 99 in {2, 4, 6, 8} and print -1 when absent.',
            starterCode: `#include <stdio.h>\nint bsearch_idx(const int a[], int n, int t) {\n    int lo = 0, hi = n - 1;\n    // Implement binary search loop\n    return -1;\n}\nint main(void) {\n    int a[] = {2, 4, 6, 8};\n    printf("%d\\n", bsearch_idx(a, 4, 99));\n    return 0;\n}`,
            expectedOutput: '-1',
            hint: 'while (lo <= hi) { int m = lo + (hi - lo)/2; if (a[m]==t) return m; if (a[m]<t) lo=m+1; else hi=m-1; }'
        },
        debuggingExercise: {
            title: 'Fix Binary Search Infinite Loop (mid vs mid+1)',
            prompt: 'Setting lo = mid instead of lo = mid + 1 stalls when lo + 1 == hi!',
            buggyCode: `#include <stdio.h>\nint find_val(int a[], int n, int target) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == target) return mid;\n        if (a[mid] < target) lo = mid;\n        else hi = mid - 1;\n    }\n    return -1;\n}\nint main(void) {\n    int a[] = {10, 20, 30};\n    printf("%d\\n", find_val(a, 3, 25));\n    return 0;\n}`,
            expectedOutput: '-1',
            hint: 'Update lo = mid + 1 so search space strictly shrinks.',
            bugExplanation: 'When lo=1, hi=2, mid=1, setting lo=mid keeps lo=1, hi=2 forever.',
            solutionCode: `#include <stdio.h>\nint find_val(int a[], int n, int target) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == target) return mid;\n        if (a[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}\nint main(void) {\n    int a[] = {10, 20, 30};\n    printf("%d\\n", find_val(a, 3, 25));\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What precondition must hold before Binary Search can work reliably?',
                options: ['The array must be sorted', 'The array length must be a power of 2', 'All elements must be positive', 'Array must be dynamically allocated'],
                correctAnswer: 'The array must be sorted',
                explanation: 'Binary search relies on monotonic ordering to discard half the array each step.'
            }
        ],
        revisionNotes: [
            'Binary Search runs in O(log n) on sorted arrays.',
            'Always advance lo = mid + 1 and hi = mid - 1.'
        ]
    },
    {
        slug: 'c-memory-management',
        title: 'Memory Management',
        language: 'c',
        difficulty: 'Advanced',
        moduleSlug: 'c-advanced',
        moduleTitle: 'Systems C & Data Structures',
        estimatedMinutes: 19,
        xpReward: 100,
        introduction: 'Understanding C’s 5 memory segments—Text (code), Data/BSS (globals/statics), Stack (automatic locals), and Heap (malloc/free)—prevents leaks, dangling pointers, and buffer overflows.',
        simpleExplanation: 'Never return a pointer to a local Stack array (it vanishes the instant the function returns!). Return heap-allocated memory (and document that the caller must free it) or write into a caller-provided buffer.',
        realLifeAnalogy: 'Returning a pointer to a local Stack variable is like handing someone a sticky note pointing to a hotel room right as you check out and the cleaning crew clears it!',
        concepts: [
            { term: 'Stack vs Heap Lifetime', definition: 'Stack variables auto-destroy on return; Heap persists until free().' },
            { term: 'Dangling Pointer', definition: 'Pointer referencing already-freed or out-of-scope memory.' },
            { term: 'Buffer Overflow Safety', definition: 'Use snprintf() and bounds checks instead of strcpy()/sprintf().' }
        ],
        syntaxExplanation: 'snprintf(buf, sizeof(buf), "%s", src);',
        codeExample: {
            title: 'Safe Heap String Builder & Ownership',
            code: `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nchar* make_greeting(const char *name) {\n    size_t len = strlen(name) + 10;\n    char *buf = malloc(len);\n    if (!buf) return NULL;\n    snprintf(buf, len, "Hello, %s!", name);\n    return buf;\n}\n\nint main(void) {\n    char *msg = make_greeting("Ada");\n    if (msg) {\n        printf("%s\\n", msg);\n        free(msg);\n        msg = NULL;\n    }\n    return 0;\n}`,
            expectedOutput: 'Hello, Ada!',
            explanation: 'Allocates exact string buffer safely on the heap with snprintf and frees cleanly.'
        },
        lineByLine: [
            { line: 7, code: 'char *buf = malloc(len);', explanation: 'Heap memory outlives the make_greeting function.' },
            { line: 9, code: 'snprintf(buf, len, "Hello, %s!", name);', explanation: 'Bounds-checked formatting prevents buffer overflow.' }
        ],
        keywords: pickKeywords('c', ['char', 'const', 'if', 'return']),
        expectedOutput: 'Hello, Ada!',
        commonMistakes: [
            'Returning &local_var from a function (dangling stack pointer!).',
            'Allocating strlen(s) bytes instead of strlen(s) + 1 bytes (missing null terminator!).'
        ],
        practicalExercise: {
            title: 'Safe Copy with snprintf',
            prompt: 'Safely format "User: Kai" into char out[16] using snprintf and print it.',
            starterCode: `#include <stdio.h>\nint main(void) {\n    char out[16];\n    // Use snprintf safely\n    printf("%s\\n", out);\n    return 0;\n}`,
            expectedOutput: 'User: Kai',
            hint: 'snprintf(out, sizeof(out), "User: %s", "Kai");'
        },
        debuggingExercise: {
            title: 'Fix Returning Local Stack Pointer',
            prompt: 'Returning local array buf[20] yields a dangling pointer once the stack frame pops! Allocate on heap or pass buffer in.',
            buggyCode: `#include <stdio.h>\nint* bad_array(void) {\n    int local[2] = {10, 20};\n    return local;\n}\nint main(void) {\n    int *p = bad_array();\n    printf("%d %d\\n", p[0], p[1]);\n    return 0;\n}`,
            expectedOutput: '10 20',
            hint: 'Allocate local with malloc(2 * sizeof(int)) and free(p) in main.',
            bugExplanation: 'Stack arrays are destroyed when bad_array() returns, leaving p dangling.',
            solutionCode: `#include <stdio.h>\n#include <stdlib.h>\nint* good_array(void) {\n    int *heap_arr = malloc(2 * sizeof(int));\n    if (heap_arr) { heap_arr[0] = 10; heap_arr[1] = 20; }\n    return heap_arr;\n}\nint main(void) {\n    int *p = good_array();\n    if (p) { printf("%d %d\\n", p[0], p[1]); free(p); }\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Why should you allocate strlen(s) + 1 bytes when duplicating a C string?',
                options: [
                    'To leave room for the trailing \'\\0\' null terminator',
                    'C strings always start with a 1-byte header',
                    'malloc requires odd numbers',
                    'To store string length'
                ],
                correctAnswer: 'To leave room for the trailing \'\\0\' null terminator',
                explanation: 'strlen counts visible characters excluding \'\\0\'.'
            }
        ],
        revisionNotes: [
            'Never return pointers to local stack variables.',
            'Always use bounds-safe functions (snprintf, fgets) and allocate +1 for \'\\0\'.'
        ]
    },
    {
        slug: 'c-bitwise-operations',
        title: 'Bitwise Operations',
        language: 'c',
        difficulty: 'Advanced',
        moduleSlug: 'c-advanced',
        moduleTitle: 'Systems C & Data Structures',
        estimatedMinutes: 18,
        xpReward: 95,
        introduction: 'Bitwise operators (&, |, ^, ~, <<, >>) manipulate individual bits directly—essential for hardware registers, permissions bitmasks, compression, and ultra-fast algorithms.',
        simpleExplanation: 'Think of an 8-bit integer as 8 tiny light switches. OR (|) turns a switch ON, AND (&) checks or clears switches, XOR (^) toggles switches, and << multiplies by powers of 2!',
        realLifeAnalogy: 'Permission flags in Unix/Linux (Read=4, Write=2, Execute=1): combine permissions with READ | WRITE (6), and test with (perms & WRITE) != 0.',
        concepts: [
            { term: 'Bitmask Set / Clear / Test', definition: 'Set: x |= (1 << k); Clear: x &= ~(1 << k); Test: (x >> k) & 1.' },
            { term: 'XOR Tricks', definition: 'a ^ a == 0 and a ^ 0 == a (finds unique single number in pairs!).' },
            { term: 'Power-of-Two Check', definition: 'n > 0 && (n & (n - 1)) == 0.' }
        ],
        syntaxExplanation: 'unsigned int flags = 0; flags |= (1u << 2); // Set bit 2',
        codeExample: {
            title: 'Bitwise Permission Flags & Power-of-2 Check',
            code: `#include <stdio.h>\n\n#define READ  (1 << 0)\n#define WRITE (1 << 1)\n#define EXEC  (1 << 2)\n\nint main(void) {\n    int perms = READ | WRITE;\n    printf("Can write? %d\\n", (perms & WRITE) != 0);\n    printf("Can exec? %d\\n", (perms & EXEC) != 0);\n    int n = 16;\n    printf("16 is power of 2? %d\\n", n > 0 && (n & (n - 1)) == 0);\n    return 0;\n}`,
            expectedOutput: 'Can write? 1\nCan exec? 0\n16 is power of 2? 1',
            explanation: 'Uses bitmasks to combine/query permissions and checks power of two in O(1).'
        },
        lineByLine: [
            { line: 8, code: 'int perms = READ | WRITE;', explanation: 'Combines bit 0 and bit 1 -> binary 011 (3).' },
            { line: 9, code: '(perms & WRITE) != 0', explanation: 'Masks bit 1 to check write permission.' },
            { line: 12, code: '(n & (n - 1)) == 0', explanation: 'Clears lowest set bit; equals 0 only for powers of 2.' }
        ],
        keywords: pickKeywords('c', ['int', 'return']),
        expectedOutput: 'Can write? 1\nCan exec? 0\n16 is power of 2? 1',
        commonMistakes: [
            'Confusing bitwise & with logical &&, or bitwise | with logical ||.',
            'Bitwise & has LOWER precedence than == in C! Always wrap (flags & MASK) == MASK in parentheses!'
        ],
        practicalExercise: {
            title: 'Find Unique Element Using XOR',
            prompt: 'XOR all elements of {4, 1, 2, 1, 2} to isolate the single unpaired element (4).',
            starterCode: `#include <stdio.h>\nint main(void) {\n    int arr[] = {4, 1, 2, 1, 2};\n    int unique = 0;\n    // XOR all items into unique\n    printf("%d\\n", unique);\n    return 0;\n}`,
            expectedOutput: '4',
            hint: 'for (int i = 0; i < 5; i++) unique ^= arr[i];'
        },
        debuggingExercise: {
            title: 'Fix Bitwise Precedence Bug (== vs &)',
            prompt: 'In C, (mask & 2 == 2) evaluates 2 == 2 FIRST because == binds tighter than &! Add parentheses.',
            buggyCode: `#include <stdio.h>\nint main(void) {\n    int mask = 4;\n    if (mask & 2 == 2) {\n        printf("Bit 1 ON\\n");\n    } else {\n        printf("Bit 1 OFF\\n");\n    }\n    return 0;\n}`,
            expectedOutput: 'Bit 1 OFF',
            hint: 'Write ((mask & 2) == 2).',
            bugExplanation: '2 == 2 evaluates to 1, and 4 & 1 is 0 (luckily false here, or wrongly true if mask=5!). Always parenthesize bitwise & before ==.',
            solutionCode: `#include <stdio.h>\nint main(void) {\n    int mask = 5;\n    if ((mask & 2) == 2) {\n        printf("Bit 1 ON\\n");\n    } else {\n        printf("Bit 1 OFF\\n");\n    }\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'output_prediction',
                prompt: 'What is 5 & 3 in binary bitwise AND?',
                options: ['1', '7', '6', '0'],
                correctAnswer: '1',
                explanation: '5 is 101, 3 is 011 -> 101 & 011 = 001 (1).'
            }
        ],
        revisionNotes: [
            'Always parenthesize (x & MASK) when comparing with == or !=.',
            'Use unsigned integers when performing bit shifts to avoid signed-shift pitfalls.'
        ]
    },
    {
        slug: 'c-data-structures-implementation',
        title: 'Data Structures Implementation',
        language: 'c',
        difficulty: 'Advanced',
        moduleSlug: 'c-advanced',
        moduleTitle: 'Systems C & Data Structures',
        estimatedMinutes: 22,
        xpReward: 110,
        introduction: 'Production C systems build custom abstract data types—such as resizable Dynamic Vectors (like std::vector/ArrayList) and Hash Tables—with clean init/push/free lifecycle APIs.',
        simpleExplanation: 'A Dynamic Vector stores data*, size, and capacity. When size == capacity, it doubles capacity via realloc() for amortized O(1) append speed!',
        realLifeAnalogy: 'When your bookshelf fills up, moving to a bookshelf TWICE as wide means you rarely have to move again as your book collection grows.',
        concepts: [
            { term: 'Dynamic Vector (ADT)', definition: 'Encapsulates heap pointer, length, and capacity in one struct.' },
            { term: 'Geometric Growth (2x)', definition: 'Doubling capacity keeps average push cost O(1).' }
        ],
        syntaxExplanation: 'typedef struct { int *data; size_t size, cap; } IntVec;',
        codeExample: {
            title: 'Reusable Dynamic Vector (IntVec) in C',
            code: `#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { int *data; size_t size, cap; } IntVec;\n\nvoid vec_init(IntVec *v) { v->data = NULL; v->size = v->cap = 0; }\nvoid vec_push(IntVec *v, int val) {\n    if (v->size == v->cap) {\n        size_t new_cap = v->cap ? v->cap * 2 : 2;\n        int *tmp = realloc(v->data, new_cap * sizeof(int));\n        if (!tmp) return;\n        v->data = tmp;\n        v->cap = new_cap;\n    }\n    v->data[v->size++] = val;\n}\n\nint main(void) {\n    IntVec v;\n    vec_init(&v);\n    for (int i = 1; i <= 5; i++) vec_push(&v, i * 10);\n    printf("Size=%zu Cap=%zu Last=%d\\n", v.size, v.cap, v.data[v.size - 1]);\n    free(v.data);\n    return 0;\n}`,
            expectedOutput: 'Size=5 Cap=8 Last=50',
            explanation: 'Grows capacity 0 -> 2 -> 4 -> 8 automatically while appending 5 values.'
        },
        lineByLine: [
            { line: 9, code: 'size_t new_cap = v->cap ? v->cap * 2 : 2;', explanation: 'Starts at capacity 2 and doubles cleanly.' },
            { line: 10, code: 'int *tmp = realloc(v->data, new_cap * sizeof(int));', explanation: 'Safe realloc via temporary pointer.' }
        ],
        keywords: pickKeywords('c', ['struct', 'typedef', 'if', 'sizeof', 'for', 'return']),
        expectedOutput: 'Size=5 Cap=8 Last=50',
        commonMistakes: [
            'Growing capacity by +1 each push (leads to O(n^2) total copying instead of amortized O(1)!).',
            'Forgetting a destructor function vec_free(&v).'
        ],
        practicalExercise: {
            title: 'Add vec_pop Helper',
            prompt: 'Pop last item when size > 0 by decrementing v->size and print new size (4).',
            starterCode: `#include <stdio.h>\nint main(void) {\n    int size = 5;\n    if (size > 0) size--;\n    printf("Size=%d\\n", size);\n    return 0;\n}`,
            expectedOutput: 'Size=4',
            hint: 'Verify and run!'
        },
        debuggingExercise: {
            title: 'Fix Missing Capacity Update on Realloc',
            prompt: 'Resizing the buffer without updating v->cap triggers realloc on every push or breaks tracking.',
            buggyCode: `#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { int *data; int size, cap; } Vec;\nint main(void) {\n    Vec v = {malloc(2 * sizeof(int)), 0, 2};\n    v.data[v.size++] = 10; v.data[v.size++] = 20;\n    if (v.size == v.cap) {\n        v.data = realloc(v.data, 4 * sizeof(int));\n    }\n    v.data[v.size++] = 30;\n    printf("Cap=%d Size=%d\\n", v.cap, v.size);\n    free(v.data);\n    return 0;\n}`,
            expectedOutput: 'Cap=4 Size=3',
            hint: 'Update v.cap = 4 right after realloc succeeds.',
            bugExplanation: 'Forgetting to update v.cap leaves stale capacity metadata.',
            solutionCode: `#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { int *data; int size, cap; } Vec;\nint main(void) {\n    Vec v = {malloc(2 * sizeof(int)), 0, 2};\n    v.data[v.size++] = 10; v.data[v.size++] = 20;\n    if (v.size == v.cap) {\n        int *t = realloc(v.data, 4 * sizeof(int));\n        if (t) { v.data = t; v.cap = 4; }\n    }\n    v.data[v.size++] = 30;\n    printf("Cap=%d Size=%d\\n", v.cap, v.size);\n    free(v.data);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'Why do dynamic arrays double their capacity (2x) on resize instead of adding 1 slot?',
                options: [
                    'Achieves O(1) amortized append time instead of O(n^2)',
                    'C prohibits odd capacities',
                    'Uses less memory than adding 1',
                    'Avoids calling free()'
                ],
                correctAnswer: 'Achieves O(1) amortized append time instead of O(n^2)',
                explanation: 'Geometric growth ensures realloc copies happen logarithmically infrequently.'
            }
        ],
        revisionNotes: [
            'Bundle pointer + size + capacity in clean ADT structs with init/destroy helpers.',
            'Doubling capacity delivers O(1) amortized push.'
        ]
    },
    {
        slug: 'c-advanced-projects',
        title: 'Advanced Projects',
        language: 'c',
        difficulty: 'Advanced',
        moduleSlug: 'c-advanced',
        moduleTitle: 'Systems C & Data Structures',
        estimatedMinutes: 25,
        xpReward: 120,
        introduction: 'Integrate structs, enums, dynamic allocation, function pointers, and clean memory ownership into a miniature C Task Scheduler & Priority Engine.',
        simpleExplanation: 'Production C programs design clean structs, pass comparators to qsort(), validate allocations, and release every heap byte before returning 0.',
        realLifeAnalogy: 'Building a complete miniature OS job dispatcher in C from scratch!',
        concepts: [
            { term: 'Zero-Leak Lifecycle', definition: 'Every malloc/calloc ends with a clean free.' },
            { term: 'Comparator Callbacks', definition: 'Flexible sorting via qsort().' }
        ],
        syntaxExplanation: 'Combine typedef struct, enum, qsort, and dynamic memory cleanly.',
        codeExample: {
            title: 'Mini-Project: C Priority Job Scheduler',
            code: `#include <stdio.h>\n#include <stdlib.h>\n\ntypedef enum { LOW = 1, MED = 2, HIGH = 3 } Priority;\ntypedef struct { int id; Priority prio; } Job;\n\nint by_prio_desc(const void *a, const void *b) {\n    const Job *ja = (const Job*)a, *jb = (const Job*)b;\n    return (jb->prio > ja->prio) - (jb->prio < ja->prio);\n}\n\nint main(void) {\n    int n = 3;\n    Job *queue = calloc(n, sizeof(Job));\n    if (!queue) return 1;\n    queue[0] = (Job){101, LOW};\n    queue[1] = (Job){102, HIGH};\n    queue[2] = (Job){103, MED};\n\n    qsort(queue, n, sizeof(Job), by_prio_desc);\n    printf("Top Job ID: %d (prio=%d)\\n", queue[0].id, queue[0].prio);\n    free(queue);\n    return 0;\n}`,
            expectedOutput: 'Top Job ID: 102 (prio=3)',
            explanation: 'Combines enum, struct, calloc, overflow-safe qsort comparator, and free().'
        },
        lineByLine: [
            { line: 7, code: 'int by_prio_desc(const void *a, const void *b) {', explanation: 'Comparator sorting highest priority jobs first.' },
            { line: 20, code: 'qsort(queue, n, sizeof(Job), by_prio_desc);', explanation: 'Orders jobs in place.' }
        ],
        keywords: pickKeywords('c', ['enum', 'struct', 'typedef', 'const', 'void', 'sizeof', 'return']),
        expectedOutput: 'Top Job ID: 102 (prio=3)',
        commonMistakes: [
            'Returning without calling free(queue) on exit.',
            'Wrong element size passed to qsort (passing sizeof(Job*) instead of sizeof(Job)!).'
        ],
        practicalExercise: {
            title: 'Print All Scheduled Jobs',
            prompt: 'Print all 3 jobs from sorted array as IDs: 102 103 101.',
            starterCode: `#include <stdio.h>\nint main(void) {\n    int ids[] = {102, 103, 101};\n    for (int i = 0; i < 3; i++) printf("%d%s", ids[i], i < 2 ? " " : "\\n");\n    return 0;\n}`,
            expectedOutput: '102 103 101',
            hint: 'Run and inspect clean loop formatting!'
        },
        debuggingExercise: {
            title: 'Fix Wrong Element Size in qsort()',
            prompt: 'Passing sizeof(int*) instead of sizeof(int) on 64-bit systems corrupts qsort element strides!',
            buggyCode: `#include <stdio.h>\n#include <stdlib.h>\nint cmp(const void *a, const void *b) { return *(const int*)a - *(const int*)b; }\nint main(void) {\n    int nums[] = {30, 10, 20};\n    qsort(nums, 3, sizeof(int*), cmp);\n    printf("%d %d %d\\n", nums[0], nums[1], nums[2]);\n    return 0;\n}`,
            expectedOutput: '10 20 30',
            hint: 'Pass sizeof(int) — the actual element size, not pointer size.',
            bugExplanation: 'qsort needs the size of each array element (sizeof(int)), not sizeof(int*).',
            solutionCode: `#include <stdio.h>\n#include <stdlib.h>\nint cmp(const void *a, const void *b) { return *(const int*)a - *(const int*)b; }\nint main(void) {\n    int nums[] = {30, 10, 20};\n    qsort(nums, 3, sizeof(int), cmp);\n    printf("%d %d %d\\n", nums[0], nums[1], nums[2]);\n    return 0;\n}`
        },
        quizQuestions: [
            {
                questionType: 'mcq',
                prompt: 'What 4 arguments does stdlib qsort() take?',
                options: [
                    '(base_ptr, num_elements, element_size, comparator_fn)',
                    '(base_ptr, num_elements)',
                    '(comparator_fn, base_ptr)',
                    '(start_ptr, end_ptr)'
                ],
                correctAnswer: '(base_ptr, num_elements, element_size, comparator_fn)',
                explanation: 'C has no generics, so qsort needs element count, byte size per element, and a void* comparator.'
            }
        ],
        revisionNotes: [
            'Congratulations on completing all 33 C lessons!',
            'Compile with -Wall -Wextra -fsanitize=address,undefined when testing C locally.'
        ]
    }
];
