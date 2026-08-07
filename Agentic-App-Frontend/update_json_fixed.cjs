const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'public/curriculum/months/month01/week01/day001.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const pythonMission = data.missions.find(m => m.id === 'python_mission');

pythonMission.tasks[1] = {
  id: "02",
  type: "doc",
  title: "2️⃣ Official Documentation",
  time: "45:00",
  provider: "Official Docs",
  content: `**Objective**

Strengthen concepts learned in the video using official documentation.

---

## 📖 Reading 1

### Python Introduction

Learn
* What is Python
* Why Python is popular
* Running Python
* Syntax basics

⏱ 10 min

---

## 📖 Reading 2

### Variables

Learn
* Creating variables
* Naming rules
* Dynamic typing
* Memory reference

⏱ 15 min

---

## 📖 Reading 3

### Data Types

Learn
* int
* float
* bool
* str

⏱ 10 min

---

## 📖 Reading 4

### F-Strings

Learn
* String interpolation
* Formatting output
* Readable printing

⏱ 10 min

---

### ✅ Completion Checklist

\`\`\`text
□ Read all docs
□ Understood Variables
□ Understood Data Types
□ Understood f-strings
\`\`\``
};

pythonMission.tasks[2] = {
  id: "03",
  type: "questions",
  title: "3️⃣ Practice Questions",
  time: "30:00",
  content: `## 🎯 Skills
✅ Variables
✅ Data Types
✅ input()
✅ type()
✅ f-string`,
  tasks: [
    {
      name: "Problem 1",
      content: `Predict Output

\`\`\`python
name = "Sachin"

print(name)
\`\`\`

**Task**
* Write output
* Explain why`
    },
    {
      name: "Problem 2",
      content: `\`\`\`python
age = 22

print(type(age))
\`\`\`

**Task**
Predict output.`
    },
    {
      name: "Problem 3",
      content: `\`\`\`python
price = 199.99

print(type(price))
\`\`\``
    },
    {
      name: "Problem 4",
      content: `\`\`\`python
name = "Sachin"

age = 22

print(f"My name is {name}.")
\`\`\`

Predict output.`
    },
    {
      name: "Problem 5",
      content: `\`\`\`python
name = input("Name : ")

print("Hello", name)
\`\`\`

**Task**
What happens when user types
\`\`\`text
Alex
\`\`\``
    },
    {
      name: "Problem 6",
      content: `Find the Error

\`\`\`python
age = input()

print(age + 5)
\`\`\`

Why does this fail?

How will you fix it?`
    }
  ]
};

pythonMission.tasks[3] = {
  id: "04",
  type: "questions",
  title: "4️⃣ Mini Challenge",
  time: "20:00",
  content: `## Variable Detective
Predict every output before running.`,
  tasks: [
    {
      name: "Challenge 1",
      content: `\`\`\`python
x = 10
y = x
x = 20

print(y)
\`\`\``
    },
    {
      name: "Challenge 2",
      content: `\`\`\`python
first = "Google"
second = "Microsoft"

print(first + second)
\`\`\``
    },
    {
      name: "Challenge 3",
      content: `\`\`\`python
age = "22"

print(age * 3)
\`\`\``
    },
    {
      name: "Challenge 4",
      content: `Without running,
Which variables are
* int
* float
* str

\`\`\`python
a = 10
b = 15.5
c = "Python"
\`\`\``
    },
    {
      name: "Reflection",
      content: `Explain
\`\`\`text
Why does Python not require
int age = 20
\`\`\`
like C++?`
    }
  ]
};

