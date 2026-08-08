const fs = require('fs');

const sqlInnerJoinCards = [
  {
    id: 1,
    concept: "SQL INNER JOIN - Concept & Purpose",
    category: "SQL Mission (Day 005)",
    front: { title: "What is an INNER JOIN?", hint: "Combining matching records from two tables" },
    back: { 
      definition: "SELECT * FROM table1 INNER JOIN table2 ON table1.id = table2.id;",
      explanation: "Returns only the records that have matching values in both joined tables.",
      codeExample: "SELECT students.name, courses.course_name\nFROM students\nINNER JOIN courses\nON students.course_id = courses.id;"
    }
  },
  {
    id: 2,
    concept: "SQL INNER JOIN - ON Clause",
    category: "SQL Mission (Day 005)",
    front: { title: "The ON Clause in JOINs", hint: "Specifying the join condition" },
    back: { 
      definition: "ON table1.foreign_key = table2.primary_key",
      explanation: "Defines the column relationship used to link rows between the two tables.",
      codeExample: "SELECT orders.id, customers.name\nFROM orders\nINNER JOIN customers\nON orders.customer_id = customers.id;"
    }
  },
  {
    id: 3,
    concept: "SQL INNER JOIN - Filtering with WHERE",
    category: "SQL Mission (Day 005)",
    front: { title: "Filtering Joined Results", hint: "Using WHERE after INNER JOIN" },
    back: { 
      definition: "INNER JOIN ... WHERE condition",
      explanation: "Filters the combined result set after the matching rows are joined.",
      codeExample: "SELECT students.name, courses.course_name\nFROM students\nINNER JOIN courses\nON students.course_id = courses.id\nWHERE courses.course_name = 'Python';"
    }
  },
  {
    id: 4,
    concept: "SQL INNER JOIN - Table Aliases",
    category: "SQL Mission (Day 005)",
    front: { title: "Table Aliases in JOINs", hint: "Shortening table names (AS)" },
    back: { 
      definition: "FROM students s INNER JOIN courses c ON s.course_id = c.id",
      explanation: "Aliases make queries shorter, cleaner, and easier to read.",
      codeExample: "SELECT s.name, c.course_name\nFROM students s\nINNER JOIN courses c\nON s.course_id = c.id;"
    }
  },
  {
    id: 5,
    concept: "SQL INNER JOIN - Sorting with ORDER BY",
    category: "SQL Mission (Day 005)",
    front: { title: "Sorting JOIN Results", hint: "Using ORDER BY after JOIN" },
    back: { 
      definition: "INNER JOIN ... ORDER BY column ASC/DESC",
      explanation: "Sorts the joined records alphabetically or numerically.",
      codeExample: "SELECT s.name, c.course_name\nFROM students s\nINNER JOIN courses c\nON s.course_id = c.id\nORDER BY s.name ASC;"
    }
  },
  {
    id: 6,
    concept: "SQL INNER JOIN - Grouping with COUNT()",
    category: "SQL Mission (Day 005)",
    front: { title: "Aggregating Joined Tables", hint: "COUNT() and GROUP BY with JOIN" },
    back: { 
      definition: "SELECT c.course_name, COUNT(s.id) FROM ... GROUP BY c.course_name",
      explanation: "Counts how many records in table 1 correspond to each category in table 2.",
      codeExample: "SELECT c.course_name, COUNT(s.id) AS student_count\nFROM courses c\nINNER JOIN students s ON c.id = s.course_id\nGROUP BY c.course_name;"
    }
  },
  {
    id: 7,
    concept: "SQL INNER JOIN - Non-Matching Rows Behavior",
    category: "SQL Mission (Day 005)",
    front: { title: "What happens to non-matching rows?", hint: "INNER JOIN exclusion rule" },
    back: { 
      definition: "Non-matching rows are omitted from the output",
      explanation: "If a student has no course_id or a course has no students, those rows are not included in an INNER JOIN.",
      codeExample: "-- Only students with valid course_id appear"
    }
  },
  {
    id: 8,
    concept: "SQL INNER JOIN - Real-World Applications",
    category: "SQL Mission (Day 005)",
    front: { title: "Real-World JOIN Examples", hint: "E-commerce & Web Apps" },
    back: { 
      definition: "Orders ↔ Customers | Users ↔ Posts | Students ↔ Courses",
      explanation: "Relational databases normalize data across separate tables and connect them via JOINs.",
      codeExample: "SELECT u.username, p.title\nFROM users u\nINNER JOIN posts p ON u.id = p.user_id;"
    }
  }
];

