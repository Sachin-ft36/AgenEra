const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'public/curriculum/months/month01/week01/day001.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const sqlMission = data.missions.find(m => m.id === 'sql_mission');

if (sqlMission) {
  // Keep task 01 and 02
  const t1 = sqlMission.tasks[0];
  const t2 = sqlMission.tasks[1];

  const t3 = {
    id: "03",
    type: "questions",
    title: "3️⃣ Practice Questions",
    time: "30:00",
    content: "## 🎯 Objective\n\nLearn to retrieve data using basic SQL queries.",
    tasks: [
      {
        name: "Problem 1 — SELECT",
        content: "Table\n\n```sql\nusers\n\n+----+---------+-----+\n| id | name    | age |\n+----+---------+-----+\n| 1  | Sachin  | 22  |\n| 2  | Rahul   | 24  |\n| 3  | Alex    | 20  |\n+----+---------+-----+\n```\n\n### Task\n\nWrite a query to display every record."
      },
      {
        name: "Problem 2 — SELECT Specific Columns",
        content: "Using the same table.\n\nWrite a query that displays only\n\n* name\n* age"
      },
      {
        name: "Problem 3 — WHERE",
        content: "Using\n\n```text\nusers\n```\n\nReturn only users whose\n\n```text\nage = 22\n```"
      },
      {
        name: "Problem 4 — AND",
        content: "Return users\n\n```text\nage > 20\n\nAND\n\nname = 'Sachin'\n```"
      },
      {
        name: "Problem 5 — OR",
        content: "Return users whose name is\n\n```text\nSachin\n\nOR\n\nAlex\n```"
      },
      {
        name: "Problem 6 — Predict Output",
        content: "Query\n\n```sql\nSELECT name\nFROM users;\n```\n\nWrite the output."
      },
      {
        name: "Problem 7 — Fix the Error",
        content: "```sql\nSELECT FROM users;\n```\n\nFind the mistake.\n\nWrite the corrected query."
      },
      {
        name: "🎯 Skills",
        content: "✅ SELECT\n\n✅ FROM\n\n✅ WHERE\n\n✅ AND\n\n✅ OR"
      }
    ]
  };

  const t4 = {
    id: "04",
    type: "questions",
    title: "4️⃣ Mini Challenge",
    time: "20:00",
    content: "## Employee Database\n\nTable\n\n```text\nemployees\n```\n\n| id | name   | department | salary |\n| -- | ------ | ---------- | ------ |\n| 1  | John   | HR         | 40000  |\n| 2  | Alex   | IT         | 70000  |\n| 3  | Emma   | IT         | 80000  |\n| 4  | Sophia | Finance    | 65000  |\n| 5  | David  | HR         | 45000  |",
    tasks: [
      {
        name: "Challenge 1",
        content: "Show every employee."
      },
      {
        name: "Challenge 2",
        content: "Show only\n\n```text\nname\n\nsalary\n```"
      },
      {
        name: "Challenge 3",
        content: "Show employees\n\n```text\ndepartment = 'IT'\n```"
      },
      {
        name: "Challenge 4",
        content: "Show employees\n\n```text\nsalary > 60000\n```"
      },
      {
        name: "Challenge 5",
        content: "Show employees\n\n```text\nDepartment = HR\n\nOR\n\nFinance\n```"
      },
      {
        name: "Reflection",
        content: "Explain\n\n```text\nWhy do databases use SQL instead of manually searching records?\n```"
      }
    ]
  };

  const t5 = {
    id: "05",
    type: "project",
    title: "5️⃣ Code Assignment: Employee Search Console ⭐",
    time: "45:00",
    content: "## Employee Search Console ⭐\n\nCreate a SQL script that performs the following.\n\n---\n\n### Create Table\n\n```sql\nemployees\n```\n\n---\n\n### Insert\n\nMinimum\n\n```text\n5 Employees\n```\n\n---\n\n### Perform Queries\n\nDisplay\n\n```text\nAll Employees\n```\n\n---\n\nDisplay\n\n```text\nOnly Name\n```\n\n---\n\nDisplay\n\n```text\nSalary > 50000\n```\n\n---\n\nDisplay\n\n```text\nDepartment = IT\n```\n\n---\n\nDisplay\n\n```text\nDepartment = HR\n\nAND\n\nSalary > 40000\n```\n\n---\n\n### Bonus\n\nSort salary highest first.\n\n---\n\n### Bonus+\n\nFind employees\n\n```text\nsalary BETWEEN\n\n50000\n\nAND\n\n80000\n```"
  };

  const t6 = {
    id: "06",
    type: "ai_review",
    title: "6️⃣ AI Review & Hints",
    time: "10:00",
    content: "Student pastes SQL query.\n\nAvailable\n\n```text\n💡 Give Hint\n\n🔍 Explain Error\n\n⚡ Optimize Query\n\n🧠 Explain SQL\n\n🎯 Best Practice\n```\n\n---\n\nExample\n\nStudent writes\n\n```sql\nSELECT users;\n```\n\nAI\n\n```text\nHint\n\nSELECT requires column names or *\n\nDid you mean\n\nSELECT *\n\nFROM users;\n```"
  };

  const t7 = {
    id: "07",
    type: "quiz",
    title: "7️⃣ Knowledge Check Quiz",
    time: "15:00",
    questions: [
      {
        q: "Which keyword retrieves data from a database?",
        options: ["GET", "SELECT", "PULL", "FETCH"],
        correctOption: 1,
        explanation: "The SELECT statement is used to retrieve data from a database."
      },
      {
        q: "Which clause is used to filter records?",
        options: ["FILTER", "WHERE", "ORDER", "HAVING"],
        correctOption: 1,
        explanation: "The WHERE clause is used to extract only those records that fulfill a specified condition."
      },
      {
        q: "What is the difference between AND and OR?",
        options: [
          "AND checks if any condition is true, OR checks if all are true",
          "AND displays a record if all conditions are true, OR displays if any condition is true",
          "They are exactly the same",
          "AND is for numbers, OR is for text"
        ],
        correctOption: 1,
        explanation: "AND requires all conditions to be met, while OR requires only one condition to be met."
      },
      {
        q: "Which symbol is used to select ALL columns from a table?",
        options: ["$", "&", "*", "#"],
        correctOption: 2,
        explanation: "The asterisk (*) is a wildcard that means 'all columns'."
      },
      {
        q: "Which clause specifies the table you want to query?",
        options: ["TABLE", "INTO", "FROM", "SOURCE"],
        correctOption: 2,
        explanation: "The FROM clause tells SQL which table to pull the data from."
      }
    ]
  };

  const t8 = {
    id: "08",
    type: "flashcard",
    title: "8️⃣ Spaced Repetition (Flashcards)",
    time: "05:00",
    content: "### Card 1\n\n> **Front:** SELECT does what?\n>\n> **Back:** Retrieves data\n\n---\n\n### Card 2\n\n> **Front:** WHERE\n>\n> **Back:** Filters rows\n\n---\n\n### Card 3\n\n> **Front:** *\n>\n> **Back:** All Columns\n\n---\n\n### Card 4\n\n> **Front:** FROM\n>\n> **Back:** Specifies table\n\n---\n\n### Card 5\n\n> **Front:** Difference AND OR\n>\n> **Back:** AND - Both conditions | OR - Any condition"
  };

  const t9 = {
    id: "09",
    type: "ai_summary",
    title: "9️⃣ AI Session Summary",
    time: "02:00",
    content: "## Today's Learning\n\n✅ SQL Basics\n✅ SELECT\n✅ FROM\n✅ WHERE\n✅ AND\n✅ OR\n\n---\n\n### Completed\n\n✔ Video\n✔ Docs\n✔ Practice\n✔ Assignment\n✔ Quiz\n\n---\n\n### XP Earned\n\n+110 XP\n\n### Weak Area\n\nFiltering Conditions\n\n### Tomorrow\n\nORDER BY\nLIMIT\nAliases"
  };

  const t10 = {
    id: "10",
    type: "reward",
    title: "🔟 Mission Complete 🏆",
    time: "01:00",
    content: "## 🎉 SQL Mission Completed\n\n### Mission XP\n\n+220 XP\n\n### Mission Bonus\n\n+30 XP\n\n### Total\n\n**250 XP**\n\n---\n\n### Completed\n\n✔ Video\n✔ Docs\n✔ Practice\n✔ Assignment\n✔ Quiz\n✔ Flashcards\n\n🔥 **SQL Level +1**\n\n---\n\n### Next Mission\n\n🤖 **AI Foundation**\nIntroduction to LLMs"
  };

  sqlMission.tasks = [t1, t2, t3, t4, t5, t6, t7, t8, t9, t10];

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log("SQL Mission updated perfectly with FAANG-style content!");
} else {
  console.log("SQL Mission not found in day001.json!");
}
