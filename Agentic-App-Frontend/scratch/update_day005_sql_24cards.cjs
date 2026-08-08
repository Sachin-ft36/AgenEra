const fs = require('fs');

const sql24Cards = [
  {
    id: 1,
    concept: "SQL JOIN - Main Purpose",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Main Purpose of SQL JOIN", 
      hint: "Combining data from multiple related tables" 
    },
    back: { 
      definition: "To combine data from two or more related tables into a single result set.", 
      explanation: "Combines rows from related tables based on matching key columns.", 
      codeExample: "SELECT * FROM table1 JOIN table2 ON table1.id = table2.id;" 
    }
  },
  {
    id: 2,
    concept: "SQL INNER JOIN - Definition",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "What does INNER JOIN do?", 
      hint: "Matching rows inclusion rule" 
    },
    back: { 
      definition: "Returns only the rows that have matching values in both tables.", 
      explanation: "Central focus of Day 005 SQL Mission.", 
      codeExample: "SELECT *\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id;" 
    }
  },
  {
    id: 3,
    concept: "SQL INNER JOIN - Basic Syntax",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Basic Syntax of INNER JOIN", 
      hint: "SELECT ... FROM ... INNER JOIN ... ON ..." 
    },
    back: { 
      definition: "SELECT columns FROM table1 INNER JOIN table2 ON table1.column = table2.column;", 
      explanation: "The ON clause defines how the two tables are related.", 
      codeExample: "SELECT columns\nFROM table1\nINNER JOIN table2\nON table1.column = table2.column;" 
    }
  },
  {
    id: 4,
    concept: "SQL INNER JOIN - Joining Students & Courses",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Joining Tables on Shared Foreign Key", 
      hint: "students.course_id = courses.course_id" 
    },
    back: { 
      definition: "ON students.course_id = courses.course_id", 
      explanation: "Pairs each student row with its corresponding course row based on course_id.", 
      codeExample: "SELECT *\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id;" 
    }
  },
  {
    id: 5,
    concept: "SQL ON Clause Purpose",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Purpose of the ON Clause", 
      hint: "Specifying key column matching condition" 
    },
    back: { 
      definition: "Specifies which columns must match between the two tables during the JOIN.", 
      explanation: "Defines foreign key relationship constraint.", 
      codeExample: "ON students.course_id = courses.course_id" 
    }
  },
  {
    id: 6,
    concept: "SQL INNER JOIN - Result Set Tracing",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "INNER JOIN Result Tracing Example", 
      hint: "Combining student names with course names" 
    },
    back: { 
      definition: "Sachin | Python  and  Aman | SQL", 
      explanation: "Combines rows based on matching CourseID values (101 -> Python, 102 -> SQL).", 
      codeExample: "Sachin | Python\nAman   | SQL" 
    }
  },
  {
    id: 7,
    concept: "SQL Column Selection in JOINs",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Selecting Specific Columns in JOIN", 
      hint: "Prefixing column names with table names" 
    },
    back: { 
      definition: "SELECT students.name, courses.course FROM students INNER JOIN courses ...", 
      explanation: "Explicit column selection avoids returning unnecessary or duplicate columns.", 
      codeExample: "SELECT\n    students.name,\n    courses.course\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id;" 
    }
  },
  {
    id: 8,
    concept: "SQL Qualified Column Names",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Why Use Table Name Prefixes (students.name)", 
      hint: "Resolving column ambiguity" 
    },
    back: { 
      definition: "Identifies that name column belongs specifically to the students table.", 
      explanation: "Prevents column ambiguity errors when both tables contain identical column names.", 
      codeExample: "students.name\ncourses.course" 
    }
  },
  {
    id: 9,
    concept: "SQL INNER JOIN - Filtering with WHERE",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Filtering Joined Results with WHERE", 
      hint: "INNER JOIN ... WHERE condition" 
    },
    back: { 
      definition: "Add WHERE courses.course = 'Python' after the JOIN condition.", 
      explanation: "Filters the combined result set to return only rows where course is 'Python'.", 
      codeExample: "SELECT\n    students.name,\n    courses.course\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id\nWHERE courses.course = 'Python';" 
    }
  },
  {
    id: 10,
    concept: "SQL INNER JOIN - Filtering SQL Students",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Finding Students Enrolled in SQL", 
      hint: "WHERE courses.course = 'SQL'" 
    },
    back: { 
      definition: "SELECT students.name ... WHERE courses.course = 'SQL'", 
      explanation: "Filters joined tables by course name to return students taking SQL.", 
      codeExample: "SELECT students.name\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id\nWHERE courses.course = 'SQL';" 
    }
  },
  {
    id: 11,
    concept: "SQL INNER JOIN - Sorting with ORDER BY",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Sorting JOIN Results Alphabetically", 
      hint: "ORDER BY students.name" 
    },
    back: { 
      definition: "Add ORDER BY students.name at the end of the query.", 
      explanation: "Sorts the joined records in ascending alphabetical order.", 
      codeExample: "SELECT\n    students.name,\n    courses.course\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id\nORDER BY students.name;" 
    }
  },
  {
    id: 12,
    concept: "SQL ORDER BY Direction (ASC vs DESC)",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Ascending vs Descending Sort Order", 
      hint: "ORDER BY col DESC / ASC" 
    },
    back: { 
      definition: "ORDER BY students.name DESC;", 
      explanation: "DESC sorts Z-to-A; ASC sorts A-to-Z (default if omitted).", 
      codeExample: "ORDER BY students.name DESC;\nORDER BY students.name ASC;" 
    }
  },
  {
    id: 13,
    concept: "SQL COUNT() with INNER JOIN",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Counting Records Across Joined Tables", 
      hint: "COUNT(students.StudentID) with GROUP BY" 
    },
    back: { 
      definition: "Use COUNT() to calculate total matched records per category.", 
      explanation: "Counts enrolled students per course.", 
      codeExample: "SELECT\n    courses.course,\n    COUNT(students.StudentID)\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id\nGROUP BY courses.course;" 
    }
  },
  {
    id: 14,
    concept: "SQL GROUP BY with INNER JOIN",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Grouping Joined Records", 
      hint: "GROUP BY courses.course" 
    },
    back: { 
      definition: "GROUP BY courses.course", 
      explanation: "Groups joined records by category before running aggregate calculations like COUNT().", 
      codeExample: "GROUP BY courses.course" 
    }
  },
  {
    id: 15,
    concept: "SQL Real-World Application - Student Course Dashboard",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Real-World Purpose: Student ↔ Course JOIN", 
      hint: "Retrieving student name and enrolled course together" 
    },
    back: { 
      definition: "Retrieving a student's name alongside their enrolled course details in one report.", 
      explanation: "Forms the core of Day 005 Student Course Dashboard assignment.", 
      codeExample: "Students -> Courses" 
    }
  },
  {
    id: 16,
    concept: "SQL Real-World Application - Amazon E-Commerce",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Real-World JOIN Example: Amazon Orders ↔ Customers", 
      hint: "Linking order records to customer profiles" 
    },
    back: { 
      definition: "Orders ↔ Customers", 
      explanation: "Links Orders table to Customers table using customer_id to retrieve shipping address and name.", 
      codeExample: "SELECT o.id, c.name FROM orders o JOIN customers c ON o.customer_id = c.id;" 
    }
  },
  {
    id: 17,
    concept: "SQL Real-World Application - Social Media",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Real-World JOIN Example: Instagram Users ↔ Posts", 
      hint: "Linking user accounts to published posts" 
    },
    back: { 
      definition: "Users ↔ Posts", 
      explanation: "Combines Users table with Posts table using user_id to display profile info alongside feed posts.", 
      codeExample: "SELECT u.username, p.caption FROM users u JOIN posts p ON u.id = p.user_id;" 
    }
  },
  {
    id: 18,
    concept: "SQL INNER JOIN - Non-Matching Rows Exclusion",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "What Happens to Non-Matching Rows?", 
      hint: "INNER JOIN exclusion rule" 
    },
    back: { 
      definition: "Unmatched rows are excluded from the result set.", 
      explanation: "If a student has no course_id or a course has no students, those rows are omitted in an INNER JOIN.", 
      codeExample: "-- Only matching rows appear" 
    }
  },
  {
    id: 19,
    concept: "SQL INNER JOIN vs WHERE Clause Roles",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Combining JOIN and WHERE in One Query", 
      hint: "JOIN combines tables; WHERE filters rows" 
    },
    back: { 
      definition: "INNER JOIN combines related table rows; WHERE filters the combined results.", 
      explanation: "JOIN links table1 and table2; WHERE applies search criteria on joined data.", 
      codeExample: "SELECT s.name, c.course\nFROM students s\nINNER JOIN courses c ON s.course_id = c.id\nWHERE c.course = 'Python';" 
    }
  },
  {
    id: 20,
    concept: "SQL Student-Course Alphabetical Report",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Complete Query for Alphabetical Student-Course Report", 
      hint: "SELECT + INNER JOIN + ORDER BY" 
    },
    back: { 
      definition: "SELECT s.name, c.course FROM students s INNER JOIN courses c ON s.course_id = c.id ORDER BY s.name;", 
      explanation: "Joins tables on course_id and sorts by student name.", 
      codeExample: "SELECT\n    students.name,\n    courses.course\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id\nORDER BY students.name;" 
    }
  },
  {
    id: 21,
    concept: "SQL Counting Enrolled Students in Specific Course",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Query Approach to Count Python Students", 
      hint: "INNER JOIN + WHERE + COUNT(*)" 
    },
    back: { 
      definition: "SELECT COUNT(*) FROM students INNER JOIN courses ON ... WHERE courses.course = 'Python';", 
      explanation: "INNER JOIN connects -> WHERE filters Python -> COUNT(*) computes total.", 
      codeExample: "SELECT COUNT(*)\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id\nWHERE courses.course = 'Python';" 
    }
  },
  {
    id: 22,
    concept: "SQL Table Aliasing in JOINs",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Shortening Query with Table Aliases (AS)", 
      hint: "FROM students AS s INNER JOIN courses AS c" 
    },
    back: { 
      definition: "Assign short aliases like s for students and c for courses.", 
      explanation: "Replaces long table names with short aliases throughout query.", 
      codeExample: "SELECT\n    s.name,\n    c.course\nFROM students AS s\nINNER JOIN courses AS c\nON s.course_id = c.course_id;" 
    }
  },
  {
    id: 23,
    concept: "SQL Student Course Dashboard Architecture",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "SQL Concepts Combined in Student Course Dashboard", 
      hint: "Day 005 assignment core SQL features" 
    },
    back: { 
      definition: "INNER JOIN, WHERE, ORDER BY, COUNT(), GROUP BY, and LIKE.", 
      explanation: "Combines relational joins with filtering, aggregation, and pattern matching.", 
      codeExample: "# INNER JOIN + WHERE + ORDER BY + COUNT() + GROUP BY" 
    }
  },
  {
    id: 24,
    concept: "SQL Complete Master Reusable Pattern",
    category: "SQL Mission (Day 005)",
    front: { 
      title: "Master Reusable SQL INNER JOIN Pattern", 
      hint: "SELECT ... FROM ... INNER JOIN ... ON ... WHERE ... ORDER BY ..." 
    },
    back: { 
      definition: "SELECT columns FROM table1 INNER JOIN table2 ON condition WHERE filter ORDER BY column;", 
      explanation: "1. Connect tables (JOIN ON), 2. Filter rows (WHERE), 3. Sort results (ORDER BY).", 
      codeExample: "SELECT columns\nFROM table1\nINNER JOIN table2\nON matching_condition\nWHERE filter_condition\nORDER BY sort_column;" 
    }
  }
];

let code = fs.readFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', 'utf8');

const sqlRegex = /("day005":[\s\S]*?"sql_mission":\s*)\[[\s\S]*?\](\s*,\s*"linux_mission")/m;
const newSqlStr = `$1${JSON.stringify(sql24Cards, null, 8)}$2`;

code = code.replace(sqlRegex, newSqlStr);
fs.writeFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', code, 'utf8');
console.log('✅ Successfully replaced Day 005 SQL flashcards with 24 code-focused English cards!');
