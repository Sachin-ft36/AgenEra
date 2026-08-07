const fs = require('fs');
const path = require('path');
const dir2 = 'c:/Users/hp/Desktop/ai/Agentic-App-Frontend/public/curriculum/months/month01/week02';

const replacements = {
  // --- DAY 6 ---
  'day006.json_python_mission': `**Problem: Valid Anagram (LC 242)**\n\nGiven two strings \`s\` and \`t\`, return \`true\` if \`t\` is an anagram of \`s\`, and \`false\` otherwise.\n\n---\n**Setup Script:**\n\`\`\`python\ndef is_anagram(s: str, t: str) -> bool:\n    if len(s) != len(t): return False\n    \n    # Use a dictionary or array to count character frequencies\n    count = {}\n    for char in s:\n        count[char] = count.get(char, 0) + 1\n    for char in t:\n        if char not in count or count[char] == 0:\n            return False\n        count[char] -= 1\n    return True\n\nprint(is_anagram(\"anagram\", \"nagaram\"))\n\`\`\`\n\n**Constraints:**\n- Solve it in O(N) time without sorting.`,
  
  'day006.json_sql_mission': `**Problem: Outer Joins**\n\nWrite queries using LEFT JOIN and RIGHT JOIN to retrieve records even if they don't have a matching record in the other table.\n\n---\n**Setup Script:**\n\`\`\`sql\nCREATE TABLE Departments (id SERIAL PRIMARY KEY, name VARCHAR(50));\nCREATE TABLE Employees (id SERIAL PRIMARY KEY, name VARCHAR(50), dept_id INTEGER);\n\nINSERT INTO Departments (name) VALUES ('HR'), ('Engineering'), ('Sales');\nINSERT INTO Employees (name, dept_id) VALUES ('Alice', 1), ('Bob', 2), ('Charlie', NULL);\n\n-- Query 1: Find all employees and their department (if any)\n-- Query 2: Find all departments and their employees (if any)\n\`\`\``,
  
  // --- DAY 7 ---
  'day007.json_dsa_mission': `**Problem: Weekly DSA Assessment**\n\nReview your implementations for:\n1. Array Reversal (Two Pointers)\n2. Remove Duplicates (Two Pointers)\n3. Two Sum (Hash Map)\n4. Contains Duplicate (Hash Set)\n5. Valid Anagram (Hash Map)\n\n---\n**Action:** Run a full mental trace or dry-run on paper for each of these algorithms. Ensure you know the Time and Space complexity off the top of your head!`,
  
  'day007.json_sql_mission': `**Problem: SQL Queries Review**\n\nReview your SQL querying syntax.\n\n---\n**Action:** Create a local PostgreSQL database and write queries that combine \`WHERE\`, \`AND\`, \`OR\`, \`LIMIT\`, and \`ORDER BY\`.`,

  // --- DAY 8 ---
  'day008.json_python_mission': `**Problem: Custom Classes**\n\nCreate a \`BankAccount\` class with a balance attribute. Add \`deposit(amount)\` and \`withdraw(amount)\` methods.\n\n---\n**Setup Script:**\n\`\`\`python\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n        \n    def deposit(self, amount):\n        self.balance += amount\n        \n    def withdraw(self, amount):\n        if amount <= self.balance:\n            self.balance -= amount\n        else:\n            print(\"Insufficient funds\")\n\nacc = BankAccount(\"Alice\", 100)\nacc.withdraw(50)\nprint(acc.balance)\n\`\`\`\n\n**Constraints:**\n- Ensure the balance cannot drop below 0.`,
  
  'day008.json_sql_mission': `**Problem: SQL JOINs Review**\n\nWrite queries using INNER JOIN, LEFT JOIN, and RIGHT JOIN.\n\n---\n**Setup Script:**\n\`\`\`sql\n-- Create complex queries mixing multiple tables:\nSELECT Movies.title, BoxOffice.domestic_sales\nFROM Movies\nINNER JOIN BoxOffice ON Movies.id = BoxOffice.movie_id\nORDER BY BoxOffice.domestic_sales DESC;\n\`\`\``,

  // --- DAY 9 ---
  'day009.json_dsa_mission': `**Problem: Two Sum (LC 1)**\n\nGiven an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.\n\n---\n**Setup Script:**\n\`\`\`python\ndef two_sum(nums, target):\n    # Write an O(N) Hash Map solution\n    pass\n\nprint(two_sum([2, 7, 11, 15], 9))\n\`\`\`\n\n**Constraints:**\n- Time Complexity: O(N)\n- Space Complexity: O(N)`,
  
  'day009.json_ai_mission': `**Problem: Prompt Chaining Script**\n\nUse Python and the OpenAI/Groq API to chain two prompts.\n\n---\n**Setup Script:**\n\`\`\`python\nimport os\n# import openai \n\n# Pseudo code for the logic:\n# 1. Ask AI to extract keywords from a text.\n# 2. Ask AI to write a summary based ONLY on those keywords.\n\`\`\`\n\n**Pro Tip:** This technique limits AI hallucinations by grounding the second prompt in the factual output of the first prompt.`,

  // --- DAY 10 ---
  'day010.json_dsa_mission': `**Problem: Group Anagrams (LC 49)**\n\nGiven an array of strings \`strs\`, group the anagrams together. You can return the answer in any order.\n\n---\n**Setup Script:**\n\`\`\`python\nfrom collections import defaultdict\n\ndef group_anagrams(strs):\n    ans = defaultdict(list)\n    for s in strs:\n        # Sort the string to use as a key, or use character counts\n        ans[tuple(sorted(s))].append(s)\n    return list(ans.values())\n\nprint(group_anagrams([\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]))\n\`\`\`\n\n**Constraints:**\n- Try grouping using a tuple of character frequencies for an O(N * K) approach (K is max string length).`
};

function processDir(dirPath) {
    for (const file of fs.readdirSync(dirPath)) {
        if (file.endsWith('.json') && file.startsWith('day')) {
            let data = JSON.parse(fs.readFileSync(path.join(dirPath, file), 'utf8'));
            let modified = false;
            
            if (data.missions) {
                for (const m of data.missions) {
                    const key = file + '_' + m.id;
                    if (replacements[key]) {
                        if (m.tasks) {
                            for (const t of m.tasks) {
                                if (t.type === 'questions' && t.tasks) {
                                    for (const sub of t.tasks) {
                                        sub.content = replacements[key];
                                        modified = true;
                                    }
                                } else if (t.type === 'questions' && !t.tasks) {
                                    t.tasks = [{
                                        name: '📝 Problem Challenge',
                                        content: replacements[key]
                                    }];
                                    modified = true;
                                }
                            }
                        }
                    }
                }
            }
            if (modified) {
                fs.writeFileSync(path.join(dirPath, file), JSON.stringify(data, null, 2));
                console.log('Upgraded ' + file);
            }
        }
    }
}

const dir = 'c:/Users/hp/Desktop/ai/Agentic-App-Frontend/public/curriculum/months/month01/week01';
if (fs.existsSync(dir2)) processDir(dir2);
if (fs.existsSync(dir)) processDir(dir);
