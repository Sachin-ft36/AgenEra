import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Clock, Trophy, Lock, ArrowRight, Package, CheckCircle2, 
  Sparkles, Lightbulb, Globe, ChevronDown, ChevronUp, Star, Award, Code2,
  BookOpen, Target
} from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

interface InputField {
  name: string;
  type: string;
  description: string;
}

interface OutputField {
  name: string;
  type: string;
  description: string;
}

interface BonusChallenge {
  title: string;
  xp: string;
}

interface CodeHint {
  title: string;
  code?: string;
  text: string;
}

interface ProjectSpec {
  title: string;
  subjectName: string;
  badgeLabel: string;
  techStack: string;
  projectType: string;
  badgeBg: string;
  badgeBorder: string;
  badgeColor: string;
  difficulty: string;
  time: string;
  xp: string;
  missionBrief: string;
  scenario: string;
  description: string;
  learningObjectives: string[];
  skillsUnlocked: string[];
  nextProject: string;
  expectedLOC: string;
  expectedFunctions: string;
  inputFormat: InputField[];
  outputFormat: OutputField[];
  dataModelCode: string;
  requirements?: string[];
  dataProps: string[];
  constraints: string[];
  exampleDashboard: string;
  example1: { title: string; input: string; output: string };
  example2: { title: string; input: string; output: string };
  bonusChallenges: BonusChallenge[];
  codeHints: CodeHint[];
  realWorldUsage: string[];
  completionBadges: string[];
}