pythonMission.tasks[4] = {
  id: "05",
  type: "project",
  title: "5️⃣ Code Assignment: CLI Profile Generator ⭐",
  time: "45:00",
  content: `## CLI Profile Generator ⭐

Build

\`\`\`text
============================
PROFILE CARD
============================
Name : Sachin
Age : 22
Dream Company : Google
Goal : AI Engineer
============================
\`\`\`

---

### Requirements
Use
✅ input()
✅ Variables
✅ f-string
✅ print()

---

### Bonus
Add
- Current Year
- Learning Day
- Favorite Language

---

### Bonus+
Make ASCII Card

\`\`\`text
+--------------------------+
| Name : Sachin            |
| Age : 22                 |
+--------------------------+
\`\`\``
};

pythonMission.tasks[5] = {
  id: "06",
  type: "ai_review",
  title: "6️⃣ AI Review & Hints",
  time: "10:00",
  content: `Student pastes code.

Available buttons
\`\`\`text
💡 Give Hint
🔍 Explain Error
⚡ Improve Code
🧠 Explain Like I'm 10
🎯 Best Practices
\`\`\`

---

AI should NOT give full solution.
Only hints.

Example
\`\`\`text
Hint

Can you use an f-string instead of multiple print statements?
\`\`\``
};

pythonMission.tasks[6] = {
  id: "07",
  type: "quiz",
  title: "7️⃣ Knowledge Check Quiz",
  time: "15:00",
  questions: [
    {
      q: "Which datatype stores decimal numbers?",
      options: ["int", "float", "bool", "string"],
      correctOption: 1,
      explanation: "Float is used to store numbers with decimal points."
    },
    {
      q: "What does input() return?",
      options: ["integer", "float", "boolean", "string"],
      correctOption: 3,
      explanation: "input() always returns a string, regardless of what the user types."
    },
    {
      q: "Which function shows datatype?",
      options: ["datatype()", "print()", "type()", "typeof()"],
      correctOption: 2,
      explanation: "The type() function returns the class/type of the variable passed to it."
    },
    {
      q: "Which string formatting is recommended in modern Python?",
      options: ["f-strings", ".format()", "%s formatting", "concatenation"],
      correctOption: 0,
      explanation: "f-strings (introduced in Python 3.6) are the most readable and efficient way to format strings."
    },
    {
      q: "What is Python's typing system?",
      options: ["Static typing", "Dynamic typing", "Strong typing", "Weak typing"],
      correctOption: 1,
      explanation: "Python is dynamically typed, meaning you don't have to declare the variable type explicitly."
    }
  ]
};

pythonMission.tasks[7] = {
  id: "08",
  type: "flashcard",
  title: "8️⃣ Spaced Repetition (Flashcards)",
  time: "05:00",
  content: `## 🧠 Concept Review

> **Front:** What is a Variable?
> 
> **Back:** A named memory location.

---

> **Front:** Which datatype stores text?
> 
> **Back:** String

---

> **Front:** input() returns?
> 
> **Back:** String

---

> **Front:** Best formatting?
> 
> **Back:** f-string`
};

pythonMission.tasks[8] = {
  id: "09",
  type: "ai_summary",
  title: "9️⃣ AI Session Summary",
  time: "02:00",
  content: `## Today's Learning

✅ Variables
✅ Memory Basics
✅ Strings
✅ User Input
✅ Data Types
✅ f-Strings

---

### Completed

✔ Video
✔ Docs
✔ Practice
✔ Assignment
✔ Quiz

---

### Progress

**XP Earned**: +120 XP

**Weak Area**: Type Conversion

**Tomorrow**: Operators & Expressions`
};

pythonMission.tasks[9] = {
  id: "10",
  type: "reward",
  title: "🔟 Mission Complete 🏆",
  time: "01:00",
  content: `## 🎉 Python Foundation Completed

### Mission XP
**+250 XP**

### Mission Bonus
**+50 XP**

### Total
**300 XP**

---

### Completed
✔ Video
✔ Docs
✔ Practice
✔ Assignment
✔ Quiz
✔ Flashcards

🔥 **Streak +1**

---

### Next Mission
🧠 **DSA Mission**: Big-O Notation`
};

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log("Updated day001.json");
