const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'public/curriculum/months/month01/week01/day001.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const dsaMission = data.missions.find(m => m.id === 'dsa_mission');

if (dsaMission) {
  const t3 = {
    id: "03",
    type: "questions",
    title: "3️⃣ Practice Questions",
    time: "30:00",
    content: "## 🎯 Objective\n\nDevelop algorithmic thinking and understand Time Complexity (Big-O) before writing code.",
    tasks: [
      {
        name: "Question 1 — Predict the Time Complexity",
        content: "Determine the Big-O Time Complexity of each snippet.\n\n### Snippet A\n\n```python\nx = 10\nprint(x)\n```\n\nAnswer:\n\n```text\nO(1)\n```\n\n---\n\n### Snippet B\n\n```python\nfor i in range(n):\n    print(i)\n```\n\nWrite the Time Complexity.\n\n---\n\n### Snippet C\n\n```python\nfor i in range(n):\n    for j in range(n):\n        print(i, j)\n```\n\nWrite the Time Complexity.\n\n---\n\n### Snippet D\n\n```python\nnumbers = [4, 8, 2, 9]\n\nprint(numbers[2])\n```\n\nWrite the Time Complexity.\n\n---\n\n### Snippet E\n\n```python\nfor num in numbers:\n    if num == 9:\n        print(\"Found\")\n```\n\nWrite the Time Complexity."
      },
      {
        name: "Question 2 — Which Algorithm is Better?",
        content: "Two programmers wrote different solutions.\n\n### Solution A\n\n```python\nfor i in range(n):\n    print(i)\n```\n\n### Solution B\n\n```python\nfor i in range(n):\n    for j in range(n):\n        print(i, j)\n```\n\n### Task\n\nWhich solution is faster for very large input?\n\nExplain why."
      },
      {
        name: "Question 3 — Array Access",
        content: "Given\n\n```python\nnumbers = [12, 45, 67, 89, 10]\n```\n\nAnswer:\n\n* What is the first element?\n* What is the last element?\n* What is stored at index 3?\n* Is accessing index 3 constant time or linear time?"
      },
      {
        name: "Question 4 — Array Traversal",
        content: "Given\n\n```python\nscores = [45, 80, 66, 91, 72]\n```\n\nWithout writing code,\n\npredict the order in which every element will be visited during traversal."
      },
      {
        name: "Question 5 — Search Analysis",
        content: "Given\n\n```python\nids = [11, 25, 37, 42, 59]\n```\n\nYou need to find **42**.\n\nAnswer:\n\n* How many comparisons are needed in the **best case**?\n* How many comparisons are needed in the **worst case**?\n* Time Complexity?"
      },
      {
        name: "Question 6 — Memory Thinking",
        content: "You have these two arrays.\n\n```python\nA = [1,2,3,4]\n\nB = [5,6,7,8]\n```\n\nAnswer:\n\n* Which uses more memory?\n* What happens if both arrays become 1 million elements long?"
      },
      {
        name: "Question 7 — Real-Life Big-O",
        content: "Choose the correct complexity.\n\n### Situation 1\n\nOpening the first page of a book.\n\n```text\nO( ? )\n```\n\n---\n\n### Situation 2\n\nFinding your friend in an unsorted classroom.\n\n```text\nO( ? )\n```\n\n---\n\n### Situation 3\n\nChecking every student against every other student.\n\n```text\nO( ? )\n```"
      },
      {
        name: "Question 8 — Dry Run",
        content: "Given\n\n```python\nnumbers = [3, 6, 9, 12]\n```\n\nPredict the output.\n\n```python\nfor num in numbers:\n    print(num)\n```"
      },
      {
        name: "Question 9 — Explain in Your Own Words",
        content: "In 2–3 lines explain:\n\n* What is an Array?\n* Why is Big-O important?\n* Why do software companies care about efficient algorithms?"
      },
      {
        name: "🎯 Learning Outcome",
        content: "After completing these practice questions, the learner should be able to:\n\n* ✅ Identify **O(1)**, **O(n)**, and **O(n²)** complexities.\n* ✅ Understand how arrays store data.\n* ✅ Predict algorithm performance before coding.\n* ✅ Analyze simple loops and array operations.\n* ✅ Build the analytical mindset expected in coding interviews."
      }
    ]
  };

  dsaMission.tasks[2] = t3;

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log("DSA Task 3 updated successfully!");
} else {
  console.log("DSA Mission not found in day001.json!");
}
