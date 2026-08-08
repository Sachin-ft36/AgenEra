const fs = require('fs');
const path = require('path');

const fileContent = fs.readFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', 'utf8');

const pythonCards = [
  {
    id: 1,
    concept: "Python Loops - for Loop Syntax",
    category: "Python Foundation (Day 005)",
    front: { title: "for Loop in Python", hint: "Iterating over sequences" },
    back: { definition: "for element in sequence:", explanation: "Iterates over items of any sequence (list, tuple, string, range) in order.", codeExample: "for i in range(5):\n    print(i)" }
  },
  {
    id: 2,
    concept: "Python Loops - while Loop",
    category: "Python Foundation (Day 005)",
    front: { title: "while Loop Condition", hint: "Repeated execution while condition is True" },
    back: { definition: "while condition:", explanation: "Executes statements repeatedly as long as the test condition remains True.", codeExample: "count = 3\nwhile count > 0:\n    print(count)\n    count -= 1" }
  },
  {
    id: 3,
    concept: "Loop Control - break Statement",
    category: "Python Foundation (Day 005)",
    front: { title: "break Statement", hint: "Terminating loop execution early" },
    back: { definition: "break", explanation: "Exits the innermost enclosing for or while loop immediately.", codeExample: "for num in range(10):\n    if num == 5:\n        break\n    print(num)" }
  },
  {
    id: 4,
    concept: "Loop Control - continue Statement",
    category: "Python Foundation (Day 005)",
    front: { title: "continue Statement", hint: "Skipping current iteration" },
    back: { definition: "continue", explanation: "Skips the rest of the current loop iteration and moves to the next iteration.", codeExample: "for num in range(5):\n    if num == 2:\n        continue\n    print(num) # Prints 0, 1, 3, 4" }
  },
  {
    id: 5,
    concept: "Python Loops - range() Function",
    category: "Python Foundation (Day 005)",
    front: { title: "range(start, stop, step)", hint: "Generating sequence of numbers" },
    back: { definition: "range(start, stop[, step])", explanation: "Generates an immutable sequence of numbers from start to stop (exclusive) by step.", codeExample: "for x in range(2, 10, 2):\n    print(x) # 2, 4, 6, 8" }
  },
  {
    id: 6,
    concept: "Python Loops - enumerate() Function",
    category: "Python Foundation (Day 005)",
    front: { title: "enumerate() Function", hint: "Getting index and value in loop" },
    back: { definition: "enumerate(iterable, start=0)", explanation: "Adds a counter to an iterable and returns it as an enumerate object of (index, value) tuples.", codeExample: "fruits = ['apple', 'banana']\nfor idx, val in enumerate(fruits):\n    print(idx, val)" }
  },
  {
    id: 7,
    concept: "Python Loops - zip() Function",
    category: "Python Foundation (Day 005)",
    front: { title: "zip() Parallel Iteration", hint: "Iterating two lists together" },
    back: { definition: "zip(*iterables)", explanation: "Aggregates elements from each of the iterables in parallel.", codeExample: "names = ['Alice', 'Bob']\nscores = [85, 92]\nfor name, score in zip(names, scores):\n    print(name, score)" }
  },
  {
    id: 8,
    concept: "Python Loops - else Clause in Loops",
    category: "Python Foundation (Day 005)",
    front: { title: "else Block in Loops", hint: "When does else run after loop?" },
    back: { definition: "for...else / while...else", explanation: "The else block executes only if the loop finishes naturally without encountering a break statement.", codeExample: "for n in range(5):\n    if n == 10:\n        break\nelse:\n    print('Loop completed naturally!')" }
  },
  {
    id: 9,
    concept: "Loop Control - pass Statement",
    category: "Python Foundation (Day 005)",
    front: { title: "pass Statement", hint: "Null placeholder operation" },
    back: { definition: "pass", explanation: "Does nothing; used as a syntactical placeholder when code is required.", codeExample: "for i in range(5):\n    if i == 2:\n        pass # TODO later" }
  },
  {
    id: 10,
    concept: "Python Loops - List Comprehension with Loop",
    category: "Python Foundation (Day 005)",
    front: { title: "List Comprehension Loop", hint: "Concise syntax to build lists" },
    back: { definition: "[expression for item in iterable if condition]", explanation: "Creates a new list by evaluating an expression over a loop sequence concisely.", codeExample: "evens = [x for x in range(10) if x % 2 == 0]" }
  },
  {
    id: 11,
    concept: "Python Loops - Infinite Loop Safety",
    category: "Python Foundation (Day 005)",
    front: { title: "Infinite Loop Safeguard", hint: "Preventing CPU freezes" },
    back: { definition: "while True + break condition", explanation: "Use explicit termination conditions and counters to ensure while loops do not run indefinitely.", codeExample: "while True:\n    cmd = input()\n    if cmd == 'quit':\n        break" }
  },
  {
    id: 12,
    concept: "Python Loops - Dictionary Iteration",
    category: "Python Foundation (Day 005)",
    front: { title: "Looping Over Dictionaries", hint: "Keys, values, items()" },
    back: { definition: "for key, value in dict.items():", explanation: "Iterates over key-value pairs of a dictionary efficiently.", codeExample: "scores = {'Aarav': 95, 'Dev': 88}\nfor student, score in scores.items():\n    print(student, score)" }
  },
  {
    id: 13,
    concept: "Python Loops - Nested Loops Complexity",
    category: "Python Foundation (Day 005)",
    front: { title: "Nested Loops Time Complexity", hint: "Loop inside a loop" },
    back: { definition: "O(N * M) or O(N^2)", explanation: "Running an inner loop of size M for every step of outer loop size N yields quadratic O(N^2) complexity.", codeExample: "for i in range(n):\n    for j in range(n):\n        matrix[i][j] = 0" }
  },
  {
    id: 14,
    concept: "Python Loops - Reverse Iteration",
    category: "Python Foundation (Day 005)",
    front: { title: "Reversing Loop Direction", hint: "Looping backwards" },
    back: { definition: "reversed(sequence) or range(start, stop, -1)", explanation: "Iterates over elements in reverse order without mutating original sequence.", codeExample: "for x in reversed([1, 2, 3]):\n    print(x) # 3, 2, 1" }
  },
  {
    id: 15,
    concept: "Python Loops - any() & all()",
    category: "Python Foundation (Day 005)",
    front: { title: "any() and all() Functions", hint: "Boolean loop evaluation" },
    back: { definition: "any(iterable) / all(iterable)", explanation: "any() returns True if at least one item is True; all() returns True if all items are True.", codeExample: "has_even = any(x % 2 == 0 for x in [1, 3, 4]) # True" }
  }
];

