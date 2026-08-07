const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/hp/Desktop/ai/Agentic-App-Frontend/public/curriculum/months/month01/week01';
const dir2 = 'c:/Users/hp/Desktop/ai/Agentic-App-Frontend/public/curriculum/months/month01/week02';

const replacements = {
  // --- DAY 1 ---
  'day001.json_python_mission': `**Problem: Arithmetic Operators**\n\nRead two integers from user input and print three lines:\n1. The sum of the two numbers.\n2. The difference of the two numbers (first - second).\n3. The product of the two numbers.\n\n---\n**Setup Script:**\n\`\`\`python\nif __name__ == '__main__':\n    a = int(input(\"Enter first number: \"))\n    b = int(input(\"Enter second number: \"))\n    \n    # Write your logic here\n    # print(a + b)\n\`\`\`\n\n**Examples:**\n- Input: \`3\`, \`2\`\n- Output: \`5\\n1\\n6\``,
  
  'day001.json_dsa_mission': `**Problem: Terminal Navigation & Basics**\n\nWrite a bash script or execute terminal commands to perform the following operations in sequence:\n1. Create a directory named \`dsa_practice\`.\n2. Navigate into it.\n3. Create an empty file named \`big_o.txt\`.\n4. List the contents of the directory to verify.\n\n---\n**Setup Script:**\n\`\`\`bash\n# Write your commands below\nmkdir ...\ncd ...\ntouch ...\nls\n\`\`\`\n\n**Pro Tip:** Remember that terminal muscle memory is key for fast development!`,
  
  'day001.json_sql_mission': `**Problem: PostgreSQL Installation Check**\n\nWrite a simple query to verify your PostgreSQL database is running and check its version.\n\n---\n**Setup Script:**\n\`\`\`sql\n-- Run this in your psql terminal or pgAdmin\nSELECT version();\n\`\`\`\n\n**Output:** You should see a string like \`PostgreSQL 15.3 on ...\``,

  // --- DAY 2 ---
  'day002.json_python_mission': `**Problem: Basic List Operations**\n\nConsider a list (\`my_list = []\`). You must perform operations based on user commands (\`insert\`, \`print\`, \`remove\`, \`append\`, \`sort\`, \`pop\`, \`reverse\`).\n\n---\n**Setup Script:**\n\`\`\`python\nif __name__ == '__main__':\n    N = int(input())\n    my_list = []\n    for _ in range(N):\n        command = input().split()\n        # Handle command[0] (the operation) and its arguments\n\`\`\`\n\n**Examples:**\n- Input: \`4\\nappend 1\\nappend 2\\ninsert 1 3\\nprint\`\n- Output: \`[1, 3, 2]\``,
  
  'day002.json_dsa_mission': `**Problem: Array Reversal (Two Pointers)**\n\nGiven an array, reverse the array in-place using the Two Pointers technique.\n\n---\n**Setup Script:**\n\`\`\`python\ndef reverse_array(arr):\n    left = 0\n    right = len(arr) - 1\n    \n    # Write your two pointers logic here\n    # while left < right:\n    \n    return arr\n\nprint(reverse_array([10, 20, 30, 40, 50]))\n\`\`\`\n\n**Constraints:**\n- Time Complexity: O(N)\n- Space Complexity: O(1) (In-place)`,
  
  'day002.json_sql_mission': `**Problem: Basic SELECT Queries**\n\nGiven a table \`Movies\`, write queries to extract all columns, and find movies directed by 'John Lasseter'.\n\n---\n**Setup Script:**\n\`\`\`sql\nCREATE TABLE Movies (\n  id SERIAL PRIMARY KEY,\n  title VARCHAR(255),\n  director VARCHAR(255),\n  year INTEGER\n);\n\nINSERT INTO Movies (title, director, year) VALUES\n('Toy Story', 'John Lasseter', 1995),\n('A Bug''s Life', 'John Lasseter', 1998),\n('Toy Story 2', 'John Lasseter', 1999),\n('Monsters, Inc.', 'Pete Docter', 2001),\n('Finding Nemo', 'Andrew Stanton', 2003);\n\n-- Write your SELECT queries below:\n\`\`\``,

  // --- DAY 3 ---
  'day003.json_python_mission': `**Problem: Dictionary Mapping & Retrieval**\n\nGiven a list of student names and their scores, create a dictionary that maps names to scores. Then, query the dictionary to find a specific student's score.\n\n---\n**Setup Script:**\n\`\`\`python\ndef get_student_score(students_data, query_name):\n    score_map = {}\n    # Populate dictionary\n    \n    # Return the score or 'Not Found'\n    return score_map.get(query_name, \"Not Found\")\n\nprint(get_student_score([(\"Alice\", 85), (\"Bob\", 92)], \"Bob\"))\n\`\`\`\n\n**Constraints:**\n- Retrieval must be O(1) average time complexity.`,
  
  'day003.json_dsa_mission': `**Problem: Remove Duplicates from Sorted Array**\n\nGiven an integer array \`nums\` sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once.\n\n---\n**Setup Script:**\n\`\`\`python\ndef remove_duplicates(nums):\n    if not nums: return 0\n    \n    # Use a slow runner and fast runner pointer\n    slow = 0\n    # for fast in range(1, len(nums)):\n        \n    return slow + 1\n\nnums = [1, 1, 2]\nk = remove_duplicates(nums)\nprint(nums[:k])\n\`\`\`\n\n**Constraints:**\n- O(1) extra space.`,
  
  'day003.json_sql_mission': `**Problem: Filtering Data with WHERE**\n\nWrite queries to extract specific data using WHERE, AND, OR, and BETWEEN.\n\n---\n**Setup Script:**\n\`\`\`sql\nCREATE TABLE Employees (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(100),\n  role VARCHAR(50),\n  years_employed INTEGER\n);\n\nINSERT INTO Employees (name, role, years_employed) VALUES\n('Alice', 'Engineer', 3),\n('Bob', 'Manager', 7),\n('Charlie', 'Engineer', 1);\n\n-- Query 1: Find all Engineers\n-- Query 2: Find employees employed between 2 and 5 years\n\`\`\``,

  // --- DAY 4 ---
  'day004.json_python_mission': `**Problem: Control Flow - FizzBuzz**\n\nPrint numbers from 1 to N. But for multiples of 3, print "Fizz" instead of the number, and for multiples of 5, print "Buzz". For numbers which are multiples of both 3 and 5, print "FizzBuzz".\n\n---\n**Setup Script:**\n\`\`\`python\ndef fizzbuzz(n):\n    for i in range(1, n + 1):\n        # Add if/elif/else logic here\n        pass\n\nfizzbuzz(15)\n\`\`\`\n\n**Constraints:**\n- Order of conditions matters!`,
  
  'day004.json_dsa_mission': `**Problem: Two Sum (Brute Force vs Hash Map)**\n\nGiven an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.\n\n---\n**Setup Script:**\n\`\`\`python\ndef two_sum(nums, target):\n    num_map = {}\n    for i, num in enumerate(nums):\n        complement = target - num\n        if complement in num_map:\n            return [num_map[complement], i]\n        num_map[num] = i\n    return []\n\nprint(two_sum([2, 7, 11, 15], 9))\n\`\`\`\n\n**Constraints:**\n- Try to solve it in O(N) time complexity!`,

  // --- DAY 5 ---
  'day005.json_python_mission': `**Problem: Python Loops Challenge**\n\nTake an integer \`N\` as input. Use a \`for\` loop to print the square of each number from 0 to N-1.\n\n---\n**Setup Script:**\n\`\`\`python\nif __name__ == '__main__':\n    n = int(input(\"Enter a number: \"))\n    for i in range(n):\n        print(i * i)\n\`\`\`\n\n**Examples:**\n- Input: \`3\`\n- Output: \`0\\n1\\n4\``,
  
  'day005.json_dsa_mission': `**Problem: Contains Duplicate (LC 217)**\n\nGiven an integer array \`nums\`, return \`true\` if any value appears at least twice in the array, and return \`false\` if every element is distinct.\n\n---\n**Setup Script:**\n\`\`\`python\ndef contains_duplicate(nums):\n    # Using a set is the most optimal approach\n    seen = set()\n    for num in nums:\n        if num in seen:\n            return True\n        seen.add(num)\n    return False\n\nprint(contains_duplicate([1, 2, 3, 1]))\n\`\`\`\n\n**Constraints:**\n- O(N) Time and O(N) Space.`,
  
  'day005.json_sql_mission': `**Problem: Queries with Constraints**\n\nWrite queries involving IS NULL, LIKE, and IN operators.\n\n---\n**Setup Script:**\n\`\`\`sql\nCREATE TABLE Movies (\n  id SERIAL PRIMARY KEY,\n  title VARCHAR(255),\n  rating DECIMAL(3, 1)\n);\n\nINSERT INTO Movies (title, rating) VALUES\n('Toy Story', 8.3),\n('WALL-E', 8.4),\n('Unknown Project', NULL);\n\n-- 1. Find all movies where rating is NULL\n-- 2. Find all movies whose title starts with 'T'\n\`\`\``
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

if (fs.existsSync(dir)) processDir(dir);
if (fs.existsSync(dir2)) processDir(dir2);
