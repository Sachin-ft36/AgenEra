const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'public/curriculum/months/month01/week01/day001.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const linuxMission = data.missions.find(m => m.id === 'linux_mission');

if (linuxMission) {
  const t1 = linuxMission.tasks[0]; // Keep video

  const t2 = {
    id: "02",
    type: "doc",
    title: "2️⃣ Official Documentation",
    time: "25:00",
    provider: "Ubuntu",
    content: `## 📘 Reading 1\n\n### What is Linux?\n\nLearn\n\n* What is Linux?\n* Why developers prefer Linux\n* Linux vs Windows\n* What is a Terminal?\n\n⏱ 5 mins\n\n---\n\n## 📘 Reading 2\n\n### File System Basics\n\nLearn\n\n* Root Directory (/)\n* Home Directory (~)\n* Files\n* Folders\n* Absolute Path\n* Relative Path\n\n⏱ 5 mins\n\n---\n\n## 📘 Reading 3\n\n### Basic Commands\n\nUnderstand\n\n\`\`\`bash\npwd\nls\ncd\nmkdir\ntouch\nclear\n\`\`\`\n\nLearn what every command actually does.\n\n⏱ 10 mins\n\n---\n\n## 📘 Reading 4\n\n### Terminal Best Practices\n\nLearn\n\n* Auto Completion (TAB)\n* Command History\n* Arrow Keys\n* Why Terminal is Faster\n\n⏱ 5 mins\n\n---\n\n### ✅ Completion Checklist\n\n\`\`\`text\n□ Read Linux Introduction\n□ Understood Linux File System\n□ Learned pwd\n□ Learned ls\n□ Learned cd\n□ Learned mkdir\n□ Learned touch\n\`\`\``
  };

  const t3 = {
    id: "03",
    type: "questions",
    title: "3️⃣ Practice Questions",
    time: "20:00",
    content: "## 🎯 Objective\n\nBecome comfortable navigating the Linux terminal.",
    tasks: [
      { name: "Problem 1", content: "Which command prints your current directory?" },
      { name: "Problem 2", content: "Which command lists all files?" },
      { name: "Problem 3", content: "Create a folder named\n\n```text\nCodeDex\n```" },
      { name: "Problem 4", content: "Move inside\n\n```text\nCodeDex\n```" },
      { name: "Problem 5", content: "Create an empty file named\n\n```text\nnotes.txt\n```" },
      { name: "Problem 6", content: "Return back one directory." },
      { name: "Problem 7", content: "Predict Output\n\n```bash\nmkdir Python\n\ncd Python\n\npwd\n```\n\nWhat will the last command display?" },
      { name: "Problem 8", content: "Find the Error\n\n```bash\ncd notes.txt\n```\n\nWhy does this fail?" },
      { name: "🎯 Skills", content: "✅ pwd\n\n✅ ls\n\n✅ cd\n\n✅ mkdir\n\n✅ touch" }
    ]
  };

  const t4 = {
    id: "04",
    type: "questions",
    title: "4️⃣ Mini Challenge",
    time: "20:00",
    content: "## Build Your First Developer Workspace\n\nWithout copying notes,\n\nperform these commands in order.",
    tasks: [
      { name: "Step 1", content: "Create\n\n```text\nAI_Engineer\n```" },
      { name: "Step 2", content: "Go inside it." },
      { name: "Step 3", content: "Create\n\n```text\nProjects\n\nNotes\n\nPython\n```" },
      { name: "Step 4", content: "Move inside\n\n```text\nPython\n```" },
      { name: "Step 5", content: "Create\n\n```text\nday001.py\n```" },
      { name: "Step 6", content: "Go back to\n\n```text\nAI_Engineer\n```" },
      { name: "Step 7", content: "Display the directory structure." },
      { name: "Reflection", content: "Explain\n\n```text\nWhy is using the terminal faster than manually creating folders using File Explorer?\n```" }
    ]
  };

  const t5 = {
    id: "05",
    type: "project",
    title: "5️⃣ Code Assignment: Developer Workspace Builder ⭐",
    time: "45:00",
    content: `## Developer Workspace Builder ⭐\n\nCreate the following project structure entirely using terminal commands.\n\n\`\`\`text\nAI_Engineer/\n│\n├── Python/\n│ ├── day001.py\n│ └── notes.txt\n│\n├── DSA/\n│ └── arrays.txt\n│\n├── SQL/\n│ └── queries.sql\n│\n└── README.md\n\`\`\`\n\n---\n\n### Requirements\n\nUse only\n\n\`\`\`bash\npwd\nls\ncd\nmkdir\ntouch\n\`\`\`\n\n---\n\n### Bonus\n\nNavigate to every folder without using the mouse.\n\n---\n\n### Bonus+\n\nDelete one unnecessary file using\n\n\`\`\`bash\nrm\n\`\`\`\n\nCreate it again.`
  };

  const t6 = {
    id: "06",
    type: "ai_review",
    title: "6️⃣ AI Review & Hints",
    time: "10:00",
    content: `Paste your terminal history.\n\nAvailable Actions\n\n\`\`\`text\n💡 Give Hint\n🔍 Explain Command\n⚡ Better Command\n🧠 Explain Like Beginner\n🎯 Best Practice\n\`\`\`\n\n---\n\nExample\n\nStudent\n\n\`\`\`bash\nmkdir Project\ncd Project\ntouch app.py\n\`\`\`\n\nAI\n\n\`\`\`text\nExcellent!\n\nYou created the folder,\nentered it,\nand created your first Python file.\n\nNext, try using ls to verify everything.\n\`\`\``
  };

  const t7 = {
    id: "07",
    type: "quiz",
    title: "7️⃣ Knowledge Check Quiz",
    time: "10:00",
    questions: [
      {
        q: "Which command shows your current directory?",
        options: ["ls", "pwd", "cd", "echo"],
        correctOption: 1,
        explanation: "pwd stands for Print Working Directory."
      },
      {
        q: "Which command creates a folder?",
        options: ["mkdir", "touch", "create", "new"],
        correctOption: 0,
        explanation: "mkdir stands for Make Directory."
      },
      {
        q: "Which command creates an empty file?",
        options: ["touch", "file", "make", "create"],
        correctOption: 0,
        explanation: "touch is used to create empty files."
      },
      {
        q: "Which command moves into another folder?",
        options: ["mv", "go", "cd", "pwd"],
        correctOption: 2,
        explanation: "cd stands for Change Directory."
      },
      {
        q: "Which command lists directory contents?",
        options: ["list", "show", "dir", "ls"],
        correctOption: 3,
        explanation: "ls stands for List, and it shows the contents of the current directory."
      }
    ]
  };

  const t8 = {
    id: "08",
    type: "flashcard",
    title: "8️⃣ Spaced Repetition (Flashcards)",
    time: "05:00",
    content: `### Card 1\n\n> **Front:** pwd\n>\n> **Back:** Print Working Directory\n\n---\n\n### Card 2\n\n> **Front:** ls\n>\n> **Back:** List Files & Folders\n\n---\n\n### Card 3\n\n> **Front:** mkdir\n>\n> **Back:** Create Folder\n\n---\n\n### Card 4\n\n> **Front:** touch\n>\n> **Back:** Create Empty File\n\n---\n\n### Card 5\n\n> **Front:** cd\n>\n> **Back:** Change Directory`
  };

  const t9 = {
    id: "09",
    type: "ai_summary",
    title: "9️⃣ AI Session Summary",
    time: "02:00",
    content: `## Today's Learning\n\n✅ Linux Introduction\n✅ Linux File System\n✅ pwd\n✅ ls\n✅ cd\n✅ mkdir\n✅ touch\n\n---\n\n### Completed\n\n✔ Video\n✔ Docs\n✔ Practice\n✔ Assignment\n✔ Quiz\n\n---\n\n### XP Earned\n\n+90 XP\n\n### Weak Area\n\nDirectory Navigation\n\n### Tomorrow\n\ncp\nmv\nrm\ncat`
  };

  const t10 = {
    id: "10",
    type: "reward",
    title: "🔟 Mission Complete 🏆",
    time: "01:00",
    content: `## 🎉 Linux & Git Mission Completed\n\n### Mission XP\n\n+180 XP\n\n### Mission Bonus\n\n+20 XP\n\n### Total\n\n**200 XP**\n\n---\n\n### Completed\n\n✔ Video\n✔ Docs\n✔ Practice\n✔ Assignment\n✔ Quiz\n✔ Flashcards\n\n🔥 **Linux Level +1**\n\n---\n\n### Next Mission\n\n🗄️ **SQL Mission**\nDatabase Fundamentals`
  };

  linuxMission.tasks = [t1, t2, t3, t4, t5, t6, t7, t8, t9, t10];

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log("Linux Mission updated successfully!");
} else {
  console.log("Linux Mission not found in day001.json!");
}
