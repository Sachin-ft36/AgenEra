const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'public/curriculum/months/month01/week01/day001.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const dsaMission = data.missions.find(m => m.id === 'dsa_mission');

if (dsaMission) {
  // Keep task 01, 02, 03, 04 exactly as they are currently
  const t1 = dsaMission.tasks[0];
  const t2 = dsaMission.tasks[1];
  const t3 = dsaMission.tasks[2];
  const t4 = dsaMission.tasks[3];

  const t5 = {
    id: "05",
    type: "project",
    title: "5️⃣ Code Assignment: CLI Complexity Analyzer ⭐",
    time: "45:00",
    content: `## 5️⃣ Code Assignment / Mini Project

**Title:** CLI Complexity Analyzer

### Objective

Apply everything learned in this mission.

---

### Problem Statement

Create a Python program that displays the time complexity of different algorithms.

The user enters a number.

\`\`\`text
1 -> O(1)
2 -> O(n)
3 -> O(n²)
\`\`\`

Example

\`\`\`text
Choose Algorithm

1. Direct Array Access
2. Linear Search
3. Nested Loop

Enter Choice: 2

Result

Algorithm : Linear Search
Complexity: O(n)

Reason:
Every element may need to be checked.
\`\`\`

---

### Requirements

✅ Use variables

✅ Use input()

✅ Use if-elif

✅ Use functions

✅ Print formatted output

---

### Bonus

Add colors (Rich Library later)

OR

Repeat until Exit.

---

## 🎯 Submission Checklist

\`\`\`text
□ Program Runs

□ No Errors

□ Correct Output

□ Used Functions

□ Used Input()

□ Code Formatted

□ Explanation Written
\`\`\``
  };

  const t6 = {
    id: "06",
    type: "ai_review",
    title: "6️⃣ AI Review & Hints",
    time: "10:00",
    content: `## 🤖 AI Review (Optional)

Instead of giving the answer directly.

Student clicks

\`\`\`text
💡 Hint

🤖 Explain My Mistake

🔍 Review My Code

⚡ Optimize My Code
\`\`\`

AI only gives hints.`
  };

  const t7 = {
    id: "07",
    type: "quiz",
    title: "7️⃣ Knowledge Check Quiz",
    time: "15:00",
    questions: [
      {
        q: "What does O(1) represent in Time Complexity?",
        options: ["Constant Time", "Linear Time", "Quadratic Time", "Logarithmic Time"],
        correctOption: 0,
        explanation: "O(1) means the algorithm takes the exact same amount of time regardless of input size."
      },
      {
        q: "Which time complexity is generally considered the fastest?",
        options: ["O(n²)", "O(n)", "O(1)", "O(log n)"],
        correctOption: 2,
        explanation: "O(1) Constant Time is the fastest as it never slows down even if data grows infinitely."
      },
      {
        q: "If you have a nested loop (a loop inside a loop) traversing an array of size N, what is the expected time complexity?",
        options: ["O(1)", "O(n)", "O(n²)", "O(n log n)"],
        correctOption: 2,
        explanation: "A nested loop generally results in O(n²) Quadratic Time, which is slow for large datasets."
      },
      {
        q: "What is the time complexity of directly accessing a value in an array by its index?",
        options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
        correctOption: 1,
        explanation: "Direct array access uses contiguous memory blocks to calculate the memory address instantly, resulting in O(1)."
      },
      {
        q: "Space Complexity refers to:",
        options: [
          "The amount of time a code takes to compile.",
          "The amount of memory (RAM) an algorithm requires.",
          "The hard drive space used by the database.",
          "The distance between CPU and RAM."
        ],
        correctOption: 1,
        explanation: "Space complexity is a measure of how much extra memory (RAM) an algorithm needs as the input size grows."
      }
    ]
  };

  const t8 = {
    id: "08",
    type: "flashcard",
    title: "8️⃣ Spaced Repetition (Flashcards)",
    time: "05:00",
    content: `## 🧠 Flashcards

### Card 1
> **Front:** What is Big O?
> 
> **Back:** Big O measures algorithm efficiency.

---

### Card 2
> **Front:** O(1)
> 
> **Back:** Constant Time

---

### Card 3
> **Front:** O(n)
> 
> **Back:** Linear Time

---

### Card 4
> **Front:** Nested Loops Complexity
> 
> **Back:** O(n²)`
  };

  const t9 = {
    id: "09",
    type: "ai_summary",
    title: "9️⃣ AI Session Summary",
    time: "02:00",
    content: `## 🤖 AI Summary

### Today you learned

✅ Constant Time

✅ Linear Time

✅ Quadratic Time

✅ Memory Access

✅ Array Traversal

### Weak Areas

⚠ Nested Loop Complexity

### Recommendation

Practice 2 more Array questions tomorrow.`
  };

  const t10 = {
    id: "10",
    type: "reward",
    title: "🔟 Mission Complete 🏆",
    time: "01:00",
    content: `## 🏆 Mission Complete

**+40 XP**

🔥 **Streak +1**

🐍 Python Progress +5%

🧠 DSA Progress +4%

📊 Day Progress 22%

**Mission Complete ✔**`
  };

  dsaMission.tasks = [t1, t2, t3, t4, t5, t6, t7, t8, t9, t10];

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log("DSA Mission updated perfectly with FAANG-style content!");
} else {
  console.log("DSA Mission not found in day001.json!");
}