const dsaCards = [
  {
    id: 1,
    concept: "LC 217 - Contains Duplicate Problem",
    category: "DSA Mission (Day 005)",
    front: { title: "Contains Duplicate Problem", hint: "Check if array has duplicates" },
    back: { definition: "Given an integer array nums, return true if any value appears at least twice.", explanation: "Return false if every element is distinct.", codeExample: "def containsDuplicate(nums):\n    return len(nums) != len(set(nums))" }
  },
  {
    id: 2,
    concept: "DSA Hash Set - O(N) Solution",
    category: "DSA Mission (Day 005)",
    front: { title: "Hash Set Duplicate Detection", hint: "O(N) Time, O(N) Space" },
    back: { definition: "Use a Hash Set to store visited numbers", explanation: "As you iterate, if the number is already in the set, a duplicate is found immediately.", codeExample: "seen = set()\nfor num in nums:\n    if num in seen:\n        return True\n    seen.add(num)\nreturn False" }
  },
  {
    id: 3,
    concept: "DSA Sorting - O(N log N) Approach",
    category: "DSA Mission (Day 005)",
    front: { title: "Sorting Approach for Duplicates", hint: "O(N log N) Time, O(1) Space" },
    back: { definition: "Sort nums then compare adjacent elements", explanation: "If nums[i] == nums[i-1], a duplicate exists. Uses less memory at cost of speed.", codeExample: "nums.sort()\nfor i in range(1, len(nums)):\n    if nums[i] == nums[i-1]:\n        return True" }
  },
  {
    id: 4,
    concept: "DSA Hash Set - Python Set Length Trick",
    category: "DSA Mission (Day 005)",
    front: { title: "Set Length Shortcut", hint: "One line duplicate check" },
    back: { definition: "len(nums) != len(set(nums))", explanation: "Converting a list to a set strips duplicates; comparing lengths reveals if items were removed.", codeExample: "return len(nums) != len(set(nums))" }
  },
  {
    id: 5,
    concept: "DSA Time vs Space Trade-off",
    category: "DSA Mission (Day 005)",
    front: { title: "Time-Space Trade-off in Duplicates", hint: "Hash Set vs Sorting" },
    back: { definition: "Hash Set: O(N) Time, O(N) Space | Sorting: O(N log N) Time, O(1) Space", explanation: "Choose Hash Set for max speed, Sorting when RAM is constrained.", codeExample: "# Trade-off decision matrix" }
  },
  {
    id: 6,
    concept: "DSA Hash Set - Lookups Complexity",
    category: "DSA Mission (Day 005)",
    front: { title: "Hash Set Lookup Complexity", hint: "Average time for 'x in set'", "hint": "O(1) average time" },
    back: { definition: "O(1) Average Time Complexity", explanation: "Hash functions allow checking existence in constant average time.", codeExample: "if val in hash_set: # O(1) lookup" }
  },
  {
    id: 7,
    concept: "DSA Sliding Window - Duplicate in K Window",
    category: "DSA Mission (Day 005)",
    front: { title: "Contains Duplicate II (Within K)", hint: "abs(i - j) <= k" },
    back: { definition: "Maintain a sliding set of size K", explanation: "Add element, if window size > k remove oldest element. If element in window, return True.", codeExample: "window = set()\nfor i, val in enumerate(nums):\n    if val in window: return True\n    window.add(val)\n    if len(window) > k: window.remove(nums[i-k])" }
  },
  {
    id: 8,
    concept: "DSA Brute Force - Nested Loop Complexity",
    category: "DSA Mission (Day 005)",
    front: { title: "Brute Force Duplicate Search", hint: "O(N^2) Time, O(1) Space" },
    back: { definition: "Compare every pair (i, j)", explanation: "Two nested loops check all combinations, resulting in quadratic O(N^2) time complexity.", codeExample: "for i in range(n):\n    for j in range(i+1, n):\n        if nums[i] == nums[j]: return True" }
  },
  {
    id: 9,
    concept: "DSA Frequency Map - Counter Dictionary",
    category: "DSA Mission (Day 005)",
    front: { title: "Frequency Hash Map", hint: "Counting occurrences of each number" },
    back: { definition: "dict[num] = dict.get(num, 0) + 1", explanation: "Stores counts of each element. Useful when problem requires frequency count > 1.", codeExample: "freq = {}\nfor num in nums:\n    freq[num] = freq.get(num, 0) + 1" }
  },
  {
    id: 10,
    concept: "DSA Best/Worst Case Complexity",
    category: "DSA Mission (Day 005)",
    front: { title: "Best vs Worst Case (Contains Duplicate)", hint: "Early exit best case" },
    back: { definition: "Best Case: O(1) | Worst Case: O(N)", explanation: "Best case occurs if duplicate is at indices 0 and 1; worst case occurs when all elements are unique.", codeExample: "# Early exit returns immediately" }
  }
];

