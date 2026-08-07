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
  content: "**Objective**\\n\\nStrengthen concepts learned in the video using official documentation.\\n\\n---\\n\\n## 📖 Reading 1\\n\\n### Python Introduction\\n\\nLearn\\n* What is Python\\n* Why Python is popular\\n* Running Python\\n* Syntax basics\\n\\n⏱ 10 min\\n\\n---\\n\\n## 📖 Reading 2\\n\\n### Variables\\n\\nLearn\\n* Creating variables\\n* Naming rules\\n* Dynamic typing\\n* Memory reference\\n\\n⏱ 15 min\\n\\n---\\n\\n## 📖 Reading 3\\n\\n### Data Types\\n\\nLearn\\n* int\\n* float\\n* bool\\n* str\\n\\n⏱ 10 min\\n\\n---\\n\\n## 📖 Reading 4\\n\\n### F-Strings\\n\\nLearn\\n* String interpolation\\n* Formatting output\\n* Readable printing\\n\\n⏱ 10 min\\n\\n---\\n\\n### ✅ Completion Checklist\\n\\n```text\\n□ Read all docs\\n□ Understood Variables\\n□ Understood Data Types\\n□ Understood f-strings\\n```"
};

pythonMission.tasks[2] = {
  id: "03",
  type: "questions",
  title: "3️⃣ Practice Questions",
  time: "30:00",
  content: "## 🎯 Skills\\n✅ Variables\\n✅ Data Types\\n✅ input()\\n✅ type()\\n✅ f-string",
  tasks: [
    {
      name: "Problem 1",
      content: "Predict Output\\n\\n```python\\nname = \\\"Sachin\\\"\\n\\nprint(name)\\n```\\n\\n**Task**\\n* Write output\\n* Explain why"
    },
    {
      name: "Problem 2",
      content: "```python\\nage = 22\\n\\nprint(type(age))\\n```\\n\\n**Task**\\nPredict output."
    },
    {
      name: "Problem 3",
      content: "```python\\nprice = 199.99\\n\\nprint(type(price))\\n```"
    },
    {
      name: "Problem 4",
      content: "```python\\nname = \\\"Sachin\\\"\\n\\nage = 22\\n\\nprint(f\\\"My name is {name}.\\\")\\n```\\n\\nPredict output."
    },
    {
      name: "Problem 5",
      content: "```python\\nname = input(\\\"Name : \\\")\\n\\nprint(\\\"Hello\\\", name)\\n```\\n\\n**Task**\\nWhat happens when user types\\n```text\\nAlex\\n```"
    },
    {
      name: "Problem 6",
      content: "Find the Error\\n\\n```python\\nage = input()\\n\\nprint(age + 5)\\n```\\n\\nWhy does this fail?\\n\\nHow will you fix it?"
    }
  ]
};

pythonMission.tasks[3] = {
  id: "04",
  type: "questions",
  title: "4️⃣ Mini Challenge",
  time: "20:00",
  content: "## Variable Detective\\nPredict every output before running.",
  tasks: [
    {
      name: "Challenge 1",
      content: "```python\\nx = 10\\ny = x\\nx = 20\\n\\nprint(y)\\n```"
    },
    {
      name: "Challenge 2",
      content: "```python\\nfirst = \\\"Google\\\"\\nsecond = \\\"Microsoft\\\"\\n\\nprint(first + second)\\n```"
    },
    {
      name: "Challenge 3",
      content: "```python\\nage = \\\"22\\\"\\n\\nprint(age * 3)\\n```"
    },
    {
      name: "Challenge 4",
      content: "Without running,\\nWhich variables are\\n* int\\n* float\\n* str\\n\\n```python\\na = 10\\nb = 15.5\\nc = \\\"Python\\\"\\n```"
    },
    {
      name: "Reflection",
      content: "Explain\\n```text\\nWhy does Python not require\\nint age = 20\\n```\\nlike C++?"
    }
  ]
};

pythonMission.tasks[4] = {
  id: "05",
  type: "project",
  title: "5️⃣ Code Assignment: CLI Profile Generator ⭐",
  time: "45:00",
  content: "## CLI Profile Generator ⭐\\n\\nBuild\\n\\n```text\\n============================\\nPROFILE CARD\\n============================\\nName : Sachin\\nAge : 22\\nDream Company : Google\\nGoal : AI Engineer\\n============================\\n```\\n\\n---\\n\\n### Requirements\\nUse\\n✅ input()\\n✅ Variables\\n✅ f-string\\n✅ print()\\n\\n---\\n\\n### Bonus\\nAdd\\n- Current Year\\n- Learning Day\\n- Favorite Language\\n\\n---\\n\\n### Bonus+\\nMake ASCII Card\\n\\n```text\\n+--------------------------+\\n| Name : Sachin            |\\n| Age : 22                 |\\n+--------------------------+\\n```"
};

pythonMission.tasks[5] = {
  id: "06",
  type: "ai_review",
  title: "6️⃣ AI Review & Hints",
  time: "10:00",
  content: "Student pastes code.\\n\\nAvailable buttons\\n```text\\n💡 Give Hint\\n🔍 Explain Error\\n⚡ Improve Code\\n🧠 Explain Like I'm 10\\n🎯 Best Practices\\n```\\n\\n---\\n\\nAI should NOT give full solution.\\nOnly hints.\\n\\nExample\\n```text\\nHint\\n\\nCan you use an f-string instead of multiple print statements?\\n```"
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
  content: "## 🧠 Concept Review\\n\\n> **Front:** What is a Variable?\\n> \\n> **Back:** A named memory location.\\n\\n---\\n\\n> **Front:** Which datatype stores text?\\n> \\n> **Back:** String\\n\\n---\\n\\n> **Front:** input() returns?\\n> \\n> **Back:** String\\n\\n---\\n\\n> **Front:** Best formatting?\\n> \\n> **Back:** f-string"
};

pythonMission.tasks[8] = {
  id: "09",
  type: "ai_summary",
  title: "9️⃣ AI Session Summary",
  time: "02:00",
  content: "## Today's Learning\\n\\n✅ Variables\\n✅ Memory Basics\\n✅ Strings\\n✅ User Input\\n✅ Data Types\\n✅ f-Strings\\n\\n---\\n\\n### Completed\\n\\n✔ Video\\n✔ Docs\\n✔ Practice\\n✔ Assignment\\n✔ Quiz\\n\\n---\\n\\n### Progress\\n\\n**XP Earned**: +120 XP\\n\\n**Weak Area**: Type Conversion\\n\\n**Tomorrow**: Operators & Expressions"
};

pythonMission.tasks[9] = {
  id: "10",
  type: "reward",
  title: "🔟 Mission Complete 🏆",
  time: "01:00",
  content: "## 🎉 Python Foundation Completed\\n\\n### Mission XP\\n**+250 XP**\\n\\n### Mission Bonus\\n**+50 XP**\\n\\n### Total\\n**300 XP**\\n\\n---\\n\\n### Completed\\n✔ Video\\n✔ Docs\\n✔ Practice\\n✔ Assignment\\n✔ Quiz\\n✔ Flashcards\\n\\n🔥 **Streak +1**\\n\\n---\\n\\n### Next Mission\\n🧠 **DSA Mission**: Big-O Notation"
};

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log("Updated day001.json");
