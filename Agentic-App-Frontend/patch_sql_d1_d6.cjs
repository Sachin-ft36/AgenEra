const fs = require('fs');
const path = require('path');

const ids = [
  'nWyyDHhTxYU', 'OfM5lC-7R4Y', 'WzfDLqt-WIg', // Day 1
  'fZQI7nBu32M', 'YufocuHbYZo',               // Day 2
  'PkJKzR_sClM', 'VkabxQgtGsA', 'cd-hSl7_pGQ', // Day 3
  'c7AAkX39_Wo', '9yeOJ0ZMUYw',               // Day 4
  'Jh_pvk48jHA', '8jU8SrAPn9c',               // Day 5
  'fsG1XaZEa78'                               // Day 6
];

const basePath = 'c:/Users/hp/Desktop/ai/Agentic-App-Frontend/public/curriculum/months/month01/week01';

const day1Data = {
    title: "SQL Basics & Setup",
    videos: [
        { title: "SQL Tutorial (Overview) (Socratica)", concept: "Introduction to SQL, choosing a database engine, and installing PostgreSQL on your system.", youtubeId: ids[0] },
        { title: "Relational Databases (Socratica)", concept: "Understanding how relational databases work and table structures.", youtubeId: ids[1] },
        { title: "PostgreSQL Installation (Socratica)", concept: "Step-by-step installation guide for PostgreSQL.", youtubeId: ids[2] }
    ],
    docContent: "## Official Resources\n- [PostgreSQL Installation Guide](https://www.postgresql.org/download/)\n\n---\n\n## First Steps\nSet up your database environment before writing any SQL queries.",
    actionContent: "**Problem: Database Setup**\n\nInstall pgAdmin and PostgreSQL on your local computer and create a blank database.\n\n---\n\n### Tasks\n1. Download and install PostgreSQL from the official website.\n2. Open pgAdmin, connect to your local server, and create a new database named `my_first_db`."
};

const day2Data = {
    title: "Fetching Data (SELECT Queries)",
    videos: [
        { title: "SELECT Queries (Socratica)", concept: "Learn how to fetch data from a table, select specific columns, and filter or sort data.", youtubeId: ids[3] },
        { title: "More SELECT Queries (Socratica)", concept: "Advanced data retrieval techniques.", youtubeId: ids[4] }
    ],
    docContent: "## Official Resources\n- [SQL SELECT Statement (W3Schools)](https://www.w3schools.com/sql/sql_select.asp)",
    actionContent: "**Problem: The SELECT Statement**\n\nNavigate to [SQLBolt](https://sqlbolt.com/) and complete Lessons 1 to 3 to practice basic SELECT queries in an interactive terminal.\n\n---\n\n> 💡 **Action Item:** Make sure you can comfortably use `SELECT`, `WHERE`, and `ORDER BY` to filter exactly what you need."
};

const day3Data = {
    title: "Modifying Data (INSERT, UPDATE, DELETE)",
    videos: [
        { title: "INSERT Statement (Socratica)", concept: "Learn how to add new records into a database.", youtubeId: ids[5] },
        { title: "UPDATE Statement (Socratica)", concept: "Learn how to modify existing records safely.", youtubeId: ids[6] },
        { title: "DELETE Statement (Socratica)", concept: "Learn how to safely remove obsolete data.", youtubeId: ids[7] }
    ],
    docContent: "## Official Resources\n- [SQL INSERT/UPDATE/DELETE (W3Schools)](https://www.w3schools.com/sql/sql_insert.asp)",
    actionContent: "**Problem: Data Manipulation**\n\nCreate a table in your local database, insert details of 5 friends (name and age), update one friend's age, and delete one record.\n\n---\n\n### Setup Script\n```sql\nCREATE TABLE Friends (id SERIAL PRIMARY KEY, name VARCHAR(50), age INT);\n\n-- Add your INSERT, UPDATE, and DELETE queries here\n```"
};

const day4Data = {
    title: "Connecting Tables (JOINs)",
    videos: [
        { title: "Intro to Joins (Socratica)", concept: "Understand the concept of Primary and Foreign keys and how to connect two different tables.", youtubeId: ids[8] },
        { title: "More on Joins (Socratica)", concept: "Deep dive into INNER, LEFT, and RIGHT JOINs to extract relational data.", youtubeId: ids[9] }
    ],
    docContent: "## Official Resources\n- [SQL JOINs (W3Schools)](https://www.w3schools.com/sql/sql_join.asp)",
    actionContent: "**Problem: Relational Data Mapping**\n\nNavigate to [SQLBolt](https://sqlbolt.com/) and complete Lessons 6 & 7 (Multi-table queries with JOINs)."
};

const day5Data = {
    title: "Advanced Basics (Views & Indexes)",
    videos: [
        { title: "SQL Views (Socratica)", concept: "Learn how to save long, complex queries as 'Views' so you don't have to rewrite them.", youtubeId: ids[10] },
        { title: "SQL Indexes (Socratica)", concept: "Learn how to apply 'Indexes' to tables to drastically improve search speed.", youtubeId: ids[11] }
    ],
    docContent: "## Official Resources\n- [PostgreSQL Indexes](https://www.postgresql.org/docs/current/indexes.html)",
    actionContent: "**Problem: Virtual Tables**\n\nWrite a complex `JOIN` query on your local database and save it as a VIEW.\n\n---\n\n### Setup Script\n```sql\nCREATE VIEW my_view AS\n-- Write your SELECT query here\nSELECT * FROM ...;\n```"
};

const day6Data = {
    title: "Wrap-up & SQL Database Design",
    videos: [
        { title: "Wrapping Up SQL (Socratica)", concept: "Final conclusion and best practices for SQL database management.", youtubeId: ids[12] }
    ],
    docContent: "## Official Resources\n- [Database Normalization (PostgreSQL Docs)](https://www.postgresql.org/docs/current/tutorial-start.html)",
    actionContent: "**Problem: E-Commerce Schema Design**\n\nUsing all the commands you've learned so far (`CREATE`, `INSERT`, `SELECT`, `JOIN`, `VIEW`), design a small e-commerce database schema containing `Users`, `Products`, and `Orders` tables.\n\n---\n\n> 💡 **Action Item:** Ensure you establish proper Foreign Key relationships between the Orders table and the Users/Products tables."
};

const updates = [
    { file: 'day001.json', data: day1Data },
    { file: 'day002.json', data: day2Data },
    { file: 'day003.json', data: day3Data },
    { file: 'day004.json', data: day4Data },
    { file: 'day005.json', data: day5Data },
    { file: 'day006.json', data: day6Data }
];

updates.forEach(u => {
    let p = path.join(basePath, u.file);
    if (!fs.existsSync(p)) return;
    
    let json = JSON.parse(fs.readFileSync(p, 'utf8'));
    let m = json.missions.find(m => m.id === 'sql_mission');
    
    if (m) {
        m.subtitle = u.data.title;
        
        let vTask = m.tasks.find(t => t.type === 'video');
        if (vTask) vTask.videos = u.data.videos;
        
        let dTask = m.tasks.find(t => t.type === 'doc');
        if (dTask) dTask.content = u.data.docContent;
        
        let qTask = m.tasks.find(t => t.type === 'questions');
        if (qTask) {
            qTask.tasks = [{
                name: '📝 Problem Challenge',
                content: u.data.actionContent
            }];
        }
        
        fs.writeFileSync(p, JSON.stringify(json, null, 2));
        console.log(`Updated ${u.file}`);
    }
});