const sqlCards = [
  {
    id: 1,
    concept: "SQL LIMIT Clause - Restricting Row Count",
    category: "SQL Mission (Day 005)",
    front: { title: "SQL LIMIT Clause", hint: "Restricting number of output rows" },
    back: { definition: "SELECT * FROM table LIMIT n;", explanation: "Restricts the total number of records returned by the query.", codeExample: "SELECT name, salary FROM employees\nORDER BY salary DESC\nLIMIT 5;" }
  },
  {
    id: 2,
    concept: "SQL OFFSET Clause - Pagination",
    category: "SQL Mission (Day 005)",
    front: { title: "SQL OFFSET Clause", hint: "Skipping initial rows" },
    back: { definition: "SELECT * FROM table LIMIT n OFFSET m;", explanation: "Skips 'm' rows before starting to return 'n' rows for dataset pagination.", codeExample: "-- Page 2 (10 items per page)\nSELECT * FROM products\nORDER BY id\nLIMIT 10 OFFSET 10;" }
  },
  {
    id: 3,
    concept: "SQL LIMIT with ORDER BY",
    category: "SQL Mission (Day 005)",
    front: { title: "Top-N Query Pattern", hint: "Highest / Lowest N records" },
    back: { definition: "ORDER BY col DESC LIMIT N", explanation: "Guarantees deterministic top-N rows by sorting first before limiting.", codeExample: "SELECT student_name, marks FROM students\nORDER BY marks DESC\nLIMIT 3;" }
  },
  {
    id: 4,
    concept: "SQL Performance - LIMIT 1 Optimization",
    category: "SQL Mission (Day 005)",
    front: { title: "LIMIT 1 Existence Check", hint: "Stopping query scan early" },
    back: { definition: "LIMIT 1", explanation: "Stops execution as soon as the first matching record is found, saving scan time.", codeExample: "SELECT 1 FROM users\nWHERE email = 'test@example.com'\nLIMIT 1;" }
  },
  {
    id: 5,
    concept: "SQL Standard Syntax - FETCH FIRST",
    category: "SQL Mission (Day 005)",
    front: { title: "ANSI SQL FETCH FIRST", hint: "Standard alternative to LIMIT" },
    back: { definition: "OFFSET m ROWS FETCH NEXT n ROWS ONLY", explanation: "Standard SQL-2008 syntax used in PostgreSQL, Oracle, and DB2.", codeExample: "SELECT * FROM orders\nORDER BY order_date DESC\nOFFSET 0 ROWS FETCH FIRST 10 ROWS ONLY;" }
  },
  {
    id: 6,
    concept: "SQL Finding 2nd Highest Value",
    category: "SQL Mission (Day 005)",
    front: { title: "Second Highest Salary Query", hint: "ORDER BY + OFFSET 1 LIMIT 1" },
    back: { definition: "ORDER BY salary DESC LIMIT 1 OFFSET 1", explanation: "Skips the highest salary and returns the next highest.", codeExample: "SELECT salary FROM employees\nORDER BY salary DESC\nLIMIT 1 OFFSET 1;" }
  },
  {
    id: 7,
    concept: "SQL Pagination Formula",
    category: "SQL Mission (Day 005)",
    front: { title: "Pagination Calculation", hint: "Offset formula for page P" },
    back: { definition: "OFFSET = (PageNumber - 1) * PageSize", explanation: "Computes row offset for any requested page number.", codeExample: "SELECT * FROM articles\nLIMIT 20 OFFSET 40; -- Page 3 (20 per page)" }
  },
  {
    id: 8,
    concept: "SQL Order of Execution with LIMIT",
    category: "SQL Mission (Day 005)",
    front: { title: "SQL Execution Order (LIMIT)", hint: "Where does LIMIT run?" },
    back: { definition: "FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT", explanation: "LIMIT is executed last, right before final result dispatch.", codeExample: "SELECT dept, AVG(salary)\nFROM staff WHERE active=1\nGROUP BY dept HAVING AVG(salary) > 50000\nORDER BY 2 DESC LIMIT 5;" }
  }
];

