// Data Structures and Algorithms Using C - 200 MCQs
// 3rd Year CSE FS Exam
// Topics: Algorithms, Arrays, Recursion, Queues, Hashing, Heaps, Trees, Graphs

const dsacseQuestions = [
    // Questions 1-20: Algorithm Basics & Complexity
    {
        question: "Which property requires an algorithm to terminate?",
        options: ["Recursion", "Ambiguity", "Randomness", "Finiteness"],
        correct: 3,
        unit: "Algorithm Basics"
    },
    {
        question: "What does auxiliary space measure?",
        options: ["Output accuracy", "CPU frequency", "Extra memory used", "Input length only"],
        correct: 2,
        unit: "Algorithm Basics"
    },
    {
        question: "Which notation gives an asymptotic upper bound?",
        options: ["Omega", "Modulo", "Theta only", "Big-O"],
        correct: 3,
        unit: "Algorithm Basics"
    },
    {
        question: "Which notation gives an asymptotic lower bound?",
        options: ["Big-O only", "Modulo", "Omega", "Logarithm"],
        correct: 2,
        unit: "Algorithm Basics"
    },
    {
        question: "Which notation expresses a tight asymptotic bound?",
        options: ["Omega only", "Big-O only", "Factorial", "Theta"],
        correct: 3,
        unit: "Algorithm Basics"
    },
    {
        question: "What is the purpose of a recursive base case?",
        options: ["Allocate a matrix", "Sort input", "Increase recursion depth", "Stop recursive calls"],
        correct: 3,
        unit: "Recursion"
    },
    {
        question: "What is the value of 0 factorial?",
        options: ["-1", "0", "1", "Undefined"],
        correct: 2,
        unit: "Recursion"
    },
    {
        question: "What is the naive recursive Fibonacci time growth?",
        options: ["Constant", "Linear", "Exponential", "Logarithmic"],
        correct: 2,
        unit: "Recursion"
    },
    {
        question: "Which memory structure stores recursive call frames?",
        options: ["Call stack", "Queue", "Hash table", "Graph"],
        correct: 0,
        unit: "Recursion"
    },
    {
        question: "What is the time complexity of accessing an array by index?",
        options: ["O(n²)", "O(log n)", "O(1)", "O(n)"],
        correct: 2,
        unit: "Arrays"
    },
    {
        question: "What is the worst-case cost of inserting at the front of a packed array?",
        options: ["O(log n)", "O(1)", "O(n²)", "O(n)"],
        correct: 3,
        unit: "Arrays"
    },
    {
        question: "What does a sparse matrix contain predominantly?",
        options: ["Diagonal ones", "Distinct entries", "Negative entries", "Zero entries"],
        correct: 3,
        unit: "Arrays"
    },
    {
        question: "What does a sparse triplet normally store?",
        options: ["Column, depth, rank", "Row, size, pointer", "Row, column, value", "Value, degree, height"],
        correct: 2,
        unit: "Arrays"
    },
    {
        question: "How are two polynomial terms combined during addition?",
        options: ["Discard equal exponents", "Add all exponents", "Multiply exponents", "Add coefficients of equal exponents"],
        correct: 3,
        unit: "Arrays"
    },
    {
        question: "What terminates a C string?",
        options: ["Null character", "Space", "EOF", "Newline always"],
        correct: 0,
        unit: "Arrays"
    },
    {
        question: "What does strlen(\"DATA\") return?",
        options: ["0", "4", "3", "5"],
        correct: 1,
        unit: "Arrays"
    },
    {
        question: "What is the worst-case time for scanning n array elements?",
        options: ["Theta(1)", "Theta(n²)", "Theta(log n)", "Theta(n)"],
        correct: 3,
        unit: "Complexity"
    },
    {
        question: "Which complexity grows fastest?",
        options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
        correct: 2,
        unit: "Complexity"
    },
    {
        question: "What is the worst-case time of two nested loops each running n times?",
        options: ["Theta(1)", "Theta(log n)", "Theta(n)", "Theta(n²)"],
        correct: 3,
        unit: "Complexity"
    },
    {
        question: "What is the complexity of repeatedly halving n until it reaches 1?",
        options: ["Theta(log n)", "Theta(n)", "Theta(n²)", "Theta(1)"],
        correct: 0,
        unit: "Complexity"
    },

    // Questions 21-40: Tower of Hanoi & Factorials
    {
        question: "How many minimum moves are required for Tower of Hanoi with 3 disks?",
        options: ["7", "9", "9", "8"],
        correct: 0,
        unit: "Recursion"
    },
    {
        question: "How many minimum moves are required for Tower of Hanoi with 4 disks?",
        options: ["15", "17", "16", "16"],
        correct: 0,
        unit: "Recursion"
    },
    {
        question: "How many minimum moves are required for Tower of Hanoi with 5 disks?",
        options: ["32", "33", "25", "31"],
        correct: 3,
        unit: "Recursion"
    },
    {
        question: "How many minimum moves are required for Tower of Hanoi with 6 disks?",
        options: ["36", "65", "63", "64"],
        correct: 2,
        unit: "Recursion"
    },
    {
        question: "How many minimum moves are required for Tower of Hanoi with 7 disks?",
        options: ["49", "127", "128", "129"],
        correct: 1,
        unit: "Recursion"
    },
    {
        question: "What is factorial(4)?",
        options: ["16", "6", "24", "5"],
        correct: 2,
        unit: "Recursion"
    },
    {
        question: "What is factorial(5)?",
        options: ["24", "6", "25", "120"],
        correct: 3,
        unit: "Recursion"
    },
    {
        question: "What is factorial(6)?",
        options: ["36", "120", "720", "7"],
        correct: 2,
        unit: "Recursion"
    },
    {
        question: "What is factorial(7)?",
        options: ["720", "49", "5040", "8"],
        correct: 2,
        unit: "Recursion"
    },
    {
        question: "What is factorial(8)?",
        options: ["40320", "64", "9", "5040"],
        correct: 0,
        unit: "Recursion"
    },
    {
        question: "An int array begins at byte address 1000, with 4 bytes per element. What is the address of a[2]?",
        options: ["1012", "1008", "1016", "1002"],
        correct: 1,
        unit: "Arrays"
    },
    {
        question: "An int array begins at byte address 1000, with 4 bytes per element. What is the address of a[3]?",
        options: ["1012", "1024", "1016", "1003"],
        correct: 0,
        unit: "Arrays"
    },
    {
        question: "An int array begins at byte address 1000, with 4 bytes per element. What is the address of a[4]?",
        options: ["1016", "1004", "1020", "1032"],
        correct: 0,
        unit: "Arrays"
    },
    {
        question: "An int array begins at byte address 1000, with 4 bytes per element. What is the address of a[5]?",
        options: ["1005", "1040", "1020", "1024"],
        correct: 2,
        unit: "Arrays"
    },
    {
        question: "An int array begins at byte address 1000, with 4 bytes per element. What is the address of a[6]?",
        options: ["1006", "1028", "1024", "1048"],
        correct: 2,
        unit: "Arrays"
    },
    {
        question: "For text length 8 and pattern length 3, how many candidate starting positions exist in naive matching?",
        options: ["5", "11", "8", "6"],
        correct: 3,
        unit: "String Matching"
    },
    {
        question: "For text length 10 and pattern length 4, how many candidate starting positions exist in naive matching?",
        options: ["6", "7", "14", "10"],
        correct: 1,
        unit: "String Matching"
    },
    {
        question: "For text length 12 and pattern length 5, how many candidate starting positions exist in naive matching?",
        options: ["8", "17", "7", "12"],
        correct: 0,
        unit: "String Matching"
    },
    {
        question: "For text length 15 and pattern length 6, how many candidate starting positions exist in naive matching?",
        options: ["9", "10", "15", "21"],
        correct: 1,
        unit: "String Matching"
    },
    {
        question: "For text length 20 and pattern length 7, how many candidate starting positions exist in naive matching?",
        options: ["20", "13", "27", "14"],
        correct: 3,
        unit: "String Matching"
    },

    // Questions 41-80: Queues
    {
        question: "Which rule governs a simple queue?",
        options: ["Largest first", "LIFO", "FIFO", "Random order"],
        correct: 2,
        unit: "Queues"
    },
    {
        question: "Which operation inserts into a queue?",
        options: ["Peek", "Dequeue", "Enqueue", "Pop"],
        correct: 2,
        unit: "Queues"
    },
    {
        question: "Which operation removes the front element?",
        options: ["Sort", "Enqueue", "Push", "Dequeue"],
        correct: 3,
        unit: "Queues"
    },
    {
        question: "What does queue underflow mean?",
        options: ["Wrapping an index", "Removing from an empty queue", "Reading the rear", "Inserting into an empty queue"],
        correct: 1,
        unit: "Queues"
    },
    {
        question: "What does queue overflow mean in a fixed-capacity queue?",
        options: ["Removing from a full queue", "Inserting into a full queue", "Resetting the rear", "Reading the front"],
        correct: 1,
        unit: "Queues"
    },
    {
        question: "Which queue avoids wasted slots through wraparound?",
        options: ["Stack", "Circular queue", "Tree", "Linear nonwrapping queue"],
        correct: 1,
        unit: "Queues"
    },
    {
        question: "Which operation enables circular indexing?",
        options: ["Bitwise NOT", "Multiplication only", "Division without remainder", "Modulo"],
        correct: 3,
        unit: "Queues"
    },
    {
        question: "Which structure permits insertion and deletion at both ends?",
        options: ["Simple queue", "Stack only", "Deque", "Binary tree"],
        correct: 2,
        unit: "Queues"
    },
    {
        question: "Which queue serves elements according to assigned priority?",
        options: ["Stack", "Priority queue", "Simple FIFO queue", "Circular FIFO queue"],
        correct: 1,
        unit: "Queues"
    },
    {
        question: "Which structure is suitable for balanced parentheses?",
        options: ["FIFO queue", "Hash table only", "Heap only", "Stack"],
        correct: 3,
        unit: "Stacks"
    },
    {
        question: "What should happen when a closing bracket is read and the stack is empty?",
        options: ["Ignore the bracket", "Push the closing bracket", "Accept immediately", "Reject the expression"],
        correct: 3,
        unit: "Stacks"
    },
    {
        question: "What must hold after processing a balanced bracket expression?",
        options: ["Stack is full", "Top is negative value only", "Queue is full", "Stack is empty"],
        correct: 3,
        unit: "Stacks"
    },
    {
        question: "Which expression is balanced?",
        options: ["{[()]}", "())", "(()", "([)]"],
        correct: 0,
        unit: "Stacks"
    },
    {
        question: "Which expression has mismatched bracket types?",
        options: ["([)]", "{}", "[()]", "([])"],
        correct: 0,
        unit: "Stacks"
    },
    {
        question: "Which queue discipline suits first-come first-served scheduling?",
        options: ["Highest memory first", "FIFO", "Random", "LIFO"],
        correct: 1,
        unit: "Queues"
    },
    {
        question: "Which queue is useful for round-robin scheduling?",
        options: ["Circular queue", "Sparse matrix", "Stack", "Binary search tree"],
        correct: 0,
        unit: "Queues"
    },
    {
        question: "What is the purpose of a buffer queue?",
        options: ["Hold items awaiting processing", "Permanently sort all data", "Eliminate producers", "Remove all latency"],
        correct: 0,
        unit: "Queues"
    },
    {
        question: "What happens when a producer outruns a consumer in a finite buffer?",
        options: ["Buffer always empties", "Capacity becomes infinite", "FIFO becomes LIFO", "Buffer may fill"],
        correct: 3,
        unit: "Queues"
    },
    {
        question: "Which operation reads the front without removal?",
        options: ["Enqueue", "Rehash", "Dequeue", "Peek"],
        correct: 3,
        unit: "Queues"
    },
    {
        question: "What is the usual time for enqueue in an array circular queue with available space?",
        options: ["O(log n)", "O(1)", "O(n²)", "O(n)"],
        correct: 1,
        unit: "Queues"
    },
    {
        question: "In a circular queue of capacity 5, rear is 4. What is the next rear index?",
        options: ["4", "1", "5", "0"],
        correct: 3,
        unit: "Queues"
    },
    {
        question: "In a circular queue of capacity 7, rear is 6. What is the next rear index?",
        options: ["7", "1", "0", "6"],
        correct: 2,
        unit: "Queues"
    },
    {
        question: "In a circular queue of capacity 8, rear is 3. What is the next rear index?",
        options: ["3", "8", "4", "5"],
        correct: 2,
        unit: "Queues"
    },
    {
        question: "In a circular queue of capacity 10, rear is 9. What is the next rear index?",
        options: ["0", "9", "10", "1"],
        correct: 0,
        unit: "Queues"
    },
    {
        question: "In a circular queue of capacity 12, rear is 7. What is the next rear index?",
        options: ["12", "8", "9", "7"],
        correct: 1,
        unit: "Queues"
    },
    {
        question: "An empty FIFO queue receives 4, 7, 9. After one dequeue, what is at the front?",
        options: ["9", "4", "7", "Empty"],
        correct: 2,
        unit: "Queues"
    },
    {
        question: "An empty FIFO queue receives 11, 22, 33. After one dequeue, what is at the front?",
        options: ["11", "33", "22", "Empty"],
        correct: 2,
        unit: "Queues"
    },
    {
        question: "An empty FIFO queue receives 3, 8, 12. After one dequeue, what is at the front?",
        options: ["Empty", "3", "12", "8"],
        correct: 3,
        unit: "Queues"
    },
    {
        question: "An empty FIFO queue receives 15, 20, 25. After one dequeue, what is at the front?",
        options: ["20", "Empty", "15", "25"],
        correct: 0,
        unit: "Queues"
    },
    {
        question: "An empty FIFO queue receives 6, 10, 14. After one dequeue, what is at the front?",
        options: ["6", "10", "14", "Empty"],
        correct: 1,
        unit: "Queues"
    },
    {
        question: "A deque receives 2 at rear, 5 at front and 8 at rear. Which value is removed by delete-front?",
        options: ["8", "2", "None", "5"],
        correct: 3,
        unit: "Deque"
    },
    {
        question: "A deque receives 1 at rear, 4 at front and 7 at rear. Which value is removed by delete-front?",
        options: ["1", "None", "4", "7"],
        correct: 2,
        unit: "Deque"
    },
    {
        question: "A deque receives 3 at rear, 6 at front and 9 at rear. Which value is removed by delete-front?",
        options: ["9", "None", "6", "3"],
        correct: 2,
        unit: "Deque"
    },
    {
        question: "A deque receives 10 at rear, 20 at front and 30 at rear. Which value is removed by delete-front?",
        options: ["30", "20", "None", "10"],
        correct: 1,
        unit: "Deque"
    },
    {
        question: "A deque receives 12 at rear, 15 at front and 18 at rear. Which value is removed by delete-front?",
        options: ["None", "15", "12", "18"],
        correct: 1,
        unit: "Deque"
    },
    {
        question: "Jobs A, B and C have priorities 3, 1, 2; smaller number means higher priority. Which job runs first?",
        options: ["C", "All simultaneously", "A", "B"],
        correct: 3,
        unit: "Priority Queue"
    },
    {
        question: "Jobs A, B and C have priorities 8, 4, 6; smaller number means higher priority. Which job runs first?",
        options: ["A", "All simultaneously", "C", "B"],
        correct: 3,
        unit: "Priority Queue"
    },
    {
        question: "Jobs A, B and C have priorities 9, 2, 5; smaller number means higher priority. Which job runs first?",
        options: ["A", "C", "All simultaneously", "B"],
        correct: 3,
        unit: "Priority Queue"
    },
    {
        question: "Jobs A, B and C have priorities 7, 3, 4; smaller number means higher priority. Which job runs first?",
        options: ["B", "C", "A", "All simultaneously"],
        correct: 0,
        unit: "Priority Queue"
    },
    {
        question: "Jobs A, B and C have priorities 12, 6, 10; smaller number means higher priority. Which job runs first?",
        options: ["C", "B", "All simultaneously", "A"],
        correct: 1,
        unit: "Priority Queue"
    },

    // Questions 81-120: Hashing & Heaps
    {
        question: "What is the purpose of a hash function?",
        options: ["Build a tree", "Map a key to a table index", "Reverse a list", "Sort all keys"],
        correct: 1,
        unit: "Hashing"
    },
    {
        question: "When does a hash collision occur?",
        options: ["Different keys map to the same slot", "A table is empty", "A key is negative", "A key is sorted"],
        correct: 0,
        unit: "Hashing"
    },
    {
        question: "What is the load factor of a hash table?",
        options: ["Number of keys divided by slots", "Number of collisions only", "Slots divided by bytes", "Largest key divided by smallest"],
        correct: 0,
        unit: "Hashing"
    },
    {
        question: "Which method stores colliding keys in per-slot lists?",
        options: ["Heapify", "Binary search", "Separate chaining", "Linear probing"],
        correct: 2,
        unit: "Hashing"
    },
    {
        question: "Which technique searches alternative slots in the same table?",
        options: ["Heap sort", "Tree traversal", "Open addressing", "Separate chaining"],
        correct: 2,
        unit: "Hashing"
    },
    {
        question: "What is primary clustering associated with?",
        options: ["Separate chaining only", "DFS", "Linear probing", "Heap sort"],
        correct: 2,
        unit: "Hashing"
    },
    {
        question: "What does double hashing use to determine probe steps?",
        options: ["A stack", "A second hash function", "A fixed step of zero", "A tree height"],
        correct: 1,
        unit: "Hashing"
    },
    {
        question: "Why should a double-hashing step be coprime to table size?",
        options: ["To force collisions", "To avoid computing an index", "To keep the table sorted", "To allow all slots to be visited"],
        correct: 3,
        unit: "Hashing"
    },
    {
        question: "What does rehashing usually involve?",
        options: ["Reversing keys", "Sorting the old table only", "Reinserting keys into a resized table", "Deleting all keys permanently"],
        correct: 2,
        unit: "Hashing"
    },
    {
        question: "What is the mid-square hashing method based on?",
        options: ["Key length only", "Middle digits or bits of squared key", "Last inserted key", "First digit of key only"],
        correct: 1,
        unit: "Hashing"
    },
    {
        question: "What does folding hashing do?",
        options: ["Removes duplicates", "Combines groups of key digits", "Uses tree rotations", "Squares table size"],
        correct: 1,
        unit: "Hashing"
    },
    {
        question: "What is a binary heap structurally?",
        options: ["Sorted linked list", "Skewed tree only", "Arbitrary graph", "Complete binary tree"],
        correct: 3,
        unit: "Heaps"
    },
    {
        question: "Where is the minimum in a min-heap?",
        options: ["Middle level", "Last leaf", "Root", "Any fixed right child"],
        correct: 2,
        unit: "Heaps"
    },
    {
        question: "What is the worst-case time to insert into a binary heap?",
        options: ["O(log n)", "O(n log n)", "O(n) necessarily", "O(n²)"],
        correct: 0,
        unit: "Heaps"
    },
    {
        question: "What is the time to build a heap bottom-up?",
        options: ["O(n)", "O(1)", "O(log n)", "O(n²)"],
        correct: 0,
        unit: "Heaps"
    },
    {
        question: "What is the worst-case time of heap sort?",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
        correct: 1,
        unit: "Heaps"
    },
    {
        question: "Is standard in-place heap sort stable?",
        options: ["Only for all distinct keys by definition", "Only if the heap is full", "Yes, always", "No, not generally"],
        correct: 3,
        unit: "Heaps"
    },
    {
        question: "Which heap is suitable for tracking the kth largest in a stream using k entries?",
        options: ["Max-heap of all entries", "Stack", "FIFO queue", "Min-heap"],
        correct: 3,
        unit: "Heaps"
    },
    {
        question: "What operation restores heap order after root replacement?",
        options: ["Inorder traversal", "Rehash", "Sift down", "Linear probing"],
        correct: 2,
        unit: "Heaps"
    },
    {
        question: "For a zero-based binary heap, what is the left child index of i?",
        options: ["i/2", "2i", "2i-1", "2i+1"],
        correct: 3,
        unit: "Heaps"
    },
    {
        question: "Using division hashing h(k)=k mod 10, where does key 27 map?",
        options: ["0", "8", "7", "9"],
        correct: 2,
        unit: "Hashing"
    },
    {
        question: "Using division hashing h(k)=k mod 11, where does key 42 map?",
        options: ["10", "9", "1", "0"],
        correct: 1,
        unit: "Hashing"
    },
    {
        question: "Using division hashing h(k)=k mod 13, where does key 57 map?",
        options: ["6", "5", "8", "7"],
        correct: 1,
        unit: "Hashing"
    },
    {
        question: "Using division hashing h(k)=k mod 17, where does key 83 map?",
        options: ["0", "15", "1", "16"],
        correct: 1,
        unit: "Hashing"
    },
    {
        question: "Using division hashing h(k)=k mod 19, where does key 99 map?",
        options: ["5", "7", "6", "4"],
        correct: 3,
        unit: "Hashing"
    },
    {
        question: "With linear probing, key 21 hashes to an occupied slot in a table of size 10. The next slot is free. Where is it inserted?",
        options: ["4", "2", "1", "3"],
        correct: 1,
        unit: "Hashing"
    },
    {
        question: "With linear probing, key 35 hashes to an occupied slot in a table of size 11. The next slot is free. Where is it inserted?",
        options: ["5", "2", "3", "4"],
        correct: 2,
        unit: "Hashing"
    },
    {
        question: "With linear probing, key 54 hashes to an occupied slot in a table of size 13. The next slot is free. Where is it inserted?",
        options: ["4", "3", "2", "5"],
        correct: 1,
        unit: "Hashing"
    },
    {
        question: "With linear probing, key 70 hashes to an occupied slot in a table of size 17. The next slot is free. Where is it inserted?",
        options: ["5", "2", "4", "3"],
        correct: 3,
        unit: "Hashing"
    },
    {
        question: "With linear probing, key 95 hashes to an occupied slot in a table of size 19. The next slot is free. Where is it inserted?",
        options: ["0", "3", "1", "2"],
        correct: 2,
        unit: "Hashing"
    },
    {
        question: "A hash table has 5 keys and 10 slots. What is its load factor?",
        options: ["50", "2.0", "0.5", "15"],
        correct: 2,
        unit: "Hashing"
    },
    {
        question: "A hash table has 6 keys and 8 slots. What is its load factor?",
        options: ["0.75", "48", "14", "1.33"],
        correct: 0,
        unit: "Hashing"
    },
    {
        question: "A hash table has 9 keys and 12 slots. What is its load factor?",
        options: ["1.33", "0.75", "21", "108"],
        correct: 1,
        unit: "Hashing"
    },
    {
        question: "A hash table has 4 keys and 16 slots. What is its load factor?",
        options: ["4.0", "20", "64", "0.25"],
        correct: 3,
        unit: "Hashing"
    },
    {
        question: "A hash table has 7 keys and 10 slots. What is its load factor?",
        options: ["17", "70", "1.43", "0.7"],
        correct: 3,
        unit: "Hashing"
    },
    {
        question: "In a zero-based heap, what is the right child index of node 2?",
        options: ["5", "3", "6", "2"],
        correct: 2,
        unit: "Heaps"
    },
    {
        question: "In a zero-based heap, what is the right child index of node 3?",
        options: ["3", "8", "7", "4"],
        correct: 1,
        unit: "Heaps"
    },
    {
        question: "In a zero-based heap, what is the right child index of node 4?",
        options: ["9", "4", "10", "5"],
        correct: 2,
        unit: "Heaps"
    },
    {
        question: "In a zero-based heap, what is the right child index of node 5?",
        options: ["5", "6", "11", "12"],
        correct: 3,
        unit: "Heaps"
    },
    {
        question: "In a zero-based heap, what is the right child index of node 6?",
        options: ["6", "7", "14", "13"],
        correct: 2,
        unit: "Heaps"
    },

    // Questions 121-160: Trees
    {
        question: "What is a node without children called?",
        options: ["Edge", "Leaf", "Sibling", "Root always"],
        correct: 1,
        unit: "Trees"
    },
    {
        question: "What is the topmost node of a rooted tree?",
        options: ["Root", "Child", "Sibling", "Leaf"],
        correct: 0,
        unit: "Trees"
    },
    {
        question: "What is the degree of a node in a rooted tree?",
        options: ["Number of ancestors", "Number of children", "Depth", "Height of tree"],
        correct: 1,
        unit: "Trees"
    },
    {
        question: "Which traversal visits root before its subtrees?",
        options: ["Inorder", "Reverse level order", "Preorder", "Postorder"],
        correct: 2,
        unit: "Trees"
    },
    {
        question: "Which traversal visits root after both subtrees?",
        options: ["Inorder", "Preorder", "Postorder", "Breadth first"],
        correct: 2,
        unit: "Trees"
    },
    {
        question: "Which traversal visits left subtree, root, right subtree?",
        options: ["Postorder", "Level order", "Inorder", "Preorder"],
        correct: 2,
        unit: "Trees"
    },
    {
        question: "Which traversal yields ascending keys in a BST with distinct keys?",
        options: ["Level order", "Inorder", "Preorder", "Postorder"],
        correct: 1,
        unit: "Trees"
    },
    {
        question: "What causes worst-case linear search in an ordinary BST?",
        options: ["A single root only", "A complete tree", "A skewed tree", "A perfectly balanced tree"],
        correct: 2,
        unit: "Trees"
    },
    {
        question: "Why are B-trees useful for disk indexing?",
        options: ["High fanout reduces page accesses", "They are always binary", "They require one disk read per key", "They prohibit internal keys"],
        correct: 0,
        unit: "B-Trees"
    },
    {
        question: "Where can keys reside in a standard B-tree?",
        options: ["Outside nodes", "Only root", "Only leaves", "Internal and leaf nodes"],
        correct: 3,
        unit: "B-Trees"
    },
    {
        question: "What is true of all leaves in a B-tree?",
        options: ["They have equal depth", "They have equal key values", "They have no parent", "They are all red"],
        correct: 0,
        unit: "B-Trees"
    },
    {
        question: "What happens when a full B-tree node is split during insertion?",
        options: ["Root always disappears", "All keys are deleted", "Keys become unsorted", "Median key is promoted"],
        correct: 3,
        unit: "B-Trees"
    },
    {
        question: "What operation may repair B-tree underflow during deletion?",
        options: ["Borrowing or merging", "Linear probing", "Heapify", "Hashing"],
        correct: 0,
        unit: "B-Trees"
    },
    {
        question: "What is the color of the root in a standard red-black tree?",
        options: ["Blue", "Red", "Unspecified", "Black"],
        correct: 3,
        unit: "Red-Black Trees"
    },
    {
        question: "Can a red node have a red child in a valid red-black tree?",
        options: ["No", "Yes, always", "Only at root", "Only on the left"],
        correct: 0,
        unit: "Red-Black Trees"
    },
    {
        question: "What must be equal on paths from a node to descendant NIL leaves?",
        options: ["Red-node count", "Black-node count", "Total key sum", "Number of rotations"],
        correct: 1,
        unit: "Red-Black Trees"
    },
    {
        question: "What are NIL leaves considered in a red-black tree?",
        options: ["Red", "Black", "Uncolored", "Green"],
        correct: 1,
        unit: "Red-Black Trees"
    },
    {
        question: "Which operations restore red-black properties after updates?",
        options: ["Queue reversal", "Hashing and probing", "Recoloring and rotations", "Heap sort"],
        correct: 2,
        unit: "Red-Black Trees"
    },
    {
        question: "Which structure is preferable for a disk-based index with large pages?",
        options: ["Skewed BST", "Simple queue", "Stack", "B-tree"],
        correct: 3,
        unit: "Trees"
    },
    {
        question: "Which structure provides logarithmic worst-case search with frequent in-memory updates?",
        options: ["FIFO queue", "Red-black tree", "Unsorted array", "Skewed BST"],
        correct: 1,
        unit: "Trees"
    },
    {
        question: "A nonempty tree contains 5 nodes. How many edges does it have?",
        options: ["4", "5", "10", "6"],
        correct: 0,
        unit: "Trees"
    },
    {
        question: "A nonempty tree contains 8 nodes. How many edges does it have?",
        options: ["16", "8", "9", "7"],
        correct: 3,
        unit: "Trees"
    },
    {
        question: "A nonempty tree contains 12 nodes. How many edges does it have?",
        options: ["11", "12", "24", "13"],
        correct: 0,
        unit: "Trees"
    },
    {
        question: "A nonempty tree contains 20 nodes. How many edges does it have?",
        options: ["19", "40", "20", "21"],
        correct: 0,
        unit: "Trees"
    },
    {
        question: "A nonempty tree contains 30 nodes. How many edges does it have?",
        options: ["31", "60", "29", "30"],
        correct: 2,
        unit: "Trees"
    },
    {
        question: "A B-tree has minimum degree t=2. What is the maximum number of keys in a node?",
        options: ["4", "3", "1", "2"],
        correct: 1,
        unit: "B-Trees"
    },
    {
        question: "A B-tree has minimum degree t=3. What is the maximum number of keys in a node?",
        options: ["3", "5", "6", "2"],
        correct: 1,
        unit: "B-Trees"
    },
    {
        question: "A B-tree has minimum degree t=4. What is the maximum number of keys in a node?",
        options: ["4", "7", "8", "3"],
        correct: 1,
        unit: "B-Trees"
    },
    {
        question: "A B-tree has minimum degree t=5. What is the maximum number of keys in a node?",
        options: ["9", "10", "4", "5"],
        correct: 0,
        unit: "B-Trees"
    },
    {
        question: "A B-tree has minimum degree t=6. What is the maximum number of keys in a node?",
        options: ["11", "5", "12", "6"],
        correct: 0,
        unit: "B-Trees"
    },
    {
        question: "A B-tree has minimum degree t=2. What is the minimum number of keys in a non-root node?",
        options: ["1", "3", "4", "2"],
        correct: 0,
        unit: "B-Trees"
    },
    {
        question: "A B-tree has minimum degree t=3. What is the minimum number of keys in a non-root node?",
        options: ["5", "2", "6", "3"],
        correct: 1,
        unit: "B-Trees"
    },
    {
        question: "A B-tree has minimum degree t=4. What is the minimum number of keys in a non-root node?",
        options: ["3", "4", "7", "8"],
        correct: 0,
        unit: "B-Trees"
    },
    {
        question: "A B-tree has minimum degree t=5. What is the minimum number of keys in a non-root node?",
        options: ["10", "5", "9", "4"],
        correct: 3,
        unit: "B-Trees"
    },
    {
        question: "A B-tree has minimum degree t=6. What is the minimum number of keys in a non-root node?",
        options: ["11", "12", "5", "6"],
        correct: 2,
        unit: "B-Trees"
    },
    {
        question: "A binary tree has root 20, left leaf 10, right leaf 30. What is its postorder traversal?",
        options: ["20, 10, 30", "10, 20, 30", "30, 20, 10", "10, 30, 20"],
        correct: 3,
        unit: "Trees"
    },
    {
        question: "A binary tree has root 8, left leaf 4, right leaf 12. What is its postorder traversal?",
        options: ["8, 4, 12", "4, 12, 8", "4, 8, 12", "12, 8, 4"],
        correct: 1,
        unit: "Trees"
    },
    {
        question: "A binary tree has root 15, left leaf 5, right leaf 25. What is its postorder traversal?",
        options: ["5, 15, 25", "5, 25, 15", "15, 5, 25", "25, 15, 5"],
        correct: 1,
        unit: "Trees"
    },
    {
        question: "A binary tree has root 50, left leaf 40, right leaf 60. What is its postorder traversal?",
        options: ["40, 60, 50", "40, 50, 60", "50, 40, 60", "60, 50, 40"],
        correct: 0,
        unit: "Trees"
    },
    {
        question: "A binary tree has root 9, left leaf 3, right leaf 14. What is its postorder traversal?",
        options: ["14, 9, 3", "3, 9, 14", "3, 14, 9", "9, 3, 14"],
        correct: 2,
        unit: "Trees"
    },

    // Questions 161-200: Graphs
    {
        question: "What does an adjacency matrix entry represent in an unweighted graph?",
        options: ["Queue size", "Tree height", "Vertex depth", "Whether an edge exists"],
        correct: 3,
        unit: "Graphs"
    },
    {
        question: "Which representation is usually more space-efficient for sparse graphs?",
        options: ["Adjacency list", "Dense array of all paths", "Full incidence matrix always", "Adjacency matrix"],
        correct: 0,
        unit: "Graphs"
    },
    {
        question: "Which structure supports BFS?",
        options: ["Stack", "B-tree", "Heap only", "Queue"],
        correct: 3,
        unit: "Graphs"
    },
    {
        question: "Which structure supports iterative DFS?",
        options: ["Hash table only", "Circular buffer only", "FIFO queue only", "Stack"],
        correct: 3,
        unit: "Graphs"
    },
    {
        question: "What does BFS minimize in an unweighted graph?",
        options: ["Number of edges on a path", "Sum of arbitrary weights", "Number of vertices in graph", "Maximum degree"],
        correct: 0,
        unit: "Graphs"
    },
    {
        question: "Why mark vertices as visited during traversal?",
        options: ["Avoid repeated exploration", "Increase edge weights", "Sort adjacency lists", "Remove all cycles"],
        correct: 0,
        unit: "Graphs"
    },
    {
        question: "What is BFS time using adjacency lists?",
        options: ["O(E²)", "O(VE)", "O(V+E)", "O(1)"],
        correct: 2,
        unit: "Graphs"
    },
    {
        question: "What is DFS time using adjacency lists?",
        options: ["O(log V)", "O(V+E)", "O(V²E)", "O(1)"],
        correct: 1,
        unit: "Graphs"
    },
    {
        question: "Which method detects a directed cycle using DFS?",
        options: ["Track active recursion stack", "Count only vertices", "Use only vertex labels", "Sort edge weights"],
        correct: 0,
        unit: "Graphs"
    },
    {
        question: "What is an MST of a connected undirected weighted graph?",
        options: ["Minimum-weight spanning tree", "All edges sorted", "Maximum-weight cycle", "Shortest path between two vertices"],
        correct: 0,
        unit: "Graphs"
    },
    {
        question: "Which algorithm grows one tree by choosing a lightest crossing edge?",
        options: ["Boyer-Moore", "Kruskal", "DFS", "Prim"],
        correct: 3,
        unit: "Graphs"
    },
    {
        question: "Which algorithm processes edges in nondecreasing weight order?",
        options: ["Kruskal", "DFS", "Naive matching", "BFS"],
        correct: 0,
        unit: "Graphs"
    },
    {
        question: "Which structure helps Kruskal detect cycles?",
        options: ["Stack only", "Disjoint-set union", "Circular queue", "String array"],
        correct: 1,
        unit: "Graphs"
    },
    {
        question: "What does Kruskal produce on a disconnected graph?",
        options: ["A complete graph", "A shortest-path tree", "Minimum spanning forest", "One spanning tree covering all vertices"],
        correct: 2,
        unit: "Graphs"
    },
    {
        question: "Which edge weights are safe for standard Dijkstra?",
        options: ["Arbitrary negative weights", "Nonnegative weights", "Only negative weights", "Complex numbers"],
        correct: 1,
        unit: "Graphs"
    },
    {
        question: "What does relaxation do in Dijkstra?",
        options: ["Increases all distances", "Sorts vertex labels", "Updates a distance if a shorter route is found", "Deletes every visited vertex"],
        correct: 2,
        unit: "Graphs"
    },
    {
        question: "Which vertex is finalized next in standard Dijkstra?",
        options: ["Unsettled vertex with smallest tentative distance", "Last inserted vertex always", "Vertex with highest degree", "Random vertex"],
        correct: 0,
        unit: "Graphs"
    },
    {
        question: "What is the naive pattern matching worst-case time for text n and pattern m?",
        options: ["O(log n)", "O(m) always", "O(nm)", "O(1)"],
        correct: 2,
        unit: "String Matching"
    },
    {
        question: "Which direction does standard Boyer-Moore compare within a pattern alignment?",
        options: ["Middle outward always", "Right to left", "Left to right only", "Random"],
        correct: 1,
        unit: "String Matching"
    },
    {
        question: "Which Boyer-Moore heuristic uses the mismatching text character?",
        options: ["Heap property", "Bad-character rule", "FIFO rule", "Minimum cut"],
        correct: 1,
        unit: "String Matching"
    },
    {
        question: "How many edges are in a complete simple undirected graph with 4 vertices?",
        options: ["6", "3", "12", "4"],
        correct: 0,
        unit: "Graphs"
    },
    {
        question: "How many edges are in a complete simple undirected graph with 5 vertices?",
        options: ["20", "10", "5", "4"],
        correct: 1,
        unit: "Graphs"
    },
    {
        question: "How many edges are in a complete simple undirected graph with 6 vertices?",
        options: ["6", "30", "15", "5"],
        correct: 2,
        unit: "Graphs"
    },
    {
        question: "How many edges are in a complete simple undirected graph with 7 vertices?",
        options: ["7", "21", "42", "6"],
        correct: 1,
        unit: "Graphs"
    },
    {
        question: "How many edges are in a complete simple undirected graph with 8 vertices?",
        options: ["28", "8", "56", "7"],
        correct: 0,
        unit: "Graphs"
    },
    {
        question: "A connected weighted undirected graph has 6 vertices. How many edges must its MST contain?",
        options: ["7", "5", "12", "6"],
        correct: 1,
        unit: "Graphs"
    },
    {
        question: "A connected weighted undirected graph has 9 vertices. How many edges must its MST contain?",
        options: ["10", "18", "9", "8"],
        correct: 3,
        unit: "Graphs"
    },
    {
        question: "A connected weighted undirected graph has 11 vertices. How many edges must its MST contain?",
        options: ["22", "11", "12", "10"],
        correct: 3,
        unit: "Graphs"
    },
    {
        question: "A connected weighted undirected graph has 15 vertices. How many edges must its MST contain?",
        options: ["16", "14", "30", "15"],
        correct: 1,
        unit: "Graphs"
    },
    {
        question: "A connected weighted undirected graph has 21 vertices. How many edges must its MST contain?",
        options: ["42", "22", "21", "20"],
        correct: 3,
        unit: "Graphs"
    },
    {
        question: "Undirected edges AB=2, BC=3, AC=8. What is the shortest distance from A to C?",
        options: ["3", "8", "5", "2"],
        correct: 2,
        unit: "Graphs"
    },
    {
        question: "Undirected edges AB=4, BC=5, AC=12. What is the shortest distance from A to C?",
        options: ["9", "5", "12", "4"],
        correct: 0,
        unit: "Graphs"
    },
    {
        question: "Undirected edges AB=1, BC=6, AC=10. What is the shortest distance from A to C?",
        options: ["7", "6", "10", "1"],
        correct: 0,
        unit: "Graphs"
    },
    {
        question: "Undirected edges AB=3, BC=7, AC=15. What is the shortest distance from A to C?",
        options: ["3", "7", "15", "10"],
        correct: 3,
        unit: "Graphs"
    },
    {
        question: "Undirected edges AB=5, BC=8, AC=20. What is the shortest distance from A to C?",
        options: ["5", "8", "20", "13"],
        correct: 3,
        unit: "Graphs"
    },
    {
        question: "A triangle graph has edge weights 1, 4, 9. What is the weight of its minimum spanning tree?",
        options: ["10", "14", "13", "5"],
        correct: 3,
        unit: "Graphs"
    },
    {
        question: "A triangle graph has edge weights 2, 5, 11. What is the weight of its minimum spanning tree?",
        options: ["13", "16", "18", "7"],
        correct: 3,
        unit: "Graphs"
    },
    {
        question: "A triangle graph has edge weights 3, 6, 12. What is the weight of its minimum spanning tree?",
        options: ["15", "21", "18", "9"],
        correct: 3,
        unit: "Graphs"
    },
    {
        question: "A triangle graph has edge weights 4, 7, 15. What is the weight of its minimum spanning tree?",
        options: ["22", "26", "11", "19"],
        correct: 2,
        unit: "Graphs"
    },
    {
        question: "A triangle graph has edge weights 5, 9, 18. What is the weight of its minimum spanning tree?",
        options: ["23", "32", "27", "14"],
        correct: 3,
        unit: "Graphs"
    }
];