const DAY_PROJECT_SPECS: Record<string, ProjectSpec> = {
  // Day 001: CLI Calculator MVP (Friend Explains)
  'day001': {
    title: 'Build Your First Calculator App',
    subjectName: 'Python Programming',
    badgeLabel: '🐍 PYTHON 3.11 BEGINNER PROJECT',
    techStack: 'Python 3.11 (Variables • Input • If-Else)',
    projectType: 'Beginner Terminal Application',
    badgeBg: 'rgba(16, 185, 129, 0.18)',
    badgeBorder: 'rgba(16, 185, 129, 0.35)',
    badgeColor: '#34d399',
    difficulty: 'Beginner Friendly',
    time: '30 - 45 Minutes',
    xp: '+300 XP',
    missionBrief: 'Welcome to your very first Python project! Today, you are going to turn your Python code into a real calculator app that can add, subtract, multiply, and divide numbers just like a handheld calculator.',
    scenario: 'Imagine you have two numbers and want to quickly compute results in Python. Instead of writing separate code lines every time, today you will build a friendly terminal tool where you type two numbers, choose an operation (+, -, *, /), and get the instant answer!',
    description: 'Build a friendly command-line calculator that takes user numbers, calculates results (+, -, *, /), and prevents zero-division errors.',
    learningObjectives: [
      'Store data in Variables',
      'Take input using input()',
      'Convert text to numbers with float()',
      'Make decisions using If / Elif / Else',
      'Prevent Division by Zero errors'
    ],
    skillsUnlocked: ['Python Variables', 'Type Conversion', 'If-Else Conditionals', 'Clean Text Formatting'],
    nextProject: 'Day 002 — Smart Student Grade Calculator',
    expectedLOC: '25 - 40 Lines',
    expectedFunctions: 'Beginner Code / Step-by-Step Loop',
    inputFormat: [
      { name: 'Menu Choice', type: 'number', description: '1: Add, 2: Subtract, 3: Multiply, 4: Divide, 5: Exit' },
      { name: 'First Number', type: 'number (float)', description: 'First number entered by user' },
      { name: 'Second Number', type: 'number (float)', description: 'Second number entered by user' }
    ],
    outputFormat: [
      { name: 'Result Line', type: 'text (str)', description: 'Clean result output, e.g. Result: 25.0 + 15.0 = 40.0' },
      { name: 'Error Warning', type: 'text (str)', description: 'Error: Cannot divide by zero! when dividing by 0' }
    ],
    dataModelCode: `num1 = float(input("Enter first number: "))\noperator = input("Choose (+, -, *, /): ")\nnum2 = float(input("Enter second number: "))\nresult = num1 + num2`,
    requirements: [
      'Add two numbers together',
      'Subtract the second number from the first',
      'Multiply two numbers',
      'Divide two numbers',
      'Show an error message if someone tries to divide by zero',
      'Let the user exit cleanly when finished'
    ],
    dataProps: ['num1 (float)', 'num2 (float)', 'operator (str)', 'result (float)'],
    constraints: [
      'Convert inputs to numbers using float().',
      'If dividing by zero, print a helpful warning message instead of letting Python crash.',
      'Format output nicely using f-strings.'
    ],
    exampleDashboard: `==============================\nMINI CLI CALCULATOR\n==============================\n1. Add | 2. Subtract | 3. Multiply | 4. Divide | 5. Exit\n==============================\nResult: 25.0 + 15.0 = 40.0\n==============================`,
    example1: {
      title: 'Example 1: Adding Two Numbers',
      input: '1\n25\n15',
      output: 'Result: 25.0 + 15.0 = 40.0'
    },
    example2: {
      title: 'Example 2: Division by Zero Safety',
      input: '4\n50\n0',
      output: 'Error: Cannot divide by zero!'
    },
    bonusChallenges: [
      { title: 'Add Power (**) Calculation', xp: '+20 XP' },
      { title: 'Show Last Result Memory', xp: '+20 XP' }
    ],
    codeHints: [
      { title: 'Hint 1: Taking Input', text: 'Use float(input()) so Python knows you are entering decimal numbers.', code: 'num1 = float(input("Enter first number: "))' },
      { title: 'Hint 2: Zero Check', text: 'Check if num2 is zero before dividing.', code: 'if num2 == 0:\n    print("Error: Cannot divide by zero!")' },
      { title: 'Hint 3: Nice Formatting', text: 'Use f-strings to combine numbers and text.', code: 'print(f"Result: {num1} + {num2} = {result}")' }
    ],
    realWorldUsage: [
      'Calculator Apps',
      'Shopping Cart Totals',
      'Simple Unit Converters'
    ],
    completionBadges: ['🏅 First Calculator Builder', '🎖 Python Variables Explorer', 'If-Else Learner']
  },

  // Day 002: Smart Student Grade Calculator (CLI) (Friend Explains)
  'day002': {
    title: 'Build Your First Report Card Generator',
    subjectName: 'Python Programming',
    badgeLabel: '🐍 PYTHON 3.11 BEGINNER PROJECT',
    techStack: 'Python 3.11 (Variables • Math • Conditionals)',
    projectType: 'Beginner Terminal Application',
    badgeBg: 'rgba(16, 185, 129, 0.18)',
    badgeBorder: 'rgba(16, 185, 129, 0.35)',
    badgeColor: '#34d399',
    difficulty: 'Beginner Friendly',
    time: '45 Minutes',
    xp: '+300 XP',
    missionBrief: 'Welcome to Day 2! Imagine your school teacher asks you to generate a student report card. Instead of calculating totals and grades by hand on paper, today you will write a short Python program that does all the math automatically and prints a neat report card!',
    scenario: 'Think of your own school or college mark sheet. You enter a student name, roll number, and 5 subject marks. Your program adds up the total score out of 500, finds the percentage, checks if the student passed, and assigns a letter grade (A+, A, B, C, D, or F)!',
    description: 'Input student name, roll number, and 5 subject marks, calculate total marks out of 500, percentage, assign grades, and display an ASCII report card.',
    learningObjectives: [
      'Store Student Name & Marks in Variables',
      'Calculate Total Marks (+)',
      'Find Percentage & Average (/)',
      'Check Grades using If-Elif-Else (>= 90% = A+)',
      'Format a clean ASCII Report Card'
    ],
    skillsUnlocked: ['Grade Logic', 'Percentage Math', 'Report Formatting', 'Threshold Checking'],
    nextProject: 'Day 003 — AI Smart Task Manager',
    expectedLOC: '35 - 60 Lines',
    expectedFunctions: 'Beginner Code / Step-by-Step Logic',
    inputFormat: [
      { name: 'Student Name', type: 'text (str)', description: 'Name of student (e.g. Sachin Singh)' },
      { name: 'Roll Number', type: 'text / number', description: 'Student ID or roll number (e.g. 101)' },
      { name: 'Subject Marks (5 subjects)', type: 'number (float)', description: 'Marks for Python, DSA, SQL, Linux, and AI out of 100' }
    ],
    outputFormat: [
      { name: 'Total Score', type: 'number (float)', description: 'Sum of 5 subject marks out of 500' },
      { name: 'Percentage', type: 'number (float)', description: 'Overall percentage rounded to 2 decimals (.2f)' },
      { name: 'Grade & Result', type: 'text (str)', description: 'Grade: A+, A, B, C, D, F | Status: PASS or FAIL' }
    ],
    dataModelCode: `student_name = "Sachin Singh"\nroll_number = "101"\ntotal_marks = python_marks + dsa_marks + sql_marks + linux_marks + ai_marks\npercentage = (total_marks / 500.0) * 100`,
    requirements: [
      'Take student name and roll number as input',
      'Take marks for 5 subjects (out of 100 each)',
      'Add up total marks out of 500',
      'Calculate percentage and average score',
      'Assign Grade: A+ (>=90%), A (>=80%), B (>=70%), C (>=60%), D (>=50%), F (<50%)',
      'Check PASS status (if percentage >= 50%) or FAIL status',
      'Print a clean formatted Report Card box'
    ],
    dataProps: ['student_name (str)', 'roll_number (str)', 'python (float)', 'dsa (float)', 'sql (float)', 'linux (float)', 'ai (float)', 'total (float)', 'percentage (float)', 'grade (str)'],
    constraints: [
      'Marks should be between 0 and 100.',
      'Total marks calculated out of 500.',
      'Passing percentage is 50.0% or higher.',
      'Format percentage using .2f.'
    ],
    exampleDashboard: `====================================\nSTUDENT REPORT CARD\n====================================\nName: Sachin Singh | Roll: 101\nTotal: 451 / 500 | Percentage: 90.20 %\nGrade: A+ | Status: PASS\n====================================`,
    example1: {
      title: 'Example 1: Student Passing Report',
      input: 'Sachin Singh\n101\n95\n88\n91\n84\n93',
      output: '====================================\nSTUDENT REPORT CARD\n====================================\nName: Sachin Singh | Roll: 101\nTotal: 451 / 500 | Percentage: 90.20 %\nGrade: A+ | Status: PASS\n===================================='
    },
    example2: {
      title: 'Example 2: Student Failing Report',
      input: 'Rahul\n102\n40\n45\n38\n42\n40',
      output: '====================================\nSTUDENT REPORT CARD\n====================================\nName: Rahul | Roll: 102\nTotal: 205 / 500 | Percentage: 41.00 %\nGrade: F | Status: FAIL\n===================================='
    },
    bonusChallenges: [
      { title: 'Check 0-100 Mark Validation', xp: '+20 XP' },
      { title: 'Add Merit Scholarship Flag', xp: '+20 XP' }
    ],
    codeHints: [
      { title: 'Hint 1: Total Sum', text: 'Add up marks for all 5 subjects.', code: 'total = python_marks + dsa_marks + sql_marks + linux_marks + ai_marks' },
      { title: 'Hint 2: Percentage Formula', text: 'Divide total by 500 and multiply by 100.', code: 'percentage = (total / 500.0) * 100' },
      { title: 'Hint 3: Grade Cutoffs', text: 'Use if-elif-else starting from the highest grade (90%).', code: 'if percentage >= 90:\n    grade = "A+"\nelif percentage >= 80:\n    grade = "A"' }
    ],
    realWorldUsage: [
      'School Report Card Systems',
      'Exam Result Websites',
      'Performance Scorecards'
    ],
    completionBadges: ['🏅 Report Card Maker', '🎖 Math & Logic Learner', 'Grade System Builder']
  },

  // Day 003: AI Smart Task Manager (CLI) (Friend Explains - Matching User Prompt!)
  'day003': {
    title: 'AI Smart Task Manager (CLI)',
    subjectName: 'Python Programming',
    badgeLabel: '🐍 PYTHON 3.11 BEGINNER PROJECT',
    techStack: 'Python 3.11 (Lists • Dictionaries • Loops)',
    projectType: 'Beginner Task Application',
    badgeBg: 'rgba(16, 185, 129, 0.18)',
    badgeBorder: 'rgba(16, 185, 129, 0.35)',
    badgeColor: '#34d399',
    difficulty: 'Beginner Friendly',
    time: '1.5 - 2 Hours',
    xp: '+350 XP',
    missionBrief: 'Imagine your study table is filled with yellow sticky notes where you write your daily tasks: "Learn Python", "Practice SQL", "Go to Gym", "Drink Water". Today, you will build your very own Python Task Manager app to organize all your tasks digitally!',
    scenario: 'Did you know? Popular apps like Google Tasks, Notion, Todoist, and Microsoft To Do use the exact same basic idea of storing tasks in lists! Today you will build your beginner version where you can add tasks, view them, search tasks, delete them, and mark them ✔ Done!',
    description: 'Build a friendly task manager using lists and dictionaries to store, view, search, delete, and mark tasks as completed.',
    learningObjectives: [
      'Working with Lists',
      'Creating & Updating Dictionaries',
      'Adding & Removing Items from Collections',
      'Searching Items with Loops',
      'Building Interactive Menus'
    ],
    skillsUnlocked: ['Python Lists', 'Python Dictionaries', 'Looping Collections', 'Menu Loop Logic'],
    nextProject: 'Day 004 — Logic Text Adventure Game',
    expectedLOC: '45 - 80 Lines',
    expectedFunctions: 'Beginner Code / Menu Loop',
    inputFormat: [
      { name: 'Menu Choice', type: 'number (int)', description: 'Select option (1–7)' },
      { name: 'Task Title', type: 'text (str)', description: 'Name of your task (e.g. Learn Python)' },
      { name: 'Category', type: 'text (str)', description: 'Study, Work, Personal, Health etc.' },
      { name: 'Priority', type: 'text (str)', description: 'High, Medium, Low' }
    ],
    outputFormat: [
      { name: 'Tasks Table', type: 'text (str)', description: 'Clean table showing ID, Title, Category, Priority, and Status' },
      { name: 'Summary Line', type: 'text (str)', description: 'Total Tasks, Completed Tasks, Pending Tasks, and Completion Rate %' }
    ],
    dataModelCode: `task = {\n    "title": "Learn Python",\n    "category": "Study",\n    "priority": "High",\n    "completed": False\n}`,
    requirements: [
      'Add a new task (Title, Category, Priority)',
      'View all stored tasks in a clean list',
      'Search for a task by its title',
      'Delete a task when you no longer need it',
      'Mark a task as Completed (True)',
      'Display a summary dashboard showing completed vs pending tasks',
      'Exit the app cleanly'
    ],
    dataProps: ['title (str)', 'category (str)', 'priority (str)', 'completed (bool)'],
    constraints: [
      'Store all tasks inside a simple Python list: tasks = [].',
      'Each task is a simple dictionary.',
      'Task titles search should ignore uppercase/lowercase differences (.lower()).',
      'Keep running until you select Exit.'
    ],
    exampleDashboard: `==============================\nAI SMART TASK MANAGER\n==============================\nTotal Tasks      : 8\nCompleted Tasks  : 5\nPending Tasks    : 3\nCompletion Rate  : 62.50 %\n==============================`,
    example1: {
      title: 'Example 1: Adding a Task',
      input: '1\nLearn Python\nStudy\nHigh',
      output: "Task 'Learn Python' added successfully!"
    },
    example2: {
      title: 'Example 2: Viewing Tasks List',
      input: '2',
      output: 'ID   Title              Category    Priority    Status\n-------------------------------------------------------\n1    Learn Python       Study       High        Pending\n2    SQL Practice       Study       Medium      Completed\n3    Gym                Personal    Low         Pending'
    },
    bonusChallenges: [
      { title: 'Filter Tasks by Category', xp: '+20 XP' },
      { title: 'Show Only Pending Tasks', xp: '+20 XP' },
      { title: 'Sort Tasks by Priority', xp: '+20 XP' }
    ],
    codeHints: [
      { title: 'Hint 1: Creating Your List', text: 'Create an empty list at the top of your code.', code: 'tasks = []' },
      { title: 'Hint 2: Storing a Task', text: 'Store each task as a dictionary with completed set to False.', code: 'task = {\n    "title": title,\n    "category": category,\n    "priority": priority,\n    "completed": False\n}\ntasks.append(task)' },
      { title: 'Hint 3: Numbering Tasks', text: 'Use enumerate() while showing tasks to print 1, 2, 3 Task IDs.', code: 'for idx, t in enumerate(tasks, 1):\n    print(f"{idx}. {t[\'title\']} - Status: {t[\'completed\']}")' },
      { title: 'Hint 4: Marking Done', text: 'Change the completed field to True when done.', code: 't["completed"] = True' }
    ],
    realWorldUsage: [
      'Google Tasks', 'Notion', 'Todoist', 'Microsoft To Do'
    ],
    completionBadges: ['🏅 Task Manager Builder', '🎖 Python Collections Explorer', 'Beginner App Developer']
  },

  // Day 004: Logic Text Adventure Game (Friend Explains)
  'day004': {
    title: 'Build Your First Text Adventure RPG',
    subjectName: 'Python Programming',
    badgeLabel: '🐍 PYTHON 3.11 BEGINNER PROJECT',
    techStack: 'Python 3.11 (Conditionals • Lists • State)',
    projectType: 'Beginner Story Game',
    badgeBg: 'rgba(16, 185, 129, 0.18)',
    badgeBorder: 'rgba(16, 185, 129, 0.35)',
    badgeColor: '#34d399',
    difficulty: 'Beginner Friendly',
    time: '1.5 - 2 Hours',
    xp: '+300 XP',
    missionBrief: 'Welcome to Day 4! Imagine playing a text-based story game where you enter your hero name, pick a warrior class, explore dark caves, collect health potions, and fight monsters. Today you will build this game using Python logic!',
    scenario: 'Story games use simple state variables to track player health points (HP), inventory items, and branching choices. Today you will write the decision tree where player choices determine whether the hero wins or gets Game Over!',
    description: 'Build an interactive text RPG story game with player stats, branching path choices, inventory collection, and HP combat outcomes.',
    learningObjectives: [
      'Nested If-Else Decision Branches',
      'Track Player Health Points (HP)',
      'Add Items to an Inventory List',
      'Parse Case-Insensitive Inputs (.lower())',
      'Game Over & Victory Conditions'
    ],
    skillsUnlocked: ['Story Branching', 'Game State Logic', 'Inventory Management'],
    nextProject: 'Day 005 — CLI Number Analyzer',
    expectedLOC: '40 - 75 Lines',
    expectedFunctions: 'Beginner Code / Game Decisions',
    inputFormat: [
      { name: 'Character Name', type: 'text (str)', description: 'Name of hero (e.g. Alex)' },
      { name: 'Class Choice', type: 'number (int)', description: '1: Warrior, 2: Mage, 3: Rogue' },
      { name: 'Path Choice', type: 'text (str)', description: 'left / right, fight / run' }
    ],
    outputFormat: [
      { name: 'Story Log', type: 'text (str)', description: 'Narrative story feedback and event messages' },
      { name: 'Player Stats', type: 'text (str)', description: 'Current Health Points (HP) and Inventory Items list' }
    ],
    dataModelCode: `player = {\n    "name": "Alex",\n    "class": "Warrior",\n    "hp": 100,\n    "inventory": ["Potion", "Shield"]\n}`,
    requirements: [
      'Set hero name and pick a class (Warrior, Mage, Rogue)',
      'Present choices at key locations (Forest, Cave, Castle)',
      'Collect items and add them to an inventory list',
      'Update HP during traps and battles (+20 HP for Potion, -30 HP for Trap)',
      'Handle Game Over if HP falls to 0 or below'
    ],
    dataProps: ['player_name (str)', 'class_choice (str)', 'hp (int)', 'inventory (list)', 'location (str)'],
    constraints: [
      'Player starting HP is 100.',
      'Choices should be case-insensitive (e.g. "left" or "LEFT").',
      'Player dies immediately if HP falls to 0 or below.'
    ],
    exampleDashboard: `==============================\nTEXT ADVENTURE RPG\n==============================\nHero: Alex (Warrior) | HP: 120 / 100\nInventory: ['Potion', 'Magic Sword']\nLocation: Whispering Cave Entrance\n==============================`,
    example1: {
      title: 'Example 1: Entering Cave & Finding Item',
      input: 'Alex\n1\nleft',
      output: 'Welcome Alex the Warrior! You entered the Whispering Cave and found a Potion (+20 HP)! HP: 120'
    },
    example2: {
      title: 'Example 2: Dragon Fight & Game Over',
      input: 'fight dragon',
      output: 'The Dragon breathes fire for 130 damage! Player HP: 0. GAME OVER!'
    },
    bonusChallenges: [
      { title: 'Add Healing Potion Item', xp: '+20 XP' },
      { title: 'Add Secret Dragon Treasure', xp: '+30 XP' }
    ],
    codeHints: [
      { title: 'Hint 1: Player HP', text: 'Start HP at 100.', code: 'hp = 100' },
      { title: 'Hint 2: Case Insenstive', text: 'Use .lower() so "LEFT" and "left" both work.', code: 'choice = input("Go left or right? ").lower()' },
      { title: 'Hint 3: Inventory List', text: 'Add items to an inventory list using .append().', code: 'inventory.append("Magic Shield")' }
    ],
    realWorldUsage: [
      'Text RPG Games',
      'Chatbot Conversation Trees',
      'Interactive Story Apps'
    ],
    completionBadges: ['🏅 RPG Story Developer', '🎖 Game Logic Explorer', 'Decision Tree Builder']
  },

  // Day 005: CLI Number Analyzer (Friend Explains)
  'day005': {
    title: 'Build Your First Number Analyzer Tool',
    subjectName: 'Python Programming',
    badgeLabel: '🐍 PYTHON 3.11 BEGINNER PROJECT',
    techStack: 'Python 3.11 (Lists • Numbers • Math)',
    projectType: 'Beginner Math Tool',
    badgeBg: 'rgba(16, 185, 129, 0.18)',
    badgeBorder: 'rgba(16, 185, 129, 0.35)',
    badgeColor: '#34d399',
    difficulty: 'Beginner Friendly',
    time: '1.5 Hours',
    xp: '+350 XP',
    missionBrief: 'Welcome to Day 5! Imagine you have a list of test scores or numbers and want to instantly find the highest score, lowest score, average score, and separate even/odd numbers. Today you will build a friendly terminal tool that calculates all of this!',
    scenario: 'Data analysts use Python lists every day to summarize numbers. Instead of calculating math by hand, your Python tool will take space-separated numbers, convert them into a list, and calculate statistics instantly!',
    description: 'Accept space-separated numbers, convert to float list, and provide an interactive analytics menu (Max, Min, Average, Even/Odd filter, Search, Duplicates).',
    learningObjectives: [
      'Split a text string using .split()',
      'Convert text list to numbers',
      'Find Maximum with max() & Minimum with min()',
      'Calculate Average (Sum / Count)',
      'Filter Even and Odd numbers'
    ],
    skillsUnlocked: ['Number Processing', 'List Statistics', 'Data Filtering'],
    nextProject: 'Day 006 — SQL Employee Search Console',
    expectedLOC: '45 - 75 Lines',
    expectedFunctions: 'Beginner Code / Math Helpers',
    inputFormat: [
      { name: 'Number Stream', type: 'text (str)', description: 'Space-separated numbers (e.g. 10 25 18 25 42 7)' },
      { name: 'Option Choice', type: 'number (int)', description: 'Choice between 1 and 10' }
    ],
    outputFormat: [
      { name: 'Analytics Summary', type: 'text (str)', description: 'Max value, Min value, Average (.2f), Even list, Odd list, Duplicates' }
    ],
    dataModelCode: `numbers = [10.0, 25.0, 18.0, 25.0, 42.0, 7.0]\nmax_val = max(numbers)\nmin_val = min(numbers)\navg_val = sum(numbers) / len(numbers)`,
    requirements: [
      'Type space-separated numbers (e.g. 10 25 18 25 42 7)',
      'Display all entered numbers clearly',
      'Find and show the Maximum (highest) number',
      'Find and show the Minimum (lowest) number',
      'Calculate the Average score',
      'Filter and list Even vs Odd numbers'
    ],
    dataProps: ['numbers (list[float])', 'count (int)', 'total_sum (float)', 'max_val (float)', 'min_val (float)', 'avg (float)'],
    constraints: [
      'Use .split() to parse space-separated numbers.',
      'Average formatted to 2 decimal places (.2f).'
    ],
    exampleDashboard: `========= Number Analyzer =========\n1. Enter Numbers | 2. Display All | 3. Max | 4. Min | 5. Average`,
    example1: {
      title: 'Example 1: Finding Max and Min',
      input: '1\n10 25 18 25 42 7\n3\n4',
      output: 'Numbers Stored: [10.0, 25.0, 18.0, 25.0, 42.0, 7.0]\nMaximum: 42.0\nMinimum: 7.0'
    },
    example2: {
      title: 'Example 2: Average Calculation',
      input: '5',
      output: 'Average: 21.17'
    },
    bonusChallenges: [
      { title: 'Sort Numbers Ascending', xp: '+20 XP' },
      { title: 'Find Duplicate Values', xp: '+20 XP' }
    ],
    codeHints: [
      { title: 'Hint 1: Splitting String', text: 'Use .split() to turn a space-separated string into a list of words.', code: 'words = input("Enter numbers: ").split()' },
      { title: 'Hint 2: Float Conversion', text: 'Convert each word into a decimal float number.', code: 'numbers = [float(w) for w in words]' },
      { title: 'Hint 3: Built-in Math', text: 'Use max(), min(), sum(), and len().', code: 'avg = sum(numbers) / len(numbers)' }
    ],
    realWorldUsage: [
      'Data Analytics Tools',
      'Student Class Averages',
      'Financial Summary Utilities'
    ],
    completionBadges: ['🏅 Number Analyst', '🎖 List Statistics Explorer', 'Math Tool Builder']
  },

  // Day 006: SQL Employee Search Console (Friend Explains)
  'day006': {
    title: 'Build Your First SQL Database Table',
    subjectName: 'SQL Database',
    badgeLabel: '🗄️ SQL DATABASE BEGINNER PROJECT',
    techStack: 'SQL (CREATE TABLE • INSERT INTO • SELECT • WHERE)',
    projectType: 'Beginner Database Script',
    badgeBg: 'rgba(59, 130, 246, 0.18)',
    badgeBorder: 'rgba(59, 130, 246, 0.35)',
    badgeColor: '#60a5fa',
    difficulty: 'Beginner Friendly',
    time: '45 Minutes',
    xp: '+300 XP',
    missionBrief: 'Welcome to SQL Database week! Imagine working at a company where you want to store employee details (ID, Name, Department, Salary) in a neat database table. Today you will write your first SQL queries to build a table and search for employees!',
    scenario: 'Database tables store structured records in columns and rows. Today you will learn how to create a table using CREATE TABLE, insert employee records using INSERT INTO, and search high earners using SELECT ... WHERE!',
    description: 'Write SQL queries to create an `employees` table, insert 5 records, and run SELECT queries filtered by salary and department.',
    learningObjectives: [
      'Create a database table with CREATE TABLE',
      'Add records with INSERT INTO',
      'Fetch all records with SELECT * FROM',
      'Filter results using WHERE salary > 50000',
      'Combine rules using AND / OR'
    ],
    skillsUnlocked: ['SQL Tables', 'Inserting Records', 'Filtering Queries', 'Database Searching'],
    nextProject: 'Day 007 — Python OOP Bank Account Manager',
    expectedLOC: '15 - 30 SQL Lines',
    expectedFunctions: 'Beginner SQL Script',
    inputFormat: [
      { name: 'CREATE TABLE Query', type: 'sql', description: 'CREATE TABLE employees (id INT PRIMARY KEY, name VARCHAR, ...)' },
      { name: 'INSERT Query', type: 'sql', description: 'INSERT INTO employees VALUES (...)' },
      { name: 'SELECT Query', type: 'sql', description: 'SELECT * FROM employees WHERE salary > 50000;' }
    ],
    outputFormat: [
      { name: 'Query Table Output', type: 'table', description: 'Formatted result table showing employee id, name, department, salary' }
    ],
    dataModelCode: `CREATE TABLE employees (\n    id INT PRIMARY KEY,\n    name VARCHAR(100),\n    department VARCHAR(50),\n    salary DECIMAL(10, 2)\n);`,
    requirements: [
      'Create an `employees` table with id, name, department, salary',
      'Insert at least 5 employee records',
      'Fetch all employees using SELECT *',
      'Filter employees with salary > 50000',
      'Filter employees in "IT" department'
    ],
    dataProps: ['id (INT PRIMARY KEY)', 'name (VARCHAR)', 'department (VARCHAR)', 'salary (DECIMAL)'],
    constraints: [
      'Follow standard SQL syntax rules.',
      'Target table name must be `employees`.',
      'Column `id` must be PRIMARY KEY.'
    ],
    exampleDashboard: `id | name  | department  | salary\n---------------------------------\n1  | Sarah | Engineering | 75000\n3  | Alex  | Product     | 62000`,
    example1: {
      title: 'Example 1: High Salary Employees Query',
      input: 'SELECT * FROM employees WHERE salary > 50000;',
      output: 'id | name  | department  | salary\n1  | Sarah | Engineering | 75000\n3  | Alex  | Product     | 62000'
    },
    example2: {
      title: 'Example 2: IT Department Query',
      input: 'SELECT name, salary FROM employees WHERE department = "IT";',
      output: 'name  | salary\nSarah | 75000'
    },
    bonusChallenges: [
      { title: 'Sort Employees by Salary (ORDER BY)', xp: '+20 XP' },
      { title: 'Filter Salary BETWEEN 40k AND 70k', xp: '+20 XP' }
    ],
    codeHints: [
      { title: 'Hint 1: Table Creation', text: 'Set id as INT PRIMARY KEY.', code: 'CREATE TABLE employees (\n    id INT PRIMARY KEY,\n    name VARCHAR(50)\n);' },
      { title: 'Hint 2: Text Quotes', text: 'Use single quotes for text values in SQL.', code: "WHERE department = 'IT'" }
    ],
    realWorldUsage: [
      'Company HR Databases',
      'User Account Databases',
      'Store Inventory Records'
    ],
    completionBadges: ['🏅 SQL Table Builder', '🎖 Database Query Explorer', 'Relational Data Learner']
  }
};