const gitLinuxCards = [
  {
    id: 1,
    concept: "Vim Text Editor - Normal vs Insert Mode",
    category: "Linux & Git (Day 005)",
    front: { title: "Vim Modes", hint: "Normal Mode vs Insert Mode" },
    back: { definition: "Press 'i' for Insert Mode; Press 'Esc' for Normal Mode", explanation: "In Normal mode you issue editing commands; in Insert mode you type text.", codeExample: "i       # Enter insert mode\nEsc     # Back to normal mode" }
  },
  {
    id: 2,
    concept: "Vim Text Editor - Save and Exit",
    category: "Linux & Git (Day 005)",
    front: { title: "Vim Save & Quit", hint: "Saving changes and exiting" },
    back: { definition: ":wq or :x", explanation: "Write (save) file to disk and quit Vim.", codeExample: ":wq     # Save and exit\n:q!     # Force quit without saving" }
  },
  {
    id: 3,
    concept: "Nano Text Editor Basics",
    category: "Linux & Git (Day 005)",
    front: { title: "Nano Command Keys", hint: "Simple terminal editor shortcuts" },
    back: { definition: "Ctrl+O (Write Out) | Ctrl+X (Exit)", explanation: "Nano displays shortcut keys at the bottom of the screen.", codeExample: "nano script.py\n# Edit text\nCtrl+O Enter # Save\nCtrl+X       # Exit" }
  },
  {
    id: 4,
    concept: "Git Branching - List Branches",
    category: "Linux & Git (Day 005)",
    front: { title: "git branch", hint: "Viewing local branches" },
    back: { definition: "git branch", explanation: "Lists all local branches. The active branch is marked with an asterisk (*).", codeExample: "git branch\n* main\n  feature/login" }
  },
  {
    id: 5,
    concept: "Git Branching - Create & Switch Branch",
    category: "Linux & Git (Day 005)",
    front: { title: "git checkout -b <name>", hint: "Create and switch branch in one command" },
    back: { definition: "git checkout -b <branch_name>  OR  git switch -c <branch_name>", explanation: "Creates a new branch off current HEAD and checks it out immediately.", codeExample: "git checkout -b feature/user-auth\n# Switched to a new branch 'feature/user-auth'" }
  },
  {
    id: 6,
    concept: "Git Branching - Delete Branch",
    category: "Linux & Git (Day 005)",
    front: { title: "git branch -d", hint: "Safe deletion of merged branch" },
    back: { definition: "git branch -d <branch_name>", explanation: "Deletes local branch if it has been merged. Use -D for force delete.", codeExample: "git branch -d feature/old-feature" }
  },
  {
    id: 7,
    concept: "Vim Undo and Redo",
    category: "Linux & Git (Day 005)",
    front: { title: "Vim Undo & Redo Shortcuts", hint: "Reverting edits in Vim" },
    back: { definition: "u (Undo) | Ctrl+r (Redo)", explanation: "In Normal mode, 'u' undoes last change, 'Ctrl+r' redoes it.", codeExample: "u       # Undo last change\nCtrl+r  # Redo change" }
  },
  {
    id: 8,
    concept: "Git Branching - Switch Branch",
    category: "Linux & Git (Day 005)",
    front: { title: "git switch <branch>", hint: "Modern way to switch branches" },
    back: { definition: "git switch <branch_name>", explanation: "Switches current working directory to specified existing branch.", codeExample: "git switch main" }
  }
];

