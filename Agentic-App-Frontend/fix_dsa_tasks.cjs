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
    content: "## 🎯 Objective: Code Snippet Complexity Analysis\nAnalyze the given Python code snippets and determine their time complexity in Big-O notation.",
    tasks: [
      {
        name: "Problem 1 — Constant Time",
        content: "**Analyze this code:**\n```python\ndef get_first_item(items):\n    return items[0]\n```\n\n**Your Tasks:**\n- State the time complexity.\n- Explain why it doesn't change if the list has 1 million items."
      },
      {
        name: "Problem 2 — Linear Time",
        content: "**Analyze this code:**\n```python\ndef print_all_items(items):\n    for item in items:\n        print(item)\n```\n\n**Your Tasks:**\n- State the time complexity.\n- How many operations run if the array size is N?"
      },
      {
        name: "Problem 3 — Quadratic Time",
        content: "**Analyze this code:**\n```python\ndef print_pairs(items):\n    for i in items:\n        for j in items:\n            print(i, j)\n```\n\n**Your Tasks:**\n- State the time complexity.\n- If N = 10, how many total print operations happen?"
      },
      {
        name: "Problem 4 — Multiple Steps",
        content: "**Analyze this code:**\n```python\ndef do_stuff(items):\n    print(items[0])\n    \n    for item in items:\n        print(item)\n```\n\n**Your Tasks:**\n- The complexity is O(1) + O(n). How is this formally written in Big-O notation? Why do we drop the constants?"
      }
    ]
  };

  const t4 = {
    id: "04",
    type: "questions",
    title: "4️⃣ Mini Challenge",
    time: "20:00",
    content: "## 🚀 Scenario: Algorithm Selection\n\nYou are a Software Engineer at Netflix tasked with finding a specific movie in a massive database.\n\nReview the options below and make your engineering decision.",
    tasks: [
      {
        name: "Option A: Linear Search",
        content: "You decide to check every single movie one by one from the start until you find the right one.\n\n**Pros:** Very simple to write.\n**Cons:** Might take a long time."
      },
      {
        name: "Option B: Direct Access",
        content: "You use a unique movie ID to jump exactly to that movie's location in memory (like an Array index).\n\n**Pros:** Instant access.\n**Cons:** Requires knowing the ID."
      },
      {
        name: "📝 Final Decision",
        content: "Which approach has **O(n)** time complexity and which has **O(1)**?\n\nIf the database has 200 million movies, which approach is absolutely required for performance?"
      }
    ]
  };

  dsaMission.tasks[2] = t3;
  dsaMission.tasks[3] = t4;

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log("DSA Practice Questions & Mini Challenge updated successfully!");
} else {
  console.log("DSA Mission not found in day001.json!");
}