export const ProjectBriefView: React.FC = () => {
  const [searchParams] = useSearchParams();
  const subjectId = searchParams.get('subject') || 'python';
  const dayIdParam = searchParams.get('day') || 'day003';

  const { dayData, activeMissionId, setActiveTaskId, projectTests } = useLearningStore();
  const [openHintIndex, setOpenHintIndex] = useState<number | null>(null);

  const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId);
  const task01 = activeMission?.tasks?.find((t: any) => t.id === '01');
  const task02 = activeMission?.tasks?.find((t: any) => t.id === '02');
  const details = task01?.projectDetails || {};

  const activeDayKey = dayIdParam.toLowerCase().replace(/[^a-z0-9]/g, '');
  const titleLower = (details.title || task01?.projectName || activeMission?.subtitle || "").toLowerCase();

  let spec: ProjectSpec;

  if (DAY_PROJECT_SPECS[activeDayKey]) {
    spec = DAY_PROJECT_SPECS[activeDayKey];
  } else if (titleLower.includes('task')) {
    spec = DAY_PROJECT_SPECS['day003'];
  } else if (titleLower.includes('calculator') && !titleLower.includes('grade')) {
    spec = DAY_PROJECT_SPECS['day001'];
  } else if (titleLower.includes('grade') || titleLower.includes('student')) {
    spec = DAY_PROJECT_SPECS['day002'];
  } else if (titleLower.includes('adventure') || titleLower.includes('game')) {
    spec = DAY_PROJECT_SPECS['day004'];
  } else if (titleLower.includes('number') || titleLower.includes('analyzer')) {
    spec = DAY_PROJECT_SPECS['day005'];
  } else if (titleLower.includes('employee') || titleLower.includes('sql')) {
    spec = DAY_PROJECT_SPECS['day006'];
  } else {
    // Dynamic Fallback
    const fallbackTitle = details.title || task01?.projectName || activeMission?.subtitle || "Core Project";
    const isSQL = subjectId === 'sql' || titleLower.includes('sql');
    const isDSA = subjectId === 'dsa' || titleLower.includes('dsa');
    const isLinux = subjectId === 'linux' || titleLower.includes('linux');
    const isAI = subjectId === 'ai';

    spec = {
      title: fallbackTitle,
      subjectName: isSQL ? 'SQL Database' : isDSA ? 'DSA & Algorithms' : isLinux ? 'Linux & Git' : isAI ? 'AI Prompt Engineering' : 'Python Programming',
      badgeLabel: isSQL ? '🗄️ SQL DATABASE PROJECT' : isDSA ? '⚡ DSA & ALGORITHMS PROJECT' : isLinux ? '🐧 LINUX & GIT PROJECT' : isAI ? '🤖 AI PROMPT ENGINEERING' : '🐍 PYTHON 3.11 BEGINNER PROJECT',
      techStack: isSQL ? 'SQL Queries' : isDSA ? 'Python 3.11 (DSA)' : isLinux ? 'Bash & Terminal' : isAI ? 'System Instructions' : 'Python 3.11',
      projectType: 'Beginner Application',
      badgeBg: isSQL ? 'rgba(59, 130, 246, 0.18)' : isDSA ? 'rgba(234, 179, 8, 0.18)' : isLinux ? 'rgba(236, 72, 153, 0.18)' : isAI ? 'rgba(168, 85, 247, 0.18)' : 'rgba(16, 185, 129, 0.18)',
      badgeBorder: isSQL ? 'rgba(59, 130, 246, 0.35)' : isDSA ? 'rgba(234, 179, 8, 0.35)' : isLinux ? 'rgba(236, 72, 153, 0.35)' : isAI ? 'rgba(168, 85, 247, 0.35)' : 'rgba(16, 185, 129, 0.35)',
      badgeColor: isSQL ? '#60a5fa' : isDSA ? '#facc15' : isLinux ? '#f472b6' : isAI ? '#c084fc' : '#34d399',
      difficulty: details.difficulty || 'Beginner Friendly',
      time: details.time || '1 - 2 Hours',
      xp: details.xp || '+350 XP',
      missionBrief: 'Welcome to your project! Today you will build a friendly application step-by-step using Python concepts.',
      scenario: 'You are going to build a simple tool that helps automate everyday tasks!',
      description: details.description || 'Build a beginner-friendly application implementing today\'s core concepts.',
      learningObjectives: ['Store data in Variables', 'Take input using input()', 'Make decisions with If-Else', 'Format text outputs'],
      skillsUnlocked: ['Python Code', 'Logic Building', 'Problem Solving'],
      nextProject: 'Next Curriculum Mission',
      expectedLOC: '30 - 60 Lines',
      expectedFunctions: 'Beginner Step-by-Step Code',
      inputFormat: [{ name: 'User Input', type: 'text / number', description: 'Values entered into your app' }],
      outputFormat: [{ name: 'Formatted Output', type: 'text (str)', description: 'Results printed on screen' }],
      dataModelCode: `item = {\n    "name": "Sample",\n    "done": False\n}`,
      requirements: [
        '✔ Take input from user',
        '✔ Perform calculations or data updates',
        '✔ Make decisions with If-Else',
        '✔ Print clean result output'
      ],
      dataProps: ['data (dict)', 'items (list)', 'status (bool)'],
      constraints: ['Follow functional steps.', 'Ensure code runs smoothly without errors.'],
      exampleDashboard: `==============================\n${fallbackTitle.toUpperCase()}\n==============================\nStatus: Ready!`,
      example1: {
        title: `Example 1: ${fallbackTitle}`,
        input: '1\nSample Data',
        output: 'Operation Completed Successfully!'
      },
      example2: {
        title: `Example 2: Secondary Test`,
        input: '2',
        output: 'Status: OK'
      },
      bonusChallenges: [{ title: 'Add Extra Validation', xp: '+20 XP' }, { title: 'Add Custom Output Styling', xp: '+20 XP' }],
      codeHints: [
        { title: 'Hint 1: Review Concepts', text: 'Check today\'s lesson notes before starting to code.', code: '# Keep your code simple!' }
      ],
      realWorldUsage: ['Beginner Apps', 'Everyday Tools'],
      completionBadges: ['🏅 Project Builder', '🎖 Python Explorer']
    };
  }

  const dynamicTests = (task02?.tests && task02.tests.length > 0) ? task02.tests : (projectTests || []);

  const handleStartCoding = () => {
    setActiveTaskId('02');
  };

  const passedTestsCount = projectTests?.filter(t => t.status === 'Passed')?.length || 0;
  const totalTestsCount = dynamicTests.length || 6;

  return (
    <div style={{
      flex: 1,
      height: '100%',
      background: '#090d16',
      color: '#e2e8f0',
      overflowY: 'auto',
      padding: '18px 24px',
      display: 'flex',
      gap: '18px',
      borderRadius: '12px',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
    }}>
      
      {/* ========================================================================= */}
      {/* 1. LEFT / MAIN COLUMN (Friend Explains Beginner Progression - 70% width)  */}
      {/* ========================================================================= */}
      <div style={{ flex: '1 1 68%', display: 'flex', flexDirection: 'column', gap: '12px', minWidth: 0 }}>
        
        {/* Title & Hero Banner Card */}
        <div style={{
          background: 'linear-gradient(180deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.7) 100%)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '14px',
          padding: '20px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)'
        }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{
                background: spec.badgeBg,
                color: spec.badgeColor,
                border: `1px solid ${spec.badgeBorder}`,
                padding: '4px 12px',
                borderRadius: '6px',
                fontSize: '0.72rem',
                fontWeight: 800,
                letterSpacing: '0.6px',
                textTransform: 'uppercase'
              }}>
                {spec.badgeLabel}
              </span>
            </div>

            <h1 style={{ fontSize: '1.95rem', fontWeight: 800, color: '#ffffff', margin: '0 0 10px 0', letterSpacing: '-0.5px' }}>
              {spec.title}
            </h1>

            {/* Metadata Badges */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34d399', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '4px 12px', borderRadius: '8px', fontSize: '0.76rem', fontWeight: 700 }}>
                ✓ {spec.difficulty}
              </span>
              <span style={{ background: 'rgba(255, 255, 255, 0.05)', color: '#cbd5e1', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '4px 12px', borderRadius: '8px', fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={13} color="#a855f7" /> Est. Time: {spec.time}
              </span>
              <span style={{ background: 'rgba(234, 179, 8, 0.15)', color: '#facc15', border: '1px solid rgba(234, 179, 8, 0.3)', padding: '4px 12px', borderRadius: '8px', fontSize: '0.76rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Trophy size={13} color="#facc15" /> XP: {spec.xp}
              </span>
              <span style={{ background: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8', border: '1px solid rgba(255, 255, 255, 0.08)', padding: '4px 12px', borderRadius: '8px', fontSize: '0.76rem', fontWeight: 600, fontFamily: 'monospace' }}>
                Stack: {spec.techStack}
              </span>
            </div>
          </div>

          {/* Top-Right Start Code Button */}
          <button
            onClick={handleStartCoding}
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
              color: '#ffffff',
              border: '1px solid rgba(52, 211, 153, 0.5)',
              borderRadius: '12px',
              padding: '14px 28px',
              fontSize: '1.05rem',
              fontWeight: 800,
              letterSpacing: '0.3px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)',
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(16, 185, 129, 0.55)';
              e.currentTarget.style.borderColor = '#6ee7b7';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.4)';
              e.currentTarget.style.borderColor = 'rgba(52, 211, 153, 0.5)';
            }}
          >
            <Code2 size={20} color="#ffffff" />
            <span>Start Code</span>
            <ArrowRight size={18} color="#ffffff" />
          </button>
        </div>

        {/* Project Overview Card */}
        <section style={{
          background: 'rgba(15, 23, 42, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderLeft: '4px solid #10b981',
          borderRadius: '12px',
          padding: '16px 20px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ padding: '6px', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex' }}>
              <BookOpen size={16} color="#34d399" />
            </div>
            <span>Project Overview</span>
          </h2>
          <p style={{ color: '#f1f5f9', fontSize: '0.98rem', lineHeight: '1.6', margin: 0, fontWeight: 500, whiteSpace: 'pre-line' }}>
            {spec.missionBrief}
          </p>
        </section>

        {/* Real-World Application Card */}
        <section style={{
          background: 'rgba(15, 23, 42, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderLeft: '4px solid #a855f7',
          borderRadius: '12px',
          padding: '16px 20px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ padding: '6px', borderRadius: '8px', background: 'rgba(168, 85, 247, 0.15)', display: 'flex' }}>
              <Sparkles size={16} color="#c084fc" />
            </div>
            <span>Real-World Context</span>
          </h2>
          <p style={{ color: '#f8fafc', fontSize: '0.98rem', lineHeight: '1.6', margin: 0, fontWeight: 500, whiteSpace: 'pre-line' }}>
            {spec.scenario}
          </p>
        </section>

        {/* Implementation Checklist */}
        <section style={{
          background: 'rgba(15, 23, 42, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '16px 20px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ padding: '6px', borderRadius: '8px', background: 'rgba(56, 189, 248, 0.15)', display: 'flex' }}>
              <Target size={16} color="#38bdf8" />
            </div>
            <span>Implementation Steps</span>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {(spec.requirements || spec.learningObjectives).map((req: string, idx: number) => {
              const cleanText = req.replace(/^[✔\s]+/, '');
              return (
                <div key={idx} style={{ 
                  background: 'rgba(255, 255, 255, 0.02)', 
                  border: '1px solid rgba(255, 255, 255, 0.05)', 
                  borderRadius: '8px', 
                  padding: '10px 14px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px',
                  transition: 'background 0.2s ease'
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: 'rgba(16, 185, 129, 0.18)',
                    border: '1px solid rgba(16, 185, 129, 0.4)',
                    color: '#34d399',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {idx + 1}
                  </div>
                  <span style={{ color: '#f1f5f9', fontSize: '0.94rem', fontWeight: 600 }}>{cleanText}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* 📥 Input Format */}
        <section>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            📥 Input Format
          </h3>
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '8px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <th style={{ padding: '10px 14px' }}>Input Parameter</th>
                  <th style={{ padding: '10px 14px' }}>Type</th>
                  <th style={{ padding: '10px 14px' }}>Description</th>
                </tr>
              </thead>
              <tbody>
                {spec.inputFormat.map((inp, idx) => (
                  <tr key={idx} style={{ borderBottom: idx < spec.inputFormat.length - 1 ? '1px solid rgba(255, 255, 255, 0.04)' : 'none' }}>
                    <td style={{ padding: '10px 14px', color: '#fff', fontWeight: 600 }}>{inp.name}</td>
                    <td style={{ padding: '10px 14px', color: '#38bdf8', fontFamily: 'monospace' }}>{inp.type}</td>
                    <td style={{ padding: '10px 14px', color: '#cbd5e1' }}>{inp.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 📤 Output Format */}
        <section>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            📤 Output Format
          </h3>
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '8px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <th style={{ padding: '10px 14px' }}>Output Field</th>
                  <th style={{ padding: '10px 14px' }}>Type</th>
                  <th style={{ padding: '10px 14px' }}>Description</th>
                </tr>
              </thead>
              <tbody>
                {spec.outputFormat.map((out, idx) => (
                  <tr key={idx} style={{ borderBottom: idx < spec.outputFormat.length - 1 ? '1px solid rgba(255, 255, 255, 0.04)' : 'none' }}>
                    <td style={{ padding: '10px 14px', color: '#fff', fontWeight: 600 }}>{out.name}</td>
                    <td style={{ padding: '10px 14px', color: '#10b981', fontFamily: 'monospace' }}>{out.type}</td>
                    <td style={{ padding: '10px 14px', color: '#cbd5e1' }}>{out.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 🗂 Data Model Structure */}
        <section>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            🗂 How Data Looks in Python
          </h3>
          <p style={{ color: '#cbd5e1', fontSize: '0.86rem', margin: '0 0 8px 0' }}>
            Your code will use this clean structure:
          </p>
          <pre style={{
            margin: 0,
            background: '#05070d',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '8px',
            padding: '14px 18px',
            color: '#7dd3fc',
            fontSize: '0.82rem',
            fontFamily: 'monospace',
            lineHeight: '1.5'
          }}>
            {spec.dataModelCode}
          </pre>
        </section>

        {/* 📌 Constraints */}
        <section>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            📌 Rules to Remember
          </h3>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#94a3b8', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '8px', lineHeight: '1.5' }}>
            {spec.constraints.map((con, idx) => (
              <li key={idx} style={{ color: '#e2e8f0' }}>{con}</li>
            ))}
          </ul>
        </section>

        {/* 📊 What You'll See on Screen */}
        <section>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            📊 What You'll See on Screen
          </h3>
          <pre style={{
            margin: 0,
            background: '#05070d',
            border: '1px solid rgba(168, 85, 247, 0.3)',
            borderRadius: '8px',
            padding: '16px',
            color: '#c084fc',
            fontSize: '0.8rem',
            fontFamily: 'monospace',
            lineHeight: '1.5',
            overflowX: 'auto'
          }}>
            {spec.exampleDashboard}
          </pre>
        </section>

        {/* 🧪 Examples Grid */}
        <section>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            
            {/* Example 1 */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '10px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>
                {spec.example1.title}
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '4px' }}>Input</div>
                <pre style={{ margin: 0, background: '#05070d', padding: '8px 10px', borderRadius: '6px', fontSize: '0.78rem', color: '#cbd5e1', fontFamily: 'monospace', lineHeight: '1.4' }}>
{spec.example1.input}
                </pre>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '4px' }}>Output</div>
                <pre style={{ margin: 0, background: '#05070d', padding: '8px 10px', borderRadius: '6px', fontSize: '0.78rem', color: '#10b981', fontFamily: 'monospace', fontWeight: 600 }}>
{spec.example1.output}
                </pre>
              </div>
            </div>

            {/* Example 2 */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '10px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>
                {spec.example2.title}
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '4px' }}>Input</div>
                <pre style={{ margin: 0, background: '#05070d', padding: '8px 10px', borderRadius: '6px', fontSize: '0.78rem', color: '#cbd5e1', fontFamily: 'monospace', lineHeight: '1.4' }}>
{spec.example2.input}
                </pre>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '4px' }}>Output</div>
                <pre style={{ margin: 0, background: '#05070d', padding: '8px 10px', borderRadius: '6px', fontSize: '0.74rem', color: '#cbd5e1', fontFamily: 'monospace', lineHeight: '1.4' }}>
{spec.example2.output}
                </pre>
              </div>
            </div>

          </div>
        </section>

        {/* ⭐ Bonus Missions (+ XP Rewards) */}
        <section style={{
          background: 'rgba(234, 179, 8, 0.03)',
          border: '1px solid rgba(234, 179, 8, 0.18)',
          borderRadius: '12px',
          padding: '18px 22px'
        }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#facc15', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Star size={18} color="#facc15" /> ⭐ Bonus Missions (+ Extra XP!)
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {spec.bonusChallenges.map((b, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', padding: '10px 14px', borderRadius: '6px' }}>
                <span style={{ color: '#e2e8f0', fontSize: '0.86rem', fontWeight: 600 }}>{b.title}</span>
                <span style={{ background: 'rgba(234, 179, 8, 0.15)', color: '#facc15', border: '1px solid rgba(234, 179, 8, 0.3)', padding: '3px 10px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: 800 }}>
                  {b.xp}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 💡 Beginner Code Hints */}
        <section style={{
          background: 'rgba(59, 130, 246, 0.03)',
          border: '1px solid rgba(59, 130, 246, 0.18)',
          borderRadius: '12px',
          padding: '18px 22px'
        }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#60a5fa', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lightbulb size={18} color="#60a5fa" /> 💡 Friendly Hints (Stuck? Click Here!)
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {spec.codeHints.map((hint, idx) => (
              <div key={idx} style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '8px', overflow: 'hidden' }}>
                <div 
                  onClick={() => setOpenHintIndex(openHintIndex === idx ? null : idx)}
                  style={{ padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', fontSize: '0.86rem', fontWeight: 600, color: '#e2e8f0' }}
                >
                  <span>{hint.title}</span>
                  {openHintIndex === idx ? <ChevronUp size={16} color="#60a5fa" /> : <ChevronDown size={16} color="#94a3b8" />}
                </div>
                {openHintIndex === idx && (
                  <div style={{ padding: '0 14px 12px 14px', fontSize: '0.84rem', color: '#cbd5e1', lineHeight: '1.5', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '10px' }}>
                    <p style={{ margin: '0 0 8px 0' }}>{hint.text}</p>
                    {hint.code && (
                      <pre style={{ margin: 0, background: '#05070d', padding: '8px 10px', borderRadius: '6px', fontSize: '0.78rem', color: '#7dd3fc', fontFamily: 'monospace' }}>
                        {hint.code}
                      </pre>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 🏢 Real-World Apps */}
        <section style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '18px 22px'
        }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#38bdf8', margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Globe size={18} color="#38bdf8" /> 🏢 Popular Apps Using This Concept
          </h3>
          <p style={{ color: '#94a3b8', fontSize: '0.84rem', margin: '0 0 10px 0' }}>
            Apps you use every day use the same idea of storing data in lists & dictionaries:
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {spec.realWorldUsage.map((u, idx) => (
              <span key={idx} style={{ background: 'rgba(56, 189, 248, 0.12)', border: '1px solid rgba(56, 189, 248, 0.25)', color: '#7dd3fc', padding: '4px 12px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 600 }}>
                ✓ {u}
              </span>
            ))}
          </div>
        </section>

      </div>

      {/* ========================================================================= */}
      {/* 2. RIGHT COLUMN (Today's Goal, Test Cases, Skills Unlocked, Rewards & CTA) */}
      {/* ========================================================================= */}
      <div style={{ flex: '1 1 32%', display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '300px', maxWidth: '380px' }}>
        
        {/* Today's Goal Card */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '16px 18px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}>
          <h3 style={{ fontSize: '0.94rem', fontWeight: 800, color: '#ffffff', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ padding: '4px', borderRadius: '6px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex' }}>
              <CheckCircle2 size={15} color="#34d399" />
            </div>
            <span>Today's Goal</span>
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {spec.learningObjectives.map((obj, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  color: '#34d399',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  ✓
                </div>
                <span style={{ color: '#cbd5e1', fontSize: '0.84rem', fontWeight: 500 }}>{obj}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Test Cases Card */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '16px 18px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.94rem', fontWeight: 800, color: '#ffffff' }}>
              <div style={{ padding: '4px', borderRadius: '6px', background: 'rgba(168, 85, 247, 0.15)', display: 'flex' }}>
                <Package size={15} color="#c084fc" />
              </div>
              <span>Test Cases</span>
            </div>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#34d399', background: 'rgba(16, 185, 129, 0.12)', padding: '2px 8px', borderRadius: '6px', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
              {passedTestsCount} / {totalTestsCount} Passed
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {dynamicTests.map((test: any, idx: number) => (
              <div key={idx} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '8px'
              }}>
                <div>
                  <div style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 600 }}>Test Case {idx + 1}</div>
                  <div style={{ fontSize: '0.78rem', color: '#f1f5f9', fontWeight: 600 }}>{test.name || `Validation Step ${idx + 1}`}</div>
                </div>
                <Lock size={14} color="#64748b" />
              </div>
            ))}
          </div>
        </div>

        {/* Concepts You'll Practice Card */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '16px 18px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}>
          <h3 style={{ fontSize: '0.94rem', fontWeight: 800, color: '#ffffff', margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ padding: '4px', borderRadius: '6px', background: 'rgba(168, 85, 247, 0.15)', display: 'flex' }}>
              <Sparkles size={15} color="#c084fc" />
            </div>
            <span>Concepts You'll Practice</span>
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {spec.skillsUnlocked.map((s, idx) => (
              <span key={idx} style={{ background: 'rgba(168, 85, 247, 0.12)', color: '#d8b4fe', border: '1px solid rgba(168, 85, 247, 0.28)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                ✓ {s}
              </span>
            ))}
          </div>
        </div>

        {/* Mission Complete Rewards Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.1), rgba(168, 85, 247, 0.06))',
          border: '1px solid rgba(234, 179, 8, 0.28)',
          borderRadius: '12px',
          padding: '16px 18px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}>
          <h3 style={{ fontSize: '0.94rem', fontWeight: 800, color: '#facc15', margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ padding: '4px', borderRadius: '6px', background: 'rgba(234, 179, 8, 0.15)', display: 'flex' }}>
              <Award size={15} color="#facc15" />
            </div>
            <span>Mission Complete Rewards</span>
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', color: '#e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, color: '#facc15', fontSize: '0.86rem' }}>
              <Star size={14} color="#facc15" fill="#facc15" /> {spec.xp}
            </div>
            {spec.completionBadges.map((badge, idx) => (
              <div key={idx} style={{ color: '#cbd5e1', fontSize: '0.78rem', fontWeight: 500 }}>
                {badge}
              </div>
            ))}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '8px', color: '#94a3b8', fontSize: '0.76rem' }}>
              🔓 Unlocks: <strong style={{ color: '#ffffff' }}>{spec.nextProject}</strong>
            </div>
          </div>
        </div>

        {/* 🚀 Start Coding CTA Button */}
        <button
          onClick={handleStartCoding}
          style={{
            background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.35), rgba(59, 130, 246, 0.35))',
            border: '1px solid rgba(168, 85, 247, 0.6)',
            borderRadius: '10px',
            padding: '16px',
            color: '#fff',
            fontSize: '1rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: 'pointer',
            boxShadow: '0 0 30px rgba(168, 85, 247, 0.4)',
            transition: 'all 0.2s ease',
            marginTop: 'auto'
          }}
        >
          Start Coding <ArrowRight size={18} />
        </button>

      </div>

    </div>
  );
};
