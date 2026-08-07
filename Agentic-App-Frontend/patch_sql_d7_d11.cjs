const fs = require('fs');
const path = require('path');

const basePath = 'c:/Users/hp/Desktop/ai/Agentic-App-Frontend/public/curriculum/months/month01';

// We map day file names to their respective week directories.
// day007 is in week01. day008 to day011 are in week02.
const updates = [
    {
        file: 'week01/day007.json',
        data: {
            title: "Subqueries & CTEs (Data Formatting for LLMs)",
            videos: [
                {
                    title: "SQL WITH Clause | How to write SQL Queries using WITH Clause (techTFQ)",
                    concept: "Learn how to use the WITH clause (Common Table Expressions) to break down complex queries into readable and structured steps before feeding data to an LLM.",
                    youtubeId: "QNfnuK-1YYY"
                }
            ],
            docContent: "## Official Resources\n- [PostgreSQL WITH Queries (CTEs)](https://www.postgresql.org/docs/current/queries-with.html)",
            actionContent: "**Problem: Subqueries & CTEs**\n\nWrite a CTE in your local database that filters users from the 'Orders' table who have spent more than $5000, and then run a SELECT query on that CTE.\n\n---\n\n### Setup Script\n```sql\nWITH HighSpenders AS (\n  SELECT user_id, SUM(total_amount) as spent\n  FROM Orders\n  GROUP BY user_id\n  HAVING SUM(total_amount) > 5000\n)\nSELECT * FROM HighSpenders;\n```"
        }
    },
    {
        file: 'week02/day008.json',
        data: {
            title: "Window Functions (ML Data Pipelines)",
            videos: [
                {
                    title: "SQL Window Function | How to write SQL Query using RANK, DENSE RANK (techTFQ)",
                    concept: "Run analytics on data without grouping it using OVER() and PARTITION BY. This is highly useful for creating features used in training AI models.",
                    youtubeId: "Ww71knvhQ-s"
                }
            ],
            docContent: "## Official Resources\n- [PostgreSQL Window Functions](https://www.postgresql.org/docs/current/tutorial-window.html)",
            actionContent: "**Problem: Window Functions**\n\nUsing a 'Sales' table, utilize a Window function and RANK() to extract the top 3 highest spending customers for each city (partition).\n\n---\n\n### Setup Script\n```sql\nSELECT * FROM (\n  SELECT customer_name, city, amount,\n         RANK() OVER (PARTITION BY city ORDER BY amount DESC) as rank\n  FROM Sales\n) ranked_sales\nWHERE rank <= 3;\n```"
        }
    },
    {
        file: 'week02/day009.json',
        data: {
            title: "JSONB Datatypes (Handling Agent Memory)",
            videos: [
                {
                    title: "How to store and query JSON data in Postgres (Supabase)",
                    concept: "Learn how to store unstructured AI agent responses (like chat history or API triggers) in a relational database using the JSONB format for fast querying.",
                    youtubeId: "nxeUiRz4G-M"
                }
            ],
            docContent: "## Official Resources\n- [PostgreSQL JSON Types](https://www.postgresql.org/docs/current/datatype-json.html)",
            actionContent: "**Problem: JSONB Querying**\n\nCreate an `Agent_Logs` table containing a `payload` JSONB column. Use the `->>` operator to extract the value of a specific key (such as 'user_intent') from within the JSON object.\n\n---\n\n### Setup Script\n```sql\nCREATE TABLE Agent_Logs (id SERIAL PRIMARY KEY, payload JSONB);\nINSERT INTO Agent_Logs (payload) VALUES ('{\"user_intent\": \"search\", \"confidence\": 0.98}');\n\nSELECT payload->>'user_intent' AS intent FROM Agent_Logs;\n```"
        }
    },
    {
        file: 'week02/day010.json',
        data: {
            title: "pgvector & Vector Databases (The Heart of RAG)",
            videos: [
                {
                    title: "Supabase Postgres Vector DB Crash Course (aiwithbrandon)",
                    concept: "Convert text into vector embeddings and perform semantic search using the pgvector extension. This is the core functionality behind RAG (Retrieval-Augmented Generation) systems.",
                    youtubeId: "cyPZsbO5i5U"
                }
            ],
            docContent: "## Official Resources\n- [pgvector GitHub Documentation](https://github.com/pgvector/pgvector)",
            actionContent: "**Problem: Vector Embeddings in PostgreSQL**\n\nRun `CREATE EXTENSION vector;` in your terminal or pgAdmin. Follow the documentation to create a table containing a vector datatype column.\n\n---\n\n### Setup Script\n```sql\n-- Ensure you have installed the pgvector extension first\nCREATE EXTENSION IF NOT EXISTS vector;\nCREATE TABLE Document_Embeddings (id SERIAL PRIMARY KEY, content TEXT, embedding vector(1536));\n```"
        }
    },
    {
        file: 'week02/day011.json',
        data: {
            title: "Text-to-SQL & Agentic Function Calling",
            videos: [
                {
                    title: "LangGraph - SQL Agent - Let an LLM interact with your SQL Database",
                    concept: "Train an AI Agent to convert standard English questions into SQL (Text-to-SQL), fetch data from the database, and return a formulated answer to the user.",
                    youtubeId: "yRicPGSGuZE"
                }
            ],
            docContent: "## Official Resources\n- [LangChain SQL Database Agent](https://python.langchain.com/docs/use_cases/sql/)",
            actionContent: "**Problem: Text-to-SQL AI Agents**\n\nUsing Python and LangChain, set up a small SQL Agent and instruct it to query your PostgreSQL database using natural language.\n\n---\n\n> 💡 **Action Item:** Integrate the LangChain SQL Agent with your local database connection string and ask it: 'How many total users are there in the database?'"
        }
    }
];

updates.forEach(u => {
    let p = path.join(basePath, u.file);
    if (!fs.existsSync(p)) {
        console.log(`File not found: ${p}`);
        return;
    }
    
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
    } else {
        // If sql_mission doesn't exist, inject it
        console.log(`sql_mission not found in ${u.file}. Injecting it...`);
        const sqlMissionObj = {
            id: 'sql_mission',
            title: 'SQL Mission',
            subtitle: u.data.title,
            icon: 'database',
            tasks: [
                {
                    id: '01',
                    type: 'video',
                    title: 'Advanced SQL Concepts',
                    time: '45 min',
                    videos: u.data.videos
                },
                {
                    id: '02',
                    type: 'doc',
                    title: 'Official Doc',
                    time: '20:00',
                    provider: 'PostgreSQL / Vendor',
                    content: u.data.docContent
                },
                {
                    id: '03',
                    type: 'questions',
                    title: 'Practice Question',
                    time: '20:00',
                    content: '## 🎯 Objective: Concept Implementation',
                    tasks: [
                        {
                            name: '📝 Problem Challenge',
                            content: u.data.actionContent
                        }
                    ]
                }
            ]
        };
        // Inject at position 2
        json.missions.splice(2, 0, sqlMissionObj);
        fs.writeFileSync(p, JSON.stringify(json, null, 2));
        console.log(`Injected and updated ${u.file}`);
    }
});