const aiCards = [
  {
    id: 1,
    concept: "AI Prompting - Structured JSON Output",
    category: "AI Foundations (Day 005)",
    front: { title: "Structured JSON Output", hint: "Forcing LLMs to return JSON" },
    back: { definition: "Provide JSON schema and key names in system prompt", explanation: "Ensures LLM response can be directly parsed via json.loads() by application code.", codeExample: "System: You are an API. Return JSON only with format: {\"result\": string, \"score\": number}" }
  },
  {
    id: 2,
    concept: "AI Prompting - Zero Markdown Backticks",
    category: "AI Foundations (Day 005)",
    front: { title: "Removing Markdown Wrappers", hint: "Preventing ```json in output" },
    back: { definition: "Constraint: Do not include ``` or markdown formatting.", explanation: "Prevents raw JSON string parsing errors caused by markdown block quotes.", codeExample: "Constraint: Output raw valid JSON string only. Do not wrap in ```json ```." }
  },
  {
    id: 3,
    concept: "AI Prompting - Few-Shot JSON Examples",
    category: "AI Foundations (Day 005)",
    front: { title: "Few-Shot JSON Prompting", hint: "Providing sample JSON pairs" },
    back: { definition: "Include 1-2 sample JSON inputs and expected outputs", explanation: "Dramatically improves schema compliance and key formatting consistency.", codeExample: "Input: 'Aarav is 24'\nOutput: {\"name\": \"Aarav\", \"age\": 24}" }
  },
  {
    id: 4,
    concept: "AI API - response_format JSON Mode",
    category: "AI Foundations (Day 005)",
    front: { title: "OpenAI JSON Mode", hint: "API parameter enforcement" },
    back: { definition: "response_format={'type': 'json_object'}", explanation: "Forces model to output valid JSON. Must also mention 'JSON' in system prompt.", codeExample: "response = client.chat.completions.create(\n    model='gpt-4o',\n    response_format={'type': 'json_object'},\n    messages=[...]\n)" }
  },
  {
    id: 5,
    concept: "AI Validation - Pydantic Schema",
    category: "AI Foundations (Day 005)",
    front: { title: "Pydantic LLM Output Validation", hint: "Python type enforcement" },
    back: { definition: "Use Pydantic BaseModel to validate parsed JSON", explanation: "Ensures missing fields or invalid types trigger clean validation errors.", codeExample: "from pydantic import BaseModel\nclass TaskResult(BaseModel):\n    title: str\n    completed: bool" }
  },
  {
    id: 6,
    concept: "AI Prompting - Temperature for JSON",
    category: "AI Foundations (Day 005)",
    front: { title: "Temperature Setting for JSON", hint: "Low temperature for strict syntax" },
    back: { definition: "Set temperature = 0.0 to 0.2", explanation: "Reduces randomness and hallucinations when strict schema matching is required.", codeExample: "temperature=0.1" }
  }
];

