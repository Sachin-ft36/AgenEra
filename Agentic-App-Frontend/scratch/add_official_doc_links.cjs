const fs = require('fs');

const path = 'public/curriculum/months/month01/week01/day005.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));

// Mission 1: Python
const pyDoc = data.missions[0].tasks.find(t => t.id === '02');
if (pyDoc) {
  pyDoc.link = "https://docs.python.org/3/tutorial/controlflow.html#for-statements";
  pyDoc.readTime = "15 min";
  pyDoc.difficulty = "Beginner";
  if (!pyDoc.content.includes("Official Reference")) {
    pyDoc.content = pyDoc.content.replace(
      "# 🐍 Python Foundation — Day 005\n\n## Topic: Loops (for & while)\n\n---",
      "# 🐍 Python Foundation — Day 005\n\n## Topic: Loops (for & while)\n\n> 🔗 **Official Reference:** [Python 3 Official Documentation — Control Flow Tools (for & while) ↗](https://docs.python.org/3/tutorial/controlflow.html#for-statements)\n\n---"
    );
  }
}

// Mission 2: DSA
const dsaDoc = data.missions[1].tasks.find(t => t.id === '02');
if (dsaDoc) {
  dsaDoc.link = "https://leetcode.com/problems/contains-duplicate/";
  dsaDoc.readTime = "12 min";
  dsaDoc.difficulty = "Easy";
  if (!dsaDoc.content.includes("Official Reference")) {
    dsaDoc.content = dsaDoc.content.replace(
      "# 🧠 DSA Mission — Day 005\n\n## Topic: Arrays – Contains Duplicate (LeetCode 217)\n\n---",
      "# 🧠 DSA Mission — Day 005\n\n## Topic: Arrays – Contains Duplicate (LeetCode 217)\n\n> 🔗 **Official Reference:** [LeetCode 217 — Contains Duplicate Problem & Official Editorial ↗](https://leetcode.com/problems/contains-duplicate/)\n\n---"
    );
  }
}

// Mission 3: SQL
const sqlDoc = data.missions[2].tasks.find(t => t.id === '02');
if (sqlDoc) {
  sqlDoc.link = "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-FROM";
  sqlDoc.readTime = "15 min";
  sqlDoc.difficulty = "Intermediate";
  if (!sqlDoc.content.includes("Official Reference")) {
    sqlDoc.content = sqlDoc.content.replace(
      "# 🗄 SQL Mission — Day 005\n\n## Topic: SQL JOIN Examples (INNER JOIN Practice)\n\n---",
      "# 🗄 SQL Mission — Day 005\n\n## Topic: SQL JOIN Examples (INNER JOIN Practice)\n\n> 🔗 **Official Reference:** [PostgreSQL Official Documentation — Table Expressions & INNER JOINs ↗](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-FROM)\n\n---"
    );
  }
}

// Mission 4: Git
const gitDoc = data.missions[3].tasks.find(t => t.id === '02');
if (gitDoc) {
  gitDoc.link = "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging";
  gitDoc.readTime = "10 min";
  gitDoc.difficulty = "Beginner";
  if (!gitDoc.content.includes("Official Reference")) {
    gitDoc.content = gitDoc.content.replace(
      "# 🐧 Linux, Git & AI — Day 005\n\n## Topic: Git Checkout & Branch Switching\n\n---",
      "# 🐧 Linux, Git & AI — Day 005\n\n## Topic: Git Checkout & Branch Switching\n\n> 🔗 **Official Reference:** [Git SCM Official Book — Basic Branching and Merging (git checkout & switch) ↗](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)\n\n---"
    );
  }
}

fs.writeFileSync(path, JSON.stringify(data, null, 2), 'utf8');
console.log('✅ Successfully added official documentation links to all Day 005 missions!');
