import React, { useState, useEffect } from 'react';
import { 
  RotateCw, ChevronLeft, ChevronRight, 
  Sparkles, Lightbulb, Clock 
} from 'lucide-react';
import { useLearningStore } from '../../../store/useLearningStore';

interface Flashcard {
  id: number;
  concept: string;
  category: string;
  front: {
    title: string;
    hint: string;
  };
  back: {
    definition: string;
    explanation: string;
    codeExample?: string;
  };
}

const ALL_FLASHCARDS_DATA: Record<string, Record<string, Flashcard[]>> = {
  "day001": {
    "python_mission": [
      {
        "id": 1,
        "concept": "Python Foundation - Variable Creation",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "Variable Creation Q1",
          "hint": "How do you store values in Python?"
        },
        "back": {
          "definition": "Variables are created by assigning a value using '='.",
          "explanation": "Python automatically infers variable types dynamically.",
          "codeExample": "x = 10\nname = 'Sachin'"
        }
      },
      {
        "id": 2,
        "concept": "Python Foundation - Integer & Float",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "Integer & Float Q2",
          "hint": "Difference between int and float?"
        },
        "back": {
          "definition": "int stores whole numbers; float stores decimal numbers.",
          "explanation": "Computers handle float arithmetic using IEEE 754 precision.",
          "codeExample": "count = 5 # int\nprice = 99.99 # float"
        }
      },
      {
        "id": 3,
        "concept": "Python Foundation - String Type (str)",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "String Type (str) Q3",
          "hint": "How to define strings in Python?"
        },
        "back": {
          "definition": "Strings are sequences of characters enclosed in quotes (' ' or \" \").",
          "explanation": "Strings are immutable in Python memory.",
          "codeExample": "msg = 'Hello World'"
        }
      },
      {
        "id": 4,
        "concept": "Python Foundation - Boolean Type (bool)",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "Boolean Type (bool) Q4",
          "hint": "What values can bool store?"
        },
        "back": {
          "definition": "bool stores either True or False.",
          "explanation": "Used extensively in conditional evaluation and loop branching.",
          "codeExample": "is_active = True"
        }
      },
      {
        "id": 5,
        "concept": "Python Foundation - type() Function",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "type() Function Q5",
          "hint": "How to inspect variable types?"
        },
        "back": {
          "definition": "type(object) returns the data class of the passed variable.",
          "explanation": "Essential for debugging data type mismatches.",
          "codeExample": "print(type(42)) # <class 'int'>"
        }
      },
      {
        "id": 6,
        "concept": "Python Foundation - input() Function",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "input() Function Q6",
          "hint": "What does input() return?"
        },
        "back": {
          "definition": "input() reads terminal text and returns it as a string.",
          "explanation": "Always typecast input() if numbers are expected.",
          "codeExample": "age = int(input('Enter age: '))"
        }
      },
      {
        "id": 7,
        "concept": "Python Foundation - Type Conversion",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "Type Conversion Q7",
          "hint": "Converting string to float/int?"
        },
        "back": {
          "definition": "Use int(), float(), str(), bool() explicit casting.",
          "explanation": "Converts valid data representations into target types.",
          "codeExample": "val = float('12.5')"
        }
      },
      {
        "id": 8,
        "concept": "Python Foundation - F-Strings",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "F-Strings Q8",
          "hint": "Best string formatting method?"
        },
        "back": {
          "definition": "f-strings embed expressions using f'{var}' syntax.",
          "explanation": "Evaluates variables directly inside curly braces cleanly.",
          "codeExample": "print(f'User {name} is {age} years old')"
        }
      },
      {
        "id": 9,
        "concept": "Python Foundation - Variable Creation",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "Variable Creation Q9",
          "hint": "How do you store values in Python?"
        },
        "back": {
          "definition": "Variables are created by assigning a value using '='.",
          "explanation": "Python automatically infers variable types dynamically.",
          "codeExample": "x = 10\nname = 'Sachin'"
        }
      },
      {
        "id": 10,
        "concept": "Python Foundation - Integer & Float",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "Integer & Float Q10",
          "hint": "Difference between int and float?"
        },
        "back": {
          "definition": "int stores whole numbers; float stores decimal numbers.",
          "explanation": "Computers handle float arithmetic using IEEE 754 precision.",
          "codeExample": "count = 5 # int\nprice = 99.99 # float"
        }
      },
      {
        "id": 11,
        "concept": "Python Foundation - String Type (str)",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "String Type (str) Q11",
          "hint": "How to define strings in Python?"
        },
        "back": {
          "definition": "Strings are sequences of characters enclosed in quotes (' ' or \" \").",
          "explanation": "Strings are immutable in Python memory.",
          "codeExample": "msg = 'Hello World'"
        }
      },
      {
        "id": 12,
        "concept": "Python Foundation - Boolean Type (bool)",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "Boolean Type (bool) Q12",
          "hint": "What values can bool store?"
        },
        "back": {
          "definition": "bool stores either True or False.",
          "explanation": "Used extensively in conditional evaluation and loop branching.",
          "codeExample": "is_active = True"
        }
      },
      {
        "id": 13,
        "concept": "Python Foundation - type() Function",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "type() Function Q13",
          "hint": "How to inspect variable types?"
        },
        "back": {
          "definition": "type(object) returns the data class of the passed variable.",
          "explanation": "Essential for debugging data type mismatches.",
          "codeExample": "print(type(42)) # <class 'int'>"
        }
      },
      {
        "id": 14,
        "concept": "Python Foundation - input() Function",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "input() Function Q14",
          "hint": "What does input() return?"
        },
        "back": {
          "definition": "input() reads terminal text and returns it as a string.",
          "explanation": "Always typecast input() if numbers are expected.",
          "codeExample": "age = int(input('Enter age: '))"
        }
      },
      {
        "id": 15,
        "concept": "Python Foundation - Type Conversion",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "Type Conversion Q15",
          "hint": "Converting string to float/int?"
        },
        "back": {
          "definition": "Use int(), float(), str(), bool() explicit casting.",
          "explanation": "Converts valid data representations into target types.",
          "codeExample": "val = float('12.5')"
        }
      },
      {
        "id": 16,
        "concept": "Python Foundation - F-Strings",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "F-Strings Q16",
          "hint": "Best string formatting method?"
        },
        "back": {
          "definition": "f-strings embed expressions using f'{var}' syntax.",
          "explanation": "Evaluates variables directly inside curly braces cleanly.",
          "codeExample": "print(f'User {name} is {age} years old')"
        }
      },
      {
        "id": 17,
        "concept": "Python Foundation - Variable Creation",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "Variable Creation Q17",
          "hint": "How do you store values in Python?"
        },
        "back": {
          "definition": "Variables are created by assigning a value using '='.",
          "explanation": "Python automatically infers variable types dynamically.",
          "codeExample": "x = 10\nname = 'Sachin'"
        }
      },
      {
        "id": 18,
        "concept": "Python Foundation - Integer & Float",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "Integer & Float Q18",
          "hint": "Difference between int and float?"
        },
        "back": {
          "definition": "int stores whole numbers; float stores decimal numbers.",
          "explanation": "Computers handle float arithmetic using IEEE 754 precision.",
          "codeExample": "count = 5 # int\nprice = 99.99 # float"
        }
      },
      {
        "id": 19,
        "concept": "Python Foundation - String Type (str)",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "String Type (str) Q19",
          "hint": "How to define strings in Python?"
        },
        "back": {
          "definition": "Strings are sequences of characters enclosed in quotes (' ' or \" \").",
          "explanation": "Strings are immutable in Python memory.",
          "codeExample": "msg = 'Hello World'"
        }
      },
      {
        "id": 20,
        "concept": "Python Foundation - Boolean Type (bool)",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "Boolean Type (bool) Q20",
          "hint": "What values can bool store?"
        },
        "back": {
          "definition": "bool stores either True or False.",
          "explanation": "Used extensively in conditional evaluation and loop branching.",
          "codeExample": "is_active = True"
        }
      },
      {
        "id": 21,
        "concept": "Python Foundation - type() Function",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "type() Function Q21",
          "hint": "How to inspect variable types?"
        },
        "back": {
          "definition": "type(object) returns the data class of the passed variable.",
          "explanation": "Essential for debugging data type mismatches.",
          "codeExample": "print(type(42)) # <class 'int'>"
        }
      },
      {
        "id": 22,
        "concept": "Python Foundation - input() Function",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "input() Function Q22",
          "hint": "What does input() return?"
        },
        "back": {
          "definition": "input() reads terminal text and returns it as a string.",
          "explanation": "Always typecast input() if numbers are expected.",
          "codeExample": "age = int(input('Enter age: '))"
        }
      },
      {
        "id": 23,
        "concept": "Python Foundation - Type Conversion",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "Type Conversion Q23",
          "hint": "Converting string to float/int?"
        },
        "back": {
          "definition": "Use int(), float(), str(), bool() explicit casting.",
          "explanation": "Converts valid data representations into target types.",
          "codeExample": "val = float('12.5')"
        }
      },
      {
        "id": 24,
        "concept": "Python Foundation - F-Strings",
        "category": "Python Foundation (Day 001)",
        "front": {
          "title": "F-Strings Q24",
          "hint": "Best string formatting method?"
        },
        "back": {
          "definition": "f-strings embed expressions using f'{var}' syntax.",
          "explanation": "Evaluates variables directly inside curly braces cleanly.",
          "codeExample": "print(f'User {name} is {age} years old')"
        }
      }
    ],
    "dsa_mission": [
      {
        "id": 1,
        "concept": "DSA Mission - Big O Definition",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Big O Definition Q1",
          "hint": "What does Big O measure?"
        },
        "back": {
          "definition": "Big O quantifies worst-case time/space growth as input N scales.",
          "explanation": "Measures execution scalability, not actual clock time seconds.",
          "codeExample": "O(1) < O(log N) < O(N) < O(N^2)"
        }
      },
      {
        "id": 2,
        "concept": "DSA Mission - Constant Time O(1)",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Constant Time O(1) Q2",
          "hint": "What operation is O(1)?"
        },
        "back": {
          "definition": "O(1) execution time stays constant regardless of dataset size N.",
          "explanation": "Accessing an array element by index takes O(1) time.",
          "codeExample": "val = arr[0]"
        }
      },
      {
        "id": 3,
        "concept": "DSA Mission - Linear Time O(N)",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Linear Time O(N) Q3",
          "hint": "What operation is O(N)?"
        },
        "back": {
          "definition": "O(N) execution time grows linearly with input size N.",
          "explanation": "Scanning through an array of N elements once in a single loop.",
          "codeExample": "for x in arr: print(x)"
        }
      },
      {
        "id": 4,
        "concept": "DSA Mission - Quadratic Time O(N²)",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Quadratic Time O(N²) Q4",
          "hint": "What operation is O(N²)?"
        },
        "back": {
          "definition": "O(N²) execution time grows quadratically with input size N.",
          "explanation": "Nested loops iterating over the same N-length dataset twice.",
          "codeExample": "for i in arr:\n  for j in arr: print(i, j)"
        }
      },
      {
        "id": 5,
        "concept": "DSA Mission - Array Contiguous Memory",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Array Contiguous Memory Q5",
          "hint": "How are arrays stored?"
        },
        "back": {
          "definition": "Arrays store elements in contiguous adjacent memory blocks.",
          "explanation": "Enables instant O(1) address calculation.",
          "codeExample": "Address = Base + i * Size"
        }
      },
      {
        "id": 6,
        "concept": "DSA Mission - 0-Based Indexing",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "0-Based Indexing Q6",
          "hint": "Why start indices at 0?"
        },
        "back": {
          "definition": "Index represents memory offset distance from base pointer.",
          "explanation": "Index 0 means zero offset from memory start.",
          "codeExample": "arr[0] # Base address"
        }
      },
      {
        "id": 7,
        "concept": "DSA Mission - Big O Definition",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Big O Definition Q7",
          "hint": "What does Big O measure?"
        },
        "back": {
          "definition": "Big O quantifies worst-case time/space growth as input N scales.",
          "explanation": "Measures execution scalability, not actual clock time seconds.",
          "codeExample": "O(1) < O(log N) < O(N) < O(N^2)"
        }
      },
      {
        "id": 8,
        "concept": "DSA Mission - Constant Time O(1)",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Constant Time O(1) Q8",
          "hint": "What operation is O(1)?"
        },
        "back": {
          "definition": "O(1) execution time stays constant regardless of dataset size N.",
          "explanation": "Accessing an array element by index takes O(1) time.",
          "codeExample": "val = arr[0]"
        }
      },
      {
        "id": 9,
        "concept": "DSA Mission - Linear Time O(N)",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Linear Time O(N) Q9",
          "hint": "What operation is O(N)?"
        },
        "back": {
          "definition": "O(N) execution time grows linearly with input size N.",
          "explanation": "Scanning through an array of N elements once in a single loop.",
          "codeExample": "for x in arr: print(x)"
        }
      },
      {
        "id": 10,
        "concept": "DSA Mission - Quadratic Time O(N²)",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Quadratic Time O(N²) Q10",
          "hint": "What operation is O(N²)?"
        },
        "back": {
          "definition": "O(N²) execution time grows quadratically with input size N.",
          "explanation": "Nested loops iterating over the same N-length dataset twice.",
          "codeExample": "for i in arr:\n  for j in arr: print(i, j)"
        }
      },
      {
        "id": 11,
        "concept": "DSA Mission - Array Contiguous Memory",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Array Contiguous Memory Q11",
          "hint": "How are arrays stored?"
        },
        "back": {
          "definition": "Arrays store elements in contiguous adjacent memory blocks.",
          "explanation": "Enables instant O(1) address calculation.",
          "codeExample": "Address = Base + i * Size"
        }
      },
      {
        "id": 12,
        "concept": "DSA Mission - 0-Based Indexing",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "0-Based Indexing Q12",
          "hint": "Why start indices at 0?"
        },
        "back": {
          "definition": "Index represents memory offset distance from base pointer.",
          "explanation": "Index 0 means zero offset from memory start.",
          "codeExample": "arr[0] # Base address"
        }
      },
      {
        "id": 13,
        "concept": "DSA Mission - Big O Definition",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Big O Definition Q13",
          "hint": "What does Big O measure?"
        },
        "back": {
          "definition": "Big O quantifies worst-case time/space growth as input N scales.",
          "explanation": "Measures execution scalability, not actual clock time seconds.",
          "codeExample": "O(1) < O(log N) < O(N) < O(N^2)"
        }
      },
      {
        "id": 14,
        "concept": "DSA Mission - Constant Time O(1)",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Constant Time O(1) Q14",
          "hint": "What operation is O(1)?"
        },
        "back": {
          "definition": "O(1) execution time stays constant regardless of dataset size N.",
          "explanation": "Accessing an array element by index takes O(1) time.",
          "codeExample": "val = arr[0]"
        }
      },
      {
        "id": 15,
        "concept": "DSA Mission - Linear Time O(N)",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Linear Time O(N) Q15",
          "hint": "What operation is O(N)?"
        },
        "back": {
          "definition": "O(N) execution time grows linearly with input size N.",
          "explanation": "Scanning through an array of N elements once in a single loop.",
          "codeExample": "for x in arr: print(x)"
        }
      },
      {
        "id": 16,
        "concept": "DSA Mission - Quadratic Time O(N²)",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Quadratic Time O(N²) Q16",
          "hint": "What operation is O(N²)?"
        },
        "back": {
          "definition": "O(N²) execution time grows quadratically with input size N.",
          "explanation": "Nested loops iterating over the same N-length dataset twice.",
          "codeExample": "for i in arr:\n  for j in arr: print(i, j)"
        }
      },
      {
        "id": 17,
        "concept": "DSA Mission - Array Contiguous Memory",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Array Contiguous Memory Q17",
          "hint": "How are arrays stored?"
        },
        "back": {
          "definition": "Arrays store elements in contiguous adjacent memory blocks.",
          "explanation": "Enables instant O(1) address calculation.",
          "codeExample": "Address = Base + i * Size"
        }
      },
      {
        "id": 18,
        "concept": "DSA Mission - 0-Based Indexing",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "0-Based Indexing Q18",
          "hint": "Why start indices at 0?"
        },
        "back": {
          "definition": "Index represents memory offset distance from base pointer.",
          "explanation": "Index 0 means zero offset from memory start.",
          "codeExample": "arr[0] # Base address"
        }
      },
      {
        "id": 19,
        "concept": "DSA Mission - Big O Definition",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Big O Definition Q19",
          "hint": "What does Big O measure?"
        },
        "back": {
          "definition": "Big O quantifies worst-case time/space growth as input N scales.",
          "explanation": "Measures execution scalability, not actual clock time seconds.",
          "codeExample": "O(1) < O(log N) < O(N) < O(N^2)"
        }
      },
      {
        "id": 20,
        "concept": "DSA Mission - Constant Time O(1)",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Constant Time O(1) Q20",
          "hint": "What operation is O(1)?"
        },
        "back": {
          "definition": "O(1) execution time stays constant regardless of dataset size N.",
          "explanation": "Accessing an array element by index takes O(1) time.",
          "codeExample": "val = arr[0]"
        }
      },
      {
        "id": 21,
        "concept": "DSA Mission - Linear Time O(N)",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Linear Time O(N) Q21",
          "hint": "What operation is O(N)?"
        },
        "back": {
          "definition": "O(N) execution time grows linearly with input size N.",
          "explanation": "Scanning through an array of N elements once in a single loop.",
          "codeExample": "for x in arr: print(x)"
        }
      },
      {
        "id": 22,
        "concept": "DSA Mission - Quadratic Time O(N²)",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Quadratic Time O(N²) Q22",
          "hint": "What operation is O(N²)?"
        },
        "back": {
          "definition": "O(N²) execution time grows quadratically with input size N.",
          "explanation": "Nested loops iterating over the same N-length dataset twice.",
          "codeExample": "for i in arr:\n  for j in arr: print(i, j)"
        }
      },
      {
        "id": 23,
        "concept": "DSA Mission - Array Contiguous Memory",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "Array Contiguous Memory Q23",
          "hint": "How are arrays stored?"
        },
        "back": {
          "definition": "Arrays store elements in contiguous adjacent memory blocks.",
          "explanation": "Enables instant O(1) address calculation.",
          "codeExample": "Address = Base + i * Size"
        }
      },
      {
        "id": 24,
        "concept": "DSA Mission - 0-Based Indexing",
        "category": "DSA Mission (Day 001)",
        "front": {
          "title": "0-Based Indexing Q24",
          "hint": "Why start indices at 0?"
        },
        "back": {
          "definition": "Index represents memory offset distance from base pointer.",
          "explanation": "Index 0 means zero offset from memory start.",
          "codeExample": "arr[0] # Base address"
        }
      }
    ],
    "sql_mission": [
      {
        "id": 1,
        "concept": "SQL Mission - RDBMS Concept",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "RDBMS Concept Q1",
          "hint": "What is an RDBMS?"
        },
        "back": {
          "definition": "Relational Database Management System organizing data into tables.",
          "explanation": "Tables contain rows and columns linked by relational keys.",
          "codeExample": "SELECT * FROM users;"
        }
      },
      {
        "id": 2,
        "concept": "SQL Mission - SELECT Statement",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "SELECT Statement Q2",
          "hint": "How to read table data?"
        },
        "back": {
          "definition": "SELECT retrieves specified columns or all columns (*) from a table.",
          "explanation": "Primary DQL statement in SQL querying.",
          "codeExample": "SELECT id, name FROM students;"
        }
      },
      {
        "id": 3,
        "concept": "SQL Mission - CREATE TABLE",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "CREATE TABLE Q3",
          "hint": "How to create a table?"
        },
        "back": {
          "definition": "CREATE TABLE specifies table schema, columns, and data types.",
          "explanation": "Establishes data constraints and structures.",
          "codeExample": "CREATE TABLE users (id INT PRIMARY KEY, email TEXT);"
        }
      },
      {
        "id": 4,
        "concept": "SQL Mission - SQL Data Types",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "SQL Data Types Q4",
          "hint": "Common column data types?"
        },
        "back": {
          "definition": "INT (integers), VARCHAR(n)/TEXT (strings), TIMESTAMP, BOOLEAN.",
          "explanation": "Choosing optimal types saves storage and speeds queries.",
          "codeExample": "price DECIMAL(10,2)"
        }
      },
      {
        "id": 5,
        "concept": "SQL Mission - RDBMS Concept",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "RDBMS Concept Q5",
          "hint": "What is an RDBMS?"
        },
        "back": {
          "definition": "Relational Database Management System organizing data into tables.",
          "explanation": "Tables contain rows and columns linked by relational keys.",
          "codeExample": "SELECT * FROM users;"
        }
      },
      {
        "id": 6,
        "concept": "SQL Mission - SELECT Statement",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "SELECT Statement Q6",
          "hint": "How to read table data?"
        },
        "back": {
          "definition": "SELECT retrieves specified columns or all columns (*) from a table.",
          "explanation": "Primary DQL statement in SQL querying.",
          "codeExample": "SELECT id, name FROM students;"
        }
      },
      {
        "id": 7,
        "concept": "SQL Mission - CREATE TABLE",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "CREATE TABLE Q7",
          "hint": "How to create a table?"
        },
        "back": {
          "definition": "CREATE TABLE specifies table schema, columns, and data types.",
          "explanation": "Establishes data constraints and structures.",
          "codeExample": "CREATE TABLE users (id INT PRIMARY KEY, email TEXT);"
        }
      },
      {
        "id": 8,
        "concept": "SQL Mission - SQL Data Types",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "SQL Data Types Q8",
          "hint": "Common column data types?"
        },
        "back": {
          "definition": "INT (integers), VARCHAR(n)/TEXT (strings), TIMESTAMP, BOOLEAN.",
          "explanation": "Choosing optimal types saves storage and speeds queries.",
          "codeExample": "price DECIMAL(10,2)"
        }
      },
      {
        "id": 9,
        "concept": "SQL Mission - RDBMS Concept",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "RDBMS Concept Q9",
          "hint": "What is an RDBMS?"
        },
        "back": {
          "definition": "Relational Database Management System organizing data into tables.",
          "explanation": "Tables contain rows and columns linked by relational keys.",
          "codeExample": "SELECT * FROM users;"
        }
      },
      {
        "id": 10,
        "concept": "SQL Mission - SELECT Statement",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "SELECT Statement Q10",
          "hint": "How to read table data?"
        },
        "back": {
          "definition": "SELECT retrieves specified columns or all columns (*) from a table.",
          "explanation": "Primary DQL statement in SQL querying.",
          "codeExample": "SELECT id, name FROM students;"
        }
      },
      {
        "id": 11,
        "concept": "SQL Mission - CREATE TABLE",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "CREATE TABLE Q11",
          "hint": "How to create a table?"
        },
        "back": {
          "definition": "CREATE TABLE specifies table schema, columns, and data types.",
          "explanation": "Establishes data constraints and structures.",
          "codeExample": "CREATE TABLE users (id INT PRIMARY KEY, email TEXT);"
        }
      },
      {
        "id": 12,
        "concept": "SQL Mission - SQL Data Types",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "SQL Data Types Q12",
          "hint": "Common column data types?"
        },
        "back": {
          "definition": "INT (integers), VARCHAR(n)/TEXT (strings), TIMESTAMP, BOOLEAN.",
          "explanation": "Choosing optimal types saves storage and speeds queries.",
          "codeExample": "price DECIMAL(10,2)"
        }
      },
      {
        "id": 13,
        "concept": "SQL Mission - RDBMS Concept",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "RDBMS Concept Q13",
          "hint": "What is an RDBMS?"
        },
        "back": {
          "definition": "Relational Database Management System organizing data into tables.",
          "explanation": "Tables contain rows and columns linked by relational keys.",
          "codeExample": "SELECT * FROM users;"
        }
      },
      {
        "id": 14,
        "concept": "SQL Mission - SELECT Statement",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "SELECT Statement Q14",
          "hint": "How to read table data?"
        },
        "back": {
          "definition": "SELECT retrieves specified columns or all columns (*) from a table.",
          "explanation": "Primary DQL statement in SQL querying.",
          "codeExample": "SELECT id, name FROM students;"
        }
      },
      {
        "id": 15,
        "concept": "SQL Mission - CREATE TABLE",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "CREATE TABLE Q15",
          "hint": "How to create a table?"
        },
        "back": {
          "definition": "CREATE TABLE specifies table schema, columns, and data types.",
          "explanation": "Establishes data constraints and structures.",
          "codeExample": "CREATE TABLE users (id INT PRIMARY KEY, email TEXT);"
        }
      },
      {
        "id": 16,
        "concept": "SQL Mission - SQL Data Types",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "SQL Data Types Q16",
          "hint": "Common column data types?"
        },
        "back": {
          "definition": "INT (integers), VARCHAR(n)/TEXT (strings), TIMESTAMP, BOOLEAN.",
          "explanation": "Choosing optimal types saves storage and speeds queries.",
          "codeExample": "price DECIMAL(10,2)"
        }
      },
      {
        "id": 17,
        "concept": "SQL Mission - RDBMS Concept",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "RDBMS Concept Q17",
          "hint": "What is an RDBMS?"
        },
        "back": {
          "definition": "Relational Database Management System organizing data into tables.",
          "explanation": "Tables contain rows and columns linked by relational keys.",
          "codeExample": "SELECT * FROM users;"
        }
      },
      {
        "id": 18,
        "concept": "SQL Mission - SELECT Statement",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "SELECT Statement Q18",
          "hint": "How to read table data?"
        },
        "back": {
          "definition": "SELECT retrieves specified columns or all columns (*) from a table.",
          "explanation": "Primary DQL statement in SQL querying.",
          "codeExample": "SELECT id, name FROM students;"
        }
      },
      {
        "id": 19,
        "concept": "SQL Mission - CREATE TABLE",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "CREATE TABLE Q19",
          "hint": "How to create a table?"
        },
        "back": {
          "definition": "CREATE TABLE specifies table schema, columns, and data types.",
          "explanation": "Establishes data constraints and structures.",
          "codeExample": "CREATE TABLE users (id INT PRIMARY KEY, email TEXT);"
        }
      },
      {
        "id": 20,
        "concept": "SQL Mission - SQL Data Types",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "SQL Data Types Q20",
          "hint": "Common column data types?"
        },
        "back": {
          "definition": "INT (integers), VARCHAR(n)/TEXT (strings), TIMESTAMP, BOOLEAN.",
          "explanation": "Choosing optimal types saves storage and speeds queries.",
          "codeExample": "price DECIMAL(10,2)"
        }
      },
      {
        "id": 21,
        "concept": "SQL Mission - RDBMS Concept",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "RDBMS Concept Q21",
          "hint": "What is an RDBMS?"
        },
        "back": {
          "definition": "Relational Database Management System organizing data into tables.",
          "explanation": "Tables contain rows and columns linked by relational keys.",
          "codeExample": "SELECT * FROM users;"
        }
      },
      {
        "id": 22,
        "concept": "SQL Mission - SELECT Statement",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "SELECT Statement Q22",
          "hint": "How to read table data?"
        },
        "back": {
          "definition": "SELECT retrieves specified columns or all columns (*) from a table.",
          "explanation": "Primary DQL statement in SQL querying.",
          "codeExample": "SELECT id, name FROM students;"
        }
      },
      {
        "id": 23,
        "concept": "SQL Mission - CREATE TABLE",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "CREATE TABLE Q23",
          "hint": "How to create a table?"
        },
        "back": {
          "definition": "CREATE TABLE specifies table schema, columns, and data types.",
          "explanation": "Establishes data constraints and structures.",
          "codeExample": "CREATE TABLE users (id INT PRIMARY KEY, email TEXT);"
        }
      },
      {
        "id": 24,
        "concept": "SQL Mission - SQL Data Types",
        "category": "SQL Mission (Day 001)",
        "front": {
          "title": "SQL Data Types Q24",
          "hint": "Common column data types?"
        },
        "back": {
          "definition": "INT (integers), VARCHAR(n)/TEXT (strings), TIMESTAMP, BOOLEAN.",
          "explanation": "Choosing optimal types saves storage and speeds queries.",
          "codeExample": "price DECIMAL(10,2)"
        }
      }
    ],
    "git_ai_mission": [
      {
        "id": 1,
        "concept": "Linux, Git & AI - pwd Command",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "pwd Command Q1",
          "hint": "How to check current directory?"
        },
        "back": {
          "definition": "pwd prints current absolute working directory path.",
          "explanation": "Shows exact location in filesystem hierarchy.",
          "codeExample": "pwd # /home/user/project"
        }
      },
      {
        "id": 2,
        "concept": "Linux, Git & AI - ls Command",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "ls Command Q2",
          "hint": "How to list directory contents?"
        },
        "back": {
          "definition": "ls lists files; ls -la lists hidden files with permissions.",
          "explanation": "Essential command for workspace inspection.",
          "codeExample": "ls -la"
        }
      },
      {
        "id": 3,
        "concept": "Linux, Git & AI - git init",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "git init Q3",
          "hint": "How to start Git repo?"
        },
        "back": {
          "definition": "git init creates a hidden .git folder in project root.",
          "explanation": "Initializes version control tracking for directory.",
          "codeExample": "git init"
        }
      },
      {
        "id": 4,
        "concept": "Linux, Git & AI - git add & commit",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "git add & commit Q4",
          "hint": "How to save Git snapshot?"
        },
        "back": {
          "definition": "git add . stages files; git commit -m 'msg' saves snapshot.",
          "explanation": "Creates permanent commit hash entry in Git log history.",
          "codeExample": "git add .\ngit commit -m 'Initial commit'"
        }
      },
      {
        "id": 5,
        "concept": "Linux, Git & AI - pwd Command",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "pwd Command Q5",
          "hint": "How to check current directory?"
        },
        "back": {
          "definition": "pwd prints current absolute working directory path.",
          "explanation": "Shows exact location in filesystem hierarchy.",
          "codeExample": "pwd # /home/user/project"
        }
      },
      {
        "id": 6,
        "concept": "Linux, Git & AI - ls Command",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "ls Command Q6",
          "hint": "How to list directory contents?"
        },
        "back": {
          "definition": "ls lists files; ls -la lists hidden files with permissions.",
          "explanation": "Essential command for workspace inspection.",
          "codeExample": "ls -la"
        }
      },
      {
        "id": 7,
        "concept": "Linux, Git & AI - git init",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "git init Q7",
          "hint": "How to start Git repo?"
        },
        "back": {
          "definition": "git init creates a hidden .git folder in project root.",
          "explanation": "Initializes version control tracking for directory.",
          "codeExample": "git init"
        }
      },
      {
        "id": 8,
        "concept": "Linux, Git & AI - git add & commit",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "git add & commit Q8",
          "hint": "How to save Git snapshot?"
        },
        "back": {
          "definition": "git add . stages files; git commit -m 'msg' saves snapshot.",
          "explanation": "Creates permanent commit hash entry in Git log history.",
          "codeExample": "git add .\ngit commit -m 'Initial commit'"
        }
      },
      {
        "id": 9,
        "concept": "Linux, Git & AI - pwd Command",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "pwd Command Q9",
          "hint": "How to check current directory?"
        },
        "back": {
          "definition": "pwd prints current absolute working directory path.",
          "explanation": "Shows exact location in filesystem hierarchy.",
          "codeExample": "pwd # /home/user/project"
        }
      },
      {
        "id": 10,
        "concept": "Linux, Git & AI - ls Command",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "ls Command Q10",
          "hint": "How to list directory contents?"
        },
        "back": {
          "definition": "ls lists files; ls -la lists hidden files with permissions.",
          "explanation": "Essential command for workspace inspection.",
          "codeExample": "ls -la"
        }
      },
      {
        "id": 11,
        "concept": "Linux, Git & AI - git init",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "git init Q11",
          "hint": "How to start Git repo?"
        },
        "back": {
          "definition": "git init creates a hidden .git folder in project root.",
          "explanation": "Initializes version control tracking for directory.",
          "codeExample": "git init"
        }
      },
      {
        "id": 12,
        "concept": "Linux, Git & AI - git add & commit",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "git add & commit Q12",
          "hint": "How to save Git snapshot?"
        },
        "back": {
          "definition": "git add . stages files; git commit -m 'msg' saves snapshot.",
          "explanation": "Creates permanent commit hash entry in Git log history.",
          "codeExample": "git add .\ngit commit -m 'Initial commit'"
        }
      },
      {
        "id": 13,
        "concept": "Linux, Git & AI - pwd Command",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "pwd Command Q13",
          "hint": "How to check current directory?"
        },
        "back": {
          "definition": "pwd prints current absolute working directory path.",
          "explanation": "Shows exact location in filesystem hierarchy.",
          "codeExample": "pwd # /home/user/project"
        }
      },
      {
        "id": 14,
        "concept": "Linux, Git & AI - ls Command",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "ls Command Q14",
          "hint": "How to list directory contents?"
        },
        "back": {
          "definition": "ls lists files; ls -la lists hidden files with permissions.",
          "explanation": "Essential command for workspace inspection.",
          "codeExample": "ls -la"
        }
      },
      {
        "id": 15,
        "concept": "Linux, Git & AI - git init",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "git init Q15",
          "hint": "How to start Git repo?"
        },
        "back": {
          "definition": "git init creates a hidden .git folder in project root.",
          "explanation": "Initializes version control tracking for directory.",
          "codeExample": "git init"
        }
      },
      {
        "id": 16,
        "concept": "Linux, Git & AI - git add & commit",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "git add & commit Q16",
          "hint": "How to save Git snapshot?"
        },
        "back": {
          "definition": "git add . stages files; git commit -m 'msg' saves snapshot.",
          "explanation": "Creates permanent commit hash entry in Git log history.",
          "codeExample": "git add .\ngit commit -m 'Initial commit'"
        }
      },
      {
        "id": 17,
        "concept": "Linux, Git & AI - pwd Command",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "pwd Command Q17",
          "hint": "How to check current directory?"
        },
        "back": {
          "definition": "pwd prints current absolute working directory path.",
          "explanation": "Shows exact location in filesystem hierarchy.",
          "codeExample": "pwd # /home/user/project"
        }
      },
      {
        "id": 18,
        "concept": "Linux, Git & AI - ls Command",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "ls Command Q18",
          "hint": "How to list directory contents?"
        },
        "back": {
          "definition": "ls lists files; ls -la lists hidden files with permissions.",
          "explanation": "Essential command for workspace inspection.",
          "codeExample": "ls -la"
        }
      },
      {
        "id": 19,
        "concept": "Linux, Git & AI - git init",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "git init Q19",
          "hint": "How to start Git repo?"
        },
        "back": {
          "definition": "git init creates a hidden .git folder in project root.",
          "explanation": "Initializes version control tracking for directory.",
          "codeExample": "git init"
        }
      },
      {
        "id": 20,
        "concept": "Linux, Git & AI - git add & commit",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "git add & commit Q20",
          "hint": "How to save Git snapshot?"
        },
        "back": {
          "definition": "git add . stages files; git commit -m 'msg' saves snapshot.",
          "explanation": "Creates permanent commit hash entry in Git log history.",
          "codeExample": "git add .\ngit commit -m 'Initial commit'"
        }
      },
      {
        "id": 21,
        "concept": "Linux, Git & AI - pwd Command",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "pwd Command Q21",
          "hint": "How to check current directory?"
        },
        "back": {
          "definition": "pwd prints current absolute working directory path.",
          "explanation": "Shows exact location in filesystem hierarchy.",
          "codeExample": "pwd # /home/user/project"
        }
      },
      {
        "id": 22,
        "concept": "Linux, Git & AI - ls Command",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "ls Command Q22",
          "hint": "How to list directory contents?"
        },
        "back": {
          "definition": "ls lists files; ls -la lists hidden files with permissions.",
          "explanation": "Essential command for workspace inspection.",
          "codeExample": "ls -la"
        }
      },
      {
        "id": 23,
        "concept": "Linux, Git & AI - git init",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "git init Q23",
          "hint": "How to start Git repo?"
        },
        "back": {
          "definition": "git init creates a hidden .git folder in project root.",
          "explanation": "Initializes version control tracking for directory.",
          "codeExample": "git init"
        }
      },
      {
        "id": 24,
        "concept": "Linux, Git & AI - git add & commit",
        "category": "Linux, Git & AI (Day 001)",
        "front": {
          "title": "git add & commit Q24",
          "hint": "How to save Git snapshot?"
        },
        "back": {
          "definition": "git add . stages files; git commit -m 'msg' saves snapshot.",
          "explanation": "Creates permanent commit hash entry in Git log history.",
          "codeExample": "git add .\ngit commit -m 'Initial commit'"
        }
      }
    ],
    "project_mission": [
      {
        "id": 1,
        "concept": "Core Project - CLI Input Loop",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "CLI Input Loop Q1",
          "hint": "How to accept user math inputs?"
        },
        "back": {
          "definition": "Reads operator and operands from command line interface.",
          "explanation": "Parses string inputs into numbers safely.",
          "codeExample": "op = input('Enter (+,-,*,/): ')"
        }
      },
      {
        "id": 2,
        "concept": "Core Project - Division By Zero Guard",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "Division By Zero Guard Q2",
          "hint": "How to prevent math crashes?"
        },
        "back": {
          "definition": "Check divisor b != 0 before executing division operation.",
          "explanation": "Prevents ZeroDivisionError runtime crashes.",
          "codeExample": "if b == 0: print('Error: Cannot divide by zero')"
        }
      },
      {
        "id": 3,
        "concept": "Core Project - CLI Input Loop",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "CLI Input Loop Q3",
          "hint": "How to accept user math inputs?"
        },
        "back": {
          "definition": "Reads operator and operands from command line interface.",
          "explanation": "Parses string inputs into numbers safely.",
          "codeExample": "op = input('Enter (+,-,*,/): ')"
        }
      },
      {
        "id": 4,
        "concept": "Core Project - Division By Zero Guard",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "Division By Zero Guard Q4",
          "hint": "How to prevent math crashes?"
        },
        "back": {
          "definition": "Check divisor b != 0 before executing division operation.",
          "explanation": "Prevents ZeroDivisionError runtime crashes.",
          "codeExample": "if b == 0: print('Error: Cannot divide by zero')"
        }
      },
      {
        "id": 5,
        "concept": "Core Project - CLI Input Loop",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "CLI Input Loop Q5",
          "hint": "How to accept user math inputs?"
        },
        "back": {
          "definition": "Reads operator and operands from command line interface.",
          "explanation": "Parses string inputs into numbers safely.",
          "codeExample": "op = input('Enter (+,-,*,/): ')"
        }
      },
      {
        "id": 6,
        "concept": "Core Project - Division By Zero Guard",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "Division By Zero Guard Q6",
          "hint": "How to prevent math crashes?"
        },
        "back": {
          "definition": "Check divisor b != 0 before executing division operation.",
          "explanation": "Prevents ZeroDivisionError runtime crashes.",
          "codeExample": "if b == 0: print('Error: Cannot divide by zero')"
        }
      },
      {
        "id": 7,
        "concept": "Core Project - CLI Input Loop",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "CLI Input Loop Q7",
          "hint": "How to accept user math inputs?"
        },
        "back": {
          "definition": "Reads operator and operands from command line interface.",
          "explanation": "Parses string inputs into numbers safely.",
          "codeExample": "op = input('Enter (+,-,*,/): ')"
        }
      },
      {
        "id": 8,
        "concept": "Core Project - Division By Zero Guard",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "Division By Zero Guard Q8",
          "hint": "How to prevent math crashes?"
        },
        "back": {
          "definition": "Check divisor b != 0 before executing division operation.",
          "explanation": "Prevents ZeroDivisionError runtime crashes.",
          "codeExample": "if b == 0: print('Error: Cannot divide by zero')"
        }
      },
      {
        "id": 9,
        "concept": "Core Project - CLI Input Loop",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "CLI Input Loop Q9",
          "hint": "How to accept user math inputs?"
        },
        "back": {
          "definition": "Reads operator and operands from command line interface.",
          "explanation": "Parses string inputs into numbers safely.",
          "codeExample": "op = input('Enter (+,-,*,/): ')"
        }
      },
      {
        "id": 10,
        "concept": "Core Project - Division By Zero Guard",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "Division By Zero Guard Q10",
          "hint": "How to prevent math crashes?"
        },
        "back": {
          "definition": "Check divisor b != 0 before executing division operation.",
          "explanation": "Prevents ZeroDivisionError runtime crashes.",
          "codeExample": "if b == 0: print('Error: Cannot divide by zero')"
        }
      },
      {
        "id": 11,
        "concept": "Core Project - CLI Input Loop",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "CLI Input Loop Q11",
          "hint": "How to accept user math inputs?"
        },
        "back": {
          "definition": "Reads operator and operands from command line interface.",
          "explanation": "Parses string inputs into numbers safely.",
          "codeExample": "op = input('Enter (+,-,*,/): ')"
        }
      },
      {
        "id": 12,
        "concept": "Core Project - Division By Zero Guard",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "Division By Zero Guard Q12",
          "hint": "How to prevent math crashes?"
        },
        "back": {
          "definition": "Check divisor b != 0 before executing division operation.",
          "explanation": "Prevents ZeroDivisionError runtime crashes.",
          "codeExample": "if b == 0: print('Error: Cannot divide by zero')"
        }
      },
      {
        "id": 13,
        "concept": "Core Project - CLI Input Loop",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "CLI Input Loop Q13",
          "hint": "How to accept user math inputs?"
        },
        "back": {
          "definition": "Reads operator and operands from command line interface.",
          "explanation": "Parses string inputs into numbers safely.",
          "codeExample": "op = input('Enter (+,-,*,/): ')"
        }
      },
      {
        "id": 14,
        "concept": "Core Project - Division By Zero Guard",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "Division By Zero Guard Q14",
          "hint": "How to prevent math crashes?"
        },
        "back": {
          "definition": "Check divisor b != 0 before executing division operation.",
          "explanation": "Prevents ZeroDivisionError runtime crashes.",
          "codeExample": "if b == 0: print('Error: Cannot divide by zero')"
        }
      },
      {
        "id": 15,
        "concept": "Core Project - CLI Input Loop",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "CLI Input Loop Q15",
          "hint": "How to accept user math inputs?"
        },
        "back": {
          "definition": "Reads operator and operands from command line interface.",
          "explanation": "Parses string inputs into numbers safely.",
          "codeExample": "op = input('Enter (+,-,*,/): ')"
        }
      },
      {
        "id": 16,
        "concept": "Core Project - Division By Zero Guard",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "Division By Zero Guard Q16",
          "hint": "How to prevent math crashes?"
        },
        "back": {
          "definition": "Check divisor b != 0 before executing division operation.",
          "explanation": "Prevents ZeroDivisionError runtime crashes.",
          "codeExample": "if b == 0: print('Error: Cannot divide by zero')"
        }
      },
      {
        "id": 17,
        "concept": "Core Project - CLI Input Loop",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "CLI Input Loop Q17",
          "hint": "How to accept user math inputs?"
        },
        "back": {
          "definition": "Reads operator and operands from command line interface.",
          "explanation": "Parses string inputs into numbers safely.",
          "codeExample": "op = input('Enter (+,-,*,/): ')"
        }
      },
      {
        "id": 18,
        "concept": "Core Project - Division By Zero Guard",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "Division By Zero Guard Q18",
          "hint": "How to prevent math crashes?"
        },
        "back": {
          "definition": "Check divisor b != 0 before executing division operation.",
          "explanation": "Prevents ZeroDivisionError runtime crashes.",
          "codeExample": "if b == 0: print('Error: Cannot divide by zero')"
        }
      },
      {
        "id": 19,
        "concept": "Core Project - CLI Input Loop",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "CLI Input Loop Q19",
          "hint": "How to accept user math inputs?"
        },
        "back": {
          "definition": "Reads operator and operands from command line interface.",
          "explanation": "Parses string inputs into numbers safely.",
          "codeExample": "op = input('Enter (+,-,*,/): ')"
        }
      },
      {
        "id": 20,
        "concept": "Core Project - Division By Zero Guard",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "Division By Zero Guard Q20",
          "hint": "How to prevent math crashes?"
        },
        "back": {
          "definition": "Check divisor b != 0 before executing division operation.",
          "explanation": "Prevents ZeroDivisionError runtime crashes.",
          "codeExample": "if b == 0: print('Error: Cannot divide by zero')"
        }
      },
      {
        "id": 21,
        "concept": "Core Project - CLI Input Loop",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "CLI Input Loop Q21",
          "hint": "How to accept user math inputs?"
        },
        "back": {
          "definition": "Reads operator and operands from command line interface.",
          "explanation": "Parses string inputs into numbers safely.",
          "codeExample": "op = input('Enter (+,-,*,/): ')"
        }
      },
      {
        "id": 22,
        "concept": "Core Project - Division By Zero Guard",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "Division By Zero Guard Q22",
          "hint": "How to prevent math crashes?"
        },
        "back": {
          "definition": "Check divisor b != 0 before executing division operation.",
          "explanation": "Prevents ZeroDivisionError runtime crashes.",
          "codeExample": "if b == 0: print('Error: Cannot divide by zero')"
        }
      },
      {
        "id": 23,
        "concept": "Core Project - CLI Input Loop",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "CLI Input Loop Q23",
          "hint": "How to accept user math inputs?"
        },
        "back": {
          "definition": "Reads operator and operands from command line interface.",
          "explanation": "Parses string inputs into numbers safely.",
          "codeExample": "op = input('Enter (+,-,*,/): ')"
        }
      },
      {
        "id": 24,
        "concept": "Core Project - Division By Zero Guard",
        "category": "Core Project (Day 001)",
        "front": {
          "title": "Division By Zero Guard Q24",
          "hint": "How to prevent math crashes?"
        },
        "back": {
          "definition": "Check divisor b != 0 before executing division operation.",
          "explanation": "Prevents ZeroDivisionError runtime crashes.",
          "codeExample": "if b == 0: print('Error: Cannot divide by zero')"
        }
      }
    ]
  },
  "day002": {
    "python_mission": [
      {
        "id": 1,
        "concept": "Python Foundation - Python Lists",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Lists Q1",
          "hint": "Properties of Python lists?"
        },
        "back": {
          "definition": "Ordered, mutable sequence allowing duplicates using [].",
          "explanation": "Supports indexing, slicing, and dynamic resizing.",
          "codeExample": "arr = [1, 2, 3]\narr[0] = 99"
        }
      },
      {
        "id": 2,
        "concept": "Python Foundation - append vs insert",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "append vs insert Q2",
          "hint": "Adding elements to list?"
        },
        "back": {
          "definition": "append() adds to end O(1); insert(i, x) inserts at index i O(N).",
          "explanation": "insert shifts right elements.",
          "codeExample": "arr.append(4)\narr.insert(0, 10)"
        }
      },
      {
        "id": 3,
        "concept": "Python Foundation - Python Tuples",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Tuples Q3",
          "hint": "Properties of Tuples?"
        },
        "back": {
          "definition": "Ordered, immutable sequence defined with ().",
          "explanation": "Cannot be modified after creation.",
          "codeExample": "point = (10, 20)"
        }
      },
      {
        "id": 4,
        "concept": "Python Foundation - Python Sets",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Sets Q4",
          "hint": "Properties of Sets?"
        },
        "back": {
          "definition": "Unordered collection of unique elements defined with {}.",
          "explanation": "Automatically strips duplicates and supports O(1) lookup.",
          "codeExample": "unique_nums = {1, 2, 2, 3} # {1, 2, 3}"
        }
      },
      {
        "id": 5,
        "concept": "Python Foundation - Python Lists",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Lists Q5",
          "hint": "Properties of Python lists?"
        },
        "back": {
          "definition": "Ordered, mutable sequence allowing duplicates using [].",
          "explanation": "Supports indexing, slicing, and dynamic resizing.",
          "codeExample": "arr = [1, 2, 3]\narr[0] = 99"
        }
      },
      {
        "id": 6,
        "concept": "Python Foundation - append vs insert",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "append vs insert Q6",
          "hint": "Adding elements to list?"
        },
        "back": {
          "definition": "append() adds to end O(1); insert(i, x) inserts at index i O(N).",
          "explanation": "insert shifts right elements.",
          "codeExample": "arr.append(4)\narr.insert(0, 10)"
        }
      },
      {
        "id": 7,
        "concept": "Python Foundation - Python Tuples",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Tuples Q7",
          "hint": "Properties of Tuples?"
        },
        "back": {
          "definition": "Ordered, immutable sequence defined with ().",
          "explanation": "Cannot be modified after creation.",
          "codeExample": "point = (10, 20)"
        }
      },
      {
        "id": 8,
        "concept": "Python Foundation - Python Sets",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Sets Q8",
          "hint": "Properties of Sets?"
        },
        "back": {
          "definition": "Unordered collection of unique elements defined with {}.",
          "explanation": "Automatically strips duplicates and supports O(1) lookup.",
          "codeExample": "unique_nums = {1, 2, 2, 3} # {1, 2, 3}"
        }
      },
      {
        "id": 9,
        "concept": "Python Foundation - Python Lists",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Lists Q9",
          "hint": "Properties of Python lists?"
        },
        "back": {
          "definition": "Ordered, mutable sequence allowing duplicates using [].",
          "explanation": "Supports indexing, slicing, and dynamic resizing.",
          "codeExample": "arr = [1, 2, 3]\narr[0] = 99"
        }
      },
      {
        "id": 10,
        "concept": "Python Foundation - append vs insert",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "append vs insert Q10",
          "hint": "Adding elements to list?"
        },
        "back": {
          "definition": "append() adds to end O(1); insert(i, x) inserts at index i O(N).",
          "explanation": "insert shifts right elements.",
          "codeExample": "arr.append(4)\narr.insert(0, 10)"
        }
      },
      {
        "id": 11,
        "concept": "Python Foundation - Python Tuples",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Tuples Q11",
          "hint": "Properties of Tuples?"
        },
        "back": {
          "definition": "Ordered, immutable sequence defined with ().",
          "explanation": "Cannot be modified after creation.",
          "codeExample": "point = (10, 20)"
        }
      },
      {
        "id": 12,
        "concept": "Python Foundation - Python Sets",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Sets Q12",
          "hint": "Properties of Sets?"
        },
        "back": {
          "definition": "Unordered collection of unique elements defined with {}.",
          "explanation": "Automatically strips duplicates and supports O(1) lookup.",
          "codeExample": "unique_nums = {1, 2, 2, 3} # {1, 2, 3}"
        }
      },
      {
        "id": 13,
        "concept": "Python Foundation - Python Lists",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Lists Q13",
          "hint": "Properties of Python lists?"
        },
        "back": {
          "definition": "Ordered, mutable sequence allowing duplicates using [].",
          "explanation": "Supports indexing, slicing, and dynamic resizing.",
          "codeExample": "arr = [1, 2, 3]\narr[0] = 99"
        }
      },
      {
        "id": 14,
        "concept": "Python Foundation - append vs insert",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "append vs insert Q14",
          "hint": "Adding elements to list?"
        },
        "back": {
          "definition": "append() adds to end O(1); insert(i, x) inserts at index i O(N).",
          "explanation": "insert shifts right elements.",
          "codeExample": "arr.append(4)\narr.insert(0, 10)"
        }
      },
      {
        "id": 15,
        "concept": "Python Foundation - Python Tuples",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Tuples Q15",
          "hint": "Properties of Tuples?"
        },
        "back": {
          "definition": "Ordered, immutable sequence defined with ().",
          "explanation": "Cannot be modified after creation.",
          "codeExample": "point = (10, 20)"
        }
      },
      {
        "id": 16,
        "concept": "Python Foundation - Python Sets",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Sets Q16",
          "hint": "Properties of Sets?"
        },
        "back": {
          "definition": "Unordered collection of unique elements defined with {}.",
          "explanation": "Automatically strips duplicates and supports O(1) lookup.",
          "codeExample": "unique_nums = {1, 2, 2, 3} # {1, 2, 3}"
        }
      },
      {
        "id": 17,
        "concept": "Python Foundation - Python Lists",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Lists Q17",
          "hint": "Properties of Python lists?"
        },
        "back": {
          "definition": "Ordered, mutable sequence allowing duplicates using [].",
          "explanation": "Supports indexing, slicing, and dynamic resizing.",
          "codeExample": "arr = [1, 2, 3]\narr[0] = 99"
        }
      },
      {
        "id": 18,
        "concept": "Python Foundation - append vs insert",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "append vs insert Q18",
          "hint": "Adding elements to list?"
        },
        "back": {
          "definition": "append() adds to end O(1); insert(i, x) inserts at index i O(N).",
          "explanation": "insert shifts right elements.",
          "codeExample": "arr.append(4)\narr.insert(0, 10)"
        }
      },
      {
        "id": 19,
        "concept": "Python Foundation - Python Tuples",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Tuples Q19",
          "hint": "Properties of Tuples?"
        },
        "back": {
          "definition": "Ordered, immutable sequence defined with ().",
          "explanation": "Cannot be modified after creation.",
          "codeExample": "point = (10, 20)"
        }
      },
      {
        "id": 20,
        "concept": "Python Foundation - Python Sets",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Sets Q20",
          "hint": "Properties of Sets?"
        },
        "back": {
          "definition": "Unordered collection of unique elements defined with {}.",
          "explanation": "Automatically strips duplicates and supports O(1) lookup.",
          "codeExample": "unique_nums = {1, 2, 2, 3} # {1, 2, 3}"
        }
      },
      {
        "id": 21,
        "concept": "Python Foundation - Python Lists",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Lists Q21",
          "hint": "Properties of Python lists?"
        },
        "back": {
          "definition": "Ordered, mutable sequence allowing duplicates using [].",
          "explanation": "Supports indexing, slicing, and dynamic resizing.",
          "codeExample": "arr = [1, 2, 3]\narr[0] = 99"
        }
      },
      {
        "id": 22,
        "concept": "Python Foundation - append vs insert",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "append vs insert Q22",
          "hint": "Adding elements to list?"
        },
        "back": {
          "definition": "append() adds to end O(1); insert(i, x) inserts at index i O(N).",
          "explanation": "insert shifts right elements.",
          "codeExample": "arr.append(4)\narr.insert(0, 10)"
        }
      },
      {
        "id": 23,
        "concept": "Python Foundation - Python Tuples",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Tuples Q23",
          "hint": "Properties of Tuples?"
        },
        "back": {
          "definition": "Ordered, immutable sequence defined with ().",
          "explanation": "Cannot be modified after creation.",
          "codeExample": "point = (10, 20)"
        }
      },
      {
        "id": 24,
        "concept": "Python Foundation - Python Sets",
        "category": "Python Foundation (Day 002)",
        "front": {
          "title": "Python Sets Q24",
          "hint": "Properties of Sets?"
        },
        "back": {
          "definition": "Unordered collection of unique elements defined with {}.",
          "explanation": "Automatically strips duplicates and supports O(1) lookup.",
          "codeExample": "unique_nums = {1, 2, 2, 3} # {1, 2, 3}"
        }
      }
    ],
    "dsa_mission": [
      {
        "id": 1,
        "concept": "DSA Mission - Two Pointers Strategy",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Two Pointers Strategy Q1",
          "hint": "What is Two Pointers?"
        },
        "back": {
          "definition": "Using two index pointers to traverse array simultaneously.",
          "explanation": "Reduces nested loop time complexity from O(N²) to linear O(N).",
          "codeExample": "left, right = 0, len(arr) - 1"
        }
      },
      {
        "id": 2,
        "concept": "DSA Mission - Opposite Ends Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Opposite Ends Pointers Q2",
          "hint": "When to use left & right pointers?"
        },
        "back": {
          "definition": "One pointer starts at 0, second at end len(arr)-1.",
          "explanation": "Ideal for palindrome checks, array reversing, and sorted sum.",
          "codeExample": "while left < right:\n  if arr[left] + arr[right] == target: return"
        }
      },
      {
        "id": 3,
        "concept": "DSA Mission - Same Direction Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Same Direction Pointers Q3",
          "hint": "When to use fast & slow pointers?"
        },
        "back": {
          "definition": "Both pointers move right at different speeds.",
          "explanation": "Ideal for in-place duplicate removal and cycle detection.",
          "codeExample": "slow = 0\nfor fast in range(1, len(arr)):"
        }
      },
      {
        "id": 4,
        "concept": "DSA Mission - Two Pointers Strategy",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Two Pointers Strategy Q4",
          "hint": "What is Two Pointers?"
        },
        "back": {
          "definition": "Using two index pointers to traverse array simultaneously.",
          "explanation": "Reduces nested loop time complexity from O(N²) to linear O(N).",
          "codeExample": "left, right = 0, len(arr) - 1"
        }
      },
      {
        "id": 5,
        "concept": "DSA Mission - Opposite Ends Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Opposite Ends Pointers Q5",
          "hint": "When to use left & right pointers?"
        },
        "back": {
          "definition": "One pointer starts at 0, second at end len(arr)-1.",
          "explanation": "Ideal for palindrome checks, array reversing, and sorted sum.",
          "codeExample": "while left < right:\n  if arr[left] + arr[right] == target: return"
        }
      },
      {
        "id": 6,
        "concept": "DSA Mission - Same Direction Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Same Direction Pointers Q6",
          "hint": "When to use fast & slow pointers?"
        },
        "back": {
          "definition": "Both pointers move right at different speeds.",
          "explanation": "Ideal for in-place duplicate removal and cycle detection.",
          "codeExample": "slow = 0\nfor fast in range(1, len(arr)):"
        }
      },
      {
        "id": 7,
        "concept": "DSA Mission - Two Pointers Strategy",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Two Pointers Strategy Q7",
          "hint": "What is Two Pointers?"
        },
        "back": {
          "definition": "Using two index pointers to traverse array simultaneously.",
          "explanation": "Reduces nested loop time complexity from O(N²) to linear O(N).",
          "codeExample": "left, right = 0, len(arr) - 1"
        }
      },
      {
        "id": 8,
        "concept": "DSA Mission - Opposite Ends Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Opposite Ends Pointers Q8",
          "hint": "When to use left & right pointers?"
        },
        "back": {
          "definition": "One pointer starts at 0, second at end len(arr)-1.",
          "explanation": "Ideal for palindrome checks, array reversing, and sorted sum.",
          "codeExample": "while left < right:\n  if arr[left] + arr[right] == target: return"
        }
      },
      {
        "id": 9,
        "concept": "DSA Mission - Same Direction Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Same Direction Pointers Q9",
          "hint": "When to use fast & slow pointers?"
        },
        "back": {
          "definition": "Both pointers move right at different speeds.",
          "explanation": "Ideal for in-place duplicate removal and cycle detection.",
          "codeExample": "slow = 0\nfor fast in range(1, len(arr)):"
        }
      },
      {
        "id": 10,
        "concept": "DSA Mission - Two Pointers Strategy",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Two Pointers Strategy Q10",
          "hint": "What is Two Pointers?"
        },
        "back": {
          "definition": "Using two index pointers to traverse array simultaneously.",
          "explanation": "Reduces nested loop time complexity from O(N²) to linear O(N).",
          "codeExample": "left, right = 0, len(arr) - 1"
        }
      },
      {
        "id": 11,
        "concept": "DSA Mission - Opposite Ends Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Opposite Ends Pointers Q11",
          "hint": "When to use left & right pointers?"
        },
        "back": {
          "definition": "One pointer starts at 0, second at end len(arr)-1.",
          "explanation": "Ideal for palindrome checks, array reversing, and sorted sum.",
          "codeExample": "while left < right:\n  if arr[left] + arr[right] == target: return"
        }
      },
      {
        "id": 12,
        "concept": "DSA Mission - Same Direction Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Same Direction Pointers Q12",
          "hint": "When to use fast & slow pointers?"
        },
        "back": {
          "definition": "Both pointers move right at different speeds.",
          "explanation": "Ideal for in-place duplicate removal and cycle detection.",
          "codeExample": "slow = 0\nfor fast in range(1, len(arr)):"
        }
      },
      {
        "id": 13,
        "concept": "DSA Mission - Two Pointers Strategy",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Two Pointers Strategy Q13",
          "hint": "What is Two Pointers?"
        },
        "back": {
          "definition": "Using two index pointers to traverse array simultaneously.",
          "explanation": "Reduces nested loop time complexity from O(N²) to linear O(N).",
          "codeExample": "left, right = 0, len(arr) - 1"
        }
      },
      {
        "id": 14,
        "concept": "DSA Mission - Opposite Ends Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Opposite Ends Pointers Q14",
          "hint": "When to use left & right pointers?"
        },
        "back": {
          "definition": "One pointer starts at 0, second at end len(arr)-1.",
          "explanation": "Ideal for palindrome checks, array reversing, and sorted sum.",
          "codeExample": "while left < right:\n  if arr[left] + arr[right] == target: return"
        }
      },
      {
        "id": 15,
        "concept": "DSA Mission - Same Direction Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Same Direction Pointers Q15",
          "hint": "When to use fast & slow pointers?"
        },
        "back": {
          "definition": "Both pointers move right at different speeds.",
          "explanation": "Ideal for in-place duplicate removal and cycle detection.",
          "codeExample": "slow = 0\nfor fast in range(1, len(arr)):"
        }
      },
      {
        "id": 16,
        "concept": "DSA Mission - Two Pointers Strategy",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Two Pointers Strategy Q16",
          "hint": "What is Two Pointers?"
        },
        "back": {
          "definition": "Using two index pointers to traverse array simultaneously.",
          "explanation": "Reduces nested loop time complexity from O(N²) to linear O(N).",
          "codeExample": "left, right = 0, len(arr) - 1"
        }
      },
      {
        "id": 17,
        "concept": "DSA Mission - Opposite Ends Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Opposite Ends Pointers Q17",
          "hint": "When to use left & right pointers?"
        },
        "back": {
          "definition": "One pointer starts at 0, second at end len(arr)-1.",
          "explanation": "Ideal for palindrome checks, array reversing, and sorted sum.",
          "codeExample": "while left < right:\n  if arr[left] + arr[right] == target: return"
        }
      },
      {
        "id": 18,
        "concept": "DSA Mission - Same Direction Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Same Direction Pointers Q18",
          "hint": "When to use fast & slow pointers?"
        },
        "back": {
          "definition": "Both pointers move right at different speeds.",
          "explanation": "Ideal for in-place duplicate removal and cycle detection.",
          "codeExample": "slow = 0\nfor fast in range(1, len(arr)):"
        }
      },
      {
        "id": 19,
        "concept": "DSA Mission - Two Pointers Strategy",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Two Pointers Strategy Q19",
          "hint": "What is Two Pointers?"
        },
        "back": {
          "definition": "Using two index pointers to traverse array simultaneously.",
          "explanation": "Reduces nested loop time complexity from O(N²) to linear O(N).",
          "codeExample": "left, right = 0, len(arr) - 1"
        }
      },
      {
        "id": 20,
        "concept": "DSA Mission - Opposite Ends Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Opposite Ends Pointers Q20",
          "hint": "When to use left & right pointers?"
        },
        "back": {
          "definition": "One pointer starts at 0, second at end len(arr)-1.",
          "explanation": "Ideal for palindrome checks, array reversing, and sorted sum.",
          "codeExample": "while left < right:\n  if arr[left] + arr[right] == target: return"
        }
      },
      {
        "id": 21,
        "concept": "DSA Mission - Same Direction Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Same Direction Pointers Q21",
          "hint": "When to use fast & slow pointers?"
        },
        "back": {
          "definition": "Both pointers move right at different speeds.",
          "explanation": "Ideal for in-place duplicate removal and cycle detection.",
          "codeExample": "slow = 0\nfor fast in range(1, len(arr)):"
        }
      },
      {
        "id": 22,
        "concept": "DSA Mission - Two Pointers Strategy",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Two Pointers Strategy Q22",
          "hint": "What is Two Pointers?"
        },
        "back": {
          "definition": "Using two index pointers to traverse array simultaneously.",
          "explanation": "Reduces nested loop time complexity from O(N²) to linear O(N).",
          "codeExample": "left, right = 0, len(arr) - 1"
        }
      },
      {
        "id": 23,
        "concept": "DSA Mission - Opposite Ends Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Opposite Ends Pointers Q23",
          "hint": "When to use left & right pointers?"
        },
        "back": {
          "definition": "One pointer starts at 0, second at end len(arr)-1.",
          "explanation": "Ideal for palindrome checks, array reversing, and sorted sum.",
          "codeExample": "while left < right:\n  if arr[left] + arr[right] == target: return"
        }
      },
      {
        "id": 24,
        "concept": "DSA Mission - Same Direction Pointers",
        "category": "DSA Mission (Day 002)",
        "front": {
          "title": "Same Direction Pointers Q24",
          "hint": "When to use fast & slow pointers?"
        },
        "back": {
          "definition": "Both pointers move right at different speeds.",
          "explanation": "Ideal for in-place duplicate removal and cycle detection.",
          "codeExample": "slow = 0\nfor fast in range(1, len(arr)):"
        }
      }
    ],
    "sql_mission": [
      {
        "id": 1,
        "concept": "SQL Mission - INSERT INTO Syntax",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "INSERT INTO Syntax Q1",
          "hint": "How to insert rows into table?"
        },
        "back": {
          "definition": "INSERT INTO table (cols) VALUES (vals);",
          "explanation": "Adds new data records into relational table.",
          "codeExample": "INSERT INTO users (name) VALUES ('Sachin');"
        }
      },
      {
        "id": 2,
        "concept": "SQL Mission - PRIMARY KEY",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "PRIMARY KEY Q2",
          "hint": "Role of Primary Key?"
        },
        "back": {
          "definition": "Uniquely identifies each row in table; cannot be NULL.",
          "explanation": "Enforces row entity integrity.",
          "codeExample": "id INT PRIMARY KEY"
        }
      },
      {
        "id": 3,
        "concept": "SQL Mission - NOT NULL Constraint",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "NOT NULL Constraint Q3",
          "hint": "Enforcing required fields?"
        },
        "back": {
          "definition": "Prevents column from storing NULL missing values.",
          "explanation": "Ensures mandatory attributes are provided.",
          "codeExample": "email TEXT NOT NULL"
        }
      },
      {
        "id": 4,
        "concept": "SQL Mission - INSERT INTO Syntax",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "INSERT INTO Syntax Q4",
          "hint": "How to insert rows into table?"
        },
        "back": {
          "definition": "INSERT INTO table (cols) VALUES (vals);",
          "explanation": "Adds new data records into relational table.",
          "codeExample": "INSERT INTO users (name) VALUES ('Sachin');"
        }
      },
      {
        "id": 5,
        "concept": "SQL Mission - PRIMARY KEY",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "PRIMARY KEY Q5",
          "hint": "Role of Primary Key?"
        },
        "back": {
          "definition": "Uniquely identifies each row in table; cannot be NULL.",
          "explanation": "Enforces row entity integrity.",
          "codeExample": "id INT PRIMARY KEY"
        }
      },
      {
        "id": 6,
        "concept": "SQL Mission - NOT NULL Constraint",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "NOT NULL Constraint Q6",
          "hint": "Enforcing required fields?"
        },
        "back": {
          "definition": "Prevents column from storing NULL missing values.",
          "explanation": "Ensures mandatory attributes are provided.",
          "codeExample": "email TEXT NOT NULL"
        }
      },
      {
        "id": 7,
        "concept": "SQL Mission - INSERT INTO Syntax",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "INSERT INTO Syntax Q7",
          "hint": "How to insert rows into table?"
        },
        "back": {
          "definition": "INSERT INTO table (cols) VALUES (vals);",
          "explanation": "Adds new data records into relational table.",
          "codeExample": "INSERT INTO users (name) VALUES ('Sachin');"
        }
      },
      {
        "id": 8,
        "concept": "SQL Mission - PRIMARY KEY",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "PRIMARY KEY Q8",
          "hint": "Role of Primary Key?"
        },
        "back": {
          "definition": "Uniquely identifies each row in table; cannot be NULL.",
          "explanation": "Enforces row entity integrity.",
          "codeExample": "id INT PRIMARY KEY"
        }
      },
      {
        "id": 9,
        "concept": "SQL Mission - NOT NULL Constraint",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "NOT NULL Constraint Q9",
          "hint": "Enforcing required fields?"
        },
        "back": {
          "definition": "Prevents column from storing NULL missing values.",
          "explanation": "Ensures mandatory attributes are provided.",
          "codeExample": "email TEXT NOT NULL"
        }
      },
      {
        "id": 10,
        "concept": "SQL Mission - INSERT INTO Syntax",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "INSERT INTO Syntax Q10",
          "hint": "How to insert rows into table?"
        },
        "back": {
          "definition": "INSERT INTO table (cols) VALUES (vals);",
          "explanation": "Adds new data records into relational table.",
          "codeExample": "INSERT INTO users (name) VALUES ('Sachin');"
        }
      },
      {
        "id": 11,
        "concept": "SQL Mission - PRIMARY KEY",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "PRIMARY KEY Q11",
          "hint": "Role of Primary Key?"
        },
        "back": {
          "definition": "Uniquely identifies each row in table; cannot be NULL.",
          "explanation": "Enforces row entity integrity.",
          "codeExample": "id INT PRIMARY KEY"
        }
      },
      {
        "id": 12,
        "concept": "SQL Mission - NOT NULL Constraint",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "NOT NULL Constraint Q12",
          "hint": "Enforcing required fields?"
        },
        "back": {
          "definition": "Prevents column from storing NULL missing values.",
          "explanation": "Ensures mandatory attributes are provided.",
          "codeExample": "email TEXT NOT NULL"
        }
      },
      {
        "id": 13,
        "concept": "SQL Mission - INSERT INTO Syntax",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "INSERT INTO Syntax Q13",
          "hint": "How to insert rows into table?"
        },
        "back": {
          "definition": "INSERT INTO table (cols) VALUES (vals);",
          "explanation": "Adds new data records into relational table.",
          "codeExample": "INSERT INTO users (name) VALUES ('Sachin');"
        }
      },
      {
        "id": 14,
        "concept": "SQL Mission - PRIMARY KEY",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "PRIMARY KEY Q14",
          "hint": "Role of Primary Key?"
        },
        "back": {
          "definition": "Uniquely identifies each row in table; cannot be NULL.",
          "explanation": "Enforces row entity integrity.",
          "codeExample": "id INT PRIMARY KEY"
        }
      },
      {
        "id": 15,
        "concept": "SQL Mission - NOT NULL Constraint",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "NOT NULL Constraint Q15",
          "hint": "Enforcing required fields?"
        },
        "back": {
          "definition": "Prevents column from storing NULL missing values.",
          "explanation": "Ensures mandatory attributes are provided.",
          "codeExample": "email TEXT NOT NULL"
        }
      },
      {
        "id": 16,
        "concept": "SQL Mission - INSERT INTO Syntax",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "INSERT INTO Syntax Q16",
          "hint": "How to insert rows into table?"
        },
        "back": {
          "definition": "INSERT INTO table (cols) VALUES (vals);",
          "explanation": "Adds new data records into relational table.",
          "codeExample": "INSERT INTO users (name) VALUES ('Sachin');"
        }
      },
      {
        "id": 17,
        "concept": "SQL Mission - PRIMARY KEY",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "PRIMARY KEY Q17",
          "hint": "Role of Primary Key?"
        },
        "back": {
          "definition": "Uniquely identifies each row in table; cannot be NULL.",
          "explanation": "Enforces row entity integrity.",
          "codeExample": "id INT PRIMARY KEY"
        }
      },
      {
        "id": 18,
        "concept": "SQL Mission - NOT NULL Constraint",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "NOT NULL Constraint Q18",
          "hint": "Enforcing required fields?"
        },
        "back": {
          "definition": "Prevents column from storing NULL missing values.",
          "explanation": "Ensures mandatory attributes are provided.",
          "codeExample": "email TEXT NOT NULL"
        }
      },
      {
        "id": 19,
        "concept": "SQL Mission - INSERT INTO Syntax",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "INSERT INTO Syntax Q19",
          "hint": "How to insert rows into table?"
        },
        "back": {
          "definition": "INSERT INTO table (cols) VALUES (vals);",
          "explanation": "Adds new data records into relational table.",
          "codeExample": "INSERT INTO users (name) VALUES ('Sachin');"
        }
      },
      {
        "id": 20,
        "concept": "SQL Mission - PRIMARY KEY",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "PRIMARY KEY Q20",
          "hint": "Role of Primary Key?"
        },
        "back": {
          "definition": "Uniquely identifies each row in table; cannot be NULL.",
          "explanation": "Enforces row entity integrity.",
          "codeExample": "id INT PRIMARY KEY"
        }
      },
      {
        "id": 21,
        "concept": "SQL Mission - NOT NULL Constraint",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "NOT NULL Constraint Q21",
          "hint": "Enforcing required fields?"
        },
        "back": {
          "definition": "Prevents column from storing NULL missing values.",
          "explanation": "Ensures mandatory attributes are provided.",
          "codeExample": "email TEXT NOT NULL"
        }
      },
      {
        "id": 22,
        "concept": "SQL Mission - INSERT INTO Syntax",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "INSERT INTO Syntax Q22",
          "hint": "How to insert rows into table?"
        },
        "back": {
          "definition": "INSERT INTO table (cols) VALUES (vals);",
          "explanation": "Adds new data records into relational table.",
          "codeExample": "INSERT INTO users (name) VALUES ('Sachin');"
        }
      },
      {
        "id": 23,
        "concept": "SQL Mission - PRIMARY KEY",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "PRIMARY KEY Q23",
          "hint": "Role of Primary Key?"
        },
        "back": {
          "definition": "Uniquely identifies each row in table; cannot be NULL.",
          "explanation": "Enforces row entity integrity.",
          "codeExample": "id INT PRIMARY KEY"
        }
      },
      {
        "id": 24,
        "concept": "SQL Mission - NOT NULL Constraint",
        "category": "SQL Mission (Day 002)",
        "front": {
          "title": "NOT NULL Constraint Q24",
          "hint": "Enforcing required fields?"
        },
        "back": {
          "definition": "Prevents column from storing NULL missing values.",
          "explanation": "Ensures mandatory attributes are provided.",
          "codeExample": "email TEXT NOT NULL"
        }
      }
    ],
    "git_ai_mission": [
      {
        "id": 1,
        "concept": "Linux, Git & AI - .env File Security",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": ".env File Security Q1",
          "hint": "Why use .env files?"
        },
        "back": {
          "definition": "Stores sensitive API keys outside source code repository.",
          "explanation": "Prevents accidental leaks on public GitHub repos.",
          "codeExample": "# .env\nOPENAI_API_KEY=sk-proj-xxx"
        }
      },
      {
        "id": 2,
        "concept": "Linux, Git & AI - python-dotenv Package",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": "python-dotenv Package Q2",
          "hint": "How to load .env in Python?"
        },
        "back": {
          "definition": "load_dotenv() loads variables into os.environ.",
          "explanation": "Access API keys safely via os.getenv().",
          "codeExample": "from dotenv import load_dotenv\nimport os\nload_dotenv()\nkey = os.getenv('API_KEY')"
        }
      },
      {
        "id": 3,
        "concept": "Linux, Git & AI - .env File Security",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": ".env File Security Q3",
          "hint": "Why use .env files?"
        },
        "back": {
          "definition": "Stores sensitive API keys outside source code repository.",
          "explanation": "Prevents accidental leaks on public GitHub repos.",
          "codeExample": "# .env\nOPENAI_API_KEY=sk-proj-xxx"
        }
      },
      {
        "id": 4,
        "concept": "Linux, Git & AI - python-dotenv Package",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": "python-dotenv Package Q4",
          "hint": "How to load .env in Python?"
        },
        "back": {
          "definition": "load_dotenv() loads variables into os.environ.",
          "explanation": "Access API keys safely via os.getenv().",
          "codeExample": "from dotenv import load_dotenv\nimport os\nload_dotenv()\nkey = os.getenv('API_KEY')"
        }
      },
      {
        "id": 5,
        "concept": "Linux, Git & AI - .env File Security",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": ".env File Security Q5",
          "hint": "Why use .env files?"
        },
        "back": {
          "definition": "Stores sensitive API keys outside source code repository.",
          "explanation": "Prevents accidental leaks on public GitHub repos.",
          "codeExample": "# .env\nOPENAI_API_KEY=sk-proj-xxx"
        }
      },
      {
        "id": 6,
        "concept": "Linux, Git & AI - python-dotenv Package",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": "python-dotenv Package Q6",
          "hint": "How to load .env in Python?"
        },
        "back": {
          "definition": "load_dotenv() loads variables into os.environ.",
          "explanation": "Access API keys safely via os.getenv().",
          "codeExample": "from dotenv import load_dotenv\nimport os\nload_dotenv()\nkey = os.getenv('API_KEY')"
        }
      },
      {
        "id": 7,
        "concept": "Linux, Git & AI - .env File Security",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": ".env File Security Q7",
          "hint": "Why use .env files?"
        },
        "back": {
          "definition": "Stores sensitive API keys outside source code repository.",
          "explanation": "Prevents accidental leaks on public GitHub repos.",
          "codeExample": "# .env\nOPENAI_API_KEY=sk-proj-xxx"
        }
      },
      {
        "id": 8,
        "concept": "Linux, Git & AI - python-dotenv Package",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": "python-dotenv Package Q8",
          "hint": "How to load .env in Python?"
        },
        "back": {
          "definition": "load_dotenv() loads variables into os.environ.",
          "explanation": "Access API keys safely via os.getenv().",
          "codeExample": "from dotenv import load_dotenv\nimport os\nload_dotenv()\nkey = os.getenv('API_KEY')"
        }
      },
      {
        "id": 9,
        "concept": "Linux, Git & AI - .env File Security",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": ".env File Security Q9",
          "hint": "Why use .env files?"
        },
        "back": {
          "definition": "Stores sensitive API keys outside source code repository.",
          "explanation": "Prevents accidental leaks on public GitHub repos.",
          "codeExample": "# .env\nOPENAI_API_KEY=sk-proj-xxx"
        }
      },
      {
        "id": 10,
        "concept": "Linux, Git & AI - python-dotenv Package",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": "python-dotenv Package Q10",
          "hint": "How to load .env in Python?"
        },
        "back": {
          "definition": "load_dotenv() loads variables into os.environ.",
          "explanation": "Access API keys safely via os.getenv().",
          "codeExample": "from dotenv import load_dotenv\nimport os\nload_dotenv()\nkey = os.getenv('API_KEY')"
        }
      },
      {
        "id": 11,
        "concept": "Linux, Git & AI - .env File Security",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": ".env File Security Q11",
          "hint": "Why use .env files?"
        },
        "back": {
          "definition": "Stores sensitive API keys outside source code repository.",
          "explanation": "Prevents accidental leaks on public GitHub repos.",
          "codeExample": "# .env\nOPENAI_API_KEY=sk-proj-xxx"
        }
      },
      {
        "id": 12,
        "concept": "Linux, Git & AI - python-dotenv Package",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": "python-dotenv Package Q12",
          "hint": "How to load .env in Python?"
        },
        "back": {
          "definition": "load_dotenv() loads variables into os.environ.",
          "explanation": "Access API keys safely via os.getenv().",
          "codeExample": "from dotenv import load_dotenv\nimport os\nload_dotenv()\nkey = os.getenv('API_KEY')"
        }
      },
      {
        "id": 13,
        "concept": "Linux, Git & AI - .env File Security",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": ".env File Security Q13",
          "hint": "Why use .env files?"
        },
        "back": {
          "definition": "Stores sensitive API keys outside source code repository.",
          "explanation": "Prevents accidental leaks on public GitHub repos.",
          "codeExample": "# .env\nOPENAI_API_KEY=sk-proj-xxx"
        }
      },
      {
        "id": 14,
        "concept": "Linux, Git & AI - python-dotenv Package",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": "python-dotenv Package Q14",
          "hint": "How to load .env in Python?"
        },
        "back": {
          "definition": "load_dotenv() loads variables into os.environ.",
          "explanation": "Access API keys safely via os.getenv().",
          "codeExample": "from dotenv import load_dotenv\nimport os\nload_dotenv()\nkey = os.getenv('API_KEY')"
        }
      },
      {
        "id": 15,
        "concept": "Linux, Git & AI - .env File Security",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": ".env File Security Q15",
          "hint": "Why use .env files?"
        },
        "back": {
          "definition": "Stores sensitive API keys outside source code repository.",
          "explanation": "Prevents accidental leaks on public GitHub repos.",
          "codeExample": "# .env\nOPENAI_API_KEY=sk-proj-xxx"
        }
      },
      {
        "id": 16,
        "concept": "Linux, Git & AI - python-dotenv Package",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": "python-dotenv Package Q16",
          "hint": "How to load .env in Python?"
        },
        "back": {
          "definition": "load_dotenv() loads variables into os.environ.",
          "explanation": "Access API keys safely via os.getenv().",
          "codeExample": "from dotenv import load_dotenv\nimport os\nload_dotenv()\nkey = os.getenv('API_KEY')"
        }
      },
      {
        "id": 17,
        "concept": "Linux, Git & AI - .env File Security",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": ".env File Security Q17",
          "hint": "Why use .env files?"
        },
        "back": {
          "definition": "Stores sensitive API keys outside source code repository.",
          "explanation": "Prevents accidental leaks on public GitHub repos.",
          "codeExample": "# .env\nOPENAI_API_KEY=sk-proj-xxx"
        }
      },
      {
        "id": 18,
        "concept": "Linux, Git & AI - python-dotenv Package",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": "python-dotenv Package Q18",
          "hint": "How to load .env in Python?"
        },
        "back": {
          "definition": "load_dotenv() loads variables into os.environ.",
          "explanation": "Access API keys safely via os.getenv().",
          "codeExample": "from dotenv import load_dotenv\nimport os\nload_dotenv()\nkey = os.getenv('API_KEY')"
        }
      },
      {
        "id": 19,
        "concept": "Linux, Git & AI - .env File Security",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": ".env File Security Q19",
          "hint": "Why use .env files?"
        },
        "back": {
          "definition": "Stores sensitive API keys outside source code repository.",
          "explanation": "Prevents accidental leaks on public GitHub repos.",
          "codeExample": "# .env\nOPENAI_API_KEY=sk-proj-xxx"
        }
      },
      {
        "id": 20,
        "concept": "Linux, Git & AI - python-dotenv Package",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": "python-dotenv Package Q20",
          "hint": "How to load .env in Python?"
        },
        "back": {
          "definition": "load_dotenv() loads variables into os.environ.",
          "explanation": "Access API keys safely via os.getenv().",
          "codeExample": "from dotenv import load_dotenv\nimport os\nload_dotenv()\nkey = os.getenv('API_KEY')"
        }
      },
      {
        "id": 21,
        "concept": "Linux, Git & AI - .env File Security",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": ".env File Security Q21",
          "hint": "Why use .env files?"
        },
        "back": {
          "definition": "Stores sensitive API keys outside source code repository.",
          "explanation": "Prevents accidental leaks on public GitHub repos.",
          "codeExample": "# .env\nOPENAI_API_KEY=sk-proj-xxx"
        }
      },
      {
        "id": 22,
        "concept": "Linux, Git & AI - python-dotenv Package",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": "python-dotenv Package Q22",
          "hint": "How to load .env in Python?"
        },
        "back": {
          "definition": "load_dotenv() loads variables into os.environ.",
          "explanation": "Access API keys safely via os.getenv().",
          "codeExample": "from dotenv import load_dotenv\nimport os\nload_dotenv()\nkey = os.getenv('API_KEY')"
        }
      },
      {
        "id": 23,
        "concept": "Linux, Git & AI - .env File Security",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": ".env File Security Q23",
          "hint": "Why use .env files?"
        },
        "back": {
          "definition": "Stores sensitive API keys outside source code repository.",
          "explanation": "Prevents accidental leaks on public GitHub repos.",
          "codeExample": "# .env\nOPENAI_API_KEY=sk-proj-xxx"
        }
      },
      {
        "id": 24,
        "concept": "Linux, Git & AI - python-dotenv Package",
        "category": "Linux, Git & AI (Day 002)",
        "front": {
          "title": "python-dotenv Package Q24",
          "hint": "How to load .env in Python?"
        },
        "back": {
          "definition": "load_dotenv() loads variables into os.environ.",
          "explanation": "Access API keys safely via os.getenv().",
          "codeExample": "from dotenv import load_dotenv\nimport os\nload_dotenv()\nkey = os.getenv('API_KEY')"
        }
      }
    ],
    "project_mission": [
      {
        "id": 1,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q1",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 2,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q2",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 3,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q3",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 4,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q4",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 5,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q5",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 6,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q6",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 7,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q7",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 8,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q8",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 9,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q9",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 10,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q10",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 11,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q11",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 12,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q12",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 13,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q13",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 14,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q14",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 15,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q15",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 16,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q16",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 17,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q17",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 18,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q18",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 19,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q19",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 20,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q20",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 21,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q21",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 22,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q22",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 23,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q23",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      },
      {
        "id": 24,
        "concept": "Core Project - Task Categorizer Engine",
        "category": "Core Project (Day 002)",
        "front": {
          "title": "Task Categorizer Engine Q24",
          "hint": "How to categorize text tasks?"
        },
        "back": {
          "definition": "Matches input text keywords against predefined categories.",
          "explanation": "Organizes user tasks automatically into categories.",
          "codeExample": "if 'bug' in text: category = 'Bug'"
        }
      }
    ]
  },
  "day003": {
    "python_mission": [
      {
        "id": 1,
        "concept": "Python Foundation - Python Dictionaries",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "Python Dictionaries Q1",
          "hint": "How to define key-value maps?"
        },
        "back": {
          "definition": "Dictionaries store data in key: value pairs inside {}.",
          "explanation": "Keys must be unique and immutable.",
          "codeExample": "user = {'name': 'Rahul', 'age': 25}"
        }
      },
      {
        "id": 2,
        "concept": "Python Foundation - dict.get() Method",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "dict.get() Method Q2",
          "hint": "Accessing keys safely?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key missing.",
          "explanation": "Prevents KeyError exceptions when reading keys.",
          "codeExample": "age = user.get('age', 18)"
        }
      },
      {
        "id": 3,
        "concept": "Python Foundation - for & while Loops",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "for & while Loops Q3",
          "hint": "Loop iteration in Python?"
        },
        "back": {
          "definition": "for loops iterate over sequences; while loops run while True.",
          "explanation": "Essential flow control structures.",
          "codeExample": "for i in range(5): print(i)"
        }
      },
      {
        "id": 4,
        "concept": "Python Foundation - Python Dictionaries",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "Python Dictionaries Q4",
          "hint": "How to define key-value maps?"
        },
        "back": {
          "definition": "Dictionaries store data in key: value pairs inside {}.",
          "explanation": "Keys must be unique and immutable.",
          "codeExample": "user = {'name': 'Rahul', 'age': 25}"
        }
      },
      {
        "id": 5,
        "concept": "Python Foundation - dict.get() Method",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "dict.get() Method Q5",
          "hint": "Accessing keys safely?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key missing.",
          "explanation": "Prevents KeyError exceptions when reading keys.",
          "codeExample": "age = user.get('age', 18)"
        }
      },
      {
        "id": 6,
        "concept": "Python Foundation - for & while Loops",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "for & while Loops Q6",
          "hint": "Loop iteration in Python?"
        },
        "back": {
          "definition": "for loops iterate over sequences; while loops run while True.",
          "explanation": "Essential flow control structures.",
          "codeExample": "for i in range(5): print(i)"
        }
      },
      {
        "id": 7,
        "concept": "Python Foundation - Python Dictionaries",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "Python Dictionaries Q7",
          "hint": "How to define key-value maps?"
        },
        "back": {
          "definition": "Dictionaries store data in key: value pairs inside {}.",
          "explanation": "Keys must be unique and immutable.",
          "codeExample": "user = {'name': 'Rahul', 'age': 25}"
        }
      },
      {
        "id": 8,
        "concept": "Python Foundation - dict.get() Method",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "dict.get() Method Q8",
          "hint": "Accessing keys safely?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key missing.",
          "explanation": "Prevents KeyError exceptions when reading keys.",
          "codeExample": "age = user.get('age', 18)"
        }
      },
      {
        "id": 9,
        "concept": "Python Foundation - for & while Loops",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "for & while Loops Q9",
          "hint": "Loop iteration in Python?"
        },
        "back": {
          "definition": "for loops iterate over sequences; while loops run while True.",
          "explanation": "Essential flow control structures.",
          "codeExample": "for i in range(5): print(i)"
        }
      },
      {
        "id": 10,
        "concept": "Python Foundation - Python Dictionaries",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "Python Dictionaries Q10",
          "hint": "How to define key-value maps?"
        },
        "back": {
          "definition": "Dictionaries store data in key: value pairs inside {}.",
          "explanation": "Keys must be unique and immutable.",
          "codeExample": "user = {'name': 'Rahul', 'age': 25}"
        }
      },
      {
        "id": 11,
        "concept": "Python Foundation - dict.get() Method",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "dict.get() Method Q11",
          "hint": "Accessing keys safely?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key missing.",
          "explanation": "Prevents KeyError exceptions when reading keys.",
          "codeExample": "age = user.get('age', 18)"
        }
      },
      {
        "id": 12,
        "concept": "Python Foundation - for & while Loops",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "for & while Loops Q12",
          "hint": "Loop iteration in Python?"
        },
        "back": {
          "definition": "for loops iterate over sequences; while loops run while True.",
          "explanation": "Essential flow control structures.",
          "codeExample": "for i in range(5): print(i)"
        }
      },
      {
        "id": 13,
        "concept": "Python Foundation - Python Dictionaries",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "Python Dictionaries Q13",
          "hint": "How to define key-value maps?"
        },
        "back": {
          "definition": "Dictionaries store data in key: value pairs inside {}.",
          "explanation": "Keys must be unique and immutable.",
          "codeExample": "user = {'name': 'Rahul', 'age': 25}"
        }
      },
      {
        "id": 14,
        "concept": "Python Foundation - dict.get() Method",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "dict.get() Method Q14",
          "hint": "Accessing keys safely?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key missing.",
          "explanation": "Prevents KeyError exceptions when reading keys.",
          "codeExample": "age = user.get('age', 18)"
        }
      },
      {
        "id": 15,
        "concept": "Python Foundation - for & while Loops",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "for & while Loops Q15",
          "hint": "Loop iteration in Python?"
        },
        "back": {
          "definition": "for loops iterate over sequences; while loops run while True.",
          "explanation": "Essential flow control structures.",
          "codeExample": "for i in range(5): print(i)"
        }
      },
      {
        "id": 16,
        "concept": "Python Foundation - Python Dictionaries",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "Python Dictionaries Q16",
          "hint": "How to define key-value maps?"
        },
        "back": {
          "definition": "Dictionaries store data in key: value pairs inside {}.",
          "explanation": "Keys must be unique and immutable.",
          "codeExample": "user = {'name': 'Rahul', 'age': 25}"
        }
      },
      {
        "id": 17,
        "concept": "Python Foundation - dict.get() Method",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "dict.get() Method Q17",
          "hint": "Accessing keys safely?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key missing.",
          "explanation": "Prevents KeyError exceptions when reading keys.",
          "codeExample": "age = user.get('age', 18)"
        }
      },
      {
        "id": 18,
        "concept": "Python Foundation - for & while Loops",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "for & while Loops Q18",
          "hint": "Loop iteration in Python?"
        },
        "back": {
          "definition": "for loops iterate over sequences; while loops run while True.",
          "explanation": "Essential flow control structures.",
          "codeExample": "for i in range(5): print(i)"
        }
      },
      {
        "id": 19,
        "concept": "Python Foundation - Python Dictionaries",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "Python Dictionaries Q19",
          "hint": "How to define key-value maps?"
        },
        "back": {
          "definition": "Dictionaries store data in key: value pairs inside {}.",
          "explanation": "Keys must be unique and immutable.",
          "codeExample": "user = {'name': 'Rahul', 'age': 25}"
        }
      },
      {
        "id": 20,
        "concept": "Python Foundation - dict.get() Method",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "dict.get() Method Q20",
          "hint": "Accessing keys safely?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key missing.",
          "explanation": "Prevents KeyError exceptions when reading keys.",
          "codeExample": "age = user.get('age', 18)"
        }
      },
      {
        "id": 21,
        "concept": "Python Foundation - for & while Loops",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "for & while Loops Q21",
          "hint": "Loop iteration in Python?"
        },
        "back": {
          "definition": "for loops iterate over sequences; while loops run while True.",
          "explanation": "Essential flow control structures.",
          "codeExample": "for i in range(5): print(i)"
        }
      },
      {
        "id": 22,
        "concept": "Python Foundation - Python Dictionaries",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "Python Dictionaries Q22",
          "hint": "How to define key-value maps?"
        },
        "back": {
          "definition": "Dictionaries store data in key: value pairs inside {}.",
          "explanation": "Keys must be unique and immutable.",
          "codeExample": "user = {'name': 'Rahul', 'age': 25}"
        }
      },
      {
        "id": 23,
        "concept": "Python Foundation - dict.get() Method",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "dict.get() Method Q23",
          "hint": "Accessing keys safely?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key missing.",
          "explanation": "Prevents KeyError exceptions when reading keys.",
          "codeExample": "age = user.get('age', 18)"
        }
      },
      {
        "id": 24,
        "concept": "Python Foundation - for & while Loops",
        "category": "Python Foundation (Day 003)",
        "front": {
          "title": "for & while Loops Q24",
          "hint": "Loop iteration in Python?"
        },
        "back": {
          "definition": "for loops iterate over sequences; while loops run while True.",
          "explanation": "Essential flow control structures.",
          "codeExample": "for i in range(5): print(i)"
        }
      }
    ],
    "dsa_mission": [
      {
        "id": 1,
        "concept": "DSA Mission - Sliding Window Pattern",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Sliding Window Pattern Q1",
          "hint": "What is Sliding Window?"
        },
        "back": {
          "definition": "Maintaining contiguous window over array/string to compute subarray metrics.",
          "explanation": "Avoids re-computing overlapping sums, yielding O(N) linear time.",
          "codeExample": "curr_sum += arr[i] - arr[i - k]"
        }
      },
      {
        "id": 2,
        "concept": "DSA Mission - Fixed Window K",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Fixed Window K Q2",
          "hint": "Fixed window algorithm?"
        },
        "back": {
          "definition": "Slide window of size K by adding right element and subtracting left element.",
          "explanation": "Computes max/min sum of subarray size K in O(N).",
          "codeExample": "for i in range(k, n): sum += arr[i] - arr[i-k]"
        }
      },
      {
        "id": 3,
        "concept": "DSA Mission - Sliding Window Pattern",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Sliding Window Pattern Q3",
          "hint": "What is Sliding Window?"
        },
        "back": {
          "definition": "Maintaining contiguous window over array/string to compute subarray metrics.",
          "explanation": "Avoids re-computing overlapping sums, yielding O(N) linear time.",
          "codeExample": "curr_sum += arr[i] - arr[i - k]"
        }
      },
      {
        "id": 4,
        "concept": "DSA Mission - Fixed Window K",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Fixed Window K Q4",
          "hint": "Fixed window algorithm?"
        },
        "back": {
          "definition": "Slide window of size K by adding right element and subtracting left element.",
          "explanation": "Computes max/min sum of subarray size K in O(N).",
          "codeExample": "for i in range(k, n): sum += arr[i] - arr[i-k]"
        }
      },
      {
        "id": 5,
        "concept": "DSA Mission - Sliding Window Pattern",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Sliding Window Pattern Q5",
          "hint": "What is Sliding Window?"
        },
        "back": {
          "definition": "Maintaining contiguous window over array/string to compute subarray metrics.",
          "explanation": "Avoids re-computing overlapping sums, yielding O(N) linear time.",
          "codeExample": "curr_sum += arr[i] - arr[i - k]"
        }
      },
      {
        "id": 6,
        "concept": "DSA Mission - Fixed Window K",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Fixed Window K Q6",
          "hint": "Fixed window algorithm?"
        },
        "back": {
          "definition": "Slide window of size K by adding right element and subtracting left element.",
          "explanation": "Computes max/min sum of subarray size K in O(N).",
          "codeExample": "for i in range(k, n): sum += arr[i] - arr[i-k]"
        }
      },
      {
        "id": 7,
        "concept": "DSA Mission - Sliding Window Pattern",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Sliding Window Pattern Q7",
          "hint": "What is Sliding Window?"
        },
        "back": {
          "definition": "Maintaining contiguous window over array/string to compute subarray metrics.",
          "explanation": "Avoids re-computing overlapping sums, yielding O(N) linear time.",
          "codeExample": "curr_sum += arr[i] - arr[i - k]"
        }
      },
      {
        "id": 8,
        "concept": "DSA Mission - Fixed Window K",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Fixed Window K Q8",
          "hint": "Fixed window algorithm?"
        },
        "back": {
          "definition": "Slide window of size K by adding right element and subtracting left element.",
          "explanation": "Computes max/min sum of subarray size K in O(N).",
          "codeExample": "for i in range(k, n): sum += arr[i] - arr[i-k]"
        }
      },
      {
        "id": 9,
        "concept": "DSA Mission - Sliding Window Pattern",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Sliding Window Pattern Q9",
          "hint": "What is Sliding Window?"
        },
        "back": {
          "definition": "Maintaining contiguous window over array/string to compute subarray metrics.",
          "explanation": "Avoids re-computing overlapping sums, yielding O(N) linear time.",
          "codeExample": "curr_sum += arr[i] - arr[i - k]"
        }
      },
      {
        "id": 10,
        "concept": "DSA Mission - Fixed Window K",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Fixed Window K Q10",
          "hint": "Fixed window algorithm?"
        },
        "back": {
          "definition": "Slide window of size K by adding right element and subtracting left element.",
          "explanation": "Computes max/min sum of subarray size K in O(N).",
          "codeExample": "for i in range(k, n): sum += arr[i] - arr[i-k]"
        }
      },
      {
        "id": 11,
        "concept": "DSA Mission - Sliding Window Pattern",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Sliding Window Pattern Q11",
          "hint": "What is Sliding Window?"
        },
        "back": {
          "definition": "Maintaining contiguous window over array/string to compute subarray metrics.",
          "explanation": "Avoids re-computing overlapping sums, yielding O(N) linear time.",
          "codeExample": "curr_sum += arr[i] - arr[i - k]"
        }
      },
      {
        "id": 12,
        "concept": "DSA Mission - Fixed Window K",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Fixed Window K Q12",
          "hint": "Fixed window algorithm?"
        },
        "back": {
          "definition": "Slide window of size K by adding right element and subtracting left element.",
          "explanation": "Computes max/min sum of subarray size K in O(N).",
          "codeExample": "for i in range(k, n): sum += arr[i] - arr[i-k]"
        }
      },
      {
        "id": 13,
        "concept": "DSA Mission - Sliding Window Pattern",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Sliding Window Pattern Q13",
          "hint": "What is Sliding Window?"
        },
        "back": {
          "definition": "Maintaining contiguous window over array/string to compute subarray metrics.",
          "explanation": "Avoids re-computing overlapping sums, yielding O(N) linear time.",
          "codeExample": "curr_sum += arr[i] - arr[i - k]"
        }
      },
      {
        "id": 14,
        "concept": "DSA Mission - Fixed Window K",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Fixed Window K Q14",
          "hint": "Fixed window algorithm?"
        },
        "back": {
          "definition": "Slide window of size K by adding right element and subtracting left element.",
          "explanation": "Computes max/min sum of subarray size K in O(N).",
          "codeExample": "for i in range(k, n): sum += arr[i] - arr[i-k]"
        }
      },
      {
        "id": 15,
        "concept": "DSA Mission - Sliding Window Pattern",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Sliding Window Pattern Q15",
          "hint": "What is Sliding Window?"
        },
        "back": {
          "definition": "Maintaining contiguous window over array/string to compute subarray metrics.",
          "explanation": "Avoids re-computing overlapping sums, yielding O(N) linear time.",
          "codeExample": "curr_sum += arr[i] - arr[i - k]"
        }
      },
      {
        "id": 16,
        "concept": "DSA Mission - Fixed Window K",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Fixed Window K Q16",
          "hint": "Fixed window algorithm?"
        },
        "back": {
          "definition": "Slide window of size K by adding right element and subtracting left element.",
          "explanation": "Computes max/min sum of subarray size K in O(N).",
          "codeExample": "for i in range(k, n): sum += arr[i] - arr[i-k]"
        }
      },
      {
        "id": 17,
        "concept": "DSA Mission - Sliding Window Pattern",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Sliding Window Pattern Q17",
          "hint": "What is Sliding Window?"
        },
        "back": {
          "definition": "Maintaining contiguous window over array/string to compute subarray metrics.",
          "explanation": "Avoids re-computing overlapping sums, yielding O(N) linear time.",
          "codeExample": "curr_sum += arr[i] - arr[i - k]"
        }
      },
      {
        "id": 18,
        "concept": "DSA Mission - Fixed Window K",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Fixed Window K Q18",
          "hint": "Fixed window algorithm?"
        },
        "back": {
          "definition": "Slide window of size K by adding right element and subtracting left element.",
          "explanation": "Computes max/min sum of subarray size K in O(N).",
          "codeExample": "for i in range(k, n): sum += arr[i] - arr[i-k]"
        }
      },
      {
        "id": 19,
        "concept": "DSA Mission - Sliding Window Pattern",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Sliding Window Pattern Q19",
          "hint": "What is Sliding Window?"
        },
        "back": {
          "definition": "Maintaining contiguous window over array/string to compute subarray metrics.",
          "explanation": "Avoids re-computing overlapping sums, yielding O(N) linear time.",
          "codeExample": "curr_sum += arr[i] - arr[i - k]"
        }
      },
      {
        "id": 20,
        "concept": "DSA Mission - Fixed Window K",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Fixed Window K Q20",
          "hint": "Fixed window algorithm?"
        },
        "back": {
          "definition": "Slide window of size K by adding right element and subtracting left element.",
          "explanation": "Computes max/min sum of subarray size K in O(N).",
          "codeExample": "for i in range(k, n): sum += arr[i] - arr[i-k]"
        }
      },
      {
        "id": 21,
        "concept": "DSA Mission - Sliding Window Pattern",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Sliding Window Pattern Q21",
          "hint": "What is Sliding Window?"
        },
        "back": {
          "definition": "Maintaining contiguous window over array/string to compute subarray metrics.",
          "explanation": "Avoids re-computing overlapping sums, yielding O(N) linear time.",
          "codeExample": "curr_sum += arr[i] - arr[i - k]"
        }
      },
      {
        "id": 22,
        "concept": "DSA Mission - Fixed Window K",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Fixed Window K Q22",
          "hint": "Fixed window algorithm?"
        },
        "back": {
          "definition": "Slide window of size K by adding right element and subtracting left element.",
          "explanation": "Computes max/min sum of subarray size K in O(N).",
          "codeExample": "for i in range(k, n): sum += arr[i] - arr[i-k]"
        }
      },
      {
        "id": 23,
        "concept": "DSA Mission - Sliding Window Pattern",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Sliding Window Pattern Q23",
          "hint": "What is Sliding Window?"
        },
        "back": {
          "definition": "Maintaining contiguous window over array/string to compute subarray metrics.",
          "explanation": "Avoids re-computing overlapping sums, yielding O(N) linear time.",
          "codeExample": "curr_sum += arr[i] - arr[i - k]"
        }
      },
      {
        "id": 24,
        "concept": "DSA Mission - Fixed Window K",
        "category": "DSA Mission (Day 003)",
        "front": {
          "title": "Fixed Window K Q24",
          "hint": "Fixed window algorithm?"
        },
        "back": {
          "definition": "Slide window of size K by adding right element and subtracting left element.",
          "explanation": "Computes max/min sum of subarray size K in O(N).",
          "codeExample": "for i in range(k, n): sum += arr[i] - arr[i-k]"
        }
      }
    ],
    "sql_mission": [
      {
        "id": 1,
        "concept": "SQL Mission - WHERE Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "WHERE Clause Q1",
          "hint": "Filtering SQL rows?"
        },
        "back": {
          "definition": "WHERE clause filters rows matching conditional expressions.",
          "explanation": "Evaluates boolean filter before returning query result.",
          "codeExample": "SELECT * FROM users WHERE age >= 18;"
        }
      },
      {
        "id": 2,
        "concept": "SQL Mission - ORDER BY Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "ORDER BY Clause Q2",
          "hint": "Sorting query output?"
        },
        "back": {
          "definition": "ORDER BY col ASC (ascending) or DESC (descending).",
          "explanation": "Sorts returned rows by specified column values.",
          "codeExample": "SELECT * FROM products ORDER BY price DESC;"
        }
      },
      {
        "id": 3,
        "concept": "SQL Mission - WHERE Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "WHERE Clause Q3",
          "hint": "Filtering SQL rows?"
        },
        "back": {
          "definition": "WHERE clause filters rows matching conditional expressions.",
          "explanation": "Evaluates boolean filter before returning query result.",
          "codeExample": "SELECT * FROM users WHERE age >= 18;"
        }
      },
      {
        "id": 4,
        "concept": "SQL Mission - ORDER BY Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "ORDER BY Clause Q4",
          "hint": "Sorting query output?"
        },
        "back": {
          "definition": "ORDER BY col ASC (ascending) or DESC (descending).",
          "explanation": "Sorts returned rows by specified column values.",
          "codeExample": "SELECT * FROM products ORDER BY price DESC;"
        }
      },
      {
        "id": 5,
        "concept": "SQL Mission - WHERE Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "WHERE Clause Q5",
          "hint": "Filtering SQL rows?"
        },
        "back": {
          "definition": "WHERE clause filters rows matching conditional expressions.",
          "explanation": "Evaluates boolean filter before returning query result.",
          "codeExample": "SELECT * FROM users WHERE age >= 18;"
        }
      },
      {
        "id": 6,
        "concept": "SQL Mission - ORDER BY Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "ORDER BY Clause Q6",
          "hint": "Sorting query output?"
        },
        "back": {
          "definition": "ORDER BY col ASC (ascending) or DESC (descending).",
          "explanation": "Sorts returned rows by specified column values.",
          "codeExample": "SELECT * FROM products ORDER BY price DESC;"
        }
      },
      {
        "id": 7,
        "concept": "SQL Mission - WHERE Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "WHERE Clause Q7",
          "hint": "Filtering SQL rows?"
        },
        "back": {
          "definition": "WHERE clause filters rows matching conditional expressions.",
          "explanation": "Evaluates boolean filter before returning query result.",
          "codeExample": "SELECT * FROM users WHERE age >= 18;"
        }
      },
      {
        "id": 8,
        "concept": "SQL Mission - ORDER BY Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "ORDER BY Clause Q8",
          "hint": "Sorting query output?"
        },
        "back": {
          "definition": "ORDER BY col ASC (ascending) or DESC (descending).",
          "explanation": "Sorts returned rows by specified column values.",
          "codeExample": "SELECT * FROM products ORDER BY price DESC;"
        }
      },
      {
        "id": 9,
        "concept": "SQL Mission - WHERE Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "WHERE Clause Q9",
          "hint": "Filtering SQL rows?"
        },
        "back": {
          "definition": "WHERE clause filters rows matching conditional expressions.",
          "explanation": "Evaluates boolean filter before returning query result.",
          "codeExample": "SELECT * FROM users WHERE age >= 18;"
        }
      },
      {
        "id": 10,
        "concept": "SQL Mission - ORDER BY Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "ORDER BY Clause Q10",
          "hint": "Sorting query output?"
        },
        "back": {
          "definition": "ORDER BY col ASC (ascending) or DESC (descending).",
          "explanation": "Sorts returned rows by specified column values.",
          "codeExample": "SELECT * FROM products ORDER BY price DESC;"
        }
      },
      {
        "id": 11,
        "concept": "SQL Mission - WHERE Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "WHERE Clause Q11",
          "hint": "Filtering SQL rows?"
        },
        "back": {
          "definition": "WHERE clause filters rows matching conditional expressions.",
          "explanation": "Evaluates boolean filter before returning query result.",
          "codeExample": "SELECT * FROM users WHERE age >= 18;"
        }
      },
      {
        "id": 12,
        "concept": "SQL Mission - ORDER BY Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "ORDER BY Clause Q12",
          "hint": "Sorting query output?"
        },
        "back": {
          "definition": "ORDER BY col ASC (ascending) or DESC (descending).",
          "explanation": "Sorts returned rows by specified column values.",
          "codeExample": "SELECT * FROM products ORDER BY price DESC;"
        }
      },
      {
        "id": 13,
        "concept": "SQL Mission - WHERE Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "WHERE Clause Q13",
          "hint": "Filtering SQL rows?"
        },
        "back": {
          "definition": "WHERE clause filters rows matching conditional expressions.",
          "explanation": "Evaluates boolean filter before returning query result.",
          "codeExample": "SELECT * FROM users WHERE age >= 18;"
        }
      },
      {
        "id": 14,
        "concept": "SQL Mission - ORDER BY Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "ORDER BY Clause Q14",
          "hint": "Sorting query output?"
        },
        "back": {
          "definition": "ORDER BY col ASC (ascending) or DESC (descending).",
          "explanation": "Sorts returned rows by specified column values.",
          "codeExample": "SELECT * FROM products ORDER BY price DESC;"
        }
      },
      {
        "id": 15,
        "concept": "SQL Mission - WHERE Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "WHERE Clause Q15",
          "hint": "Filtering SQL rows?"
        },
        "back": {
          "definition": "WHERE clause filters rows matching conditional expressions.",
          "explanation": "Evaluates boolean filter before returning query result.",
          "codeExample": "SELECT * FROM users WHERE age >= 18;"
        }
      },
      {
        "id": 16,
        "concept": "SQL Mission - ORDER BY Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "ORDER BY Clause Q16",
          "hint": "Sorting query output?"
        },
        "back": {
          "definition": "ORDER BY col ASC (ascending) or DESC (descending).",
          "explanation": "Sorts returned rows by specified column values.",
          "codeExample": "SELECT * FROM products ORDER BY price DESC;"
        }
      },
      {
        "id": 17,
        "concept": "SQL Mission - WHERE Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "WHERE Clause Q17",
          "hint": "Filtering SQL rows?"
        },
        "back": {
          "definition": "WHERE clause filters rows matching conditional expressions.",
          "explanation": "Evaluates boolean filter before returning query result.",
          "codeExample": "SELECT * FROM users WHERE age >= 18;"
        }
      },
      {
        "id": 18,
        "concept": "SQL Mission - ORDER BY Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "ORDER BY Clause Q18",
          "hint": "Sorting query output?"
        },
        "back": {
          "definition": "ORDER BY col ASC (ascending) or DESC (descending).",
          "explanation": "Sorts returned rows by specified column values.",
          "codeExample": "SELECT * FROM products ORDER BY price DESC;"
        }
      },
      {
        "id": 19,
        "concept": "SQL Mission - WHERE Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "WHERE Clause Q19",
          "hint": "Filtering SQL rows?"
        },
        "back": {
          "definition": "WHERE clause filters rows matching conditional expressions.",
          "explanation": "Evaluates boolean filter before returning query result.",
          "codeExample": "SELECT * FROM users WHERE age >= 18;"
        }
      },
      {
        "id": 20,
        "concept": "SQL Mission - ORDER BY Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "ORDER BY Clause Q20",
          "hint": "Sorting query output?"
        },
        "back": {
          "definition": "ORDER BY col ASC (ascending) or DESC (descending).",
          "explanation": "Sorts returned rows by specified column values.",
          "codeExample": "SELECT * FROM products ORDER BY price DESC;"
        }
      },
      {
        "id": 21,
        "concept": "SQL Mission - WHERE Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "WHERE Clause Q21",
          "hint": "Filtering SQL rows?"
        },
        "back": {
          "definition": "WHERE clause filters rows matching conditional expressions.",
          "explanation": "Evaluates boolean filter before returning query result.",
          "codeExample": "SELECT * FROM users WHERE age >= 18;"
        }
      },
      {
        "id": 22,
        "concept": "SQL Mission - ORDER BY Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "ORDER BY Clause Q22",
          "hint": "Sorting query output?"
        },
        "back": {
          "definition": "ORDER BY col ASC (ascending) or DESC (descending).",
          "explanation": "Sorts returned rows by specified column values.",
          "codeExample": "SELECT * FROM products ORDER BY price DESC;"
        }
      },
      {
        "id": 23,
        "concept": "SQL Mission - WHERE Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "WHERE Clause Q23",
          "hint": "Filtering SQL rows?"
        },
        "back": {
          "definition": "WHERE clause filters rows matching conditional expressions.",
          "explanation": "Evaluates boolean filter before returning query result.",
          "codeExample": "SELECT * FROM users WHERE age >= 18;"
        }
      },
      {
        "id": 24,
        "concept": "SQL Mission - ORDER BY Clause",
        "category": "SQL Mission (Day 003)",
        "front": {
          "title": "ORDER BY Clause Q24",
          "hint": "Sorting query output?"
        },
        "back": {
          "definition": "ORDER BY col ASC (ascending) or DESC (descending).",
          "explanation": "Sorts returned rows by specified column values.",
          "codeExample": "SELECT * FROM products ORDER BY price DESC;"
        }
      }
    ],
    "git_ai_mission": [
      {
        "id": 1,
        "concept": "Linux, Git & AI - System Persona Prompts",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "System Persona Prompts Q1",
          "hint": "Role of System prompt?"
        },
        "back": {
          "definition": "Defines AI persona, behavior rules, and response boundaries.",
          "explanation": "Acts as global instructions for LLM assistant.",
          "codeExample": "System: 'You are an expert Python tutor.'"
        }
      },
      {
        "id": 2,
        "concept": "Linux, Git & AI - Chain of Thought (CoT)",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "Chain of Thought (CoT) Q2",
          "hint": "What is Chain of Thought?"
        },
        "back": {
          "definition": "Prompting AI to break down reasoning step-by-step before answer.",
          "explanation": "Drastically boosts math and coding prompt accuracy.",
          "codeExample": "Prompt: 'Think step by step before responding.'"
        }
      },
      {
        "id": 3,
        "concept": "Linux, Git & AI - System Persona Prompts",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "System Persona Prompts Q3",
          "hint": "Role of System prompt?"
        },
        "back": {
          "definition": "Defines AI persona, behavior rules, and response boundaries.",
          "explanation": "Acts as global instructions for LLM assistant.",
          "codeExample": "System: 'You are an expert Python tutor.'"
        }
      },
      {
        "id": 4,
        "concept": "Linux, Git & AI - Chain of Thought (CoT)",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "Chain of Thought (CoT) Q4",
          "hint": "What is Chain of Thought?"
        },
        "back": {
          "definition": "Prompting AI to break down reasoning step-by-step before answer.",
          "explanation": "Drastically boosts math and coding prompt accuracy.",
          "codeExample": "Prompt: 'Think step by step before responding.'"
        }
      },
      {
        "id": 5,
        "concept": "Linux, Git & AI - System Persona Prompts",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "System Persona Prompts Q5",
          "hint": "Role of System prompt?"
        },
        "back": {
          "definition": "Defines AI persona, behavior rules, and response boundaries.",
          "explanation": "Acts as global instructions for LLM assistant.",
          "codeExample": "System: 'You are an expert Python tutor.'"
        }
      },
      {
        "id": 6,
        "concept": "Linux, Git & AI - Chain of Thought (CoT)",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "Chain of Thought (CoT) Q6",
          "hint": "What is Chain of Thought?"
        },
        "back": {
          "definition": "Prompting AI to break down reasoning step-by-step before answer.",
          "explanation": "Drastically boosts math and coding prompt accuracy.",
          "codeExample": "Prompt: 'Think step by step before responding.'"
        }
      },
      {
        "id": 7,
        "concept": "Linux, Git & AI - System Persona Prompts",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "System Persona Prompts Q7",
          "hint": "Role of System prompt?"
        },
        "back": {
          "definition": "Defines AI persona, behavior rules, and response boundaries.",
          "explanation": "Acts as global instructions for LLM assistant.",
          "codeExample": "System: 'You are an expert Python tutor.'"
        }
      },
      {
        "id": 8,
        "concept": "Linux, Git & AI - Chain of Thought (CoT)",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "Chain of Thought (CoT) Q8",
          "hint": "What is Chain of Thought?"
        },
        "back": {
          "definition": "Prompting AI to break down reasoning step-by-step before answer.",
          "explanation": "Drastically boosts math and coding prompt accuracy.",
          "codeExample": "Prompt: 'Think step by step before responding.'"
        }
      },
      {
        "id": 9,
        "concept": "Linux, Git & AI - System Persona Prompts",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "System Persona Prompts Q9",
          "hint": "Role of System prompt?"
        },
        "back": {
          "definition": "Defines AI persona, behavior rules, and response boundaries.",
          "explanation": "Acts as global instructions for LLM assistant.",
          "codeExample": "System: 'You are an expert Python tutor.'"
        }
      },
      {
        "id": 10,
        "concept": "Linux, Git & AI - Chain of Thought (CoT)",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "Chain of Thought (CoT) Q10",
          "hint": "What is Chain of Thought?"
        },
        "back": {
          "definition": "Prompting AI to break down reasoning step-by-step before answer.",
          "explanation": "Drastically boosts math and coding prompt accuracy.",
          "codeExample": "Prompt: 'Think step by step before responding.'"
        }
      },
      {
        "id": 11,
        "concept": "Linux, Git & AI - System Persona Prompts",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "System Persona Prompts Q11",
          "hint": "Role of System prompt?"
        },
        "back": {
          "definition": "Defines AI persona, behavior rules, and response boundaries.",
          "explanation": "Acts as global instructions for LLM assistant.",
          "codeExample": "System: 'You are an expert Python tutor.'"
        }
      },
      {
        "id": 12,
        "concept": "Linux, Git & AI - Chain of Thought (CoT)",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "Chain of Thought (CoT) Q12",
          "hint": "What is Chain of Thought?"
        },
        "back": {
          "definition": "Prompting AI to break down reasoning step-by-step before answer.",
          "explanation": "Drastically boosts math and coding prompt accuracy.",
          "codeExample": "Prompt: 'Think step by step before responding.'"
        }
      },
      {
        "id": 13,
        "concept": "Linux, Git & AI - System Persona Prompts",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "System Persona Prompts Q13",
          "hint": "Role of System prompt?"
        },
        "back": {
          "definition": "Defines AI persona, behavior rules, and response boundaries.",
          "explanation": "Acts as global instructions for LLM assistant.",
          "codeExample": "System: 'You are an expert Python tutor.'"
        }
      },
      {
        "id": 14,
        "concept": "Linux, Git & AI - Chain of Thought (CoT)",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "Chain of Thought (CoT) Q14",
          "hint": "What is Chain of Thought?"
        },
        "back": {
          "definition": "Prompting AI to break down reasoning step-by-step before answer.",
          "explanation": "Drastically boosts math and coding prompt accuracy.",
          "codeExample": "Prompt: 'Think step by step before responding.'"
        }
      },
      {
        "id": 15,
        "concept": "Linux, Git & AI - System Persona Prompts",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "System Persona Prompts Q15",
          "hint": "Role of System prompt?"
        },
        "back": {
          "definition": "Defines AI persona, behavior rules, and response boundaries.",
          "explanation": "Acts as global instructions for LLM assistant.",
          "codeExample": "System: 'You are an expert Python tutor.'"
        }
      },
      {
        "id": 16,
        "concept": "Linux, Git & AI - Chain of Thought (CoT)",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "Chain of Thought (CoT) Q16",
          "hint": "What is Chain of Thought?"
        },
        "back": {
          "definition": "Prompting AI to break down reasoning step-by-step before answer.",
          "explanation": "Drastically boosts math and coding prompt accuracy.",
          "codeExample": "Prompt: 'Think step by step before responding.'"
        }
      },
      {
        "id": 17,
        "concept": "Linux, Git & AI - System Persona Prompts",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "System Persona Prompts Q17",
          "hint": "Role of System prompt?"
        },
        "back": {
          "definition": "Defines AI persona, behavior rules, and response boundaries.",
          "explanation": "Acts as global instructions for LLM assistant.",
          "codeExample": "System: 'You are an expert Python tutor.'"
        }
      },
      {
        "id": 18,
        "concept": "Linux, Git & AI - Chain of Thought (CoT)",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "Chain of Thought (CoT) Q18",
          "hint": "What is Chain of Thought?"
        },
        "back": {
          "definition": "Prompting AI to break down reasoning step-by-step before answer.",
          "explanation": "Drastically boosts math and coding prompt accuracy.",
          "codeExample": "Prompt: 'Think step by step before responding.'"
        }
      },
      {
        "id": 19,
        "concept": "Linux, Git & AI - System Persona Prompts",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "System Persona Prompts Q19",
          "hint": "Role of System prompt?"
        },
        "back": {
          "definition": "Defines AI persona, behavior rules, and response boundaries.",
          "explanation": "Acts as global instructions for LLM assistant.",
          "codeExample": "System: 'You are an expert Python tutor.'"
        }
      },
      {
        "id": 20,
        "concept": "Linux, Git & AI - Chain of Thought (CoT)",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "Chain of Thought (CoT) Q20",
          "hint": "What is Chain of Thought?"
        },
        "back": {
          "definition": "Prompting AI to break down reasoning step-by-step before answer.",
          "explanation": "Drastically boosts math and coding prompt accuracy.",
          "codeExample": "Prompt: 'Think step by step before responding.'"
        }
      },
      {
        "id": 21,
        "concept": "Linux, Git & AI - System Persona Prompts",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "System Persona Prompts Q21",
          "hint": "Role of System prompt?"
        },
        "back": {
          "definition": "Defines AI persona, behavior rules, and response boundaries.",
          "explanation": "Acts as global instructions for LLM assistant.",
          "codeExample": "System: 'You are an expert Python tutor.'"
        }
      },
      {
        "id": 22,
        "concept": "Linux, Git & AI - Chain of Thought (CoT)",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "Chain of Thought (CoT) Q22",
          "hint": "What is Chain of Thought?"
        },
        "back": {
          "definition": "Prompting AI to break down reasoning step-by-step before answer.",
          "explanation": "Drastically boosts math and coding prompt accuracy.",
          "codeExample": "Prompt: 'Think step by step before responding.'"
        }
      },
      {
        "id": 23,
        "concept": "Linux, Git & AI - System Persona Prompts",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "System Persona Prompts Q23",
          "hint": "Role of System prompt?"
        },
        "back": {
          "definition": "Defines AI persona, behavior rules, and response boundaries.",
          "explanation": "Acts as global instructions for LLM assistant.",
          "codeExample": "System: 'You are an expert Python tutor.'"
        }
      },
      {
        "id": 24,
        "concept": "Linux, Git & AI - Chain of Thought (CoT)",
        "category": "Linux, Git & AI (Day 003)",
        "front": {
          "title": "Chain of Thought (CoT) Q24",
          "hint": "What is Chain of Thought?"
        },
        "back": {
          "definition": "Prompting AI to break down reasoning step-by-step before answer.",
          "explanation": "Drastically boosts math and coding prompt accuracy.",
          "codeExample": "Prompt: 'Think step by step before responding.'"
        }
      }
    ],
    "project_mission": [
      {
        "id": 1,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q1",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 2,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q2",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 3,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q3",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 4,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q4",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 5,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q5",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 6,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q6",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 7,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q7",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 8,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q8",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 9,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q9",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 10,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q10",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 11,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q11",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 12,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q12",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 13,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q13",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 14,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q14",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 15,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q15",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 16,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q16",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 17,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q17",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 18,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q18",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 19,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q19",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 20,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q20",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 21,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q21",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 22,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q22",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 23,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q23",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      },
      {
        "id": 24,
        "concept": "Core Project - Task Manager CRUD",
        "category": "Core Project (Day 003)",
        "front": {
          "title": "Task Manager CRUD Q24",
          "hint": "What are CRUD features?"
        },
        "back": {
          "definition": "Create, Read, Update, Delete task operations in CLI.",
          "explanation": "Manages application task list state.",
          "codeExample": "tasks.append({'id': 1, 'title': 'Study'})"
        }
      }
    ]
  },
  "day004": {
    "python_mission": [
      {
        "id": 1,
        "concept": "Python Foundation - if-elif-else Syntax",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "if-elif-else Syntax Q1",
          "hint": "Branching execution?"
        },
        "back": {
          "definition": "Evaluates sequential boolean conditions top-to-bottom.",
          "explanation": "Executes first matching True code block.",
          "codeExample": "if x > 0: print('Pos')\nelif x < 0: print('Neg')\nelse: print('Zero')"
        }
      },
      {
        "id": 2,
        "concept": "Python Foundation - Truthy & Falsy",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "Truthy & Falsy Q2",
          "hint": "What values are Falsy?"
        },
        "back": {
          "definition": "False, None, 0, 0.0, '', [], {}, set() evaluate to False.",
          "explanation": "All other non-empty values evaluate to True.",
          "codeExample": "if not items: print('Empty')"
        }
      },
      {
        "id": 3,
        "concept": "Python Foundation - if-elif-else Syntax",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "if-elif-else Syntax Q3",
          "hint": "Branching execution?"
        },
        "back": {
          "definition": "Evaluates sequential boolean conditions top-to-bottom.",
          "explanation": "Executes first matching True code block.",
          "codeExample": "if x > 0: print('Pos')\nelif x < 0: print('Neg')\nelse: print('Zero')"
        }
      },
      {
        "id": 4,
        "concept": "Python Foundation - Truthy & Falsy",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "Truthy & Falsy Q4",
          "hint": "What values are Falsy?"
        },
        "back": {
          "definition": "False, None, 0, 0.0, '', [], {}, set() evaluate to False.",
          "explanation": "All other non-empty values evaluate to True.",
          "codeExample": "if not items: print('Empty')"
        }
      },
      {
        "id": 5,
        "concept": "Python Foundation - if-elif-else Syntax",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "if-elif-else Syntax Q5",
          "hint": "Branching execution?"
        },
        "back": {
          "definition": "Evaluates sequential boolean conditions top-to-bottom.",
          "explanation": "Executes first matching True code block.",
          "codeExample": "if x > 0: print('Pos')\nelif x < 0: print('Neg')\nelse: print('Zero')"
        }
      },
      {
        "id": 6,
        "concept": "Python Foundation - Truthy & Falsy",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "Truthy & Falsy Q6",
          "hint": "What values are Falsy?"
        },
        "back": {
          "definition": "False, None, 0, 0.0, '', [], {}, set() evaluate to False.",
          "explanation": "All other non-empty values evaluate to True.",
          "codeExample": "if not items: print('Empty')"
        }
      },
      {
        "id": 7,
        "concept": "Python Foundation - if-elif-else Syntax",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "if-elif-else Syntax Q7",
          "hint": "Branching execution?"
        },
        "back": {
          "definition": "Evaluates sequential boolean conditions top-to-bottom.",
          "explanation": "Executes first matching True code block.",
          "codeExample": "if x > 0: print('Pos')\nelif x < 0: print('Neg')\nelse: print('Zero')"
        }
      },
      {
        "id": 8,
        "concept": "Python Foundation - Truthy & Falsy",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "Truthy & Falsy Q8",
          "hint": "What values are Falsy?"
        },
        "back": {
          "definition": "False, None, 0, 0.0, '', [], {}, set() evaluate to False.",
          "explanation": "All other non-empty values evaluate to True.",
          "codeExample": "if not items: print('Empty')"
        }
      },
      {
        "id": 9,
        "concept": "Python Foundation - if-elif-else Syntax",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "if-elif-else Syntax Q9",
          "hint": "Branching execution?"
        },
        "back": {
          "definition": "Evaluates sequential boolean conditions top-to-bottom.",
          "explanation": "Executes first matching True code block.",
          "codeExample": "if x > 0: print('Pos')\nelif x < 0: print('Neg')\nelse: print('Zero')"
        }
      },
      {
        "id": 10,
        "concept": "Python Foundation - Truthy & Falsy",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "Truthy & Falsy Q10",
          "hint": "What values are Falsy?"
        },
        "back": {
          "definition": "False, None, 0, 0.0, '', [], {}, set() evaluate to False.",
          "explanation": "All other non-empty values evaluate to True.",
          "codeExample": "if not items: print('Empty')"
        }
      },
      {
        "id": 11,
        "concept": "Python Foundation - if-elif-else Syntax",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "if-elif-else Syntax Q11",
          "hint": "Branching execution?"
        },
        "back": {
          "definition": "Evaluates sequential boolean conditions top-to-bottom.",
          "explanation": "Executes first matching True code block.",
          "codeExample": "if x > 0: print('Pos')\nelif x < 0: print('Neg')\nelse: print('Zero')"
        }
      },
      {
        "id": 12,
        "concept": "Python Foundation - Truthy & Falsy",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "Truthy & Falsy Q12",
          "hint": "What values are Falsy?"
        },
        "back": {
          "definition": "False, None, 0, 0.0, '', [], {}, set() evaluate to False.",
          "explanation": "All other non-empty values evaluate to True.",
          "codeExample": "if not items: print('Empty')"
        }
      },
      {
        "id": 13,
        "concept": "Python Foundation - if-elif-else Syntax",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "if-elif-else Syntax Q13",
          "hint": "Branching execution?"
        },
        "back": {
          "definition": "Evaluates sequential boolean conditions top-to-bottom.",
          "explanation": "Executes first matching True code block.",
          "codeExample": "if x > 0: print('Pos')\nelif x < 0: print('Neg')\nelse: print('Zero')"
        }
      },
      {
        "id": 14,
        "concept": "Python Foundation - Truthy & Falsy",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "Truthy & Falsy Q14",
          "hint": "What values are Falsy?"
        },
        "back": {
          "definition": "False, None, 0, 0.0, '', [], {}, set() evaluate to False.",
          "explanation": "All other non-empty values evaluate to True.",
          "codeExample": "if not items: print('Empty')"
        }
      },
      {
        "id": 15,
        "concept": "Python Foundation - if-elif-else Syntax",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "if-elif-else Syntax Q15",
          "hint": "Branching execution?"
        },
        "back": {
          "definition": "Evaluates sequential boolean conditions top-to-bottom.",
          "explanation": "Executes first matching True code block.",
          "codeExample": "if x > 0: print('Pos')\nelif x < 0: print('Neg')\nelse: print('Zero')"
        }
      },
      {
        "id": 16,
        "concept": "Python Foundation - Truthy & Falsy",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "Truthy & Falsy Q16",
          "hint": "What values are Falsy?"
        },
        "back": {
          "definition": "False, None, 0, 0.0, '', [], {}, set() evaluate to False.",
          "explanation": "All other non-empty values evaluate to True.",
          "codeExample": "if not items: print('Empty')"
        }
      },
      {
        "id": 17,
        "concept": "Python Foundation - if-elif-else Syntax",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "if-elif-else Syntax Q17",
          "hint": "Branching execution?"
        },
        "back": {
          "definition": "Evaluates sequential boolean conditions top-to-bottom.",
          "explanation": "Executes first matching True code block.",
          "codeExample": "if x > 0: print('Pos')\nelif x < 0: print('Neg')\nelse: print('Zero')"
        }
      },
      {
        "id": 18,
        "concept": "Python Foundation - Truthy & Falsy",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "Truthy & Falsy Q18",
          "hint": "What values are Falsy?"
        },
        "back": {
          "definition": "False, None, 0, 0.0, '', [], {}, set() evaluate to False.",
          "explanation": "All other non-empty values evaluate to True.",
          "codeExample": "if not items: print('Empty')"
        }
      },
      {
        "id": 19,
        "concept": "Python Foundation - if-elif-else Syntax",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "if-elif-else Syntax Q19",
          "hint": "Branching execution?"
        },
        "back": {
          "definition": "Evaluates sequential boolean conditions top-to-bottom.",
          "explanation": "Executes first matching True code block.",
          "codeExample": "if x > 0: print('Pos')\nelif x < 0: print('Neg')\nelse: print('Zero')"
        }
      },
      {
        "id": 20,
        "concept": "Python Foundation - Truthy & Falsy",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "Truthy & Falsy Q20",
          "hint": "What values are Falsy?"
        },
        "back": {
          "definition": "False, None, 0, 0.0, '', [], {}, set() evaluate to False.",
          "explanation": "All other non-empty values evaluate to True.",
          "codeExample": "if not items: print('Empty')"
        }
      },
      {
        "id": 21,
        "concept": "Python Foundation - if-elif-else Syntax",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "if-elif-else Syntax Q21",
          "hint": "Branching execution?"
        },
        "back": {
          "definition": "Evaluates sequential boolean conditions top-to-bottom.",
          "explanation": "Executes first matching True code block.",
          "codeExample": "if x > 0: print('Pos')\nelif x < 0: print('Neg')\nelse: print('Zero')"
        }
      },
      {
        "id": 22,
        "concept": "Python Foundation - Truthy & Falsy",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "Truthy & Falsy Q22",
          "hint": "What values are Falsy?"
        },
        "back": {
          "definition": "False, None, 0, 0.0, '', [], {}, set() evaluate to False.",
          "explanation": "All other non-empty values evaluate to True.",
          "codeExample": "if not items: print('Empty')"
        }
      },
      {
        "id": 23,
        "concept": "Python Foundation - if-elif-else Syntax",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "if-elif-else Syntax Q23",
          "hint": "Branching execution?"
        },
        "back": {
          "definition": "Evaluates sequential boolean conditions top-to-bottom.",
          "explanation": "Executes first matching True code block.",
          "codeExample": "if x > 0: print('Pos')\nelif x < 0: print('Neg')\nelse: print('Zero')"
        }
      },
      {
        "id": 24,
        "concept": "Python Foundation - Truthy & Falsy",
        "category": "Python Foundation (Day 004)",
        "front": {
          "title": "Truthy & Falsy Q24",
          "hint": "What values are Falsy?"
        },
        "back": {
          "definition": "False, None, 0, 0.0, '', [], {}, set() evaluate to False.",
          "explanation": "All other non-empty values evaluate to True.",
          "codeExample": "if not items: print('Empty')"
        }
      }
    ],
    "dsa_mission": [
      {
        "id": 1,
        "concept": "DSA Mission - Array O(1) Access",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array O(1) Access Q1",
          "hint": "Why is array access O(1)?"
        },
        "back": {
          "definition": "Direct memory location calculation: Base + index * element_size.",
          "explanation": "No linear search needed to jump to index.",
          "codeExample": "val = arr[idx]"
        }
      },
      {
        "id": 2,
        "concept": "DSA Mission - Array Insertion O(N)",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array Insertion O(N) Q2",
          "hint": "Why is insert O(N)?"
        },
        "back": {
          "definition": "Inserting at index i requires shifting right N-i elements.",
          "explanation": "Elements must move to create vacant array index slot.",
          "codeExample": "arr.insert(0, val) # O(N)"
        }
      },
      {
        "id": 3,
        "concept": "DSA Mission - Array O(1) Access",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array O(1) Access Q3",
          "hint": "Why is array access O(1)?"
        },
        "back": {
          "definition": "Direct memory location calculation: Base + index * element_size.",
          "explanation": "No linear search needed to jump to index.",
          "codeExample": "val = arr[idx]"
        }
      },
      {
        "id": 4,
        "concept": "DSA Mission - Array Insertion O(N)",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array Insertion O(N) Q4",
          "hint": "Why is insert O(N)?"
        },
        "back": {
          "definition": "Inserting at index i requires shifting right N-i elements.",
          "explanation": "Elements must move to create vacant array index slot.",
          "codeExample": "arr.insert(0, val) # O(N)"
        }
      },
      {
        "id": 5,
        "concept": "DSA Mission - Array O(1) Access",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array O(1) Access Q5",
          "hint": "Why is array access O(1)?"
        },
        "back": {
          "definition": "Direct memory location calculation: Base + index * element_size.",
          "explanation": "No linear search needed to jump to index.",
          "codeExample": "val = arr[idx]"
        }
      },
      {
        "id": 6,
        "concept": "DSA Mission - Array Insertion O(N)",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array Insertion O(N) Q6",
          "hint": "Why is insert O(N)?"
        },
        "back": {
          "definition": "Inserting at index i requires shifting right N-i elements.",
          "explanation": "Elements must move to create vacant array index slot.",
          "codeExample": "arr.insert(0, val) # O(N)"
        }
      },
      {
        "id": 7,
        "concept": "DSA Mission - Array O(1) Access",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array O(1) Access Q7",
          "hint": "Why is array access O(1)?"
        },
        "back": {
          "definition": "Direct memory location calculation: Base + index * element_size.",
          "explanation": "No linear search needed to jump to index.",
          "codeExample": "val = arr[idx]"
        }
      },
      {
        "id": 8,
        "concept": "DSA Mission - Array Insertion O(N)",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array Insertion O(N) Q8",
          "hint": "Why is insert O(N)?"
        },
        "back": {
          "definition": "Inserting at index i requires shifting right N-i elements.",
          "explanation": "Elements must move to create vacant array index slot.",
          "codeExample": "arr.insert(0, val) # O(N)"
        }
      },
      {
        "id": 9,
        "concept": "DSA Mission - Array O(1) Access",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array O(1) Access Q9",
          "hint": "Why is array access O(1)?"
        },
        "back": {
          "definition": "Direct memory location calculation: Base + index * element_size.",
          "explanation": "No linear search needed to jump to index.",
          "codeExample": "val = arr[idx]"
        }
      },
      {
        "id": 10,
        "concept": "DSA Mission - Array Insertion O(N)",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array Insertion O(N) Q10",
          "hint": "Why is insert O(N)?"
        },
        "back": {
          "definition": "Inserting at index i requires shifting right N-i elements.",
          "explanation": "Elements must move to create vacant array index slot.",
          "codeExample": "arr.insert(0, val) # O(N)"
        }
      },
      {
        "id": 11,
        "concept": "DSA Mission - Array O(1) Access",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array O(1) Access Q11",
          "hint": "Why is array access O(1)?"
        },
        "back": {
          "definition": "Direct memory location calculation: Base + index * element_size.",
          "explanation": "No linear search needed to jump to index.",
          "codeExample": "val = arr[idx]"
        }
      },
      {
        "id": 12,
        "concept": "DSA Mission - Array Insertion O(N)",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array Insertion O(N) Q12",
          "hint": "Why is insert O(N)?"
        },
        "back": {
          "definition": "Inserting at index i requires shifting right N-i elements.",
          "explanation": "Elements must move to create vacant array index slot.",
          "codeExample": "arr.insert(0, val) # O(N)"
        }
      },
      {
        "id": 13,
        "concept": "DSA Mission - Array O(1) Access",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array O(1) Access Q13",
          "hint": "Why is array access O(1)?"
        },
        "back": {
          "definition": "Direct memory location calculation: Base + index * element_size.",
          "explanation": "No linear search needed to jump to index.",
          "codeExample": "val = arr[idx]"
        }
      },
      {
        "id": 14,
        "concept": "DSA Mission - Array Insertion O(N)",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array Insertion O(N) Q14",
          "hint": "Why is insert O(N)?"
        },
        "back": {
          "definition": "Inserting at index i requires shifting right N-i elements.",
          "explanation": "Elements must move to create vacant array index slot.",
          "codeExample": "arr.insert(0, val) # O(N)"
        }
      },
      {
        "id": 15,
        "concept": "DSA Mission - Array O(1) Access",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array O(1) Access Q15",
          "hint": "Why is array access O(1)?"
        },
        "back": {
          "definition": "Direct memory location calculation: Base + index * element_size.",
          "explanation": "No linear search needed to jump to index.",
          "codeExample": "val = arr[idx]"
        }
      },
      {
        "id": 16,
        "concept": "DSA Mission - Array Insertion O(N)",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array Insertion O(N) Q16",
          "hint": "Why is insert O(N)?"
        },
        "back": {
          "definition": "Inserting at index i requires shifting right N-i elements.",
          "explanation": "Elements must move to create vacant array index slot.",
          "codeExample": "arr.insert(0, val) # O(N)"
        }
      },
      {
        "id": 17,
        "concept": "DSA Mission - Array O(1) Access",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array O(1) Access Q17",
          "hint": "Why is array access O(1)?"
        },
        "back": {
          "definition": "Direct memory location calculation: Base + index * element_size.",
          "explanation": "No linear search needed to jump to index.",
          "codeExample": "val = arr[idx]"
        }
      },
      {
        "id": 18,
        "concept": "DSA Mission - Array Insertion O(N)",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array Insertion O(N) Q18",
          "hint": "Why is insert O(N)?"
        },
        "back": {
          "definition": "Inserting at index i requires shifting right N-i elements.",
          "explanation": "Elements must move to create vacant array index slot.",
          "codeExample": "arr.insert(0, val) # O(N)"
        }
      },
      {
        "id": 19,
        "concept": "DSA Mission - Array O(1) Access",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array O(1) Access Q19",
          "hint": "Why is array access O(1)?"
        },
        "back": {
          "definition": "Direct memory location calculation: Base + index * element_size.",
          "explanation": "No linear search needed to jump to index.",
          "codeExample": "val = arr[idx]"
        }
      },
      {
        "id": 20,
        "concept": "DSA Mission - Array Insertion O(N)",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array Insertion O(N) Q20",
          "hint": "Why is insert O(N)?"
        },
        "back": {
          "definition": "Inserting at index i requires shifting right N-i elements.",
          "explanation": "Elements must move to create vacant array index slot.",
          "codeExample": "arr.insert(0, val) # O(N)"
        }
      },
      {
        "id": 21,
        "concept": "DSA Mission - Array O(1) Access",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array O(1) Access Q21",
          "hint": "Why is array access O(1)?"
        },
        "back": {
          "definition": "Direct memory location calculation: Base + index * element_size.",
          "explanation": "No linear search needed to jump to index.",
          "codeExample": "val = arr[idx]"
        }
      },
      {
        "id": 22,
        "concept": "DSA Mission - Array Insertion O(N)",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array Insertion O(N) Q22",
          "hint": "Why is insert O(N)?"
        },
        "back": {
          "definition": "Inserting at index i requires shifting right N-i elements.",
          "explanation": "Elements must move to create vacant array index slot.",
          "codeExample": "arr.insert(0, val) # O(N)"
        }
      },
      {
        "id": 23,
        "concept": "DSA Mission - Array O(1) Access",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array O(1) Access Q23",
          "hint": "Why is array access O(1)?"
        },
        "back": {
          "definition": "Direct memory location calculation: Base + index * element_size.",
          "explanation": "No linear search needed to jump to index.",
          "codeExample": "val = arr[idx]"
        }
      },
      {
        "id": 24,
        "concept": "DSA Mission - Array Insertion O(N)",
        "category": "DSA Mission (Day 004)",
        "front": {
          "title": "Array Insertion O(N) Q24",
          "hint": "Why is insert O(N)?"
        },
        "back": {
          "definition": "Inserting at index i requires shifting right N-i elements.",
          "explanation": "Elements must move to create vacant array index slot.",
          "codeExample": "arr.insert(0, val) # O(N)"
        }
      }
    ],
    "sql_mission": [
      {
        "id": 1,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q1",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 2,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q2",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 3,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q3",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 4,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q4",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 5,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q5",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 6,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q6",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 7,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q7",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 8,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q8",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 9,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q9",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 10,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q10",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 11,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q11",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 12,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q12",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 13,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q13",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 14,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q14",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 15,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q15",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 16,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q16",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 17,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q17",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 18,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q18",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 19,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q19",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 20,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q20",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 21,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q21",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 22,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q22",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 23,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q23",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      },
      {
        "id": 24,
        "concept": "SQL Mission - FOREIGN KEY Constraint",
        "category": "SQL Mission (Day 004)",
        "front": {
          "title": "FOREIGN KEY Constraint Q24",
          "hint": "Linking tables together?"
        },
        "back": {
          "definition": "FOREIGN KEY references PRIMARY KEY in another table.",
          "explanation": "Enforces referential integrity between tables.",
          "codeExample": "FOREIGN KEY (user_id) REFERENCES users(id)"
        }
      }
    ],
    "git_ai_mission": [
      {
        "id": 1,
        "concept": "Linux, Git & AI - Vim & Nano Editors",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "Vim & Nano Editors Q1",
          "hint": "Terminal text editors?"
        },
        "back": {
          "definition": "Vim: :wq to save & exit. Nano: Ctrl+O save, Ctrl+X exit.",
          "explanation": "Essential terminal text editors.",
          "codeExample": "vim script.py"
        }
      },
      {
        "id": 2,
        "concept": "Linux, Git & AI - git checkout -b",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "git checkout -b Q2",
          "hint": "Branch creation shortcut?"
        },
        "back": {
          "definition": "Creates and switches to a new Git branch in one step.",
          "explanation": "Combines branch creation and checkout.",
          "codeExample": "git checkout -b feature-login"
        }
      },
      {
        "id": 3,
        "concept": "Linux, Git & AI - Vim & Nano Editors",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "Vim & Nano Editors Q3",
          "hint": "Terminal text editors?"
        },
        "back": {
          "definition": "Vim: :wq to save & exit. Nano: Ctrl+O save, Ctrl+X exit.",
          "explanation": "Essential terminal text editors.",
          "codeExample": "vim script.py"
        }
      },
      {
        "id": 4,
        "concept": "Linux, Git & AI - git checkout -b",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "git checkout -b Q4",
          "hint": "Branch creation shortcut?"
        },
        "back": {
          "definition": "Creates and switches to a new Git branch in one step.",
          "explanation": "Combines branch creation and checkout.",
          "codeExample": "git checkout -b feature-login"
        }
      },
      {
        "id": 5,
        "concept": "Linux, Git & AI - Vim & Nano Editors",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "Vim & Nano Editors Q5",
          "hint": "Terminal text editors?"
        },
        "back": {
          "definition": "Vim: :wq to save & exit. Nano: Ctrl+O save, Ctrl+X exit.",
          "explanation": "Essential terminal text editors.",
          "codeExample": "vim script.py"
        }
      },
      {
        "id": 6,
        "concept": "Linux, Git & AI - git checkout -b",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "git checkout -b Q6",
          "hint": "Branch creation shortcut?"
        },
        "back": {
          "definition": "Creates and switches to a new Git branch in one step.",
          "explanation": "Combines branch creation and checkout.",
          "codeExample": "git checkout -b feature-login"
        }
      },
      {
        "id": 7,
        "concept": "Linux, Git & AI - Vim & Nano Editors",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "Vim & Nano Editors Q7",
          "hint": "Terminal text editors?"
        },
        "back": {
          "definition": "Vim: :wq to save & exit. Nano: Ctrl+O save, Ctrl+X exit.",
          "explanation": "Essential terminal text editors.",
          "codeExample": "vim script.py"
        }
      },
      {
        "id": 8,
        "concept": "Linux, Git & AI - git checkout -b",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "git checkout -b Q8",
          "hint": "Branch creation shortcut?"
        },
        "back": {
          "definition": "Creates and switches to a new Git branch in one step.",
          "explanation": "Combines branch creation and checkout.",
          "codeExample": "git checkout -b feature-login"
        }
      },
      {
        "id": 9,
        "concept": "Linux, Git & AI - Vim & Nano Editors",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "Vim & Nano Editors Q9",
          "hint": "Terminal text editors?"
        },
        "back": {
          "definition": "Vim: :wq to save & exit. Nano: Ctrl+O save, Ctrl+X exit.",
          "explanation": "Essential terminal text editors.",
          "codeExample": "vim script.py"
        }
      },
      {
        "id": 10,
        "concept": "Linux, Git & AI - git checkout -b",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "git checkout -b Q10",
          "hint": "Branch creation shortcut?"
        },
        "back": {
          "definition": "Creates and switches to a new Git branch in one step.",
          "explanation": "Combines branch creation and checkout.",
          "codeExample": "git checkout -b feature-login"
        }
      },
      {
        "id": 11,
        "concept": "Linux, Git & AI - Vim & Nano Editors",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "Vim & Nano Editors Q11",
          "hint": "Terminal text editors?"
        },
        "back": {
          "definition": "Vim: :wq to save & exit. Nano: Ctrl+O save, Ctrl+X exit.",
          "explanation": "Essential terminal text editors.",
          "codeExample": "vim script.py"
        }
      },
      {
        "id": 12,
        "concept": "Linux, Git & AI - git checkout -b",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "git checkout -b Q12",
          "hint": "Branch creation shortcut?"
        },
        "back": {
          "definition": "Creates and switches to a new Git branch in one step.",
          "explanation": "Combines branch creation and checkout.",
          "codeExample": "git checkout -b feature-login"
        }
      },
      {
        "id": 13,
        "concept": "Linux, Git & AI - Vim & Nano Editors",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "Vim & Nano Editors Q13",
          "hint": "Terminal text editors?"
        },
        "back": {
          "definition": "Vim: :wq to save & exit. Nano: Ctrl+O save, Ctrl+X exit.",
          "explanation": "Essential terminal text editors.",
          "codeExample": "vim script.py"
        }
      },
      {
        "id": 14,
        "concept": "Linux, Git & AI - git checkout -b",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "git checkout -b Q14",
          "hint": "Branch creation shortcut?"
        },
        "back": {
          "definition": "Creates and switches to a new Git branch in one step.",
          "explanation": "Combines branch creation and checkout.",
          "codeExample": "git checkout -b feature-login"
        }
      },
      {
        "id": 15,
        "concept": "Linux, Git & AI - Vim & Nano Editors",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "Vim & Nano Editors Q15",
          "hint": "Terminal text editors?"
        },
        "back": {
          "definition": "Vim: :wq to save & exit. Nano: Ctrl+O save, Ctrl+X exit.",
          "explanation": "Essential terminal text editors.",
          "codeExample": "vim script.py"
        }
      },
      {
        "id": 16,
        "concept": "Linux, Git & AI - git checkout -b",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "git checkout -b Q16",
          "hint": "Branch creation shortcut?"
        },
        "back": {
          "definition": "Creates and switches to a new Git branch in one step.",
          "explanation": "Combines branch creation and checkout.",
          "codeExample": "git checkout -b feature-login"
        }
      },
      {
        "id": 17,
        "concept": "Linux, Git & AI - Vim & Nano Editors",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "Vim & Nano Editors Q17",
          "hint": "Terminal text editors?"
        },
        "back": {
          "definition": "Vim: :wq to save & exit. Nano: Ctrl+O save, Ctrl+X exit.",
          "explanation": "Essential terminal text editors.",
          "codeExample": "vim script.py"
        }
      },
      {
        "id": 18,
        "concept": "Linux, Git & AI - git checkout -b",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "git checkout -b Q18",
          "hint": "Branch creation shortcut?"
        },
        "back": {
          "definition": "Creates and switches to a new Git branch in one step.",
          "explanation": "Combines branch creation and checkout.",
          "codeExample": "git checkout -b feature-login"
        }
      },
      {
        "id": 19,
        "concept": "Linux, Git & AI - Vim & Nano Editors",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "Vim & Nano Editors Q19",
          "hint": "Terminal text editors?"
        },
        "back": {
          "definition": "Vim: :wq to save & exit. Nano: Ctrl+O save, Ctrl+X exit.",
          "explanation": "Essential terminal text editors.",
          "codeExample": "vim script.py"
        }
      },
      {
        "id": 20,
        "concept": "Linux, Git & AI - git checkout -b",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "git checkout -b Q20",
          "hint": "Branch creation shortcut?"
        },
        "back": {
          "definition": "Creates and switches to a new Git branch in one step.",
          "explanation": "Combines branch creation and checkout.",
          "codeExample": "git checkout -b feature-login"
        }
      },
      {
        "id": 21,
        "concept": "Linux, Git & AI - Vim & Nano Editors",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "Vim & Nano Editors Q21",
          "hint": "Terminal text editors?"
        },
        "back": {
          "definition": "Vim: :wq to save & exit. Nano: Ctrl+O save, Ctrl+X exit.",
          "explanation": "Essential terminal text editors.",
          "codeExample": "vim script.py"
        }
      },
      {
        "id": 22,
        "concept": "Linux, Git & AI - git checkout -b",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "git checkout -b Q22",
          "hint": "Branch creation shortcut?"
        },
        "back": {
          "definition": "Creates and switches to a new Git branch in one step.",
          "explanation": "Combines branch creation and checkout.",
          "codeExample": "git checkout -b feature-login"
        }
      },
      {
        "id": 23,
        "concept": "Linux, Git & AI - Vim & Nano Editors",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "Vim & Nano Editors Q23",
          "hint": "Terminal text editors?"
        },
        "back": {
          "definition": "Vim: :wq to save & exit. Nano: Ctrl+O save, Ctrl+X exit.",
          "explanation": "Essential terminal text editors.",
          "codeExample": "vim script.py"
        }
      },
      {
        "id": 24,
        "concept": "Linux, Git & AI - git checkout -b",
        "category": "Linux, Git & AI (Day 004)",
        "front": {
          "title": "git checkout -b Q24",
          "hint": "Branch creation shortcut?"
        },
        "back": {
          "definition": "Creates and switches to a new Git branch in one step.",
          "explanation": "Combines branch creation and checkout.",
          "codeExample": "git checkout -b feature-login"
        }
      }
    ],
    "project_mission": [
      {
        "id": 1,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q1",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 2,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q2",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 3,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q3",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 4,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q4",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 5,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q5",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 6,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q6",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 7,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q7",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 8,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q8",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 9,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q9",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 10,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q10",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 11,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q11",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 12,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q12",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 13,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q13",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 14,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q14",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 15,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q15",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 16,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q16",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 17,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q17",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 18,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q18",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 19,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q19",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 20,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q20",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 21,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q21",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 22,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q22",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 23,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q23",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      },
      {
        "id": 24,
        "concept": "Core Project - Decision Tree Logic",
        "category": "Core Project (Day 004)",
        "front": {
          "title": "Decision Tree Logic Q24",
          "hint": "How adventure game branches?"
        },
        "back": {
          "definition": "Uses conditional branching to navigate player story choices.",
          "explanation": "Tracks inventory state and health score.",
          "codeExample": "if choice == 'left': enter_room()"
        }
      }
    ]
  },
  "day005": {
    "python_mission": [
        {
                "id": 1,
                "concept": "Python Loops - Avoiding Repetition",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Avoiding Repetitive Code",
                        "hint": "Executing code multiple times without repeating print()"
                },
                "back": {
                        "definition": "Use a for loop.",
                        "explanation": "Using range(5) causes the loop body to execute 5 times automatically instead of writing print() 5 times.",
                        "codeExample": "for i in range(5):\n    print(\"Hello\")"
                }
        },
        {
                "id": 2,
                "concept": "Python Loops - for Loop Structure",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Basic Structure of a for Loop",
                        "hint": "Syntax for iterating over sequences"
                },
                "back": {
                        "definition": "for variable in iterable:\n    # code",
                        "explanation": "In this structure, the loop variable takes the next value from the iterable in each iteration.",
                        "codeExample": "for i in range(5):\n    print(i)"
                }
        },
        {
                "id": 3,
                "concept": "Python Loops - range(5) Output",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Output of range(5)",
                        "hint": "Start value and upper bound inclusion"
                },
                "back": {
                        "definition": "0, 1, 2, 3, 4",
                        "explanation": "range(5) starts at 0 and stops before 5 (5 is excluded).",
                        "codeExample": "for i in range(5):\n    print(i)\n# Output: 0, 1, 2, 3, 4"
                }
        },
        {
                "id": 4,
                "concept": "Python Loops - range(start, stop)",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Printing Numbers 1 to 10",
                        "hint": "Setting explicit start and stop parameters"
                },
                "back": {
                        "definition": "for i in range(1, 11):\n    print(i)",
                        "explanation": "Start at 1 and set stop parameter to 11 so 10 is included in output.",
                        "codeExample": "for i in range(1, 11):\n    print(i)"
                }
        },
        {
                "id": 5,
                "concept": "Python Loops - Step Parameter",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "range(2, 11, 2) Output",
                        "hint": "Generating even numbers with step"
                },
                "back": {
                        "definition": "2, 4, 6, 8, 10",
                        "explanation": "2 is start, 11 is stop (excluded), and 2 is step increment.",
                        "codeExample": "for i in range(2, 11, 2):\n    print(i)"
                }
        },
        {
                "id": 6,
                "concept": "Python Loops - Iterating Over Lists",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Printing List Elements",
                        "hint": "Accessing items directly in a list"
                },
                "back": {
                        "definition": "for element in list_name:",
                        "explanation": "Iterates over each item in the list directly without manual index tracking.",
                        "codeExample": "students = [\"Aman\", \"Riya\", \"Rahul\"]\nfor student in students:\n    print(student)"
                }
        },
        {
                "id": 7,
                "concept": "Python Loops - Iterating Over Strings",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Printing String Characters",
                        "hint": "Strings are sequence iterables"
                },
                "back": {
                        "definition": "for char in word:",
                        "explanation": "Iterates over every single character in the string in sequential order.",
                        "codeExample": "word = \"Python\"\nfor char in word:\n    print(char)"
                }
        },
        {
                "id": 8,
                "concept": "Python Loops - Accumulator Pattern",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Summing Numbers 1 to 5",
                        "hint": "Running total pattern with for loop"
                },
                "back": {
                        "definition": "Initialize total = 0, add each value inside loop",
                        "explanation": "The accumulator pattern initializes a total variable outside the loop and adds each value inside.",
                        "codeExample": "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total) # Output: 15"
                }
        },
        {
                "id": 9,
                "concept": "Python Loops - Summing List Values",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Calculating List Total",
                        "hint": "Accumulating values from a list"
                },
                "back": {
                        "definition": "total = 0; for num in numbers: total += num",
                        "explanation": "Applies the accumulator pattern directly to list elements.",
                        "codeExample": "numbers = [10, 20, 30, 40]\ntotal = 0\nfor number in numbers:\n    total += number\nprint(total) # Output: 100"
                }
        },
        {
                "id": 10,
                "concept": "Python Loops - while Loop Structure",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Basic Structure of a while Loop",
                        "hint": "Condition-based repetition"
                },
                "back": {
                        "definition": "while condition:\n    # code",
                        "explanation": "Executes repeatedly as long as condition evaluates to True.",
                        "codeExample": "count = 1\nwhile count <= 5:\n    print(count)\n    count += 1"
                }
        },
        {
                "id": 11,
                "concept": "Python Loops - Counter Update",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Importance of count += 1",
                        "hint": "Preventing infinite loops"
                },
                "back": {
                        "definition": "count += 1 eventually makes the condition False.",
                        "explanation": "Without count += 1, count remains 1 forever and the loop runs infinitely.",
                        "codeExample": "# Omitting count += 1 causes infinite execution!"
                }
        },
        {
                "id": 12,
                "concept": "Python Loops - while Loop Counting",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Printing 1 to 10 with while",
                        "hint": "Using counter variable with condition"
                },
                "back": {
                        "definition": "count = 1; while count <= 10: print(count); count += 1",
                        "explanation": "Increments count by 1 in each pass until count exceeds 10.",
                        "codeExample": "count = 1\nwhile count <= 10:\n    print(count)\n    count += 1"
                }
        },
        {
                "id": 13,
                "concept": "Python Loops - for vs while",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Practical Difference: for vs while",
                        "hint": "When to choose which loop"
                },
                "back": {
                        "definition": "for = known repetition/sequence | while = condition-driven",
                        "explanation": "Use for when range/sequence count is known. Use while when repeating until user input or state condition occurs.",
                        "codeExample": "# for i in range(10) vs while password != '1234':"
                }
        },
        {
                "id": 14,
                "concept": "Loop Control - break Keyword",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Stopping a Loop Early",
                        "hint": "Terminating loop execution immediately"
                },
                "back": {
                        "definition": "break",
                        "explanation": "Exits the entire loop immediately, skipping all remaining iterations.",
                        "codeExample": "for i in range(1, 11):\n    if i == 6:\n        break\n    print(i) # Prints 1..5"
                }
        },
        {
                "id": 15,
                "concept": "Loop Control - continue Keyword",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Skipping Current Iteration",
                        "hint": "Jump directly to next pass"
                },
                "back": {
                        "definition": "continue",
                        "explanation": "Skips remaining code in current pass and moves directly to the next iteration.",
                        "codeExample": "for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i) # Prints 1, 2, 4, 5"
                }
        },
        {
                "id": 16,
                "concept": "Loop Control - Identifying break vs continue",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "break vs continue Distinction",
                        "hint": "Full stop vs single pass skip"
                },
                "back": {
                        "definition": "break = stop entire loop | continue = skip current pass only",
                        "explanation": "In 'if i == 2: continue', 2 is skipped, but iterations 3 and 4 still execute.",
                        "codeExample": "for i in range(5):\n    if i == 2:\n        continue\n    print(i)"
                }
        },
        {
                "id": 17,
                "concept": "Loop Control - pass Statement",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Purpose of pass Placeholder",
                        "hint": "Syntax requirement without action"
                },
                "back": {
                        "definition": "pass (null statement)",
                        "explanation": "Does nothing; acts as a syntactical placeholder where code is required.",
                        "codeExample": "for i in range(5):\n    pass # Syntax valid, no action taken"
                }
        },
        {
                "id": 18,
                "concept": "Python Loops - Nested Loops Concept",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Nested Loop Definition & Example",
                        "hint": "A loop placed inside another loop"
                },
                "back": {
                        "definition": "A loop placed inside another loop",
                        "explanation": "The inner loop executes completely for every single iteration of the outer loop.",
                        "codeExample": "for i in range(3):\n    for j in range(3):\n        print(i, j)"
                }
        },
        {
                "id": 19,
                "concept": "Python Loops - Nested Iterations Count",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Calculating Nested Iterations",
                        "hint": "Outer iterations times inner iterations"
                },
                "back": {
                        "definition": "12 iterations (3 × 4)",
                        "explanation": "Outer runs 3 times. For each outer pass, inner runs 4 times (3 × 4 = 12 total).",
                        "codeExample": "for i in range(3):\n    for j in range(4):\n        print(i, j)"
                }
        },
        {
                "id": 20,
                "concept": "Python Loops - Star Triangle Pattern",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Printing Star Triangle Pattern",
                        "hint": "Nested loop with dynamic range(i)"
                },
                "back": {
                        "definition": "Outer loop for rows, inner loop for stars",
                        "explanation": "Inner loop range depends on outer loop index 'i' to print increasing stars per line.",
                        "codeExample": "for i in range(1, 5):\n    for j in range(i):\n        print(\"*\", end=\"\")\n    print()"
                }
        },
        {
                "id": 21,
                "concept": "Python Loops - Filtering Even Numbers",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Filtering Even Numbers from List",
                        "hint": "Loop + Modulo operator pattern"
                },
                "back": {
                        "definition": "for number in numbers: if number % 2 == 0: print(number)",
                        "explanation": "Checks if remainder is 0 (number % 2 == 0) before printing.",
                        "codeExample": "numbers = [1, 2, 3, 4, 5, 6]\nfor number in numbers:\n    if number % 2 == 0:\n        print(number)"
                }
        },
        {
                "id": 22,
                "concept": "Python Loops - Student Attendance Counter",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Counting Present Students ('P')",
                        "hint": "Loop + Counter + Condition pattern"
                },
                "back": {
                        "definition": "Initialize present = 0, loop list, increment on 'P'",
                        "explanation": "Iterates status in attendance list and increments present counter on match.",
                        "codeExample": "attendance = [\"P\", \"P\", \"A\", \"P\", \"A\"]\npresent = 0\nfor status in attendance:\n    if status == \"P\":\n        present += 1\nprint(present) # Output: 3"
                }
        },
        {
                "id": 23,
                "concept": "Python Loops - Menu Loop Pattern",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Interactive Menu with while True",
                        "hint": "Repeated menu display with break on exit"
                },
                "back": {
                        "definition": "while True loop with break on exit choice",
                        "explanation": "while True runs infinitely until user inputs exit choice ('3'), triggering break.",
                        "codeExample": "while True:\n    print(\"1. View\\n2. Mark\\n3. Exit\")\n    choice = input(\"Choice: \")\n    if choice == \"3\":\n        break"
                }
        },
        {
                "id": 24,
                "concept": "Python Loops - Combined Attendance Tracker",
                "category": "Python Foundation (Day 005)",
                "front": {
                        "title": "Combined Attendance Tracker Architecture",
                        "hint": "while True menu + for loop + if condition + break"
                },
                "back": {
                        "definition": "Combines while menu, for iteration, if filter, counter, and break",
                        "explanation": "while loops menu; for iterates attendance; if filters 'P'; += counts; break exits.",
                        "codeExample": "attendance = [\"P\", \"P\", \"A\", \"P\", \"A\"]\nwhile True:\n    print(\"\\n1. View\\n2. Count\\n3. Exit\")\n    choice = input(\"Enter choice: \")\n    if choice == \"1\":\n        for status in attendance: print(status)\n    elif choice == \"2\":\n        present = 0\n        for status in attendance:\n            if status == \"P\": present += 1\n        print(\"Present:\", present)\n    elif choice == \"3\":\n        break"
                }
        }
],
    "dsa_mission": [
        {
                "id": 1,
                "concept": "LC 217 - Problem Statement",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Goal of Contains Duplicate",
                        "hint": "Determining if any value appears more than once"
                },
                "back": {
                        "definition": "Check if any value appears at least twice in the array.",
                        "explanation": "Returns True if a duplicate exists; otherwise returns False.",
                        "codeExample": "nums = [1, 2, 3, 1]\n# Output: True (1 is repeated)"
                }
        },
        {
                "id": 2,
                "concept": "LC 217 - All Distinct Elements",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Output when No Duplicates Exist",
                        "hint": "Return value for unique array"
                },
                "back": {
                        "definition": "False",
                        "explanation": "Returns False because every element appears exactly once.",
                        "codeExample": "nums = [1, 2, 3, 4]\n# Output: False"
                }
        },
        {
                "id": 3,
                "concept": "DSA Brute Force - Nested Loop",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Brute Force Duplicate Detection",
                        "hint": "Comparing every pair of elements"
                },
                "back": {
                        "definition": "Compare every element with all remaining elements.",
                        "explanation": "Outer loop picks an element; inner loop checks if it matches any subsequent element.",
                        "codeExample": "for i in range(len(nums)):\n    for j in range(i + 1, len(nums)):\n        if nums[i] == nums[j]:\n            return True\nreturn False"
                }
        },
        {
                "id": 4,
                "concept": "DSA Brute Force - Time Complexity",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Brute Force Time Complexity",
                        "hint": "Quadratically scaling comparisons"
                },
                "back": {
                        "definition": "O(N^2)",
                        "explanation": "Comparing all pairs requires N * (N - 1) / 2 comparisons in the worst case.",
                        "codeExample": "# Time Complexity: O(N^2)"
                }
        },
        {
                "id": 5,
                "concept": "DSA Brute Force - Space Complexity",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Brute Force Space Complexity",
                        "hint": "No additional data structures"
                },
                "back": {
                        "definition": "O(1)",
                        "explanation": "No extra memory or external data structures are allocated.",
                        "codeExample": "# Space Complexity: O(1)"
                }
        },
        {
                "id": 6,
                "concept": "DSA Brute Force - Scalability Issue",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Why Brute Force Fails for Large Inputs",
                        "hint": "Quadratic time limit exceeded"
                },
                "back": {
                        "definition": "Comparisons scale quadratically, making execution extremely slow.",
                        "explanation": "For N = 100,000, N^2 requires ~10 billion operations, causing TLE (Time Limit Exceeded).",
                        "codeExample": "# O(N^2) is too slow for N > 10,000"
                }
        },
        {
                "id": 7,
                "concept": "DSA Hash Set - Optimal Data Structure",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Natural Data Structure for Duplicates",
                        "hint": "Unique elements container with fast lookups"
                },
                "back": {
                        "definition": "Hash Set",
                        "explanation": "Hash Set stores unique values and allows O(1) membership checks to see if an element was already seen.",
                        "codeExample": "seen = set()"
                }
        },
        {
                "id": 8,
                "concept": "DSA Hash Set - Initialization",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Creating an Empty Hash Set",
                        "hint": "Python set() constructor"
                },
                "back": {
                        "definition": "seen = set()",
                        "explanation": "Creates an empty mutable set object to record encountered numbers.",
                        "codeExample": "seen = set()"
                }
        },
        {
                "id": 9,
                "concept": "DSA Hash Set - Membership Check",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Checking If Element Already Seen",
                        "hint": "Python 'in' keyword for set lookup"
                },
                "back": {
                        "definition": "if num in seen: return True",
                        "explanation": "If num exists in set, a duplicate is found and we return True immediately.",
                        "codeExample": "if num in seen:\n    return True"
                }
        },
        {
                "id": 10,
                "concept": "DSA Hash Set - Adding Element",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Adding Unseen Element to Set",
                        "hint": "set.add() method"
                },
                "back": {
                        "definition": "seen.add(num)",
                        "explanation": "If num is not in seen, add it to seen for subsequent iterations.",
                        "codeExample": "if num in seen:\n    return True\nseen.add(num)"
                }
        },
        {
                "id": 11,
                "concept": "DSA Hash Set - Complete Implementation",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Optimal Hash Set Solution Code",
                        "hint": "Complete contains_duplicate function"
                },
                "back": {
                        "definition": "Traverse nums, check membership in seen, add if not present",
                        "explanation": "Central optimal pattern for Day 005 LeetCode 217.",
                        "codeExample": "def contains_duplicate(nums):\n    seen = set()\n    for num in nums:\n        if num in seen:\n            return True\n        seen.add(num)\n    return False"
                }
        },
        {
                "id": 12,
                "concept": "DSA Hash Set - Dry Run Duplicate Array",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Dry Run: [5, 8, 2, 5]",
                        "hint": "Tracing set state step by step"
                },
                "back": {
                        "definition": "5 -> {5}, 8 -> {5,8}, 2 -> {5,8,2}, 5 -> in seen! Return True",
                        "explanation": "At second 5, membership check returns True immediately.",
                        "codeExample": "# Dry Run: [5, 8, 2, 5] -> True"
                }
        },
        {
                "id": 13,
                "concept": "DSA Hash Set - Dry Run Unique Array",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Dry Run: [1, 2, 3, 4]",
                        "hint": "Tracing set state for unique items"
                },
                "back": {
                        "definition": "1 -> {1}, 2 -> {1,2}, 3 -> {1,2,3}, 4 -> {1,2,3,4}. Return False",
                        "explanation": "No duplicate encountered; loop completes naturally and returns False.",
                        "codeExample": "# Dry Run: [1, 2, 3, 4] -> False"
                }
        },
        {
                "id": 14,
                "concept": "DSA Hash Set - Time Complexity",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Hash Set Solution Time Complexity",
                        "hint": "Single pass with O(1) set lookups"
                },
                "back": {
                        "definition": "O(N)",
                        "explanation": "Traverses array once with O(1) average time per set lookup.",
                        "codeExample": "# Time Complexity: O(N)"
                }
        },
        {
                "id": 15,
                "concept": "DSA Hash Set - Space Complexity",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Hash Set Solution Space Complexity",
                        "hint": "Storing up to N unique elements"
                },
                "back": {
                        "definition": "O(N)",
                        "explanation": "Worst case requires storing up to N unique elements in the set.",
                        "codeExample": "# Space Complexity: O(N)"
                }
        },
        {
                "id": 16,
                "concept": "DSA Trade-off Comparison",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Brute Force vs Hash Set Comparison",
                        "hint": "Time vs Space Trade-off"
                },
                "back": {
                        "definition": "Brute Force: O(N^2) Time, O(1) Space | Hash Set: O(N) Time, O(N) Space",
                        "explanation": "Hash Set trades extra memory (space) to dramatically improve runtime.",
                        "codeExample": "# Brute Force: O(N^2)/O(1) vs Hash Set: O(N)/O(N)"
                }
        },
        {
                "id": 17,
                "concept": "DSA Interview Pattern Recognition",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Keywords Indicating Hash Set / Hash Map",
                        "hint": "Interview problem triggers"
                },
                "back": {
                        "definition": "Keywords: Duplicate, Unique, Frequency, Already Seen",
                        "explanation": "When problem mentions these keywords, think Hash Set or Hash Map first.",
                        "codeExample": "# Duplicate / Unique -> Hash Set / Hash Map"
                }
        },
        {
                "id": 18,
                "concept": "DSA Early Exit Behavior",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Behavior on Input [9, 9, 9]",
                        "hint": "Immediate return on first duplicate match"
                },
                "back": {
                        "definition": "Adds 9 -> {9}; next 9 is in seen -> returns True immediately",
                        "explanation": "Exits on index 1 without inspecting remaining elements.",
                        "codeExample": "# [9, 9, 9] -> returns True on index 1"
                }
        },
        {
                "id": 19,
                "concept": "DSA Early Termination Optimization",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Why Early Return Is Important",
                        "hint": "Avoiding unnecessary remaining iterations"
                },
                "back": {
                        "definition": "Avoids processing the rest of the array unnecessarily.",
                        "explanation": "Once a duplicate is confirmed, remaining elements do not need to be checked.",
                        "codeExample": "if num in seen: return True # Early exit"
                }
        },
        {
                "id": 20,
                "concept": "DSA Mini Challenge Objective",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Goal of Day 005 Mini Challenge",
                        "hint": "Custom duplicate detection logic"
                },
                "back": {
                        "definition": "Implement custom logic without using built-in set()",
                        "explanation": "For nums = [12, 7, 9, 18, 5, 7, 10], expected output is 'Duplicate Found'.",
                        "codeExample": "nums = [12, 7, 9, 18, 5, 7, 10]\n# Expected: Duplicate Found"
                }
        },
        {
                "id": 21,
                "concept": "DSA Practical Application - Roll Number Validator",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Applying Hash Set to Roll Number Validation",
                        "hint": "Real-world assignment connection"
                },
                "back": {
                        "definition": "Store roll numbers in a set to detect duplicates during entry.",
                        "explanation": "If roll number is in seen, report duplicate; otherwise add to seen.",
                        "codeExample": "roll_numbers = [101, 102, 103, 101]\nseen = set()\nfor roll in roll_numbers:\n    if roll in seen:\n        print(\"Duplicate Roll Number:\", roll)\n    else:\n        seen.add(roll)"
                }
        },
        {
                "id": 22,
                "concept": "DSA Tracking Unique vs Duplicate Sets",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Tracking Unique and Duplicate Sets",
                        "hint": "Maintaining two separate sets"
                },
                "back": {
                        "definition": "seen = set() for unique items | duplicates = set() for repeated items",
                        "explanation": "If item is in seen, add to duplicates set; otherwise add to seen set.",
                        "codeExample": "seen = set()\nduplicates = set()\nfor roll in roll_numbers:\n    if roll in seen:\n        duplicates.add(roll)\n    else:\n        seen.add(roll)"
                }
        },
        {
                "id": 23,
                "concept": "DSA Common Pitfall",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Common Mistake in Contains Duplicate",
                        "hint": "Order of check vs add"
                },
                "back": {
                        "definition": "Adding element to set BEFORE checking if it exists.",
                        "explanation": "Correct order: Check first (if num in seen), then add (seen.add(num)). Adding before checking causes every element to match itself!",
                        "codeExample": "# WRONG: seen.add(num) before if num in seen!"
                }
        },
        {
                "id": 24,
                "concept": "DSA Interview Explanation Strategy",
                "category": "DSA Mission (Day 005)",
                "front": {
                        "title": "Explaining Contains Duplicate in an Interview",
                        "hint": "Code + Verbal Explanation + Complexity"
                },
                "back": {
                        "definition": "State algorithm (single pass + Hash Set), write code, and state complexities.",
                        "explanation": "Traverse array once, check seen set in O(1) time. If found, return True. If loop finishes, return False. Time: O(N), Space: O(N).",
                        "codeExample": "def contains_duplicate(nums):\n    seen = set()\n    for num in nums:\n        if num in seen:\n            return True\n        seen.add(num)\n    return False\n# Time: O(N), Space: O(N)"
                }
        }
],
    "sql_mission": [
        {
                "id": 1,
                "concept": "SQL JOIN - Main Purpose",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Main Purpose of SQL JOIN",
                        "hint": "Combining data from multiple related tables"
                },
                "back": {
                        "definition": "To combine data from two or more related tables into a single result set.",
                        "explanation": "Combines rows from related tables based on matching key columns.",
                        "codeExample": "SELECT * FROM table1 JOIN table2 ON table1.id = table2.id;"
                }
        },
        {
                "id": 2,
                "concept": "SQL INNER JOIN - Definition",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "What does INNER JOIN do?",
                        "hint": "Matching rows inclusion rule"
                },
                "back": {
                        "definition": "Returns only the rows that have matching values in both tables.",
                        "explanation": "Central focus of Day 005 SQL Mission.",
                        "codeExample": "SELECT *\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id;"
                }
        },
        {
                "id": 3,
                "concept": "SQL INNER JOIN - Basic Syntax",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Basic Syntax of INNER JOIN",
                        "hint": "SELECT ... FROM ... INNER JOIN ... ON ..."
                },
                "back": {
                        "definition": "SELECT columns FROM table1 INNER JOIN table2 ON table1.column = table2.column;",
                        "explanation": "The ON clause defines how the two tables are related.",
                        "codeExample": "SELECT columns\nFROM table1\nINNER JOIN table2\nON table1.column = table2.column;"
                }
        },
        {
                "id": 4,
                "concept": "SQL INNER JOIN - Joining Students & Courses",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Joining Tables on Shared Foreign Key",
                        "hint": "students.course_id = courses.course_id"
                },
                "back": {
                        "definition": "ON students.course_id = courses.course_id",
                        "explanation": "Pairs each student row with its corresponding course row based on course_id.",
                        "codeExample": "SELECT *\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id;"
                }
        },
        {
                "id": 5,
                "concept": "SQL ON Clause Purpose",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Purpose of the ON Clause",
                        "hint": "Specifying key column matching condition"
                },
                "back": {
                        "definition": "Specifies which columns must match between the two tables during the JOIN.",
                        "explanation": "Defines foreign key relationship constraint.",
                        "codeExample": "ON students.course_id = courses.course_id"
                }
        },
        {
                "id": 6,
                "concept": "SQL INNER JOIN - Result Set Tracing",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "INNER JOIN Result Tracing Example",
                        "hint": "Combining student names with course names"
                },
                "back": {
                        "definition": "Sachin | Python  and  Aman | SQL",
                        "explanation": "Combines rows based on matching CourseID values (101 -> Python, 102 -> SQL).",
                        "codeExample": "Sachin | Python\nAman   | SQL"
                }
        },
        {
                "id": 7,
                "concept": "SQL Column Selection in JOINs",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Selecting Specific Columns in JOIN",
                        "hint": "Prefixing column names with table names"
                },
                "back": {
                        "definition": "SELECT students.name, courses.course FROM students INNER JOIN courses ...",
                        "explanation": "Explicit column selection avoids returning unnecessary or duplicate columns.",
                        "codeExample": "SELECT\n    students.name,\n    courses.course\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id;"
                }
        },
        {
                "id": 8,
                "concept": "SQL Qualified Column Names",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Why Use Table Name Prefixes (students.name)",
                        "hint": "Resolving column ambiguity"
                },
                "back": {
                        "definition": "Identifies that name column belongs specifically to the students table.",
                        "explanation": "Prevents column ambiguity errors when both tables contain identical column names.",
                        "codeExample": "students.name\ncourses.course"
                }
        },
        {
                "id": 9,
                "concept": "SQL INNER JOIN - Filtering with WHERE",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Filtering Joined Results with WHERE",
                        "hint": "INNER JOIN ... WHERE condition"
                },
                "back": {
                        "definition": "Add WHERE courses.course = 'Python' after the JOIN condition.",
                        "explanation": "Filters the combined result set to return only rows where course is 'Python'.",
                        "codeExample": "SELECT\n    students.name,\n    courses.course\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id\nWHERE courses.course = 'Python';"
                }
        },
        {
                "id": 10,
                "concept": "SQL INNER JOIN - Filtering SQL Students",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Finding Students Enrolled in SQL",
                        "hint": "WHERE courses.course = 'SQL'"
                },
                "back": {
                        "definition": "SELECT students.name ... WHERE courses.course = 'SQL'",
                        "explanation": "Filters joined tables by course name to return students taking SQL.",
                        "codeExample": "SELECT students.name\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id\nWHERE courses.course = 'SQL';"
                }
        },
        {
                "id": 11,
                "concept": "SQL INNER JOIN - Sorting with ORDER BY",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Sorting JOIN Results Alphabetically",
                        "hint": "ORDER BY students.name"
                },
                "back": {
                        "definition": "Add ORDER BY students.name at the end of the query.",
                        "explanation": "Sorts the joined records in ascending alphabetical order.",
                        "codeExample": "SELECT\n    students.name,\n    courses.course\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id\nORDER BY students.name;"
                }
        },
        {
                "id": 12,
                "concept": "SQL ORDER BY Direction (ASC vs DESC)",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Ascending vs Descending Sort Order",
                        "hint": "ORDER BY col DESC / ASC"
                },
                "back": {
                        "definition": "ORDER BY students.name DESC;",
                        "explanation": "DESC sorts Z-to-A; ASC sorts A-to-Z (default if omitted).",
                        "codeExample": "ORDER BY students.name DESC;\nORDER BY students.name ASC;"
                }
        },
        {
                "id": 13,
                "concept": "SQL COUNT() with INNER JOIN",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Counting Records Across Joined Tables",
                        "hint": "COUNT(students.StudentID) with GROUP BY"
                },
                "back": {
                        "definition": "Use COUNT() to calculate total matched records per category.",
                        "explanation": "Counts enrolled students per course.",
                        "codeExample": "SELECT\n    courses.course,\n    COUNT(students.StudentID)\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id\nGROUP BY courses.course;"
                }
        },
        {
                "id": 14,
                "concept": "SQL GROUP BY with INNER JOIN",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Grouping Joined Records",
                        "hint": "GROUP BY courses.course"
                },
                "back": {
                        "definition": "GROUP BY courses.course",
                        "explanation": "Groups joined records by category before running aggregate calculations like COUNT().",
                        "codeExample": "GROUP BY courses.course"
                }
        },
        {
                "id": 15,
                "concept": "SQL Real-World Application - Student Course Dashboard",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Real-World Purpose: Student ↔ Course JOIN",
                        "hint": "Retrieving student name and enrolled course together"
                },
                "back": {
                        "definition": "Retrieving a student's name alongside their enrolled course details in one report.",
                        "explanation": "Forms the core of Day 005 Student Course Dashboard assignment.",
                        "codeExample": "Students -> Courses"
                }
        },
        {
                "id": 16,
                "concept": "SQL Real-World Application - Amazon E-Commerce",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Real-World JOIN Example: Amazon Orders ↔ Customers",
                        "hint": "Linking order records to customer profiles"
                },
                "back": {
                        "definition": "Orders ↔ Customers",
                        "explanation": "Links Orders table to Customers table using customer_id to retrieve shipping address and name.",
                        "codeExample": "SELECT o.id, c.name FROM orders o JOIN customers c ON o.customer_id = c.id;"
                }
        },
        {
                "id": 17,
                "concept": "SQL Real-World Application - Social Media",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Real-World JOIN Example: Instagram Users ↔ Posts",
                        "hint": "Linking user accounts to published posts"
                },
                "back": {
                        "definition": "Users ↔ Posts",
                        "explanation": "Combines Users table with Posts table using user_id to display profile info alongside feed posts.",
                        "codeExample": "SELECT u.username, p.caption FROM users u JOIN posts p ON u.id = p.user_id;"
                }
        },
        {
                "id": 18,
                "concept": "SQL INNER JOIN - Non-Matching Rows Exclusion",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "What Happens to Non-Matching Rows?",
                        "hint": "INNER JOIN exclusion rule"
                },
                "back": {
                        "definition": "Unmatched rows are excluded from the result set.",
                        "explanation": "If a student has no course_id or a course has no students, those rows are omitted in an INNER JOIN.",
                        "codeExample": "-- Only matching rows appear"
                }
        },
        {
                "id": 19,
                "concept": "SQL INNER JOIN vs WHERE Clause Roles",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Combining JOIN and WHERE in One Query",
                        "hint": "JOIN combines tables; WHERE filters rows"
                },
                "back": {
                        "definition": "INNER JOIN combines related table rows; WHERE filters the combined results.",
                        "explanation": "JOIN links table1 and table2; WHERE applies search criteria on joined data.",
                        "codeExample": "SELECT s.name, c.course\nFROM students s\nINNER JOIN courses c ON s.course_id = c.id\nWHERE c.course = 'Python';"
                }
        },
        {
                "id": 20,
                "concept": "SQL Student-Course Alphabetical Report",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Complete Query for Alphabetical Student-Course Report",
                        "hint": "SELECT + INNER JOIN + ORDER BY"
                },
                "back": {
                        "definition": "SELECT s.name, c.course FROM students s INNER JOIN courses c ON s.course_id = c.id ORDER BY s.name;",
                        "explanation": "Joins tables on course_id and sorts by student name.",
                        "codeExample": "SELECT\n    students.name,\n    courses.course\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id\nORDER BY students.name;"
                }
        },
        {
                "id": 21,
                "concept": "SQL Counting Enrolled Students in Specific Course",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Query Approach to Count Python Students",
                        "hint": "INNER JOIN + WHERE + COUNT(*)"
                },
                "back": {
                        "definition": "SELECT COUNT(*) FROM students INNER JOIN courses ON ... WHERE courses.course = 'Python';",
                        "explanation": "INNER JOIN connects -> WHERE filters Python -> COUNT(*) computes total.",
                        "codeExample": "SELECT COUNT(*)\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id\nWHERE courses.course = 'Python';"
                }
        },
        {
                "id": 22,
                "concept": "SQL Table Aliasing in JOINs",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Shortening Query with Table Aliases (AS)",
                        "hint": "FROM students AS s INNER JOIN courses AS c"
                },
                "back": {
                        "definition": "Assign short aliases like s for students and c for courses.",
                        "explanation": "Replaces long table names with short aliases throughout query.",
                        "codeExample": "SELECT\n    s.name,\n    c.course\nFROM students AS s\nINNER JOIN courses AS c\nON s.course_id = c.course_id;"
                }
        },
        {
                "id": 23,
                "concept": "SQL Student Course Dashboard Architecture",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "SQL Concepts Combined in Student Course Dashboard",
                        "hint": "Day 005 assignment core SQL features"
                },
                "back": {
                        "definition": "INNER JOIN, WHERE, ORDER BY, COUNT(), GROUP BY, and LIKE.",
                        "explanation": "Combines relational joins with filtering, aggregation, and pattern matching.",
                        "codeExample": "# INNER JOIN + WHERE + ORDER BY + COUNT() + GROUP BY"
                }
        },
        {
                "id": 24,
                "concept": "SQL Complete Master Reusable Pattern",
                "category": "SQL Mission (Day 005)",
                "front": {
                        "title": "Master Reusable SQL INNER JOIN Pattern",
                        "hint": "SELECT ... FROM ... INNER JOIN ... ON ... WHERE ... ORDER BY ..."
                },
                "back": {
                        "definition": "SELECT columns FROM table1 INNER JOIN table2 ON condition WHERE filter ORDER BY column;",
                        "explanation": "1. Connect tables (JOIN ON), 2. Filter rows (WHERE), 3. Sort results (ORDER BY).",
                        "codeExample": "SELECT columns\nFROM table1\nINNER JOIN table2\nON matching_condition\nWHERE filter_condition\nORDER BY sort_column;"
                }
        }
],
    "linux_mission": [
        {
                "id": 1,
                "concept": "Git Branch - Definition",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "What is a Git Branch?",
                        "hint": "Independent line of development"
                },
                "back": {
                        "definition": "An independent line of development where you can work on features or fixes without affecting main code.",
                        "explanation": "Isolates code changes until they are tested and ready to merge into main.",
                        "codeExample": "git branch"
                }
        },
        {
                "id": 2,
                "concept": "Git Branch - Why Use Branches?",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Why Use Git Branches?",
                        "hint": "Safe feature development and bug fixes"
                },
                "back": {
                        "definition": "To build new features, fix bugs, and experiment safely without breaking the main codebase.",
                        "explanation": "Separates main branch from feature development branches.",
                        "codeExample": "main\n ├── feature-login\n ├── feature-dashboard\n └── bugfix-navbar"
                }
        },
        {
                "id": 3,
                "concept": "Git Checkout - Switching Branches",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Switching to an Existing Branch",
                        "hint": "git checkout branch-name"
                },
                "back": {
                        "definition": "git checkout branch-name",
                        "explanation": "Switches working directory to the specified existing branch.",
                        "codeExample": "git checkout main"
                }
        },
        {
                "id": 4,
                "concept": "Git Checkout - Specific Branch Example",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Switching to feature-login Branch",
                        "hint": "git checkout feature-login"
                },
                "back": {
                        "definition": "git checkout feature-login",
                        "explanation": "Switches HEAD to feature-login; working directory now reflects feature-login branch state.",
                        "codeExample": "git checkout feature-login"
                }
        },
        {
                "id": 5,
                "concept": "Git Branch - Listing Branches",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Viewing All Local Branches",
                        "hint": "git branch command"
                },
                "back": {
                        "definition": "git branch",
                        "explanation": "Lists all local branches in current repository. The asterisk (*) marks active branch.",
                        "codeExample": "git branch\n* feature-login\n  main"
                }
        },
        {
                "id": 6,
                "concept": "Git Branch - Active Branch Asterisk (*)",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Meaning of * in git branch Output",
                        "hint": "Active branch indicator"
                },
                "back": {
                        "definition": "The asterisk (*) indicates the currently active branch.",
                        "explanation": "Shows which branch HEAD is currently pointing to in your workspace.",
                        "codeExample": "* feature-auth\n  main"
                }
        },
        {
                "id": 7,
                "concept": "Git Branch - Creating Branch Without Switching",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Creating a New Branch Only",
                        "hint": "git branch <new_branch>"
                },
                "back": {
                        "definition": "git branch feature-login",
                        "explanation": "Creates the new branch, but working directory remains on current branch until checked out.",
                        "codeExample": "git branch feature-login"
                }
        },
        {
                "id": 8,
                "concept": "Git Checkout - Create and Switch (-b)",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Create & Switch Branch in One Command",
                        "hint": "git checkout -b <branch>"
                },
                "back": {
                        "definition": "git checkout -b feature-login",
                        "explanation": "The -b flag creates the branch and immediately checks it out in one step.",
                        "codeExample": "git checkout -b feature-login"
                }
        },
        {
                "id": 9,
                "concept": "Git Checkout -b Equivalent Commands",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Internal Mechanics of git checkout -b",
                        "hint": "git branch + git checkout"
                },
                "back": {
                        "definition": "git branch feature-auth followed by git checkout feature-auth.",
                        "explanation": "Creates the branch first, then switches HEAD to it.",
                        "codeExample": "git branch feature-auth\ngit checkout feature-auth"
                }
        },
        {
                "id": 10,
                "concept": "Git Switch - Dedicated Branch Switcher",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Purpose of git switch Command",
                        "hint": "Modern Git 2.23+ replacement"
                },
                "back": {
                        "definition": "To switch between Git branches using dedicated modern syntax.",
                        "explanation": "Modern alternative introduced in Git 2.23 specifically for branch switching.",
                        "codeExample": "git switch main"
                }
        },
        {
                "id": 11,
                "concept": "Git Switch - Switching to main",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Switching to main with Modern Syntax",
                        "hint": "git switch main"
                },
                "back": {
                        "definition": "git switch main",
                        "explanation": "Clean modern replacement for git checkout main.",
                        "codeExample": "git switch main"
                }
        },
        {
                "id": 12,
                "concept": "Git Switch - Create and Switch (-c)",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Create & Switch Branch with git switch",
                        "hint": "git switch -c <branch>"
                },
                "back": {
                        "definition": "git switch -c feature-payment",
                        "explanation": "The -c flag (create) works like -b in git checkout.",
                        "codeExample": "git switch -c feature-payment"
                }
        },
        {
                "id": 13,
                "concept": "Git Checkout vs Git Switch Difference",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Key Difference: checkout vs switch",
                        "hint": "Dedicated switching vs multi-purpose command"
                },
                "back": {
                        "definition": "git switch is exclusively for branch switching; git checkout also restores files.",
                        "explanation": "git switch was created to prevent accidental file restoration when switching branches.",
                        "codeExample": "# git switch main vs git checkout main"
                }
        },
        {
                "id": 14,
                "concept": "Git Switch from main to feature-login",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Switching from main to Feature Branch",
                        "hint": "git checkout feature-login or git switch feature-login"
                },
                "back": {
                        "definition": "git checkout feature-login  OR  git switch feature-login",
                        "explanation": "Both traditional and modern commands move working directory to feature-login.",
                        "codeExample": "git checkout feature-login\ngit switch feature-login"
                }
        },
        {
                "id": 15,
                "concept": "Git Switch Back to main",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Returning to main Branch",
                        "hint": "git checkout main or git switch main"
                },
                "back": {
                        "definition": "git checkout main  OR  git switch main",
                        "explanation": "Restores main branch state in working directory.",
                        "codeExample": "git checkout main\ngit switch main"
                }
        },
        {
                "id": 16,
                "concept": "Git Branch Verification",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Verifying Active Branch After Switching",
                        "hint": "git branch output check"
                },
                "back": {
                        "definition": "Run git branch and confirm the asterisk (*) is next to the target branch.",
                        "explanation": "Output shows * feature-login when active.",
                        "codeExample": "git branch\n  main\n* feature-login"
                }
        },
        {
                "id": 17,
                "concept": "Git Branch - Isolated Feature Development",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Developing Login Without Affecting main",
                        "hint": "git checkout -b feature-login"
                },
                "back": {
                        "definition": "git checkout -b feature-login",
                        "explanation": "Creates and checks out feature-login branch, isolating edits from main.",
                        "codeExample": "git checkout -b feature-login"
                }
        },
        {
                "id": 18,
                "concept": "Git Feature Branch Workflow",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Common Feature Development Workflow",
                        "hint": "Pull -> Branch -> Code -> Commit -> Switch -> Merge"
                },
                "back": {
                        "definition": "Pull latest code -> Create feature branch -> Code -> Commit -> Switch to main -> Merge branch.",
                        "explanation": "Ensures main branch remains stable while features are developed in isolation.",
                        "codeExample": "1. git pull\n2. git checkout -b feature\n3. code & commit\n4. git switch main\n5. git merge feature"
                }
        },
        {
                "id": 19,
                "concept": "Git Real-World Branch Commit Pattern",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Feature Branch Creation and Commit Workflow",
                        "hint": "git checkout -b -> add -> commit"
                },
                "back": {
                        "definition": "git checkout -b feature-profile -> git add . -> git commit -m \"Add profile page\"",
                        "explanation": "Standard workflow pattern highlighted in Day 005.",
                        "codeExample": "git checkout -b feature-profile\ngit add .\ngit commit -m \"Add profile page\""
                }
        },
        {
                "id": 20,
                "concept": "Git Branch Inspection",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Inspecting All Repository Branches",
                        "hint": "git branch output"
                },
                "back": {
                        "definition": "git branch",
                        "explanation": "Displays all local branch names.",
                        "codeExample": "git branch\n* feature-login\n  main"
                }
        },
        {
                "id": 21,
                "concept": "Git Checkout -b feature-dashboard Explanation",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "What git checkout -b feature-dashboard Does",
                        "hint": "Creates branch and switches"
                },
                "back": {
                        "definition": "1. Creates a new branch named feature-dashboard. 2. Switches to that branch automatically.",
                        "explanation": "Combines branch creation and checkout in one step.",
                        "codeExample": "git checkout -b feature-dashboard"
                }
        },
        {
                "id": 22,
                "concept": "Git Switch -c Equivalent",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Modern Syntax for git checkout -b feature-dashboard",
                        "hint": "git switch -c feature-dashboard"
                },
                "back": {
                        "definition": "git switch -c feature-dashboard",
                        "explanation": "The -c flag (create) replicates the -b flag of checkout.",
                        "codeExample": "git switch -c feature-dashboard"
                }
        },
        {
                "id": 23,
                "concept": "Git Branch Workflow Simulation Name",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Day 005 Repository Name",
                        "hint": "student-management"
                },
                "back": {
                        "definition": "student-management",
                        "explanation": "Repository name used for practicing complete branch creation, switching, and commits.",
                        "codeExample": "student-management"
                }
        },
        {
                "id": 24,
                "concept": "Git Day 005 Complete Branch Workflow",
                "category": "Linux & Git (Day 005)",
                "front": {
                        "title": "Day 005 Complete Git Branch Workflow",
                        "hint": "Complete 10-step Git simulation process"
                },
                "back": {
                        "definition": "1. init 2. main 3. checkout -b login 4. add login.py 5. commit 6. checkout -b dashboard 7. add dashboard.py 8. commit 9. switch main 10. git branch",
                        "explanation": "Uses git init, git checkout, git branch, git add, git commit, and git switch.",
                        "codeExample": "1. git init\n2. git branch -M main\n3. git checkout -b feature-login\n4. git add login.py && git commit\n5. git checkout -b feature-dashboard\n6. git add dashboard.py && git commit\n7. git switch main\n8. git branch"
                }
        }
],
    "ai_mission": [
        {
            "id": 1,
            "concept": "AI Prompting - Structured JSON Output",
            "category": "AI Foundations (Day 005)",
            "front": {
                "title": "Structured JSON Output",
                "hint": "Forcing LLMs to return JSON"
            },
            "back": {
                "definition": "Provide JSON schema and key names in system prompt",
                "explanation": "Ensures LLM response can be directly parsed via json.loads() by application code.",
                "codeExample": "System: You are an API. Return JSON only with format: {\"result\": string, \"score\": number}"
            }
        },
        {
            "id": 2,
            "concept": "AI Prompting - Zero Markdown Backticks",
            "category": "AI Foundations (Day 005)",
            "front": {
                "title": "Removing Markdown Wrappers",
                "hint": "Preventing ```json in output"
            },
            "back": {
                "definition": "Constraint: Do not include ``` or markdown formatting.",
                "explanation": "Prevents raw JSON string parsing errors caused by markdown block quotes.",
                "codeExample": "Constraint: Output raw valid JSON string only. Do not wrap in ```json ```."
            }
        },
        {
            "id": 3,
            "concept": "AI Prompting - Few-Shot JSON Examples",
            "category": "AI Foundations (Day 005)",
            "front": {
                "title": "Few-Shot JSON Prompting",
                "hint": "Providing sample JSON pairs"
            },
            "back": {
                "definition": "Include 1-2 sample JSON inputs and expected outputs",
                "explanation": "Dramatically improves schema compliance and key formatting consistency.",
                "codeExample": "Input: 'Aarav is 24'\nOutput: {\"name\": \"Aarav\", \"age\": 24}"
            }
        },
        {
            "id": 4,
            "concept": "AI API - response_format JSON Mode",
            "category": "AI Foundations (Day 005)",
            "front": {
                "title": "OpenAI JSON Mode",
                "hint": "API parameter enforcement"
            },
            "back": {
                "definition": "response_format={'type': 'json_object'}",
                "explanation": "Forces model to output valid JSON. Must also mention 'JSON' in system prompt.",
                "codeExample": "response = client.chat.completions.create(\n    model='gpt-4o',\n    response_format={'type': 'json_object'},\n    messages=[...]\n)"
            }
        },
        {
            "id": 5,
            "concept": "AI Validation - Pydantic Schema",
            "category": "AI Foundations (Day 005)",
            "front": {
                "title": "Pydantic LLM Output Validation",
                "hint": "Python type enforcement"
            },
            "back": {
                "definition": "Use Pydantic BaseModel to validate parsed JSON",
                "explanation": "Ensures missing fields or invalid types trigger clean validation errors.",
                "codeExample": "from pydantic import BaseModel\nclass TaskResult(BaseModel):\n    title: str\n    completed: bool"
            }
        },
        {
            "id": 6,
            "concept": "AI Prompting - Temperature for JSON",
            "category": "AI Foundations (Day 005)",
            "front": {
                "title": "Temperature Setting for JSON",
                "hint": "Low temperature for strict syntax"
            },
            "back": {
                "definition": "Set temperature = 0.0 to 0.2",
                "explanation": "Reduces randomness and hallucinations when strict schema matching is required.",
                "codeExample": "temperature=0.1"
            }
        }
    ],
    "project_mission": [
        {
            "id": 1,
            "concept": "Python Project - random.randint()",
            "category": "Weekly Project (Day 005)",
            "front": {
                "title": "Generating Random Integers",
                "hint": "random module function"
            },
            "back": {
                "definition": "random.randint(a, b)",
                "explanation": "Returns a random integer N such that a <= N <= b (inclusive of both endpoints).",
                "codeExample": "import random\ntarget = random.randint(1, 100)"
            }
        },
        {
            "id": 2,
            "concept": "Python Project - Infinite Game Loop",
            "category": "Weekly Project (Day 005)",
            "front": {
                "title": "Guessing Game Main Loop",
                "hint": "while True until correct guess"
            },
            "back": {
                "definition": "while True loop with break condition on win",
                "explanation": "Keeps prompting user for guesses until the target number is matched.",
                "codeExample": "while True:\n    guess = int(input('Guess: '))\n    attempts += 1\n    if guess == target:\n        print('You Win!'); break"
            }
        },
        {
            "id": 3,
            "concept": "Python Project - Safe Integer Input",
            "category": "Weekly Project (Day 005)",
            "front": {
                "title": "Input Sanitization with try-except",
                "hint": "Handling invalid non-numeric inputs"
            },
            "back": {
                "definition": "try...except ValueError",
                "explanation": "Prevents program crash if user types letters instead of numbers.",
                "codeExample": "try:\n    guess = int(input('Enter number: '))\nexcept ValueError:\n    print('Please enter a valid integer!')"
            }
        },
        {
            "id": 4,
            "concept": "Python Project - High/Low Feedback Logic",
            "category": "Weekly Project (Day 005)",
            "front": {
                "title": "High / Low Hint Logic",
                "hint": "Guiding user towards target"
            },
            "back": {
                "definition": "if guess < target: print('Too Low!') elif guess > target: print('Too High!')",
                "explanation": "Provides directional feedback after every incorrect guess.",
                "codeExample": "if guess < secret:\n    print('📈 Go Higher!')\nelif guess > secret:\n    print('📉 Go Lower!')"
            }
        }
    ]
},
  "day006": {
    "python_mission": [
      {
        "id": 1,
        "concept": "Python Foundation - def Function Keyword",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "def Function Keyword Q1",
          "hint": "Defining reusable code blocks?"
        },
        "back": {
          "definition": "def function_name(parameters): creates a reusable function block.",
          "explanation": "Call function anytime to execute encapsulated logic.",
          "codeExample": "def greet(name):\n  return f'Hello {name}'"
        }
      },
      {
        "id": 2,
        "concept": "Python Foundation - Parameters vs Arguments",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "Parameters vs Arguments Q2",
          "hint": "Difference in signature vs call?"
        },
        "back": {
          "definition": "Parameter is variable in def header; Argument is value passed during call.",
          "explanation": "def add(a,b) -> a,b are params; add(2,3) -> 2,3 are args.",
          "codeExample": "def add(a, b): return a + b"
        }
      },
      {
        "id": 3,
        "concept": "Python Foundation - return Value vs print()",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "return Value vs print() Q3",
          "hint": "Sending data back to caller?"
        },
        "back": {
          "definition": "return sends computed data back; print() only displays text on screen.",
          "explanation": "Functions without return implicitly return None.",
          "codeExample": "return result"
        }
      },
      {
        "id": 4,
        "concept": "Python Foundation - Local vs Global Scope",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "Local vs Global Scope Q4",
          "hint": "Variable visibility bounds?"
        },
        "back": {
          "definition": "Local variables created inside function exist only inside that function.",
          "explanation": "Accessing local variable outside function raises NameError.",
          "codeExample": "def f(): x = 10\n# print(x) -> NameError"
        }
      },
      {
        "id": 5,
        "concept": "Python Foundation - def Function Keyword",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "def Function Keyword Q5",
          "hint": "Defining reusable code blocks?"
        },
        "back": {
          "definition": "def function_name(parameters): creates a reusable function block.",
          "explanation": "Call function anytime to execute encapsulated logic.",
          "codeExample": "def greet(name):\n  return f'Hello {name}'"
        }
      },
      {
        "id": 6,
        "concept": "Python Foundation - Parameters vs Arguments",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "Parameters vs Arguments Q6",
          "hint": "Difference in signature vs call?"
        },
        "back": {
          "definition": "Parameter is variable in def header; Argument is value passed during call.",
          "explanation": "def add(a,b) -> a,b are params; add(2,3) -> 2,3 are args.",
          "codeExample": "def add(a, b): return a + b"
        }
      },
      {
        "id": 7,
        "concept": "Python Foundation - return Value vs print()",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "return Value vs print() Q7",
          "hint": "Sending data back to caller?"
        },
        "back": {
          "definition": "return sends computed data back; print() only displays text on screen.",
          "explanation": "Functions without return implicitly return None.",
          "codeExample": "return result"
        }
      },
      {
        "id": 8,
        "concept": "Python Foundation - Local vs Global Scope",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "Local vs Global Scope Q8",
          "hint": "Variable visibility bounds?"
        },
        "back": {
          "definition": "Local variables created inside function exist only inside that function.",
          "explanation": "Accessing local variable outside function raises NameError.",
          "codeExample": "def f(): x = 10\n# print(x) -> NameError"
        }
      },
      {
        "id": 9,
        "concept": "Python Foundation - def Function Keyword",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "def Function Keyword Q9",
          "hint": "Defining reusable code blocks?"
        },
        "back": {
          "definition": "def function_name(parameters): creates a reusable function block.",
          "explanation": "Call function anytime to execute encapsulated logic.",
          "codeExample": "def greet(name):\n  return f'Hello {name}'"
        }
      },
      {
        "id": 10,
        "concept": "Python Foundation - Parameters vs Arguments",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "Parameters vs Arguments Q10",
          "hint": "Difference in signature vs call?"
        },
        "back": {
          "definition": "Parameter is variable in def header; Argument is value passed during call.",
          "explanation": "def add(a,b) -> a,b are params; add(2,3) -> 2,3 are args.",
          "codeExample": "def add(a, b): return a + b"
        }
      },
      {
        "id": 11,
        "concept": "Python Foundation - return Value vs print()",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "return Value vs print() Q11",
          "hint": "Sending data back to caller?"
        },
        "back": {
          "definition": "return sends computed data back; print() only displays text on screen.",
          "explanation": "Functions without return implicitly return None.",
          "codeExample": "return result"
        }
      },
      {
        "id": 12,
        "concept": "Python Foundation - Local vs Global Scope",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "Local vs Global Scope Q12",
          "hint": "Variable visibility bounds?"
        },
        "back": {
          "definition": "Local variables created inside function exist only inside that function.",
          "explanation": "Accessing local variable outside function raises NameError.",
          "codeExample": "def f(): x = 10\n# print(x) -> NameError"
        }
      },
      {
        "id": 13,
        "concept": "Python Foundation - def Function Keyword",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "def Function Keyword Q13",
          "hint": "Defining reusable code blocks?"
        },
        "back": {
          "definition": "def function_name(parameters): creates a reusable function block.",
          "explanation": "Call function anytime to execute encapsulated logic.",
          "codeExample": "def greet(name):\n  return f'Hello {name}'"
        }
      },
      {
        "id": 14,
        "concept": "Python Foundation - Parameters vs Arguments",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "Parameters vs Arguments Q14",
          "hint": "Difference in signature vs call?"
        },
        "back": {
          "definition": "Parameter is variable in def header; Argument is value passed during call.",
          "explanation": "def add(a,b) -> a,b are params; add(2,3) -> 2,3 are args.",
          "codeExample": "def add(a, b): return a + b"
        }
      },
      {
        "id": 15,
        "concept": "Python Foundation - return Value vs print()",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "return Value vs print() Q15",
          "hint": "Sending data back to caller?"
        },
        "back": {
          "definition": "return sends computed data back; print() only displays text on screen.",
          "explanation": "Functions without return implicitly return None.",
          "codeExample": "return result"
        }
      },
      {
        "id": 16,
        "concept": "Python Foundation - Local vs Global Scope",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "Local vs Global Scope Q16",
          "hint": "Variable visibility bounds?"
        },
        "back": {
          "definition": "Local variables created inside function exist only inside that function.",
          "explanation": "Accessing local variable outside function raises NameError.",
          "codeExample": "def f(): x = 10\n# print(x) -> NameError"
        }
      },
      {
        "id": 17,
        "concept": "Python Foundation - def Function Keyword",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "def Function Keyword Q17",
          "hint": "Defining reusable code blocks?"
        },
        "back": {
          "definition": "def function_name(parameters): creates a reusable function block.",
          "explanation": "Call function anytime to execute encapsulated logic.",
          "codeExample": "def greet(name):\n  return f'Hello {name}'"
        }
      },
      {
        "id": 18,
        "concept": "Python Foundation - Parameters vs Arguments",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "Parameters vs Arguments Q18",
          "hint": "Difference in signature vs call?"
        },
        "back": {
          "definition": "Parameter is variable in def header; Argument is value passed during call.",
          "explanation": "def add(a,b) -> a,b are params; add(2,3) -> 2,3 are args.",
          "codeExample": "def add(a, b): return a + b"
        }
      },
      {
        "id": 19,
        "concept": "Python Foundation - return Value vs print()",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "return Value vs print() Q19",
          "hint": "Sending data back to caller?"
        },
        "back": {
          "definition": "return sends computed data back; print() only displays text on screen.",
          "explanation": "Functions without return implicitly return None.",
          "codeExample": "return result"
        }
      },
      {
        "id": 20,
        "concept": "Python Foundation - Local vs Global Scope",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "Local vs Global Scope Q20",
          "hint": "Variable visibility bounds?"
        },
        "back": {
          "definition": "Local variables created inside function exist only inside that function.",
          "explanation": "Accessing local variable outside function raises NameError.",
          "codeExample": "def f(): x = 10\n# print(x) -> NameError"
        }
      },
      {
        "id": 21,
        "concept": "Python Foundation - def Function Keyword",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "def Function Keyword Q21",
          "hint": "Defining reusable code blocks?"
        },
        "back": {
          "definition": "def function_name(parameters): creates a reusable function block.",
          "explanation": "Call function anytime to execute encapsulated logic.",
          "codeExample": "def greet(name):\n  return f'Hello {name}'"
        }
      },
      {
        "id": 22,
        "concept": "Python Foundation - Parameters vs Arguments",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "Parameters vs Arguments Q22",
          "hint": "Difference in signature vs call?"
        },
        "back": {
          "definition": "Parameter is variable in def header; Argument is value passed during call.",
          "explanation": "def add(a,b) -> a,b are params; add(2,3) -> 2,3 are args.",
          "codeExample": "def add(a, b): return a + b"
        }
      },
      {
        "id": 23,
        "concept": "Python Foundation - return Value vs print()",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "return Value vs print() Q23",
          "hint": "Sending data back to caller?"
        },
        "back": {
          "definition": "return sends computed data back; print() only displays text on screen.",
          "explanation": "Functions without return implicitly return None.",
          "codeExample": "return result"
        }
      },
      {
        "id": 24,
        "concept": "Python Foundation - Local vs Global Scope",
        "category": "Python Foundation (Day 006)",
        "front": {
          "title": "Local vs Global Scope Q24",
          "hint": "Variable visibility bounds?"
        },
        "back": {
          "definition": "Local variables created inside function exist only inside that function.",
          "explanation": "Accessing local variable outside function raises NameError.",
          "codeExample": "def f(): x = 10\n# print(x) -> NameError"
        }
      }
    ],
    "dsa_mission": [
      {
        "id": 1,
        "concept": "DSA Mission - Valid Anagram Hash Map",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Valid Anagram Hash Map Q1",
          "hint": "Optimal solution for LC 242?"
        },
        "back": {
          "definition": "Use Hash Map to count character frequencies in O(N) Time.",
          "explanation": "Verify character count equality between both strings.",
          "codeExample": "count[ch] = count.get(ch, 0) + 1"
        }
      },
      {
        "id": 2,
        "concept": "DSA Mission - dict.get(key, 0) Guard",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "dict.get(key, 0) Guard Q2",
          "hint": "Safely getting map keys?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key does not exist.",
          "explanation": "Prevents KeyError when incrementing character counts.",
          "codeExample": "count[c] = count.get(c, 0) + 1"
        }
      },
      {
        "id": 3,
        "concept": "DSA Mission - Length Guard Clause",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Length Guard Clause Q3",
          "hint": "Early anagram return?"
        },
        "back": {
          "definition": "if len(s) != len(t): return False",
          "explanation": "Anagrams must have identical string lengths.",
          "codeExample": "if len(s) != len(t): return False"
        }
      },
      {
        "id": 4,
        "concept": "DSA Mission - Valid Anagram Hash Map",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Valid Anagram Hash Map Q4",
          "hint": "Optimal solution for LC 242?"
        },
        "back": {
          "definition": "Use Hash Map to count character frequencies in O(N) Time.",
          "explanation": "Verify character count equality between both strings.",
          "codeExample": "count[ch] = count.get(ch, 0) + 1"
        }
      },
      {
        "id": 5,
        "concept": "DSA Mission - dict.get(key, 0) Guard",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "dict.get(key, 0) Guard Q5",
          "hint": "Safely getting map keys?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key does not exist.",
          "explanation": "Prevents KeyError when incrementing character counts.",
          "codeExample": "count[c] = count.get(c, 0) + 1"
        }
      },
      {
        "id": 6,
        "concept": "DSA Mission - Length Guard Clause",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Length Guard Clause Q6",
          "hint": "Early anagram return?"
        },
        "back": {
          "definition": "if len(s) != len(t): return False",
          "explanation": "Anagrams must have identical string lengths.",
          "codeExample": "if len(s) != len(t): return False"
        }
      },
      {
        "id": 7,
        "concept": "DSA Mission - Valid Anagram Hash Map",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Valid Anagram Hash Map Q7",
          "hint": "Optimal solution for LC 242?"
        },
        "back": {
          "definition": "Use Hash Map to count character frequencies in O(N) Time.",
          "explanation": "Verify character count equality between both strings.",
          "codeExample": "count[ch] = count.get(ch, 0) + 1"
        }
      },
      {
        "id": 8,
        "concept": "DSA Mission - dict.get(key, 0) Guard",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "dict.get(key, 0) Guard Q8",
          "hint": "Safely getting map keys?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key does not exist.",
          "explanation": "Prevents KeyError when incrementing character counts.",
          "codeExample": "count[c] = count.get(c, 0) + 1"
        }
      },
      {
        "id": 9,
        "concept": "DSA Mission - Length Guard Clause",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Length Guard Clause Q9",
          "hint": "Early anagram return?"
        },
        "back": {
          "definition": "if len(s) != len(t): return False",
          "explanation": "Anagrams must have identical string lengths.",
          "codeExample": "if len(s) != len(t): return False"
        }
      },
      {
        "id": 10,
        "concept": "DSA Mission - Valid Anagram Hash Map",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Valid Anagram Hash Map Q10",
          "hint": "Optimal solution for LC 242?"
        },
        "back": {
          "definition": "Use Hash Map to count character frequencies in O(N) Time.",
          "explanation": "Verify character count equality between both strings.",
          "codeExample": "count[ch] = count.get(ch, 0) + 1"
        }
      },
      {
        "id": 11,
        "concept": "DSA Mission - dict.get(key, 0) Guard",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "dict.get(key, 0) Guard Q11",
          "hint": "Safely getting map keys?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key does not exist.",
          "explanation": "Prevents KeyError when incrementing character counts.",
          "codeExample": "count[c] = count.get(c, 0) + 1"
        }
      },
      {
        "id": 12,
        "concept": "DSA Mission - Length Guard Clause",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Length Guard Clause Q12",
          "hint": "Early anagram return?"
        },
        "back": {
          "definition": "if len(s) != len(t): return False",
          "explanation": "Anagrams must have identical string lengths.",
          "codeExample": "if len(s) != len(t): return False"
        }
      },
      {
        "id": 13,
        "concept": "DSA Mission - Valid Anagram Hash Map",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Valid Anagram Hash Map Q13",
          "hint": "Optimal solution for LC 242?"
        },
        "back": {
          "definition": "Use Hash Map to count character frequencies in O(N) Time.",
          "explanation": "Verify character count equality between both strings.",
          "codeExample": "count[ch] = count.get(ch, 0) + 1"
        }
      },
      {
        "id": 14,
        "concept": "DSA Mission - dict.get(key, 0) Guard",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "dict.get(key, 0) Guard Q14",
          "hint": "Safely getting map keys?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key does not exist.",
          "explanation": "Prevents KeyError when incrementing character counts.",
          "codeExample": "count[c] = count.get(c, 0) + 1"
        }
      },
      {
        "id": 15,
        "concept": "DSA Mission - Length Guard Clause",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Length Guard Clause Q15",
          "hint": "Early anagram return?"
        },
        "back": {
          "definition": "if len(s) != len(t): return False",
          "explanation": "Anagrams must have identical string lengths.",
          "codeExample": "if len(s) != len(t): return False"
        }
      },
      {
        "id": 16,
        "concept": "DSA Mission - Valid Anagram Hash Map",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Valid Anagram Hash Map Q16",
          "hint": "Optimal solution for LC 242?"
        },
        "back": {
          "definition": "Use Hash Map to count character frequencies in O(N) Time.",
          "explanation": "Verify character count equality between both strings.",
          "codeExample": "count[ch] = count.get(ch, 0) + 1"
        }
      },
      {
        "id": 17,
        "concept": "DSA Mission - dict.get(key, 0) Guard",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "dict.get(key, 0) Guard Q17",
          "hint": "Safely getting map keys?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key does not exist.",
          "explanation": "Prevents KeyError when incrementing character counts.",
          "codeExample": "count[c] = count.get(c, 0) + 1"
        }
      },
      {
        "id": 18,
        "concept": "DSA Mission - Length Guard Clause",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Length Guard Clause Q18",
          "hint": "Early anagram return?"
        },
        "back": {
          "definition": "if len(s) != len(t): return False",
          "explanation": "Anagrams must have identical string lengths.",
          "codeExample": "if len(s) != len(t): return False"
        }
      },
      {
        "id": 19,
        "concept": "DSA Mission - Valid Anagram Hash Map",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Valid Anagram Hash Map Q19",
          "hint": "Optimal solution for LC 242?"
        },
        "back": {
          "definition": "Use Hash Map to count character frequencies in O(N) Time.",
          "explanation": "Verify character count equality between both strings.",
          "codeExample": "count[ch] = count.get(ch, 0) + 1"
        }
      },
      {
        "id": 20,
        "concept": "DSA Mission - dict.get(key, 0) Guard",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "dict.get(key, 0) Guard Q20",
          "hint": "Safely getting map keys?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key does not exist.",
          "explanation": "Prevents KeyError when incrementing character counts.",
          "codeExample": "count[c] = count.get(c, 0) + 1"
        }
      },
      {
        "id": 21,
        "concept": "DSA Mission - Length Guard Clause",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Length Guard Clause Q21",
          "hint": "Early anagram return?"
        },
        "back": {
          "definition": "if len(s) != len(t): return False",
          "explanation": "Anagrams must have identical string lengths.",
          "codeExample": "if len(s) != len(t): return False"
        }
      },
      {
        "id": 22,
        "concept": "DSA Mission - Valid Anagram Hash Map",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Valid Anagram Hash Map Q22",
          "hint": "Optimal solution for LC 242?"
        },
        "back": {
          "definition": "Use Hash Map to count character frequencies in O(N) Time.",
          "explanation": "Verify character count equality between both strings.",
          "codeExample": "count[ch] = count.get(ch, 0) + 1"
        }
      },
      {
        "id": 23,
        "concept": "DSA Mission - dict.get(key, 0) Guard",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "dict.get(key, 0) Guard Q23",
          "hint": "Safely getting map keys?"
        },
        "back": {
          "definition": "dict.get(key, default) returns default if key does not exist.",
          "explanation": "Prevents KeyError when incrementing character counts.",
          "codeExample": "count[c] = count.get(c, 0) + 1"
        }
      },
      {
        "id": 24,
        "concept": "DSA Mission - Length Guard Clause",
        "category": "DSA Mission (Day 006)",
        "front": {
          "title": "Length Guard Clause Q24",
          "hint": "Early anagram return?"
        },
        "back": {
          "definition": "if len(s) != len(t): return False",
          "explanation": "Anagrams must have identical string lengths.",
          "codeExample": "if len(s) != len(t): return False"
        }
      }
    ],
    "sql_mission": [
      {
        "id": 1,
        "concept": "SQL Mission - What is a Database Index?",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "What is a Database Index? Q1",
          "hint": "B-Tree database index concept?"
        },
        "back": {
          "definition": "Special B-Tree data structure speeding up row lookup without Full Table Scan.",
          "explanation": "Replaces O(N) table scan with O(log N) index search.",
          "codeExample": "CREATE INDEX idx_user_email ON users(email);"
        }
      },
      {
        "id": 2,
        "concept": "SQL Mission - CREATE & DROP INDEX",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "CREATE & DROP INDEX Q2",
          "hint": "Index SQL management syntax?"
        },
        "back": {
          "definition": "CREATE INDEX name ON table(col); DROP INDEX name;",
          "explanation": "Manages database indexes.",
          "codeExample": "CREATE INDEX idx_name ON students(name);\nDROP INDEX idx_name;"
        }
      },
      {
        "id": 3,
        "concept": "SQL Mission - Read vs Write Tradeoff",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "Read vs Write Tradeoff Q3",
          "hint": "Drawback of database indexes?"
        },
        "back": {
          "definition": "Indexes speed up SELECT reads but slow down INSERT/UPDATE/DELETE writes.",
          "explanation": "Index B-Trees must be updated during write operations.",
          "codeExample": "-- Fast Reads, Slower Writes"
        }
      },
      {
        "id": 4,
        "concept": "SQL Mission - What is a Database Index?",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "What is a Database Index? Q4",
          "hint": "B-Tree database index concept?"
        },
        "back": {
          "definition": "Special B-Tree data structure speeding up row lookup without Full Table Scan.",
          "explanation": "Replaces O(N) table scan with O(log N) index search.",
          "codeExample": "CREATE INDEX idx_user_email ON users(email);"
        }
      },
      {
        "id": 5,
        "concept": "SQL Mission - CREATE & DROP INDEX",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "CREATE & DROP INDEX Q5",
          "hint": "Index SQL management syntax?"
        },
        "back": {
          "definition": "CREATE INDEX name ON table(col); DROP INDEX name;",
          "explanation": "Manages database indexes.",
          "codeExample": "CREATE INDEX idx_name ON students(name);\nDROP INDEX idx_name;"
        }
      },
      {
        "id": 6,
        "concept": "SQL Mission - Read vs Write Tradeoff",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "Read vs Write Tradeoff Q6",
          "hint": "Drawback of database indexes?"
        },
        "back": {
          "definition": "Indexes speed up SELECT reads but slow down INSERT/UPDATE/DELETE writes.",
          "explanation": "Index B-Trees must be updated during write operations.",
          "codeExample": "-- Fast Reads, Slower Writes"
        }
      },
      {
        "id": 7,
        "concept": "SQL Mission - What is a Database Index?",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "What is a Database Index? Q7",
          "hint": "B-Tree database index concept?"
        },
        "back": {
          "definition": "Special B-Tree data structure speeding up row lookup without Full Table Scan.",
          "explanation": "Replaces O(N) table scan with O(log N) index search.",
          "codeExample": "CREATE INDEX idx_user_email ON users(email);"
        }
      },
      {
        "id": 8,
        "concept": "SQL Mission - CREATE & DROP INDEX",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "CREATE & DROP INDEX Q8",
          "hint": "Index SQL management syntax?"
        },
        "back": {
          "definition": "CREATE INDEX name ON table(col); DROP INDEX name;",
          "explanation": "Manages database indexes.",
          "codeExample": "CREATE INDEX idx_name ON students(name);\nDROP INDEX idx_name;"
        }
      },
      {
        "id": 9,
        "concept": "SQL Mission - Read vs Write Tradeoff",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "Read vs Write Tradeoff Q9",
          "hint": "Drawback of database indexes?"
        },
        "back": {
          "definition": "Indexes speed up SELECT reads but slow down INSERT/UPDATE/DELETE writes.",
          "explanation": "Index B-Trees must be updated during write operations.",
          "codeExample": "-- Fast Reads, Slower Writes"
        }
      },
      {
        "id": 10,
        "concept": "SQL Mission - What is a Database Index?",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "What is a Database Index? Q10",
          "hint": "B-Tree database index concept?"
        },
        "back": {
          "definition": "Special B-Tree data structure speeding up row lookup without Full Table Scan.",
          "explanation": "Replaces O(N) table scan with O(log N) index search.",
          "codeExample": "CREATE INDEX idx_user_email ON users(email);"
        }
      },
      {
        "id": 11,
        "concept": "SQL Mission - CREATE & DROP INDEX",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "CREATE & DROP INDEX Q11",
          "hint": "Index SQL management syntax?"
        },
        "back": {
          "definition": "CREATE INDEX name ON table(col); DROP INDEX name;",
          "explanation": "Manages database indexes.",
          "codeExample": "CREATE INDEX idx_name ON students(name);\nDROP INDEX idx_name;"
        }
      },
      {
        "id": 12,
        "concept": "SQL Mission - Read vs Write Tradeoff",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "Read vs Write Tradeoff Q12",
          "hint": "Drawback of database indexes?"
        },
        "back": {
          "definition": "Indexes speed up SELECT reads but slow down INSERT/UPDATE/DELETE writes.",
          "explanation": "Index B-Trees must be updated during write operations.",
          "codeExample": "-- Fast Reads, Slower Writes"
        }
      },
      {
        "id": 13,
        "concept": "SQL Mission - What is a Database Index?",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "What is a Database Index? Q13",
          "hint": "B-Tree database index concept?"
        },
        "back": {
          "definition": "Special B-Tree data structure speeding up row lookup without Full Table Scan.",
          "explanation": "Replaces O(N) table scan with O(log N) index search.",
          "codeExample": "CREATE INDEX idx_user_email ON users(email);"
        }
      },
      {
        "id": 14,
        "concept": "SQL Mission - CREATE & DROP INDEX",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "CREATE & DROP INDEX Q14",
          "hint": "Index SQL management syntax?"
        },
        "back": {
          "definition": "CREATE INDEX name ON table(col); DROP INDEX name;",
          "explanation": "Manages database indexes.",
          "codeExample": "CREATE INDEX idx_name ON students(name);\nDROP INDEX idx_name;"
        }
      },
      {
        "id": 15,
        "concept": "SQL Mission - Read vs Write Tradeoff",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "Read vs Write Tradeoff Q15",
          "hint": "Drawback of database indexes?"
        },
        "back": {
          "definition": "Indexes speed up SELECT reads but slow down INSERT/UPDATE/DELETE writes.",
          "explanation": "Index B-Trees must be updated during write operations.",
          "codeExample": "-- Fast Reads, Slower Writes"
        }
      },
      {
        "id": 16,
        "concept": "SQL Mission - What is a Database Index?",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "What is a Database Index? Q16",
          "hint": "B-Tree database index concept?"
        },
        "back": {
          "definition": "Special B-Tree data structure speeding up row lookup without Full Table Scan.",
          "explanation": "Replaces O(N) table scan with O(log N) index search.",
          "codeExample": "CREATE INDEX idx_user_email ON users(email);"
        }
      },
      {
        "id": 17,
        "concept": "SQL Mission - CREATE & DROP INDEX",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "CREATE & DROP INDEX Q17",
          "hint": "Index SQL management syntax?"
        },
        "back": {
          "definition": "CREATE INDEX name ON table(col); DROP INDEX name;",
          "explanation": "Manages database indexes.",
          "codeExample": "CREATE INDEX idx_name ON students(name);\nDROP INDEX idx_name;"
        }
      },
      {
        "id": 18,
        "concept": "SQL Mission - Read vs Write Tradeoff",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "Read vs Write Tradeoff Q18",
          "hint": "Drawback of database indexes?"
        },
        "back": {
          "definition": "Indexes speed up SELECT reads but slow down INSERT/UPDATE/DELETE writes.",
          "explanation": "Index B-Trees must be updated during write operations.",
          "codeExample": "-- Fast Reads, Slower Writes"
        }
      },
      {
        "id": 19,
        "concept": "SQL Mission - What is a Database Index?",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "What is a Database Index? Q19",
          "hint": "B-Tree database index concept?"
        },
        "back": {
          "definition": "Special B-Tree data structure speeding up row lookup without Full Table Scan.",
          "explanation": "Replaces O(N) table scan with O(log N) index search.",
          "codeExample": "CREATE INDEX idx_user_email ON users(email);"
        }
      },
      {
        "id": 20,
        "concept": "SQL Mission - CREATE & DROP INDEX",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "CREATE & DROP INDEX Q20",
          "hint": "Index SQL management syntax?"
        },
        "back": {
          "definition": "CREATE INDEX name ON table(col); DROP INDEX name;",
          "explanation": "Manages database indexes.",
          "codeExample": "CREATE INDEX idx_name ON students(name);\nDROP INDEX idx_name;"
        }
      },
      {
        "id": 21,
        "concept": "SQL Mission - Read vs Write Tradeoff",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "Read vs Write Tradeoff Q21",
          "hint": "Drawback of database indexes?"
        },
        "back": {
          "definition": "Indexes speed up SELECT reads but slow down INSERT/UPDATE/DELETE writes.",
          "explanation": "Index B-Trees must be updated during write operations.",
          "codeExample": "-- Fast Reads, Slower Writes"
        }
      },
      {
        "id": 22,
        "concept": "SQL Mission - What is a Database Index?",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "What is a Database Index? Q22",
          "hint": "B-Tree database index concept?"
        },
        "back": {
          "definition": "Special B-Tree data structure speeding up row lookup without Full Table Scan.",
          "explanation": "Replaces O(N) table scan with O(log N) index search.",
          "codeExample": "CREATE INDEX idx_user_email ON users(email);"
        }
      },
      {
        "id": 23,
        "concept": "SQL Mission - CREATE & DROP INDEX",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "CREATE & DROP INDEX Q23",
          "hint": "Index SQL management syntax?"
        },
        "back": {
          "definition": "CREATE INDEX name ON table(col); DROP INDEX name;",
          "explanation": "Manages database indexes.",
          "codeExample": "CREATE INDEX idx_name ON students(name);\nDROP INDEX idx_name;"
        }
      },
      {
        "id": 24,
        "concept": "SQL Mission - Read vs Write Tradeoff",
        "category": "SQL Mission (Day 006)",
        "front": {
          "title": "Read vs Write Tradeoff Q24",
          "hint": "Drawback of database indexes?"
        },
        "back": {
          "definition": "Indexes speed up SELECT reads but slow down INSERT/UPDATE/DELETE writes.",
          "explanation": "Index B-Trees must be updated during write operations.",
          "codeExample": "-- Fast Reads, Slower Writes"
        }
      }
    ],
    "git_ai_mission": [
      {
        "id": 1,
        "concept": "Linux, Git & AI - Linux grep Command",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux grep Command Q1",
          "hint": "Searching text patterns in Linux?"
        },
        "back": {
          "definition": "grep searches plain text files or command outputs for line pattern matches.",
          "explanation": "Global Regular Expression Print utility.",
          "codeExample": "grep 'ERROR' server.log"
        }
      },
      {
        "id": 2,
        "concept": "Linux, Git & AI - grep Options (-i, -n, -c, -v)",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "grep Options (-i, -n, -c, -v) Q2",
          "hint": "Common grep search flags?"
        },
        "back": {
          "definition": "-i (ignore case), -n (line numbers), -c (count), -v (invert match).",
          "explanation": "Customizes text matching behavior.",
          "codeExample": "grep -in 'error' app.log"
        }
      },
      {
        "id": 3,
        "concept": "Linux, Git & AI - Linux Pipe (|) Operator",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux Pipe (|) Operator Q3",
          "hint": "Chaining terminal commands?"
        },
        "back": {
          "definition": "Pipe '|' redirects output (stdout) of command 1 as input (stdin) to command 2.",
          "explanation": "Enables building multi-command processing pipelines.",
          "codeExample": "ls -la | grep '.py' | wc -l"
        }
      },
      {
        "id": 4,
        "concept": "Linux, Git & AI - Linux grep Command",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux grep Command Q4",
          "hint": "Searching text patterns in Linux?"
        },
        "back": {
          "definition": "grep searches plain text files or command outputs for line pattern matches.",
          "explanation": "Global Regular Expression Print utility.",
          "codeExample": "grep 'ERROR' server.log"
        }
      },
      {
        "id": 5,
        "concept": "Linux, Git & AI - grep Options (-i, -n, -c, -v)",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "grep Options (-i, -n, -c, -v) Q5",
          "hint": "Common grep search flags?"
        },
        "back": {
          "definition": "-i (ignore case), -n (line numbers), -c (count), -v (invert match).",
          "explanation": "Customizes text matching behavior.",
          "codeExample": "grep -in 'error' app.log"
        }
      },
      {
        "id": 6,
        "concept": "Linux, Git & AI - Linux Pipe (|) Operator",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux Pipe (|) Operator Q6",
          "hint": "Chaining terminal commands?"
        },
        "back": {
          "definition": "Pipe '|' redirects output (stdout) of command 1 as input (stdin) to command 2.",
          "explanation": "Enables building multi-command processing pipelines.",
          "codeExample": "ls -la | grep '.py' | wc -l"
        }
      },
      {
        "id": 7,
        "concept": "Linux, Git & AI - Linux grep Command",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux grep Command Q7",
          "hint": "Searching text patterns in Linux?"
        },
        "back": {
          "definition": "grep searches plain text files or command outputs for line pattern matches.",
          "explanation": "Global Regular Expression Print utility.",
          "codeExample": "grep 'ERROR' server.log"
        }
      },
      {
        "id": 8,
        "concept": "Linux, Git & AI - grep Options (-i, -n, -c, -v)",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "grep Options (-i, -n, -c, -v) Q8",
          "hint": "Common grep search flags?"
        },
        "back": {
          "definition": "-i (ignore case), -n (line numbers), -c (count), -v (invert match).",
          "explanation": "Customizes text matching behavior.",
          "codeExample": "grep -in 'error' app.log"
        }
      },
      {
        "id": 9,
        "concept": "Linux, Git & AI - Linux Pipe (|) Operator",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux Pipe (|) Operator Q9",
          "hint": "Chaining terminal commands?"
        },
        "back": {
          "definition": "Pipe '|' redirects output (stdout) of command 1 as input (stdin) to command 2.",
          "explanation": "Enables building multi-command processing pipelines.",
          "codeExample": "ls -la | grep '.py' | wc -l"
        }
      },
      {
        "id": 10,
        "concept": "Linux, Git & AI - Linux grep Command",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux grep Command Q10",
          "hint": "Searching text patterns in Linux?"
        },
        "back": {
          "definition": "grep searches plain text files or command outputs for line pattern matches.",
          "explanation": "Global Regular Expression Print utility.",
          "codeExample": "grep 'ERROR' server.log"
        }
      },
      {
        "id": 11,
        "concept": "Linux, Git & AI - grep Options (-i, -n, -c, -v)",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "grep Options (-i, -n, -c, -v) Q11",
          "hint": "Common grep search flags?"
        },
        "back": {
          "definition": "-i (ignore case), -n (line numbers), -c (count), -v (invert match).",
          "explanation": "Customizes text matching behavior.",
          "codeExample": "grep -in 'error' app.log"
        }
      },
      {
        "id": 12,
        "concept": "Linux, Git & AI - Linux Pipe (|) Operator",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux Pipe (|) Operator Q12",
          "hint": "Chaining terminal commands?"
        },
        "back": {
          "definition": "Pipe '|' redirects output (stdout) of command 1 as input (stdin) to command 2.",
          "explanation": "Enables building multi-command processing pipelines.",
          "codeExample": "ls -la | grep '.py' | wc -l"
        }
      },
      {
        "id": 13,
        "concept": "Linux, Git & AI - Linux grep Command",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux grep Command Q13",
          "hint": "Searching text patterns in Linux?"
        },
        "back": {
          "definition": "grep searches plain text files or command outputs for line pattern matches.",
          "explanation": "Global Regular Expression Print utility.",
          "codeExample": "grep 'ERROR' server.log"
        }
      },
      {
        "id": 14,
        "concept": "Linux, Git & AI - grep Options (-i, -n, -c, -v)",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "grep Options (-i, -n, -c, -v) Q14",
          "hint": "Common grep search flags?"
        },
        "back": {
          "definition": "-i (ignore case), -n (line numbers), -c (count), -v (invert match).",
          "explanation": "Customizes text matching behavior.",
          "codeExample": "grep -in 'error' app.log"
        }
      },
      {
        "id": 15,
        "concept": "Linux, Git & AI - Linux Pipe (|) Operator",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux Pipe (|) Operator Q15",
          "hint": "Chaining terminal commands?"
        },
        "back": {
          "definition": "Pipe '|' redirects output (stdout) of command 1 as input (stdin) to command 2.",
          "explanation": "Enables building multi-command processing pipelines.",
          "codeExample": "ls -la | grep '.py' | wc -l"
        }
      },
      {
        "id": 16,
        "concept": "Linux, Git & AI - Linux grep Command",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux grep Command Q16",
          "hint": "Searching text patterns in Linux?"
        },
        "back": {
          "definition": "grep searches plain text files or command outputs for line pattern matches.",
          "explanation": "Global Regular Expression Print utility.",
          "codeExample": "grep 'ERROR' server.log"
        }
      },
      {
        "id": 17,
        "concept": "Linux, Git & AI - grep Options (-i, -n, -c, -v)",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "grep Options (-i, -n, -c, -v) Q17",
          "hint": "Common grep search flags?"
        },
        "back": {
          "definition": "-i (ignore case), -n (line numbers), -c (count), -v (invert match).",
          "explanation": "Customizes text matching behavior.",
          "codeExample": "grep -in 'error' app.log"
        }
      },
      {
        "id": 18,
        "concept": "Linux, Git & AI - Linux Pipe (|) Operator",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux Pipe (|) Operator Q18",
          "hint": "Chaining terminal commands?"
        },
        "back": {
          "definition": "Pipe '|' redirects output (stdout) of command 1 as input (stdin) to command 2.",
          "explanation": "Enables building multi-command processing pipelines.",
          "codeExample": "ls -la | grep '.py' | wc -l"
        }
      },
      {
        "id": 19,
        "concept": "Linux, Git & AI - Linux grep Command",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux grep Command Q19",
          "hint": "Searching text patterns in Linux?"
        },
        "back": {
          "definition": "grep searches plain text files or command outputs for line pattern matches.",
          "explanation": "Global Regular Expression Print utility.",
          "codeExample": "grep 'ERROR' server.log"
        }
      },
      {
        "id": 20,
        "concept": "Linux, Git & AI - grep Options (-i, -n, -c, -v)",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "grep Options (-i, -n, -c, -v) Q20",
          "hint": "Common grep search flags?"
        },
        "back": {
          "definition": "-i (ignore case), -n (line numbers), -c (count), -v (invert match).",
          "explanation": "Customizes text matching behavior.",
          "codeExample": "grep -in 'error' app.log"
        }
      },
      {
        "id": 21,
        "concept": "Linux, Git & AI - Linux Pipe (|) Operator",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux Pipe (|) Operator Q21",
          "hint": "Chaining terminal commands?"
        },
        "back": {
          "definition": "Pipe '|' redirects output (stdout) of command 1 as input (stdin) to command 2.",
          "explanation": "Enables building multi-command processing pipelines.",
          "codeExample": "ls -la | grep '.py' | wc -l"
        }
      },
      {
        "id": 22,
        "concept": "Linux, Git & AI - Linux grep Command",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux grep Command Q22",
          "hint": "Searching text patterns in Linux?"
        },
        "back": {
          "definition": "grep searches plain text files or command outputs for line pattern matches.",
          "explanation": "Global Regular Expression Print utility.",
          "codeExample": "grep 'ERROR' server.log"
        }
      },
      {
        "id": 23,
        "concept": "Linux, Git & AI - grep Options (-i, -n, -c, -v)",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "grep Options (-i, -n, -c, -v) Q23",
          "hint": "Common grep search flags?"
        },
        "back": {
          "definition": "-i (ignore case), -n (line numbers), -c (count), -v (invert match).",
          "explanation": "Customizes text matching behavior.",
          "codeExample": "grep -in 'error' app.log"
        }
      },
      {
        "id": 24,
        "concept": "Linux, Git & AI - Linux Pipe (|) Operator",
        "category": "Linux, Git & AI (Day 006)",
        "front": {
          "title": "Linux Pipe (|) Operator Q24",
          "hint": "Chaining terminal commands?"
        },
        "back": {
          "definition": "Pipe '|' redirects output (stdout) of command 1 as input (stdin) to command 2.",
          "explanation": "Enables building multi-command processing pipelines.",
          "codeExample": "ls -la | grep '.py' | wc -l"
        }
      }
    ],
    "project_mission": [
      {
        "id": 1,
        "concept": "Core Project - Modular Function Architecture",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "Modular Function Architecture Q1",
          "hint": "Why divide CLI into functions?"
        },
        "back": {
          "definition": "Each function handles single responsibility (add, view, search, calculate).",
          "explanation": "Prevents monolithic code clutter and simplifies debugging.",
          "codeExample": "def add_employee(): ...\ndef view_employees(): ..."
        }
      },
      {
        "id": 2,
        "concept": "Core Project - CLI Menu Event Loop",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "CLI Menu Event Loop Q2",
          "hint": "Main menu interaction loop?"
        },
        "back": {
          "definition": "while True loop presenting interactive options and breaking on Exit.",
          "explanation": "Keeps Employee Management app running interactively.",
          "codeExample": "while True:\n  choice = input()\n  if choice == '6': break"
        }
      },
      {
        "id": 3,
        "concept": "Core Project - Modular Function Architecture",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "Modular Function Architecture Q3",
          "hint": "Why divide CLI into functions?"
        },
        "back": {
          "definition": "Each function handles single responsibility (add, view, search, calculate).",
          "explanation": "Prevents monolithic code clutter and simplifies debugging.",
          "codeExample": "def add_employee(): ...\ndef view_employees(): ..."
        }
      },
      {
        "id": 4,
        "concept": "Core Project - CLI Menu Event Loop",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "CLI Menu Event Loop Q4",
          "hint": "Main menu interaction loop?"
        },
        "back": {
          "definition": "while True loop presenting interactive options and breaking on Exit.",
          "explanation": "Keeps Employee Management app running interactively.",
          "codeExample": "while True:\n  choice = input()\n  if choice == '6': break"
        }
      },
      {
        "id": 5,
        "concept": "Core Project - Modular Function Architecture",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "Modular Function Architecture Q5",
          "hint": "Why divide CLI into functions?"
        },
        "back": {
          "definition": "Each function handles single responsibility (add, view, search, calculate).",
          "explanation": "Prevents monolithic code clutter and simplifies debugging.",
          "codeExample": "def add_employee(): ...\ndef view_employees(): ..."
        }
      },
      {
        "id": 6,
        "concept": "Core Project - CLI Menu Event Loop",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "CLI Menu Event Loop Q6",
          "hint": "Main menu interaction loop?"
        },
        "back": {
          "definition": "while True loop presenting interactive options and breaking on Exit.",
          "explanation": "Keeps Employee Management app running interactively.",
          "codeExample": "while True:\n  choice = input()\n  if choice == '6': break"
        }
      },
      {
        "id": 7,
        "concept": "Core Project - Modular Function Architecture",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "Modular Function Architecture Q7",
          "hint": "Why divide CLI into functions?"
        },
        "back": {
          "definition": "Each function handles single responsibility (add, view, search, calculate).",
          "explanation": "Prevents monolithic code clutter and simplifies debugging.",
          "codeExample": "def add_employee(): ...\ndef view_employees(): ..."
        }
      },
      {
        "id": 8,
        "concept": "Core Project - CLI Menu Event Loop",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "CLI Menu Event Loop Q8",
          "hint": "Main menu interaction loop?"
        },
        "back": {
          "definition": "while True loop presenting interactive options and breaking on Exit.",
          "explanation": "Keeps Employee Management app running interactively.",
          "codeExample": "while True:\n  choice = input()\n  if choice == '6': break"
        }
      },
      {
        "id": 9,
        "concept": "Core Project - Modular Function Architecture",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "Modular Function Architecture Q9",
          "hint": "Why divide CLI into functions?"
        },
        "back": {
          "definition": "Each function handles single responsibility (add, view, search, calculate).",
          "explanation": "Prevents monolithic code clutter and simplifies debugging.",
          "codeExample": "def add_employee(): ...\ndef view_employees(): ..."
        }
      },
      {
        "id": 10,
        "concept": "Core Project - CLI Menu Event Loop",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "CLI Menu Event Loop Q10",
          "hint": "Main menu interaction loop?"
        },
        "back": {
          "definition": "while True loop presenting interactive options and breaking on Exit.",
          "explanation": "Keeps Employee Management app running interactively.",
          "codeExample": "while True:\n  choice = input()\n  if choice == '6': break"
        }
      },
      {
        "id": 11,
        "concept": "Core Project - Modular Function Architecture",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "Modular Function Architecture Q11",
          "hint": "Why divide CLI into functions?"
        },
        "back": {
          "definition": "Each function handles single responsibility (add, view, search, calculate).",
          "explanation": "Prevents monolithic code clutter and simplifies debugging.",
          "codeExample": "def add_employee(): ...\ndef view_employees(): ..."
        }
      },
      {
        "id": 12,
        "concept": "Core Project - CLI Menu Event Loop",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "CLI Menu Event Loop Q12",
          "hint": "Main menu interaction loop?"
        },
        "back": {
          "definition": "while True loop presenting interactive options and breaking on Exit.",
          "explanation": "Keeps Employee Management app running interactively.",
          "codeExample": "while True:\n  choice = input()\n  if choice == '6': break"
        }
      },
      {
        "id": 13,
        "concept": "Core Project - Modular Function Architecture",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "Modular Function Architecture Q13",
          "hint": "Why divide CLI into functions?"
        },
        "back": {
          "definition": "Each function handles single responsibility (add, view, search, calculate).",
          "explanation": "Prevents monolithic code clutter and simplifies debugging.",
          "codeExample": "def add_employee(): ...\ndef view_employees(): ..."
        }
      },
      {
        "id": 14,
        "concept": "Core Project - CLI Menu Event Loop",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "CLI Menu Event Loop Q14",
          "hint": "Main menu interaction loop?"
        },
        "back": {
          "definition": "while True loop presenting interactive options and breaking on Exit.",
          "explanation": "Keeps Employee Management app running interactively.",
          "codeExample": "while True:\n  choice = input()\n  if choice == '6': break"
        }
      },
      {
        "id": 15,
        "concept": "Core Project - Modular Function Architecture",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "Modular Function Architecture Q15",
          "hint": "Why divide CLI into functions?"
        },
        "back": {
          "definition": "Each function handles single responsibility (add, view, search, calculate).",
          "explanation": "Prevents monolithic code clutter and simplifies debugging.",
          "codeExample": "def add_employee(): ...\ndef view_employees(): ..."
        }
      },
      {
        "id": 16,
        "concept": "Core Project - CLI Menu Event Loop",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "CLI Menu Event Loop Q16",
          "hint": "Main menu interaction loop?"
        },
        "back": {
          "definition": "while True loop presenting interactive options and breaking on Exit.",
          "explanation": "Keeps Employee Management app running interactively.",
          "codeExample": "while True:\n  choice = input()\n  if choice == '6': break"
        }
      },
      {
        "id": 17,
        "concept": "Core Project - Modular Function Architecture",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "Modular Function Architecture Q17",
          "hint": "Why divide CLI into functions?"
        },
        "back": {
          "definition": "Each function handles single responsibility (add, view, search, calculate).",
          "explanation": "Prevents monolithic code clutter and simplifies debugging.",
          "codeExample": "def add_employee(): ...\ndef view_employees(): ..."
        }
      },
      {
        "id": 18,
        "concept": "Core Project - CLI Menu Event Loop",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "CLI Menu Event Loop Q18",
          "hint": "Main menu interaction loop?"
        },
        "back": {
          "definition": "while True loop presenting interactive options and breaking on Exit.",
          "explanation": "Keeps Employee Management app running interactively.",
          "codeExample": "while True:\n  choice = input()\n  if choice == '6': break"
        }
      },
      {
        "id": 19,
        "concept": "Core Project - Modular Function Architecture",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "Modular Function Architecture Q19",
          "hint": "Why divide CLI into functions?"
        },
        "back": {
          "definition": "Each function handles single responsibility (add, view, search, calculate).",
          "explanation": "Prevents monolithic code clutter and simplifies debugging.",
          "codeExample": "def add_employee(): ...\ndef view_employees(): ..."
        }
      },
      {
        "id": 20,
        "concept": "Core Project - CLI Menu Event Loop",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "CLI Menu Event Loop Q20",
          "hint": "Main menu interaction loop?"
        },
        "back": {
          "definition": "while True loop presenting interactive options and breaking on Exit.",
          "explanation": "Keeps Employee Management app running interactively.",
          "codeExample": "while True:\n  choice = input()\n  if choice == '6': break"
        }
      },
      {
        "id": 21,
        "concept": "Core Project - Modular Function Architecture",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "Modular Function Architecture Q21",
          "hint": "Why divide CLI into functions?"
        },
        "back": {
          "definition": "Each function handles single responsibility (add, view, search, calculate).",
          "explanation": "Prevents monolithic code clutter and simplifies debugging.",
          "codeExample": "def add_employee(): ...\ndef view_employees(): ..."
        }
      },
      {
        "id": 22,
        "concept": "Core Project - CLI Menu Event Loop",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "CLI Menu Event Loop Q22",
          "hint": "Main menu interaction loop?"
        },
        "back": {
          "definition": "while True loop presenting interactive options and breaking on Exit.",
          "explanation": "Keeps Employee Management app running interactively.",
          "codeExample": "while True:\n  choice = input()\n  if choice == '6': break"
        }
      },
      {
        "id": 23,
        "concept": "Core Project - Modular Function Architecture",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "Modular Function Architecture Q23",
          "hint": "Why divide CLI into functions?"
        },
        "back": {
          "definition": "Each function handles single responsibility (add, view, search, calculate).",
          "explanation": "Prevents monolithic code clutter and simplifies debugging.",
          "codeExample": "def add_employee(): ...\ndef view_employees(): ..."
        }
      },
      {
        "id": 24,
        "concept": "Core Project - CLI Menu Event Loop",
        "category": "Core Project (Day 006)",
        "front": {
          "title": "CLI Menu Event Loop Q24",
          "hint": "Main menu interaction loop?"
        },
        "back": {
          "definition": "while True loop presenting interactive options and breaking on Exit.",
          "explanation": "Keeps Employee Management app running interactively.",
          "codeExample": "while True:\n  choice = input()\n  if choice == '6': break"
        }
      }
    ]
  }
};

