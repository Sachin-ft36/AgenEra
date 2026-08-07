const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'public/curriculum/months/month01/week01/day001.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const pythonMission = data.missions.find(m => m.id === 'python_mission');

pythonMission.tasks[1].content = `## Official Resources
- [Python Variables (W3Schools)](https://www.w3schools.com/python/python_variables.asp)
- [Python Data Types (W3Schools)](https://www.w3schools.com/python/python_datatypes.asp)
- [Python String Formatting (W3Schools)](https://www.w3schools.com/python/python_string_formatting.asp)

---

## 📖 Reading 1: Python Introduction
⏱ **10 min**

Python is one of the most popular programming languages globally. Created by Guido van Rossum in 1991, it is heavily used in:
- **Web Development** (Backend)
- **Data Science & AI**
- **System Scripting**

**Why Python?**
- **Readability**: Python's syntax is heavily inspired by the English language, making it extremely readable and beginner-friendly.
- **Productivity**: No semicolons or curly braces required for basic statements. You use indentation to define scope.
- **Interpreted**: You can run your code immediately after writing it, allowing for very rapid prototyping.

---

## 📖 Reading 2: Variables
⏱ **15 min**

A **variable** is simply a container that stores data values. Unlike other languages (like C++ or Java), Python has **Dynamic Typing**, meaning you don't need to declare the variable type beforehand.

\`\`\`python
# Creating variables
name = "Sachin"  # This is a string
age = 22         # This is an integer
\`\`\`

**Naming Rules:**
1. Must start with a letter or underscore (\`_\`).
2. Cannot start with a number.
3. Can only contain alpha-numeric characters and underscores (A-z, 0-9, and _).
4. Case-sensitive (\`age\`, \`Age\`, and \`AGE\` are three different variables).

---

## 📖 Reading 3: Data Types
⏱ **10 min**

Variables can store data of different types. The most common built-in types you'll use are:
- \`int\`: Whole numbers (e.g., \`10\`, \`-5\`)
- \`float\`: Decimal numbers (e.g., \`3.14\`, \`199.99\`)
- \`str\`: Text data (Strings), always wrapped in quotes (e.g., \`"Hello"\`, \`'World'\`)
- \`bool\`: Boolean values representing Truth (e.g., \`True\`, \`False\`)

You can check the type of any variable using the \`type()\` function:
\`\`\`python
price = 199.99
print(type(price)) # Output: <class 'float'>
\`\`\`

---

## 📖 Reading 4: F-Strings
⏱ **10 min**

String formatting allows you to dynamically insert variables into strings. In modern Python (3.6+), **f-strings** are the standard and most readable way to do this.

Just prefix your string with an \`f\` or \`F\`, and put variables inside curly braces \`{}\`.

\`\`\`python
name = "Google"
year = 1998

# Without f-string (Clunky)
print("Company: " + name + ", Founded: " + str(year))

# With f-string (Clean & Professional)
print(f"Company: {name}, Founded: {year}")
\`\`\`

---

### ✅ Completion Checklist

\`\`\`text
□ Read all official docs
□ Understood Variables
□ Understood Data Types
□ Understood f-strings
\`\`\``;

pythonMission.tasks[2].content = `## 🎯 Objective: Basic Concepts
Apply your knowledge of variables, data types, user input, and string formatting to solve these problems.`;

