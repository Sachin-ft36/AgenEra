const fs = require('fs');
const path = require('path');

const curriculumDir = path.join(__dirname, 'public', 'curriculum', 'months');

function processFile(filePath) {
  const fileName = path.basename(filePath);
  const match = fileName.match(/day(\d+)\.json/);
  if (!match) return;

  const dayNumber = parseInt(match[1], 10);
  
  // Skip assessment days (multiples of 7)
  if (dayNumber % 7 === 0) {
    return;
  }

  let fileContent = fs.readFileSync(filePath, 'utf8');
  let json;
  try {
    json = JSON.parse(fileContent);
  } catch (e) {
    console.error(`Failed to parse JSON for ${filePath}`);
    return;
  }

  if (!json.missions || !Array.isArray(json.missions)) return;

  let modified = false;

  json.missions.forEach(mission => {
    // Only apply if the mission has tasks and hasn't been formatted already
    if (!mission.tasks || !Array.isArray(mission.tasks)) return;

    // Check if it already has the 10 steps to avoid double processing
    if (mission.tasks.length === 10 && mission.tasks.some(t => t.id === '10' && t.type === 'reward')) {
       return; 
    }

    modified = true;

    // Find existing tasks by their likely type or ID
    let tVideo = mission.tasks.find(t => t.type === 'video') || mission.tasks.find(t => t.id === '01');
    let tDoc = mission.tasks.find(t => t.type === 'doc') || mission.tasks.find(t => t.id === '02');
    let tQuestions = mission.tasks.find(t => t.type === 'questions' && t.id !== '04') || mission.tasks.find(t => t.id === '03');
    let tQuiz = mission.tasks.find(t => t.type === 'quiz') || mission.tasks.find(t => t.id === '04' || t.id === '05');

    // Build the new 10-step sequence
    
    // Step 1: Watch Video
    let s01 = tVideo ? { ...tVideo, id: '01', title: '1️⃣ Watch Video' } : {
      id: '01',
      type: 'video',
      title: '1️⃣ Watch Video',
      time: '30:00',
      videos: [{ title: `${mission.title} Concept Video`, concept: `Learn the core concepts of ${mission.title}.`, youtubeId: '' }]
    };

    // Step 2: Official Documentation
    let s02 = tDoc ? { ...tDoc, id: '02', title: '2️⃣ Official Documentation' } : {
      id: '02',
      type: 'doc',
      title: '2️⃣ Official Documentation',
      time: '20:00',
      provider: 'Docs',
      content: `## Official Resources\nRead the documentation for ${mission.title}.`
    };

    // Step 3: Practice Questions
    let s03 = tQuestions ? { ...tQuestions, id: '03', title: '3️⃣ Practice Questions' } : {
      id: '03',
      type: 'questions',
      title: '3️⃣ Practice Questions',
      time: '45:00',
      content: `## 🎯 Objective: Practice ${mission.title}\nApply the concepts in these practice problems.`,
      tasks: [{ name: 'Problem 1', content: 'Define the solution for...' }]
    };

    // Step 4: Mini Challenge
    let s04 = {
      id: '04',
      type: 'questions',
      title: '4️⃣ Mini Challenge',
      time: '20:00',
      content: `## 🚀 Scenario: ${mission.title}\n\nYou are a Software Engineer tasked with solving a real-world problem using ${mission.title}.\n\nReview the options below and make your engineering decision.`,
      tasks: [
        { name: 'Option A', content: 'Approach A details...' },
        { name: 'Option B', content: 'Approach B details...' },
        { name: '📝 Final Decision', content: 'Which approach is better and why?' }
      ]
    };

    // Step 5: Code Assignment
    let s05 = {
      id: '05',
      type: 'project',
      title: `5️⃣ Code Assignment: ${mission.title} Implementation ⭐`,
      time: '45:00',
      content: `## Objective\nApply everything learned in this mission.\n\n---\n\n### Problem Statement\nBuild a small program demonstrating ${mission.title}.\n\n---\n\n### Requirements\n- ✅ Functionality works\n- ✅ Edge cases handled\n- ✅ Clean code structure\n\n---\n\n## 🎯 Submission Checklist\n- [ ] Program Runs\n- [ ] No Errors\n- [ ] Correct Output\n- [ ] Code Formatted`
    };

    // Step 6: AI Review
    let s06 = {
      id: '06',
      type: 'ai_review',
      title: '6️⃣ AI Review & Hints',
      time: '10:00',
      content: `## 🤖 AI Review (Optional)\nInstead of giving the answer directly, ask your AI mentor for help.\n\nClick on one of the prompts below to get started in the IDE:\n\n> 💡 **Hint**\n> 🤖 **Explain My Mistake**\n> 🔍 **Review My Code**\n> ⚡ **Optimize My Code**\n\n*Note: The AI will only give hints to help you figure it out yourself.*`
    };

    // Step 7: Quiz
    let s07 = tQuiz ? { ...tQuiz, id: '07', title: '7️⃣ Knowledge Check Quiz' } : {
      id: '07',
      type: 'quiz',
      title: '7️⃣ Knowledge Check Quiz',
      time: '15:00',
      questions: [
        {
          q: `What is the primary purpose of ${mission.title}?`,
          options: ["Option A", "Option B", "Option C", "Option D"],
          correctOption: 0,
          explanation: "Option A is the correct core concept."
        }
      ]
    };

    // Step 8: Flashcards
    let s08 = {
      id: '08',
      type: 'flashcard',
      title: '8️⃣ Spaced Repetition (Flashcards)',
      time: '05:00',
      content: `## 🧠 Concept Review\n\n> **Front:** Explain the core concept of ${mission.title}.\n> \n> **Back:** It is the mechanism used to solve this specific class of problems.\n\n---\n\n> **Front:** What is the most common pitfall?\n> \n> **Back:** Forgetting to handle edge cases.`
    };

    // Step 9: AI Summary
    let s09 = {
      id: '09',
      type: 'ai_summary',
      title: '9️⃣ AI Session Summary',
      time: '02:00',
      content: `## 🤖 Your Daily Wrap-up\n\n### Today you learned:\n- ✅ Core concepts of ${mission.title}\n- ✅ Implementation strategies\n- ✅ Best practices\n\n### Recommendation:\nReview the official documentation before tomorrow's lesson.`
    };

    // Step 10: Complete Mission
    let s10 = {
      id: '10',
      type: 'reward',
      title: '🔟 Mission Complete 🏆',
      time: '01:00',
      content: `## 🎉 Congratulations!\n\nYou have successfully finished the ${mission.title} Mission.\n\n### Rewards Earned:\n- **+40 XP**\n- 🔥 **Streak +1**\n- 📊 **Progress Updated**\n\n### Mission Complete ✔\nHead back to the dashboard to claim your XP!`
    };

    mission.tasks = [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10];
  });

  if (modified) {
    fs.writeFileSync(filePath, JSON.stringify(json, null, 2));
    console.log(`Updated ${fileName}`);
  }
}

function processDirectory(directory) {
  if (!fs.existsSync(directory)) return;

  const files = fs.readdirSync(directory);
  for (const file of files) {
    const fullPath = path.join(directory, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (file.endsWith('.json')) {
      processFile(fullPath);
    }
  }
}

// Start processing from the curriculum months directory
processFile(path.join(__dirname, 'public', 'curriculum', 'months', 'month01', 'week01', 'day002.json'));
console.log('Batch processing complete.');
