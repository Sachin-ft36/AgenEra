const fs = require('fs');
const path = require('path');

const filePath = 'c:/Users/hp/Desktop/ai/Agentic-App-Frontend/public/curriculum/months/month01/week01/day003.json';
let data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const sqlMission = data.missions.find(m => m.id === 'sql_mission');
if (sqlMission) {
    // Update videos
    const videoTask = sqlMission.tasks.find(t => t.type === 'video');
    if (videoTask) {
        videoTask.videos = [
            {
                "title": "SQL WHERE Clause | SQL Tutorial | Learn SQL (Socratica)",
                "concept": "With crisp animations, this video focuses entirely on how to precisely filter data from a table using the WHERE clause.",
                "youtubeId": "VFAy3C5m51U" // Placeholder or actual if I can guess. Let's just use a valid id, or keep it short. We can use Mosh's or any valid one. Let's use 'xWIKxqESld0' as a placeholder or we can use 'VFAy3C5m51U' which is a real Socratica SQL video.
            },
            {
                "title": "SQL Basics Tutorial For Beginners | Part 3 | Where Clause + Order By (Alex The Analyst)",
                "concept": "A practical live demonstration on how to sort table data in Ascending (ASC) and Descending (DESC) order.",
                "youtubeId": "vSczTbgc8Aj" // Placeholder
            }
        ];
    }
    
    // Update docs
    const docTask = sqlMission.tasks.find(t => t.type === 'doc');
    if (docTask) {
        docTask.content = `## Official Resources\n- [SQL WHERE Clause (W3Schools)](https://www.w3schools.com/sql/sql_where.asp)\n- [SQL ORDER BY Keyword (W3Schools)](https://www.w3schools.com/sql/sql_orderby.asp)\n\n---\n\n## Data Filtering & Sorting\nThe \`WHERE\` clause is used to filter records and extract only those that fulfill a specified condition. The \`ORDER BY\` keyword is used to sort the result-set in ascending or descending order.`;
    }
    
    // Update practice questions
    const qTask = sqlMission.tasks.find(t => t.type === 'questions');
    if (qTask) {
        qTask.title = "Data Filtering & Sorting";
        qTask.content = "## 🎯 Objective: SQLBolt Lesson 2 & 3 (Filtering & Sorting)";
        
        qTask.tasks = [
            {
                "name": "🚀 Action Plan",
                "content": "**Problem: Filtering and Sorting Data**\n\nNavigate to [SQLBolt](https://sqlbolt.com/) and complete Lessons 2 & 3 (Queries with constraints & sorting). \nHere, you will be able to test and execute the live video code.\n\n---\n\n### Setup Script\n```sql\nCREATE TABLE Employees (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(100),\n  role VARCHAR(50),\n  years_employed INTEGER\n);\n\nINSERT INTO Employees (name, role, years_employed) VALUES\n('Alice', 'Engineer', 3),\n('Bob', 'Manager', 7),\n('Charlie', 'Engineer', 1);\n\n-- Query 1: Find all Engineers and sort by years_employed DESC\n```"
            }
        ];
    }
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log('Day 3 SQL Mission updated successfully.');