export const FlashcardWorkspace: React.FC = () => {
  const { dayData, activeMissionId } = useLearningStore();

  const getCardsForCurrentMission = (): Flashcard[] => {
    const rawDay = (dayData?.id || 'day006').toLowerCase().replace(/[^a-z0-9]/g, '');
    let dayKey = 'day006';
    if (rawDay.includes('day001') || rawDay === 'day1') dayKey = 'day001';
    else if (rawDay.includes('day002') || rawDay === 'day2') dayKey = 'day002';
    else if (rawDay.includes('day003') || rawDay === 'day3') dayKey = 'day003';
    else if (rawDay.includes('day004') || rawDay === 'day4') dayKey = 'day004';
    else if (rawDay.includes('day005') || rawDay === 'day5') dayKey = 'day005';
    else if (rawDay.includes('day006') || rawDay === 'day6') dayKey = 'day006';

    const dayGroup = ALL_FLASHCARDS_DATA[dayKey] || ALL_FLASHCARDS_DATA['day006'];

    const missionId = (activeMissionId || 'python_mission').toLowerCase();
    if (missionId.includes('dsa')) return dayGroup['dsa_mission'] || dayGroup['python_mission'];
    if (missionId.includes('sql') || missionId.includes('database')) return dayGroup['sql_mission'] || dayGroup['python_mission'];
    if (missionId.includes('git') || missionId.includes('ai') || missionId.includes('linux')) return dayGroup['git_ai_mission'] || dayGroup['linux_mission'] || dayGroup['python_mission'];
    if (missionId.includes('project')) return dayGroup['project_mission'] || dayGroup['python_mission'];
    
    return dayGroup['python_mission'];
  };

  const cards = getCardsForCurrentMission();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const sessionTime = 8;

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [dayData?.id, activeMissionId]);

  const handleRating = (_type: 'again' | 'hard' | 'good' | 'easy') => {
    handleNext();
  };

  const currentCard = cards[currentIndex] || cards[0];

  // Keyboard Shortcuts (1: Again, 2: Hard, 3: Good, 4: Easy, Space: Flip)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === '1') {
        handleRating('again');
      } else if (e.key === '2') {
        handleRating('hard');
      } else if (e.key === '3') {
        handleRating('good');
      } else if (e.key === '4') {
        handleRating('easy');
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, cards.length]);

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  return (
    <div style={{ 
      flex: 1, 
      display: 'flex', 
      background: '#090b13', 
      borderRadius: '14px', 
      border: '1px solid rgba(255,255,255,0.07)', 
      overflow: 'hidden', 
      height: '100%',
      minWidth: 0
    }}>
      
      {/* Main Flashcard Interactive Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '24px 36px', overflowY: 'auto', minWidth: 0, justifyContent: 'space-between' }}>
        
        {/* Top Card Progress Bar & Session Info */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '1.02rem', fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.2px' }}>
              Card {currentIndex + 1} of {cards.length}
            </span>

            {/* Indicator Dots */}
            <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
              {Array.from({ length: cards.length }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: cards.length > 15 ? '7px' : '9px',
                    height: cards.length > 15 ? '7px' : '9px',
                    borderRadius: '50%',
                    background: i <= currentIndex ? '#a855f7' : 'rgba(255,255,255,0.15)',
                    boxShadow: i === currentIndex ? '0 0 12px #a855f7' : 'none',
                    transition: 'all 0.2s ease'
                  }}
                />
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#cbd5e1', fontSize: '0.92rem', fontWeight: 600 }}>
            <Clock size={17} color="#a855f7" />
            <span>This Session: <strong style={{ color: '#f8fafc' }}>{sessionTime} min</strong></span>
          </div>
        </div>

        {/* 3D Flip Card Container */}
        <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', minHeight: '440px', margin: '8px 0', perspective: '1200px', width: '100%' }}>
          
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            style={{
              flexShrink: 0,
              zIndex: 20,
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              background: '#0f172a',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              color: '#f8fafc',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.6)',
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#a855f7';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.boxShadow = '0 0 25px rgba(168, 85, 247, 0.45)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.18)';
              e.currentTarget.style.color = '#f8fafc';
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.6)';
            }}
          >
            <ChevronLeft size={24} />
          </button>

          {/* Flashcard Component */}
          <div style={{ width: '100%', maxWidth: '680px', height: '400px', perspective: '1200px', WebkitPerspective: '1200px' }}>
            <div
              onClick={() => setIsFlipped((prev) => !prev)}
              style={{
                width: '100%',
                height: '100%',
                position: 'relative',
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                userSelect: 'none',
                willChange: 'transform'
              }}
            >
              {/* FRONT FACE */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(0deg)',
                background: '#0c0f1d',
                border: '1px solid rgba(168, 85, 247, 0.4)',
                borderRadius: '24px',
                padding: '28px 32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                overflow: 'hidden',
                WebkitFontSmoothing: 'antialiased',
                MozOsxFontSmoothing: 'grayscale',
                textRendering: 'geometricPrecision'
              }}>
                {/* Decorative Accent */}
                <div style={{
                  position: 'absolute',
                  top: '-100px',
                  right: '-100px',
                  width: '300px',
                  height: '300px',
                  background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, rgba(0,0,0,0) 70%)',
                  pointerEvents: 'none'
                }} />

                {/* Front Top Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    padding: '5px 12px',
                    borderRadius: '20px',
                    background: 'rgba(168, 85, 247, 0.2)',
                    color: '#e9d5ff',
                    border: '1px solid rgba(168, 85, 247, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <RotateCw size={13} /> FRONT
                  </span>

                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#cbd5e1', letterSpacing: '0.5px' }}>
                    {currentCard.category}
                  </span>
                </div>

                {/* Front Main Content */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '14px', margin: 'auto 0' }}>
                  <div style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '50%',
                    background: 'rgba(168, 85, 247, 0.18)',
                    border: '1px solid rgba(168, 85, 247, 0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '2px',
                    boxShadow: '0 0 25px rgba(168, 85, 247, 0.3)'
                  }}>
                    <Lightbulb size={28} color="#d8b4fe" />
                  </div>

                  <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff', margin: 0, lineHeight: 1.2, letterSpacing: '-0.3px', WebkitFontSmoothing: 'antialiased' }}>
                    {currentCard.front.title}
                  </h2>

                  <p style={{ fontSize: '1.0rem', color: '#cbd5e1', margin: 0, maxWidth: '520px', lineHeight: 1.5, fontWeight: 500 }}>
                    {currentCard.front.hint}
                  </p>

                  <div style={{
                    marginTop: '8px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '9px 20px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    boxShadow: '0 6px 20px rgba(168, 85, 247, 0.4)'
                  }}>
                    <Sparkles size={15} /> Click to reveal answer
                  </div>
                </div>

                {/* Front Footer */}
                <div style={{ textAlign: 'center', fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>
                  Click card or press Space to flip 3D
                </div>
              </div>

              {/* BACK FACE */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                background: '#080c18',
                border: '1px solid rgba(34, 197, 94, 0.5)',
                borderRadius: '24px',
                padding: '28px 32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                overflow: 'hidden',
                WebkitFontSmoothing: 'antialiased',
                MozOsxFontSmoothing: 'grayscale',
                textRendering: 'geometricPrecision'
              }}>
                {/* Back Top Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    padding: '5px 12px',
                    borderRadius: '20px',
                    background: 'rgba(34, 197, 94, 0.2)',
                    color: '#4ade80',
                    border: '1px solid rgba(34, 197, 94, 0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <Sparkles size={13} /> BACK - ANSWER
                  </span>

                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#e2e8f0' }}>
                    {currentCard.concept}
                  </span>
                </div>

                {/* Back Content */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1, justifyContent: 'center' }}>
                  <div>
                    <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff', margin: '0 0 6px 0', lineHeight: 1.35, letterSpacing: '-0.2px' }}>
                      {currentCard.back.definition}
                    </h3>
                    <p style={{ fontSize: '0.98rem', color: '#cbd5e1', margin: 0, lineHeight: 1.5, fontWeight: 500 }}>
                      {currentCard.back.explanation}
                    </p>
                  </div>

                  {currentCard.back.codeExample && (
                    <div style={{
                      background: '#020617',
                      border: '1px solid rgba(56, 189, 248, 0.5)',
                      borderRadius: '14px',
                      padding: '14px 18px',
                      fontFamily: 'Consolas, Monaco, "Fira Code", "Andale Mono", monospace',
                      fontSize: '1.15rem',
                      fontWeight: 700,
                      color: '#38bdf8',
                      letterSpacing: '0.5px',
                      whiteSpace: 'pre-wrap',
                      lineHeight: 1.5,
                      overflowX: 'auto',
                      WebkitFontSmoothing: 'antialiased',
                      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.6), inset 0 0 12px rgba(56, 189, 248, 0.08)'
                    }}>
                      {currentCard.back.codeExample}
                    </div>
                  )}
                </div>

                {/* Back Footer */}
                <div style={{ textAlign: 'center', fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600, marginTop: '8px' }}>
                  Rate your recall below to move to next card
                </div>
              </div>
            </div>
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            style={{
              flexShrink: 0,
              zIndex: 20,
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              background: '#0f172a',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              color: '#f8fafc',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.6)',
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#a855f7';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.boxShadow = '0 0 25px rgba(168, 85, 247, 0.45)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.18)';
              e.currentTarget.style.color = '#f8fafc';
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.6)';
            }}
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Rating Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginTop: '10px' }}>
          
          <button
            onClick={() => handleRating('again')}
            style={{
              padding: '14px',
              borderRadius: '14px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#f87171',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.25)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>🔄 Again</span>
            <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>&lt; 1 min</span>
          </button>

          <button
            onClick={() => handleRating('hard')}
            style={{
              padding: '14px',
              borderRadius: '14px',
              background: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              color: '#fbbf24',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(245, 158, 11, 0.25)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(245, 158, 11, 0.1)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>🤕 Hard</span>
            <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>&lt; 10 min</span>
          </button>

          <button
            onClick={() => handleRating('good')}
            style={{
              padding: '14px',
              borderRadius: '14px',
              background: 'rgba(59, 130, 246, 0.1)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              color: '#60a5fa',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(59, 130, 246, 0.25)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>😄 Good</span>
            <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>&lt; 1 day</span>
          </button>

          <button
            onClick={() => handleRating('easy')}
            style={{
              padding: '14px',
              borderRadius: '14px',
              background: 'rgba(34, 197, 94, 0.1)',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              color: '#4ade80',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(34, 197, 94, 0.25)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(34, 197, 94, 0.1)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>🤩 Easy</span>
            <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>&lt; 3 days</span>
          </button>

        </div>

      </div>

    </div>
  );
};