const gitCheckoutCards = [
  {
    id: 1,
    concept: "Git Checkout - Purpose & Function",
    category: "Linux & Git (Day 005)",
    front: { title: "What does git checkout do?", hint: "Switching branches or restoring files" },
    back: { 
      definition: "git checkout <branch_name>",
      explanation: "Switches the working directory to the specified Git branch.",
      codeExample: "git checkout main\n# Switched to branch 'main'"
    }
  },
  {
    id: 2,
    concept: "Git Branch - What is a Branch?",
    category: "Linux & Git (Day 005)",
    front: { title: "What is a Git Branch?", hint: "Independent line of development" },
    back: { 
      definition: "An isolated pointer to a specific commit",
      explanation: "Allows developers to work on new features or bug fixes safely without affecting main code.",
      codeExample: "git branch\n* main\n  feature/login"
    }
  },
  {
    id: 3,
    concept: "Git Checkout - Create and Switch Branch (-b)",
    category: "Linux & Git (Day 005)",
    front: { title: "Create & Switch Branch Command", hint: "One-step branch creation" },
    back: { 
      definition: "git checkout -b <new_branch_name>",
      explanation: "Creates a new branch off current HEAD and immediately switches to it.",
      codeExample: "git checkout -b feature/login\n# Switched to a new branch 'feature/login'"
    }
  },
  {
    id: 4,
    concept: "Git Branch - Listing Local Branches",
    category: "Linux & Git (Day 005)",
    front: { title: "Viewing Local Branches", hint: "git branch command" },
    back: { 
      definition: "git branch",
      explanation: "Lists all local branches in the repository. An asterisk (*) marks the active branch.",
      codeExample: "git branch\n* feature/login\n  main\n  dev"
    }
  },
  {
    id: 5,
    concept: "Git Switch - Modern Branch Switch Command",
    category: "Linux & Git (Day 005)",
    front: { title: "Modern Replacement: git switch", hint: "Git 2.23+ dedicated command" },
    back: { 
      definition: "git switch <branch>  OR  git switch -c <new_branch>",
      explanation: "Introduced in Git 2.23 to separate branch switching from file restoration.",
      codeExample: "git switch main\ngit switch -c feature/payment"
    }
  },
  {
    id: 6,
    concept: "Git Branch - Safe Deletion (-d)",
    category: "Linux & Git (Day 005)",
    front: { title: "Deleting a Merged Branch", hint: "git branch -d command" },
    back: { 
      definition: "git branch -d <branch_name>",
      explanation: "Safely deletes a local branch if its changes have already been merged into main.",
      codeExample: "git branch -d feature/login"
    }
  },
  {
    id: 7,
    concept: "Git Branch - Force Deletion (-D)",
    category: "Linux & Git (Day 005)",
    front: { title: "Force Deleting an Unmerged Branch", hint: "git branch -D command" },
    back: { 
      definition: "git branch -D <branch_name>",
      explanation: "Forcefully deletes a branch even if it contains unmerged commits.",
      codeExample: "git branch -D feature/experimental"
    }
  },
  {
    id: 8,
    concept: "Git Checkout - Restoring Unstaged File",
    category: "Linux & Git (Day 005)",
    front: { title: "Discarding Local File Changes", hint: "git checkout -- <file>" },
    back: { 
      definition: "git checkout -- <filename>  OR  git restore <filename>",
      explanation: "Discards uncommitted working directory changes in a file, restoring it to HEAD state.",
      codeExample: "git checkout -- app.py\n# Discards edits in app.py"
    }
  }
];

let code = fs.readFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', 'utf8');

// Replace sql_mission inside "day005"
const sqlRegex = /("day005":[\s\S]*?"sql_mission":\s*)\[[\s\S]*?\](\s*,\s*"linux_mission")/m;
const newSqlStr = `$1${JSON.stringify(sqlInnerJoinCards, null, 8)}$2`;
code = code.replace(sqlRegex, newSqlStr);

// Replace linux_mission inside "day005"
const linuxRegex = /("day005":[\s\S]*?"linux_mission":\s*)\[[\s\S]*?\](\s*,\s*"ai_mission")/m;
const newLinuxStr = `$1${JSON.stringify(gitCheckoutCards, null, 8)}$2`;
code = code.replace(linuxRegex, newLinuxStr);

fs.writeFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', code, 'utf8');
console.log('✅ Successfully updated Day 005 SQL (INNER JOINs) and Git (Checkout & Branches) flashcards!');