pythonMission.tasks[2].tasks = [
  {
    name: "Problem 1 — Variable Assignment",
    content: `**Analyze this code:**
\`\`\`python
name = "Sachin"
print(name)
\`\`\`

**Your Tasks:**
- Predict the exact output.
- Explain why the quotes around \`"Sachin"\` are necessary, but not around \`name\` in the print statement.`
  },
  {
    name: "Problem 2 — Data Types (Int)",
    content: `**Analyze this code:**
\`\`\`python
age = 22
print(type(age))
\`\`\`

**Your Tasks:**
- Predict the exact output.
- What happens if you change \`22\` to \`"22"\`?`
  },
  {
    name: "Problem 3 — Data Types (Float)",
    content: `**Analyze this code:**
\`\`\`python
price = 199.99
print(type(price))
\`\`\`

**Your Tasks:**
- Predict the exact output.
- Why do we have a separate data type for decimals instead of using \`int\` for everything?`
  },
  {
    name: "Problem 4 — String Formatting",
    content: `**Analyze this code:**
\`\`\`python
name = "Sachin"
age = 22
print(f"My name is {name} and I am {age} years old.")
\`\`\`

**Your Tasks:**
- Predict the exact output.
- What would happen if you forgot the \`f\` before the string?`
  },
  {
    name: "Problem 5 — User Input",
    content: `**Analyze this code:**
\`\`\`python
name = input("Enter your name: ")
print(f"Hello, {name}!")
\`\`\`

**Your Tasks:**
- What will be printed if the user types \`Alex\` and presses Enter?
- What data type does the \`input()\` function return by default?`
  },
  {
    name: "Problem 6 — Debugging",
    content: `**Find the Error:**
\`\`\`python
age = input("Enter age: ")
print(age + 5)
\`\`\`

**Your Tasks:**
- Why does this code fail when it runs?
- How would you fix it using type conversion (casting)?`
  }
];

pythonMission.tasks[3].content = `## 🚀 Scenario: Variable Detective
Test your analytical skills by predicting the state of memory and variable outputs before executing the code.`;

pythonMission.tasks[3].tasks = [
  {
    name: "Challenge 1 — Memory Reference",
    content: `**Analyze this code:**
\`\`\`python
x = 10
y = x
x = 20

print(y)
\`\`\`

**Your Task:**
- Predict the output.
- Does changing \`x\` to \`20\` also change \`y\`? Explain why or why not.`
  },
  {
    name: "Challenge 2 — String Concatenation",
    content: `**Analyze this code:**
\`\`\`python
first = "Google"
second = "Microsoft"

print(first + second)
\`\`\`

**Your Task:**
- Predict the exact output.
- How would you modify the code to add a space between the two words?`
  },
  {
    name: "Challenge 3 — String Multiplication",
    content: `**Analyze this code:**
\`\`\`python
age = "22"
print(age * 3)
\`\`\`

**Your Task:**
- Predict the exact output.
- Why does it not print \`66\`?`
  },
  {
    name: "Challenge 4 — Type Identification",
    content: `**Analyze this code:**
\`\`\`python
a = 10
b = 15.5
c = "Python"
\`\`\`

**Your Task:**
Without running the code, identify the data type for each variable:
- \`a\` is a ________
- \`b\` is a ________
- \`c\` is a ________`
  },
  {
    name: "💭 Reflection",
    content: `Answer in your own words:

\`\`\`text
Why does Python not require explicit type declarations like C++ or Java?

For example, why don't we need to write:
int age = 20;
\`\`\``
  }
];

pythonMission.tasks[4].content = `## 🧮 Project: CLI Profile Generator ⭐

Build a Command-Line Interface (CLI) profile card generator. This project tests your knowledge of variables, dynamic input, and string formatting.

---

### 📋 Requirements
1. Use \`input()\` to ask the user for their:
   - Name
   - Age
   - Dream Company
   - Career Goal
2. Store these inputs in appropriately named variables.
3. Print a formatted profile card using **f-strings**.

### Example Output
\`\`\`text
============================
       PROFILE CARD
============================
Name          : Sachin
Age           : 22
Dream Company : Google
Goal          : AI Engineer
============================
\`\`\`

---

### 🚀 Bonus Challenges
Add these extra features to your program:
- Prompt the user for the **Current Year** and **Learning Day**.
- Cast the age to an integer and calculate their birth year, then display it.

---

### 🏆 Bonus+ Challenge
Make an ASCII Border Card instead of simple lines!

\`\`\`text
+--------------------------+
| Name : Sachin            |
| Age  : 22                |
+--------------------------+
\`\`\`

---

## 🎯 Submission Checklist
- [ ] Used \`input()\` for all fields
- [ ] Stored values in variables
- [ ] Used \`f-strings\` for printing
- [ ] Program runs without errors
- [ ] Output formatting looks clean`;

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log("Updated day001.json with detailed content");
