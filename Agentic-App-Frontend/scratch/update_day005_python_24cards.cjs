const fs = require('fs');

const python24Cards = [
  {
    id: 1,
    concept: "Python Loops - Avoiding Repetition",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Avoiding Repetitive Code", 
      hint: "Executing code multiple times without repeating print()" 
    },
    back: { 
      definition: "Use a for loop.", 
      explanation: "Using range(5) causes the loop body to execute 5 times automatically instead of writing print() 5 times.", 
      codeExample: "for i in range(5):\n    print(\"Hello\")" 
    }
  },
  {
    id: 2,
    concept: "Python Loops - for Loop Structure",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Basic Structure of a for Loop", 
      hint: "Syntax for iterating over sequences" 
    },
    back: { 
      definition: "for variable in iterable:\n    # code", 
      explanation: "In this structure, the loop variable takes the next value from the iterable in each iteration.", 
      codeExample: "for i in range(5):\n    print(i)" 
    }
  },
  {
    id: 3,
    concept: "Python Loops - range(5) Output",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Output of range(5)", 
      hint: "Start value and upper bound inclusion" 
    },
    back: { 
      definition: "0, 1, 2, 3, 4", 
      explanation: "range(5) starts at 0 and stops before 5 (5 is excluded).", 
      codeExample: "for i in range(5):\n    print(i)\n# Output: 0, 1, 2, 3, 4" 
    }
  },
  {
    id: 4,
    concept: "Python Loops - range(start, stop)",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Printing Numbers 1 to 10", 
      hint: "Setting explicit start and stop parameters" 
    },
    back: { 
      definition: "for i in range(1, 11):\n    print(i)", 
      explanation: "Start at 1 and set stop parameter to 11 so 10 is included in output.", 
      codeExample: "for i in range(1, 11):\n    print(i)" 
    }
  },
  {
    id: 5,
    concept: "Python Loops - Step Parameter",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "range(2, 11, 2) Output", 
      hint: "Generating even numbers with step" 
    },
    back: { 
      definition: "2, 4, 6, 8, 10", 
      explanation: "2 is start, 11 is stop (excluded), and 2 is step increment.", 
      codeExample: "for i in range(2, 11, 2):\n    print(i)" 
    }
  },
  {
    id: 6,
    concept: "Python Loops - Iterating Over Lists",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Printing List Elements", 
      hint: "Accessing items directly in a list" 
    },
    back: { 
      definition: "for element in list_name:", 
      explanation: "Iterates over each item in the list directly without manual index tracking.", 
      codeExample: "students = [\"Aman\", \"Riya\", \"Rahul\"]\nfor student in students:\n    print(student)" 
    }
  },
  {
    id: 7,
    concept: "Python Loops - Iterating Over Strings",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Printing String Characters", 
      hint: "Strings are sequence iterables" 
    },
    back: { 
      definition: "for char in word:", 
      explanation: "Iterates over every single character in the string in sequential order.", 
      codeExample: "word = \"Python\"\nfor char in word:\n    print(char)" 
    }
  },
  {
    id: 8,
    concept: "Python Loops - Accumulator Pattern",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Summing Numbers 1 to 5", 
      hint: "Running total pattern with for loop" 
    },
    back: { 
      definition: "Initialize total = 0, add each value inside loop", 
      explanation: "The accumulator pattern initializes a total variable outside the loop and adds each value inside.", 
      codeExample: "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total) # Output: 15" 
    }
  },
  {
    id: 9,
    concept: "Python Loops - Summing List Values",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Calculating List Total", 
      hint: "Accumulating values from a list" 
    },
    back: { 
      definition: "total = 0; for num in numbers: total += num", 
      explanation: "Applies the accumulator pattern directly to list elements.", 
      codeExample: "numbers = [10, 20, 30, 40]\ntotal = 0\nfor number in numbers:\n    total += number\nprint(total) # Output: 100" 
    }
  },
  {
    id: 10,
    concept: "Python Loops - while Loop Structure",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Basic Structure of a while Loop", 
      hint: "Condition-based repetition" 
    },
    back: { 
      definition: "while condition:\n    # code", 
      explanation: "Executes repeatedly as long as condition evaluates to True.", 
      codeExample: "count = 1\nwhile count <= 5:\n    print(count)\n    count += 1" 
    }
  },
  {
    id: 11,
    concept: "Python Loops - Counter Update",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Importance of count += 1", 
      hint: "Preventing infinite loops" 
    },
    back: { 
      definition: "count += 1 eventually makes the condition False.", 
      explanation: "Without count += 1, count remains 1 forever and the loop runs infinitely.", 
      codeExample: "# Omitting count += 1 causes infinite execution!" 
    }
  },
  {
    id: 12,
    concept: "Python Loops - while Loop Counting",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Printing 1 to 10 with while", 
      hint: "Using counter variable with condition" 
    },
    back: { 
      definition: "count = 1; while count <= 10: print(count); count += 1", 
      explanation: "Increments count by 1 in each pass until count exceeds 10.", 
      codeExample: "count = 1\nwhile count <= 10:\n    print(count)\n    count += 1" 
    }
  },
  {
    id: 13,
    concept: "Python Loops - for vs while",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Practical Difference: for vs while", 
      hint: "When to choose which loop" 
    },
    back: { 
      definition: "for = known repetition/sequence | while = condition-driven", 
      explanation: "Use for when range/sequence count is known. Use while when repeating until user input or state condition occurs.", 
      codeExample: "# for i in range(10) vs while password != '1234':" 
    }
  },
  {
    id: 14,
    concept: "Loop Control - break Keyword",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Stopping a Loop Early", 
      hint: "Terminating loop execution immediately" 
    },
    back: { 
      definition: "break", 
      explanation: "Exits the entire loop immediately, skipping all remaining iterations.", 
      codeExample: "for i in range(1, 11):\n    if i == 6:\n        break\n    print(i) # Prints 1..5" 
    }
  },
  {
    id: 15,
    concept: "Loop Control - continue Keyword",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Skipping Current Iteration", 
      hint: "Jump directly to next pass" 
    },
    back: { 
      definition: "continue", 
      explanation: "Skips remaining code in current pass and moves directly to the next iteration.", 
      codeExample: "for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i) # Prints 1, 2, 4, 5" 
    }
  },
  {
    id: 16,
    concept: "Loop Control - Identifying break vs continue",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "break vs continue Distinction", 
      hint: "Full stop vs single pass skip" 
    },
    back: { 
      definition: "break = stop entire loop | continue = skip current pass only", 
      explanation: "In 'if i == 2: continue', 2 is skipped, but iterations 3 and 4 still execute.", 
      codeExample: "for i in range(5):\n    if i == 2:\n        continue\n    print(i)" 
    }
  },
  {
    id: 17,
    concept: "Loop Control - pass Statement",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Purpose of pass Placeholder", 
      hint: "Syntax requirement without action" 
    },
    back: { 
      definition: "pass (null statement)", 
      explanation: "Does nothing; acts as a syntactical placeholder where code is required.", 
      codeExample: "for i in range(5):\n    pass # Syntax valid, no action taken" 
    }
  },
  {
    id: 18,
    concept: "Python Loops - Nested Loops Concept",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Nested Loop Definition & Example", 
      hint: "A loop placed inside another loop" 
    },
    back: { 
      definition: "A loop placed inside another loop", 
      explanation: "The inner loop executes completely for every single iteration of the outer loop.", 
      codeExample: "for i in range(3):\n    for j in range(3):\n        print(i, j)" 
    }
  },
  {
    id: 19,
    concept: "Python Loops - Nested Iterations Count",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Calculating Nested Iterations", 
      hint: "Outer iterations times inner iterations" 
    },
    back: { 
      definition: "12 iterations (3 × 4)", 
      explanation: "Outer runs 3 times. For each outer pass, inner runs 4 times (3 × 4 = 12 total).", 
      codeExample: "for i in range(3):\n    for j in range(4):\n        print(i, j)" 
    }
  },
  {
    id: 20,
    concept: "Python Loops - Star Triangle Pattern",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Printing Star Triangle Pattern", 
      hint: "Nested loop with dynamic range(i)" 
    },
    back: { 
      definition: "Outer loop for rows, inner loop for stars", 
      explanation: "Inner loop range depends on outer loop index 'i' to print increasing stars per line.", 
      codeExample: "for i in range(1, 5):\n    for j in range(i):\n        print(\"*\", end=\"\")\n    print()" 
    }
  },
  {
    id: 21,
    concept: "Python Loops - Filtering Even Numbers",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Filtering Even Numbers from List", 
      hint: "Loop + Modulo operator pattern" 
    },
    back: { 
      definition: "for number in numbers: if number % 2 == 0: print(number)", 
      explanation: "Checks if remainder is 0 (number % 2 == 0) before printing.", 
      codeExample: "numbers = [1, 2, 3, 4, 5, 6]\nfor number in numbers:\n    if number % 2 == 0:\n        print(number)" 
    }
  },
  {
    id: 22,
    concept: "Python Loops - Student Attendance Counter",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Counting Present Students ('P')", 
      hint: "Loop + Counter + Condition pattern" 
    },
    back: { 
      definition: "Initialize present = 0, loop list, increment on 'P'", 
      explanation: "Iterates status in attendance list and increments present counter on match.", 
      codeExample: "attendance = [\"P\", \"P\", \"A\", \"P\", \"A\"]\npresent = 0\nfor status in attendance:\n    if status == \"P\":\n        present += 1\nprint(present) # Output: 3" 
    }
  },
  {
    id: 23,
    concept: "Python Loops - Menu Loop Pattern",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Interactive Menu with while True", 
      hint: "Repeated menu display with break on exit" 
    },
    back: { 
      definition: "while True loop with break on exit choice", 
      explanation: "while True runs infinitely until user inputs exit choice ('3'), triggering break.", 
      codeExample: "while True:\n    print(\"1. View\\n2. Mark\\n3. Exit\")\n    choice = input(\"Choice: \")\n    if choice == \"3\":\n        break" 
    }
  },
  {
    id: 24,
    concept: "Python Loops - Combined Attendance Tracker",
    category: "Python Foundation (Day 005)",
    front: { 
      title: "Combined Attendance Tracker Architecture", 
      hint: "while True menu + for loop + if condition + break" 
    },
    back: { 
      definition: "Combines while menu, for iteration, if filter, counter, and break", 
      explanation: "while loops menu; for iterates attendance; if filters 'P'; += counts; break exits.", 
      codeExample: "attendance = [\"P\", \"P\", \"A\", \"P\", \"A\"]\nwhile True:\n    print(\"\\n1. View\\n2. Count\\n3. Exit\")\n    choice = input(\"Enter choice: \")\n    if choice == \"1\":\n        for status in attendance: print(status)\n    elif choice == \"2\":\n        present = 0\n        for status in attendance:\n            if status == \"P\": present += 1\n        print(\"Present:\", present)\n    elif choice == \"3\":\n        break" 
    }
  }
];

let code = fs.readFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', 'utf8');

const pythonRegex = /("day005":[\s\S]*?"python_mission":\s*)\[[\s\S]*?\](\s*,\s*"dsa_mission")/m;
const newPythonStr = `$1${JSON.stringify(python24Cards, null, 8)}$2`;

code = code.replace(pythonRegex, newPythonStr);
fs.writeFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', code, 'utf8');
console.log('✅ Successfully replaced Day 005 Python flashcards with 24 code-focused English cards!');