const projectCards = [
  {
    id: 1,
    concept: "Python Project - random.randint()",
    category: "Weekly Project (Day 005)",
    front: { title: "Generating Random Integers", hint: "random module function" },
    back: { definition: "random.randint(a, b)", explanation: "Returns a random integer N such that a <= N <= b (inclusive of both endpoints).", codeExample: "import random\ntarget = random.randint(1, 100)" }
  },
  {
    id: 2,
    concept: "Python Project - Infinite Game Loop",
    category: "Weekly Project (Day 005)",
    front: { title: "Guessing Game Main Loop", hint: "while True until correct guess" },
    back: { definition: "while True loop with break condition on win", explanation: "Keeps prompting user for guesses until the target number is matched.", codeExample: "while True:\n    guess = int(input('Guess: '))\n    attempts += 1\n    if guess == target:\n        print('You Win!'); break" }
  },
  {
    id: 3,
    concept: "Python Project - Safe Integer Input",
    category: "Weekly Project (Day 005)",
    front: { title: "Input Sanitization with try-except", hint: "Handling invalid non-numeric inputs" },
    back: { definition: "try...except ValueError", explanation: "Prevents program crash if user types letters instead of numbers.", codeExample: "try:\n    guess = int(input('Enter number: '))\nexcept ValueError:\n    print('Please enter a valid integer!')" }
  },
  {
    id: 4,
    concept: "Python Project - High/Low Feedback Logic",
    category: "Weekly Project (Day 005)",
    front: { title: "High / Low Hint Logic", hint: "Guiding user towards target" },
    back: { definition: "if guess < target: print('Too Low!') elif guess > target: print('Too High!')", explanation: "Provides directional feedback after every incorrect guess.", codeExample: "if guess < secret:\n    print('📈 Go Higher!')\nelif guess > secret:\n    print('📉 Go Lower!')" }
  }
];

const updatedDay005Obj = {
  python_mission: pythonCards,
  dsa_mission: dsaCards,
  sql_mission: sqlCards,
  linux_mission: gitLinuxCards,
  ai_mission: aiCards,
  project_mission: projectCards
};

// Replace "day005": { ... } block in FlashcardWorkspace.tsx
const day005Regex = /"day005":\s*\{[\s\S]*?\n  \},/m;

const newDay005Str = `"day005": ${JSON.stringify(updatedDay005Obj, null, 4)},`;

if (fileContent.match(day005Regex)) {
  const updatedContent = fileContent.replace(day005Regex, newDay005Str);
  fs.writeFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', updatedContent, 'utf8');
  console.log('✅ Successfully updated Day 005 flashcards with course-wise unique topics in FlashcardWorkspace.tsx!');
} else {
  console.error('❌ Could not find "day005" pattern in FlashcardWorkspace.tsx');
}
