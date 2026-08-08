const fs = require('fs');
const path = require('path');

const day007Data = {
  "id": "Day-007",
  "title": "Day 007 — Weekly Mastery Day (Review • Practice • Build • Assess)",
  "description": "Weekly Revision + Assessment + Real Project Reinforcement Day. Consolidate Day 1–6 concepts into long-term memory, solve comprehensive challenges, and build the Smart Student Management System.",
  "rewards": {
    "xp": 1000,
    "badge": "Week 1 Master Badge 🥇",
    "certificate": "Week 1 Completion Certificate 📜",
    "unlock": "Unlock Week 2 (Day 008): Collections & Advanced Python"
  },
  "missions": [
    {
      "id": "python_mission",
      "title": "Python Foundation (Revision)",
      "subtitle": "Variables → Data Types → Collections → Loops → Functions",
      "icon": "python",
      "tasks": [
        {
          "id": "01",
          "type": "video",
          "title": "1️⃣ Watch Video: Python Revision",
          "time": "30 min",
          "videos": [
            {
              "title": "Python Revision: Variables to Functions (Complete Recap)",
              "concept": "Fast-paced comprehensive review of core Python concepts learned in Week 1, from variable initialization to modular functions and error handling.",
              "youtubeId": "rfscVS0vtbw"
            }
          ]
        },
        {
          "id": "02",
          "type": "doc",
          "title": "2️⃣ Official Documentation: Revision Notes",
          "time": "30 min",
          "provider": "Python Master Docs",
          "content": "## 🐍 Python Week 1 Comprehensive Revision Notes\n\nWelcome to the Day 007 Python Master Review. Here is your quick-reference cheat sheet covering every key concept from Days 1 through 6.\n\n---\n\n### 1. Variables & Data Types\nVariables store data in memory. Python automatically infers types dynamically.\n\n```python\n# Primitive Types\nage = 22                   # int\ngpa = 3.85                 # float\nname = \"Aarav\"             # str\nis_enrolled = True          # bool\n```\n\n---\n\n### 2. Python Collections (Lists, Tuples, Sets, Dictionaries)\n\n| Data Structure | Ordered | Mutable | Duplicates Allowed | Syntax Example |\n| :--- | :--- | :--- | :--- | :--- |\n| **List** | Yes | Yes | Yes | `marks = [85, 92, 78]` |\n| **Tuple** | Yes | No | Yes | `point = (10, 20)` |\n| **Set** | No | Yes | No | `tags = {\"python\", \"ai\"}` |\n| **Dictionary** | Yes (3.7+) | Yes | Keys No, Values Yes | `student = {\"id\": 101, \"name\": \"Aarav\"}` |\n\n---\n\n### 3. Control Flow (If-Else & Loops)\n\n```python\n# Conditional Logic\nif score >= 90:\n    grade = \"A+\"\nelif score >= 75:\n    grade = \"A\"\nelse:\n    grade = \"B\"\n\n# Iteration\nfor i in range(1, 6):\n    print(f\"Iteration {i}\")\n\n# While Loop\ncount = 3\nwhile count > 0:\n    print(\"Countdown:\", count)\n    count -= 1\n```\n\n---\n\n### 4. Functions & Scope\n\n```python\ndef calculate_grade(marks):\n    \"\"\"Returns the letter grade for a numeric score.\"\"\"\n    average = sum(marks) / len(marks)\n    if average >= 80:\n        return \"Distinction\"\n    return \"Pass\"\n\nprint(calculate_grade([85, 90, 88]))\n```\n"
        },
        {
          "id": "03",
          "type": "questions",
          "title": "3️⃣ Practice Questions (15 Mixed)",
          "time": "45 min",
          "content": "## 💻 15 Mixed Revision Questions (Easy → Medium)",
          "tasks": [
            {
              "name": "Q1: Variable Swap Without Temp",
              "content": "Write Python code to swap two variables `a = 10` and `b = 20` using tuple unpacking.\n\n```python\na, b = 10, 20\na, b = b, a\nprint(a, b) # Expected: 20 10\n```"
            },
            {
              "name": "Q2: Calculate Average Marks",
              "content": "Given `marks = [78, 85, 92, 88, 95]`, write a function `get_average(lst)` to return the arithmetic mean."
            },
            {
              "name": "Q3: Filter Even Numbers",
              "content": "Write a list comprehension that takes `numbers = range(1, 21)` and creates a new list with only even numbers."
            },
            {
              "name": "Q4: Dictionary Lookup & Update",
              "content": "Create a dictionary `inventory = {'apples': 10, 'bananas': 5}`. Add `'oranges': 8` and increment `'apples'` by 5."
            },
            {
              "name": "Q5: Reverse a String Function",
              "content": "Write a function `reverse_str(s)` that returns the reversed version of string `s`."
            },
            {
              "name": "Q6: Count Vowels in Sentence",
              "content": "Write a function `count_vowels(text)` that returns the number of vowels (a, e, i, o, u) in a string."
            },
            {
              "name": "Q7: Find Maximum Value in List",
              "content": "Write a function `find_max(numbers)` without using built-in `max()`."
            },
            {
              "name": "Q8: Check Key in Dictionary",
              "content": "Write an if-else check to verify if `'email'` exists in dictionary `user = {'name': 'Dev', 'age': 24}`."
            },
            {
              "name": "Q9: Factorial via Loop",
              "content": "Write a function `factorial(n)` that returns `n!` for a given integer `n`."
            },
            {
              "name": "Q10: Remove Duplicates from List",
              "content": "Given `lst = [1, 2, 2, 3, 4, 4, 5]`, convert it to a list with unique values."
            },
            {
              "name": "Q11: FizzBuzz Logic",
              "content": "Write a loop from 1 to 15: print 'Fizz' for multiples of 3, 'Buzz' for multiples of 5, 'FizzBuzz' for both."
            },
            {
              "name": "Q12: Sum of Digits",
              "content": "Write a function `sum_digits(number)` that calculates the sum of all digits in `12345` (Result: 15)."
            },
            {
              "name": "Q13: Merge Two Dictionaries",
              "content": "Merge `dict1 = {'a': 1, 'b': 2}` and `dict2 = {'c': 3}` into a single dictionary."
            },
            {
              "name": "Q14: Default Function Parameter",
              "content": "Define `greet(name, message=\"Welcome\")` and test calling it with 1 argument and 2 arguments."
            },
            {
              "name": "Q15: Palindrome Checker Function",
              "content": "Write a function `is_palindrome(word)` that returns `True` if `word` reads the same forwards and backwards."
            }
          ]
        },
        {
          "id": "04",
          "type": "questions",
          "title": "4️⃣ Mini Challenge: Student Result Analyzer",
          "time": "20 min",
          "content": "## 🎯 Mini Challenge: Student Result Analyzer\n\nBuild a script that accepts marks for 5 students, calculates statistics, and classifies Pass/Fail.\n\n### Expected Console Output\n```text\n===== STUDENT RESULT ANALYZER =====\nHighest Marks: 95 (Student 5)\nLowest Marks: 45 (Student 2)\nClass Average: 76.4\nPass Count: 4 | Fail Count: 1\n===================================\n```"
        },
        {
          "id": "05",
          "type": "project",
          "title": "5️⃣ Code Assignment: Python Revision Console App ⭐",
          "time": "60 min",
          "content": "## Objective\nBuild a unified Python Revision Console Application combining Variables, Loops, Functions, Dictionaries, and Lists.\n\n### Key Features\n- 1. Add Student Record (ID, Name, Marks)\n- 2. View All Student Records\n- 3. Search Student by ID\n- 4. Calculate Class Statistics\n- 5. Exit App"
        },
        {
          "id": "06",
          "type": "ai_review",
          "title": "6️⃣ AI Review & Feedback",
          "time": "15 min",
          "content": "## 🤖 AI Code Mentor Prompts\nUse the AI Chat assistant on the right to review your Python Console App:\n\n- 💬 *'Explain any syntax errors or edge cases in my student result analyzer function.'*\n- ⚡ *'Suggest a cleaner way to structure my menu loop using functions.'*"
        },
        {
          "id": "07",
          "type": "quiz",
          "title": "7️⃣ Knowledge Check Quiz (20 Questions)",
          "time": "20 min",
          "questions": [
            {
              "q": "Which data structure in Python is immutable?",
              "options": ["List", "Tuple", "Dictionary", "Set"],
              "correctOption": 1,
              "explanation": "Tuples are immutable sequences in Python; their elements cannot be changed once assigned."
            },
            {
              "q": "What is the return type of `type({1, 2, 3})`?",
              "options": ["dict", "list", "set", "tuple"],
              "correctOption": 2,
              "explanation": "{1, 2, 3} creates a Set in Python."
            },
            {
              "q": "How do you add an item to the end of a List?",
              "options": ["list.add(x)", "list.append(x)", "list.insert(x)", "list.push(x)"],
              "correctOption": 1,
              "explanation": ".append(x) adds element x to the end of a list."
            },
            {
              "q": "What does `len({'a': 1, 'b': 2})` return?",
              "options": ["1", "2", "4", "Error"],
              "correctOption": 1,
              "explanation": "len() on a dictionary returns the number of key-value pairs."
            }
          ]
        },
        {
          "id": "08",
          "type": "flashcard",
          "title": "8️⃣ Spaced Repetition (25 Cards)",
          "time": "10 min",
          "content": "## 🗂 Python Flashcards Review\nReview 25 foundational Python concept flashcards."
        },
        {
          "id": "09",
          "type": "ai_summary",
          "title": "9️⃣ AI Session Summary",
          "time": "05 min",
          "content": "## 📄 Weekly Python Mastery Report\n- **Strengths:** Variables, Data Types, Control Flow\n- **Needs Focus:** Complex Dictionary Transformations\n- **Next Goal:** Advanced Functions & File I/O in Week 2"
        },
        {
          "id": "10",
          "type": "reward",
          "title": "🔟 Mission Complete 🏆",
          "time": "01 min",
          "content": "## 🎉 Python Revision Mission Complete!\nEarned **+150 XP** for completing Python Revision."
        }
      ]
    },
    {
      "id": "dsa_mission",
      "title": "DSA Mission (Revision)",
      "subtitle": "Big-O • Two Pointers • Sliding Window • Hash Maps",
      "icon": "dsa",
      "tasks": [
        {
          "id": "01",
          "type": "video",
          "title": "1️⃣ Watch Video: Top 10 Beginner DSA Review",
          "time": "25 min",
          "videos": [
            {
              "title": "Top 10 Beginner Data Structure & Algorithm Patterns Explained",
              "concept": "Reviewing core algorithmic patterns: Time Complexity, Two Pointers, Sliding Window, and Hash Map lookups.",
              "youtubeId": "8hly31xKLI0"
            }
          ]
        },
        {
          "id": "02",
          "type": "doc",
          "title": "2️⃣ Official Documentation: DSA Revision Notes",
          "time": "25 min",
          "provider": "DSA Master Notes",
          "content": "## 🧠 DSA Week 1 Patterns Cheat Sheet\n\n### 1. Big-O Complexity Hierarchy\n$$O(1) < O(\\log N) < O(N) < O(N \\log N) < O(N^2) < O(2^N)$$\n\n### 2. Two Pointers Pattern\nUsed for searching pairs in sorted arrays or reversing sequences.\n```python\nleft, right = 0, len(nums) - 1\nwhile left < right:\n    current_sum = nums[left] + nums[right]\n    if current_sum == target:\n        return [left, right]\n    elif current_sum < target:\n        left += 1\n    else:\n        right -= 1\n```\n\n### 3. Sliding Window Pattern\nUsed for contiguous subarray/substring optimization.\n```python\nleft = 0\ncurrent_sum = 0\nmax_len = 0\n\nfor right in range(len(nums)):\n    current_sum += nums[right]\n    while current_sum > k:\n        current_sum -= nums[left]\n        left += 1\n    max_len = max(max_len, right - left + 1)\n```\n"
        },
        {
          "id": "03",
          "type": "questions",
          "title": "3️⃣ Practice Questions: Problem Set",
          "time": "35 min",
          "content": "## 💻 Solve Again (Key DSA Problems)\n- 1. Two Sum ($O(N)$ Hash Map)\n- 2. Contains Duplicate ($O(N)$ Hash Set)\n- 3. Valid Anagram ($O(N)$ Frequency Map)\n- 4. Two Pointer Pair Sum\n- 5. Max Sum Subarray of Size K (Sliding Window)"
        },
        {
          "id": "04",
          "type": "questions",
          "title": "4️⃣ Mini Challenge: Find Duplicate Student IDs",
          "time": "20 min",
          "content": "## 🎯 Mini Challenge: Find Duplicate Student IDs\n\nGiven an array of student IDs `[101, 105, 103, 105, 108, 101]`, write a function that returns all duplicate IDs in $O(N)$ time complexity."
        },
        {
          "id": "05",
          "type": "project",
          "title": "5️⃣ Code Assignment: DSA Toolkit ⭐",
          "time": "45 min",
          "content": "## Objective\nBuild a single `dsa_toolkit.py` CLI module containing:\n- `has_duplicates(arr)`\n- `is_valid_anagram(s1, s2)`\n- `two_sum_sorted(arr, target)`\n- `max_subarray_sum(arr, k)`"
        },
        {
          "id": "06",
          "type": "ai_review",
          "title": "6️⃣ AI Review & Optimization",
          "time": "15 min",
          "content": "Ask AI to verify if your Two Pointer and Sliding Window solutions achieve true $O(N)$ time complexity."
        },
        {
          "id": "07",
          "type": "quiz",
          "title": "7️⃣ Knowledge Check Quiz (15 DSA Questions)",
          "time": "15 min",
          "questions": [
            {
              "q": "What is the time complexity of searching a key in a Hash Map?",
              "options": ["O(N)", "O(log N)", "O(1) average", "O(N^2)"],
              "correctOption": 2,
              "explanation": "Hash map lookups operate in O(1) average time complexity."
            }
          ]
        },
        {
          "id": "08",
          "type": "flashcard",
          "title": "8️⃣ Spaced Repetition (20 Cards)",
          "time": "10 min",
          "content": "Review 20 DSA Pattern Flashcards."
        },
        {
          "id": "09",
          "type": "ai_summary",
          "title": "9️⃣ AI Session Summary",
          "time": "05 min",
          "content": "## 📄 Weekly DSA Report\nStrong mastery over Hash Maps and Two Pointers. Ready for Binary Search & Stacks in Week 2."
        },
        {
          "id": "10",
          "type": "reward",
          "title": "🔟 Mission Complete 🏆",
          "time": "01 min",
          "content": "Earned **+150 XP** for DSA Revision!"
        }
      ]
    },
    {
      "id": "sql_mission",
      "title": "SQL Mission (Revision)",
      "subtitle": "SELECT • JOINs • Views • Indexes • Aggregations",
      "icon": "database",
      "tasks": [
        {
          "id": "01",
          "type": "video",
          "title": "1️⃣ Watch Video: SQL Complete Revision",
          "time": "25 min",
          "videos": [
            {
              "title": "SQL Queries & Relational Databases Complete Recap",
              "concept": "Reviewing SELECT queries, WHERE filters, GROUP BY aggregations, INNER/LEFT JOINs, and database indexing.",
              "youtubeId": "HXV3zeQKqGY"
            }
          ]
        },
        {
          "id": "02",
          "type": "doc",
          "title": "2️⃣ Official Documentation: SQL Revision Cheat Sheet",
          "time": "25 min",
          "provider": "SQL Master Docs",
          "content": "## 🗄 SQL Commands Cheat Sheet\n\n```sql\n-- 1. CRUD Operations\nINSERT INTO students (name, class, marks) VALUES ('Aarav', '10th', 92);\nSELECT * FROM students WHERE marks >= 80 ORDER BY marks DESC;\nUPDATE students SET marks = 95 WHERE id = 1;\nDELETE FROM students WHERE id = 5;\n\n-- 2. Aggregations & Grouping\nSELECT class, AVG(marks) as avg_score, COUNT(*) as student_count\nFROM students\nGROUP BY class\nHAVING AVG(marks) > 75;\n\n-- 3. Joins\nSELECT s.name, c.course_name\nFROM students s\nINNER JOIN enrollments e ON s.id = e.student_id\nINNER JOIN courses c ON e.course_id = c.id;\n\n-- 4. Views & Indexes\nCREATE VIEW top_performers AS\nSELECT name, marks FROM students WHERE marks >= 90;\n\nCREATE INDEX idx_student_class ON students(class);\n```\n"
        },
        {
          "id": "03",
          "type": "questions",
          "title": "3️⃣ Practice Questions: 15 SQL Queries",
          "time": "35 min",
          "content": "Practice 15 SQL query challenges in SQL Studio covering SELECT, WHERE, GROUP BY, and JOIN."
        },
        {
          "id": "04",
          "type": "questions",
          "title": "4️⃣ Mini Challenge: Library Database",
          "time": "20 min",
          "content": "Write SQL queries to find all overdue books and join `borrowers` with `books` table."
        },
        {
          "id": "05",
          "type": "project",
          "title": "5️⃣ Code Assignment: Student Management Database ⭐",
          "time": "45 min",
          "content": "Create a database schema with `students`, `courses`, and `grades` tables. Implement full CRUD, a multi-table JOIN, a VIEW for honor students, and an INDEX on student names."
        },
        {
          "id": "06",
          "type": "ai_review",
          "title": "6️⃣ AI Review: Query Optimization",
          "time": "15 min",
          "content": "Use AI assistant to review your JOIN queries and suggest INDEX optimizations."
        },
        {
          "id": "07",
          "type": "quiz",
          "title": "7️⃣ Knowledge Check Quiz (20 Questions)",
          "time": "15 min",
          "questions": [
            {
              "q": "Which SQL keyword is used to group rows that have the same values into summary rows?",
              "options": ["ORDER BY", "GROUP BY", "WHERE", "HAVING"],
              "correctOption": 1,
              "explanation": "GROUP BY is used with aggregate functions (COUNT, MAX, MIN, SUM, AVG) to group result-sets."
            }
          ]
        },
        {
          "id": "08",
          "type": "flashcard",
          "title": "8️⃣ Spaced Repetition (20 Cards)",
          "time": "10 min",
          "content": "Review 20 SQL Flashcards."
        },
        {
          "id": "09",
          "type": "ai_summary",
          "title": "9️⃣ AI Session Summary",
          "time": "05 min",
          "content": "## 📄 SQL Weekly Report\nSQL queries and Joins are solid. Next week: Subqueries & Transactions."
        },
        {
          "id": "10",
          "type": "reward",
          "title": "🔟 Mission Complete 🏆",
          "time": "01 min",
          "content": "Earned **+150 XP** for SQL Revision!"
        }
      ]
    },
    {
      "id": "linux_mission",
      "title": "Linux, Git & Terminal (Revision)",
      "subtitle": "CLI Utilities • Grep & Pipes • Git Version Control",
      "icon": "terminal",
      "tasks": [
        {
          "id": "01",
          "type": "video",
          "title": "1️⃣ Watch Video: Linux & Git Revision",
          "time": "25 min",
          "videos": [
            {
              "title": "Linux Command Line & Git Basics Master Review",
              "concept": "Reviewing terminal navigation (cd, ls, pwd, mkdir), text filtering with grep/pipes, and essential Git commands (init, add, commit, log).",
              "youtubeId": "ZtqB5_N6738"
            }
          ]
        },
        {
          "id": "02",
          "type": "doc",
          "title": "2️⃣ Official Documentation: Linux & Git Cheat Sheet",
          "time": "25 min",
          "provider": "Linux & Git Guide",
          "content": "## 🐧 Linux & Git Cheat Sheet\n\n### 1. Terminal Commands\n```bash\npwd                      # Print working directory\nls -la                   # List files including hidden\nmkdir -p project/src     # Create nested directories\ntouch app.py             # Create empty file\ngrep -rn \"ERROR\" ./logs  # Recursive search for keyword\ncat logs.txt | grep 500  # Pipe output through grep\n```\n\n### 2. Git Version Control Workflow\n```bash\ngit init                 # Initialize repository\ngit status               # Check untracked/staged files\ngit add .                # Stage all changes\ngit commit -m \"feat: Add student management module\"\ngit log --oneline        # View concise commit history\n```\n"
        },
        {
          "id": "03",
          "type": "questions",
          "title": "3️⃣ Practice Questions: 15 CLI Commands",
          "time": "30 min",
          "content": "Execute 15 terminal command challenges in the built-in Linux terminal simulator."
        },
        {
          "id": "04",
          "type": "questions",
          "title": "4️⃣ Mini Challenge: Organize Project Folder",
          "time": "20 min",
          "content": "Write a bash script to create `src/`, `tests/`, `docs/` and move all `.py` files to `src/`."
        },
        {
          "id": "05",
          "type": "project",
          "title": "5️⃣ Code Assignment: Developer Workspace Setup ⭐",
          "time": "45 min",
          "content": "Set up a clean developer repository: initialize Git, create `README.md`, structure folders, search logs with `grep`, and chain commands with pipes (`|`)."
        },
        {
          "id": "06",
          "type": "ai_review",
          "title": "6️⃣ AI Review: Terminal Command Explanation",
          "time": "15 min",
          "content": "Ask AI to explain complex `grep` regex flags and pipe chains."
        },
        {
          "id": "07",
          "type": "quiz",
          "title": "7️⃣ Knowledge Check Quiz (15 Linux Questions)",
          "time": "15 min",
          "questions": [
            {
              "q": "Which Linux command is used to output text through a filter chain?",
              "options": ["| (Pipe)", "> (Redirect)", "< (Input)", "& (Background)"],
              "correctOption": 0,
              "explanation": "The pipe operator '|' redirects the stdout of one command to the stdin of another."
            }
          ]
        },
        {
          "id": "08",
          "type": "flashcard",
          "title": "8️⃣ Spaced Repetition (20 Cards)",
          "time": "10 min",
          "content": "Review 20 CLI & Git Flashcards."
        },
        {
          "id": "09",
          "type": "ai_summary",
          "title": "9️⃣ AI Session Summary",
          "time": "05 min",
          "content": "## 📄 Linux & Git Report\nCLI fluency established. Ready for Shell Scripting in Week 2."
        },
        {
          "id": "10",
          "type": "reward",
          "title": "🔟 Mission Complete 🏆",
          "time": "01 min",
          "content": "Earned **+150 XP** for Linux & Git Revision!"
        }
      ]
    },
    {
      "id": "ai_mission",
      "title": "AI Foundations (Revision)",
      "subtitle": "LLMs • Zero-shot • Few-shot • Chain-of-Thought",
      "icon": "ai",
      "tasks": [
        {
          "id": "01",
          "type": "video",
          "title": "1️⃣ Watch Video: Prompt Engineering Masterclass",
          "time": "25 min",
          "videos": [
            {
              "title": "Prompt Engineering Complete Revision (Andrew Ng Patterns)",
              "concept": "Reviewing system prompts, few-shot examples, Chain-of-Thought reasoning, and structured JSON output constraints.",
              "youtubeId": "_ZvnD73m40o"
            }
          ]
        },
        {
          "id": "02",
          "type": "doc",
          "title": "2️⃣ Official Documentation: Prompt Engineering Guide",
          "time": "25 min",
          "provider": "AI Prompting Docs",
          "content": "## 🤖 Prompt Engineering Master Revision\n\n### 1. Key Frameworks\n- **Zero-Shot:** Direct instruction without examples.\n- **Few-Shot:** Providing 2-3 input/output pairs to guide format.\n- **Chain-of-Thought (CoT):** Asking LLMs to *\"think step-by-step\"* before producing output.\n\n### 2. Structured Prompt Template\n```text\n[Role]: You are a Senior Python Developer.\n[Context]: Reviewing student code for memory leaks.\n[Instruction]: Analyze the provided function step-by-step.\n[Constraint]: Output response in clean JSON format: {\"issue\": \"...\", \"fix\": \"...\"}\n```\n"
        },
        {
          "id": "03",
          "type": "questions",
          "title": "3️⃣ Practice Questions: 10 Prompt Refinements",
          "time": "30 min",
          "content": "Refine 10 vague prompts into structured, high-precision system prompts."
        },
        {
          "id": "04",
          "type": "questions",
          "title": "4️⃣ Mini Challenge: Prompt Engineering for Tasks",
          "time": "20 min",
          "content": "Write specialized prompts for: 1. Python Debugging, 2. SQL Query Generation, 3. Resume Summary, 4. Professional Email."
        },
        {
          "id": "05",
          "type": "project",
          "title": "5️⃣ Code Assignment: AI Prompt Library ⭐",
          "time": "45 min",
          "content": "Create a file named `prompt-library.md` containing robust, reusable prompts for Coding, SQL, Debugging, and Learning."
        },
        {
          "id": "06",
          "type": "ai_review",
          "title": "6️⃣ AI Review: Prompt Optimization",
          "time": "15 min",
          "content": "Test your prompt library against the embedded AI Chat assistant."
        },
        {
          "id": "07",
          "type": "quiz",
          "title": "7️⃣ Knowledge Check Quiz (15 AI Questions)",
          "time": "15 min",
          "questions": [
            {
              "q": "What technique instructs LLMs to break down complex tasks step-by-step?",
              "options": ["Zero-shot", "Chain of Thought (CoT)", "Fine-tuning", "RAG"],
              "correctOption": 1,
              "explanation": "Chain of Thought (CoT) prompts force the model to generate intermediate reasoning steps."
            }
          ]
        },
        {
          "id": "08",
          "type": "flashcard",
          "title": "8️⃣ Spaced Repetition (20 Cards)",
          "time": "10 min",
          "content": "Review 20 AI & Prompt Engineering Flashcards."
        },
        {
          "id": "09",
          "type": "ai_summary",
          "title": "9️⃣ AI Session Summary",
          "time": "05 min",
          "content": "## 📄 AI Foundations Report\nPrompt Engineering principles mastered. Ready for AI Agent Architecture in Week 2."
        },
        {
          "id": "10",
          "type": "reward",
          "title": "🔟 Mission Complete 🏆",
          "time": "01 min",
          "content": "Earned **+150 XP** for AI Foundations Revision!"
        }
      ]
    },
    {
      "id": "project_mission",
      "title": "Weekly Core Project — Smart Student Management System",
      "subtitle": "Full Application Build • JSON Storage • Analytics CLI (3–4 Hours)",
      "icon": "project",
      "tasks": [
        {
          "id": "01",
          "type": "project",
          "title": "Smart Student Management System Brief",
          "time": "3.5 Hours",
          "projectName": "Smart Student Management System",
          "content": "## 🚀 Weekly Core Project: Smart Student Management System\n\n### 📌 Overview\nBuild a full-featured, file-backed Python Console Application that incorporates everything learned during Week 1:\nVariables, Functions, Lists, Dictionaries, Loops, Conditionals, and JSON File Storage.\n\n---\n\n### 📂 Recommended Project Structure\n```text\nstudent-management/\n├── main.py          # Primary application entry point & CLI menu\n├── students.json    # Persistent JSON storage file\n└── README.md        # Documentation & usage instructions\n```\n\n---\n\n### ✨ Features to Build\n1. **Student Registration:** Add new students with ID, Name, Marks (Maths, Science, English).\n2. **Search Student:** Search by Student ID or Name.\n3. **Update Student:** Modify existing student marks or info.\n4. **Delete Student:** Safely remove a student record by ID.\n5. **Grade Calculator & Stats:** Auto-calculate Average, Highest, Lowest, and Pass/Fail status.\n6. **JSON Persistence:** Automatically load `students.json` on startup and save on exit.\n7. **Report Generator:** Generate a formatted text summary report.\n\n---\n\n### 💡 Starter Template (`main.py`)\n```python\nimport json\nimport os\n\nDATA_FILE = \"students.json\"\n\ndef load_data():\n    if os.path.exists(DATA_FILE):\n        with open(DATA_FILE, \"r\") as f:\n            return json.load(f)\n    return []\n\ndef save_data(students):\n    with open(DATA_FILE, \"w\") as f:\n        json.dump(students, f, indent=4)\n\ndef main_menu():\n    students = load_data()\n    while True:\n        print(\"\\n=== SMART STUDENT MANAGEMENT SYSTEM ===\")\n        print(\"1. Add Student\")\n        print(\"2. View All Students\")\n        print(\"3. Search Student\")\n        print(\"4. Class Statistics\")\n        print(\"5. Save & Exit\")\n        choice = input(\"Enter choice (1-5): \")\n        \n        if choice == \"1\":\n            sid = input(\"Enter ID: \")\n            name = input(\"Enter Name: \")\n            marks = float(input(\"Enter Marks: \"))\n            students.append({\"id\": sid, \"name\": name, \"marks\": marks})\n            print(\"✅ Student added successfully!\")\n        elif choice == \"2\":\n            print(json.dumps(students, indent=2))\n        elif choice == \"5\":\n            save_data(students)\n            print(\"💾 Data saved. Goodbye!\")\n            break\n\nif __name__ == \"__main__\":\n    main_menu()\n```\n"
        }
      ]
    }
  ]
};

const filePath = path.join(__dirname, '../public/curriculum/months/month01/week01/day007.json');
fs.writeFileSync(filePath, JSON.stringify(day007Data, null, 2), 'utf-8');
console.log('✅ Successfully generated public/curriculum/months/month01/week01/day007.json');
