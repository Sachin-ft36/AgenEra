const fs = require('fs');
const path = require('path');

const curriculumDir = path.join(__dirname, 'public/curriculum');

function findJsonFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(findJsonFiles(file));
    } else if (file.endsWith('.json') && path.basename(file).startsWith('day')) {
      results.push(file);
    }
  });
  return results;
}

const files = findJsonFiles(curriculumDir);
console.log(`Found ${files.length} day JSON files.`);

files.forEach(file => {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  let modified = false;

  if (data.missions && Array.isArray(data.missions)) {
    data.missions.forEach(mission => {
      const existingTasks = mission.tasks || [];
      const getTask = (type, index = 0) => {
        const filtered = existingTasks.filter(t => t.type === type);
        return filtered[index];
      };

      const t1 = getTask('video', 0);
      const t2 = getTask('doc', 0);
      const t3 = getTask('questions', 0);
      const t4 = getTask('questions', 1);
      const t5 = getTask('project', 0);
      const t6 = getTask('ai_review', 0);
      const t7 = getTask('quiz', 0);
      const t8 = getTask('flashcard', 0);
      const t9 = getTask('ai_summary', 0);
      const t10 = getTask('reward', 0);

      const missionTitle = mission.title || "Mission";

      const newTasks = [
        {
          id: "01",
          type: "video",
          title: "1️⃣ Watch Video",
          time: "20:00",
          ...t1,
          id: "01", type: "video", title: "1️⃣ Watch Video", time: t1?.time || "20:00"
        },
        {
          id: "02",
          type: "doc",
          title: "2️⃣ Official Documentation",
          time: "20:00",
          provider: t2?.provider || "Official Docs",
          content: t2?.content || `## Official Resources\n- Read the documentation for ${missionTitle}.`,
          ...t2,
          id: "02", type: "doc", title: "2️⃣ Official Documentation", time: t2?.time || "20:00"
        },
        {
          id: "03",
          type: "questions",
          title: "3️⃣ Practice Questions",
          time: "30:00",
          content: t3?.content || `## 🎯 Objective: Practice ${missionTitle}\nApply the concepts in these practice problems.`,
          tasks: t3?.tasks || [
            { name: "Problem 1", content: "Define the solution for..." }
          ],
          ...t3,
          id: "03", type: "questions", title: "3️⃣ Practice Questions", time: t3?.time || "30:00"
        },
        {
          id: "04",
          type: "questions",
          title: "4️⃣ Mini Challenge",
          time: "20:00",
          content: t4?.content || `## 🚀 Scenario: ${missionTitle}\n\nYou are a Software Engineer tasked with solving a real-world problem using ${missionTitle}.\n\nReview the options below and make your engineering decision.`,
          tasks: t4?.tasks || [
            { name: "Option A", content: "Approach A details..." },
            { name: "Option B", content: "Approach B details..." },
            { name: "📝 Final Decision", content: "Which approach is better and why?" }
          ],
          ...t4,
          id: "04", type: "questions", title: "4️⃣ Mini Challenge", time: t4?.time || "20:00"
        },
        {
          id: "05",
          type: "project",
          title: `5️⃣ Code Assignment: ${missionTitle} Implementation ⭐`,
          time: "45:00",
          content: t5?.content || `## Objective\nApply everything learned in this mission.\n\n---\n\n### Problem Statement\nBuild a small program demonstrating ${missionTitle}.\n\n---\n\n### Requirements\n- ✅ Functionality works\n- ✅ Edge cases handled\n- ✅ Clean code structure\n\n---\n\n## 🎯 Submission Checklist\n- [ ] Program Runs\n- [ ] No Errors\n- [ ] Correct Output\n- [ ] Code Formatted`,
          ...t5,
          id: "05", type: "project", title: `5️⃣ Code Assignment: ${missionTitle} Implementation ⭐`, time: t5?.time || "45:00"
        },
        {
          id: "06",
          type: "ai_review",
          title: "6️⃣ AI Review & Hints",
          time: "10:00",
          content: t6?.content || `## 🤖 AI Review (Optional)\nInstead of giving the answer directly, ask your AI mentor for help.\n\nClick on one of the prompts below to get started in the IDE:\n\n> 💡 **Hint**\n> 🤖 **Explain My Mistake**\n> 🔍 **Review My Code**\n> ⚡ **Optimize My Code**\n\n*Note: The AI will only give hints to help you figure it out yourself.*`,
          ...t6,
          id: "06", type: "ai_review", title: "6️⃣ AI Review & Hints", time: t6?.time || "10:00"
        },
        {
          id: "07",
          type: "quiz",
          title: "7️⃣ Knowledge Check Quiz",
          time: "15:00",
          questions: t7?.questions || [
            {
              q: `What is the primary purpose of ${missionTitle}?`,
              options: ["Option A", "Option B", "Option C", "Option D"],
              correctOption: 0,
              explanation: "Option A is the correct core concept."
            }
          ],
          ...t7,
          id: "07", type: "quiz", title: "7️⃣ Knowledge Check Quiz", time: t7?.time || "15:00"
        },
        {
          id: "08",
          type: "flashcard",
          title: "8️⃣ Spaced Repetition (Flashcards)",
          time: "05:00",
          content: t8?.content || `## 🧠 Concept Review\n\n> **Front:** Explain the core concept of ${missionTitle}.\n> \n> **Back:** It is the mechanism used to solve this specific class of problems.\n\n---\n\n> **Front:** What is the most common pitfall?\n> \n> **Back:** Forgetting to handle edge cases.`,
          ...t8,
          id: "08", type: "flashcard", title: "8️⃣ Spaced Repetition (Flashcards)", time: t8?.time || "05:00"
        },
        {
          id: "09",
          type: "ai_summary",
          title: "9️⃣ AI Session Summary",
          time: "02:00",
          content: t9?.content || `## 🤖 Your Daily Wrap-up\n\n### Today you learned:\n- ✅ Core concepts of ${missionTitle}\n- ✅ Implementation strategies\n- ✅ Best practices\n\n### Recommendation:\nReview the official documentation before tomorrow's lesson.`,
          ...t9,
          id: "09", type: "ai_summary", title: "9️⃣ AI Session Summary", time: t9?.time || "02:00"
        },
        {
          id: "10",
          type: "reward",
          title: "🔟 Mission Complete 🏆",
          time: "01:00",
          content: t10?.content || `## 🎉 Congratulations!\n\nYou have successfully finished the ${missionTitle} Mission.\n\n### Rewards Earned:\n- **+40 XP**\n- 🔥 **Streak +1**\n- 📊 **Progress Updated**\n\n### Mission Complete ✔\nHead back to the dashboard to claim your XP!`,
          ...t10,
          id: "10", type: "reward", title: "🔟 Mission Complete 🏆", time: t10?.time || "01:00"
        }
      ];

      // Remove undefined fields if any overrides happened
      const cleanTasks = newTasks.map(t => {
        let clean = {};
        for(let key in t) {
          if (t[key] !== undefined) clean[key] = t[key];
        }
        return clean;
      });

      mission.tasks = cleanTasks;
      modified = true;
    });
  }

  if (modified) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
  }
});

console.log("All files updated successfully.");
