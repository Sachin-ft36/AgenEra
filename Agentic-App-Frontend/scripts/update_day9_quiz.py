import json

py_quiz = [
    {
        "q": "What does this return?\n```python\nnumbers = [10, 20, 30, 40, 50]\nnumbers[1:4]\n```",
        "options": ["[10, 20, 30]", "[20, 30, 40]", "[20, 30, 40, 50]", "[10, 20, 30, 40]"],
        "correctOption": 1,
        "explanation": "Slicing is [start:stop]. Start is inclusive (index 1 -> 20), stop is exclusive (index 4 -> 50), so it returns [20, 30, 40]."
    },
    {
        "q": "What does the **step** value control in slicing?",
        "options": ["Starting index", "Ending index", "Number of elements in the list", "How many positions to move between selected elements"],
        "correctOption": 3,
        "explanation": "The step value [start:stop:step] defines the interval between items to pick. For example, step 2 skips every other item."
    },
    {
        "q": "What is the output?\n```python\ntext = \"Python\"\nprint(text[::-1])\n```",
        "options": ["Python", "nohtyP", "Pto", "Error"],
        "correctOption": 1,
        "explanation": "[::-1] means start from the end and step backward by 1, which reverses the string."
    },
    {
        "q": "What does a negative index allow you to do?",
        "options": ["Start counting from the end of a sequence", "Delete elements", "Reverse automatically", "Convert a list to tuple"],
        "correctOption": 0,
        "explanation": "Negative indexing (-1, -2) starts counting from the last element backwards."
    },
    {
        "q": "What does this return?\n```python\nnums = [1, 2, 3, 4, 5, 6]\nnums[::2]\n```",
        "options": ["[1, 2, 3]", "[2, 4, 6]", "[1, 3, 5]", "[6, 4, 2]"],
        "correctOption": 2,
        "explanation": "[::2] takes every second element starting from index 0."
    },
    {
        "q": "Which expression creates a reversed copy using slicing?",
        "options": ["list.reverse()", "list[::-1]", "list[-1]", "list[1:-1]"],
        "correctOption": 1,
        "explanation": "list[::-1] creates a new reversed copy via slicing, while list.reverse() modifies the list in place."
    }
]

dsa_quiz = [
    {
        "q": "What is the goal of Two Sum?",
        "options": ["Find the largest number", "Sort an array", "Find two numbers whose sum equals the target", "Remove duplicates"],
        "correctOption": 2,
        "explanation": "The Two Sum problem asks to find the indices of two elements in an array that add up to a specific target."
    },
    {
        "q": "What is the brute-force time complexity of Two Sum?",
        "options": ["O(1)", "O(log n)", "O(n)", "O(n\u00b2)"],
        "correctOption": 3,
        "explanation": "Brute-force uses nested loops to check every pair, resulting in O(n\u00b2) time complexity."
    },
    {
        "q": "Which data structure is used for the optimized Two Sum solution?",
        "options": ["Stack", "Queue", "HashMap", "Tree"],
        "correctOption": 2,
        "explanation": "A HashMap (Dictionary in Python) stores previously seen numbers to allow O(1) lookups."
    },
    {
        "q": "For `nums = [2, 7, 11, 15]`, `target = 9`. When the current number is `2`, what is its complement?",
        "options": ["2", "7", "9", "11"],
        "correctOption": 1,
        "explanation": "complement = target - current (9 - 2 = 7)."
    },
    {
        "q": "What is the average time complexity of HashMap lookup?",
        "options": ["O(n\u00b2)", "O(n)", "O(1)", "O(log n)"],
        "correctOption": 2,
        "explanation": "HashMaps provide average O(1) time complexity for insertions and lookups."
    },
    {
        "q": "In the optimized Two Sum solution, what is commonly stored in the HashMap?",
        "options": ["Target \u2192 value", "Value \u2192 index", "Index \u2192 target", "Array \u2192 target"],
        "correctOption": 1,
        "explanation": "We store the number's value as the key and its array index as the value to quickly find the index of a complement later."
    }
]

sql_quiz = [
    {
        "q": "Which PostgreSQL type is generally recommended for production JSON data in the Day 9 material?",
        "options": ["TEXT", "JSON", "JSONB", "VARCHAR"],
        "correctOption": 2,
        "explanation": "JSONB is recommended because it stores data in a decomposed binary format, making processing and querying faster."
    },
    {
        "q": "What is the primary difference between JSON and JSONB?",
        "options": ["JSON is encrypted", "JSONB stores data in binary form and supports faster querying/indexing", "JSONB can only store strings", "JSON cannot store objects"],
        "correctOption": 1,
        "explanation": "JSONB parses the data upon insertion to store it in a binary format, allowing fast indexing and lookups."
    },
    {
        "q": "What does `->` return in `profile -> 'name'`?",
        "options": ["Plain text only", "JSON value/object", "Integer only", "Table"],
        "correctOption": 1,
        "explanation": "The -> operator returns the extracted JSON data exactly as a JSON object/value."
    },
    {
        "q": "What does `->>` return in `profile ->> 'name'`?",
        "options": ["JSON object", "JSON array", "Plain text", "Boolean only"],
        "correctOption": 2,
        "explanation": "The ->> operator extracts the JSON data and returns it as plain text (text/string format)."
    },
    {
        "q": "Suppose you have a nested JSON `{ \"name\": \"Sachin\", \"address\": { \"city\": \"Rewa\" } }`. Which operator is used for nested JSON access?",
        "options": ["#>", "->>", "&&", "@"],
        "correctOption": 0,
        "explanation": "#> extracts a nested JSON object at the specified path."
    },
    {
        "q": "Why can JSONB be useful in production?",
        "options": ["It prevents all database errors", "It supports efficient querying and indexing", "It automatically creates tables", "It replaces SQL completely"],
        "correctOption": 1,
        "explanation": "JSONB allows you to build GIN indexes on the JSON structure, making nested queries extremely fast."
    }
]

git_quiz = [
    {
        "q": "Which command combines a feature branch into another branch while preserving branch history?",
        "options": ["git rebase", "git merge", "git squash", "git reset"],
        "correctOption": 1,
        "explanation": "git merge combines histories and leaves a merge commit, preserving the context of the feature branch."
    },
    {
        "q": "What is the main purpose of `git rebase`?",
        "options": ["Delete a branch", "Move/replay commits onto another branch to create a linear history", "Upload files", "Clone a repository"],
        "correctOption": 1,
        "explanation": "Rebase rewrites commit history by moving your commits to the tip of another branch."
    },
    {
        "q": "Which command starts an interactive rebase?",
        "options": ["git merge -i", "git rebase -i", "git branch -i", "git commit -i"],
        "correctOption": 1,
        "explanation": "git rebase -i (interactive) allows you to squash, reword, drop, or reorder commits."
    },
    {
        "q": "Which command aborts an ongoing rebase?",
        "options": ["git rebase --stop", "git rebase --cancel", "git rebase --abort", "git rebase --delete"],
        "correctOption": 2,
        "explanation": "git rebase --abort stops the rebase and returns your branch to its original state."
    },
    {
        "q": "You have resolved a rebase conflict and staged the changes. What should you normally run next?",
        "options": ["git merge --continue", "git rebase --continue", "git rebase --start", "git commit --merge"],
        "correctOption": 1,
        "explanation": "After git add to stage the conflict resolutions, you run git rebase --continue to move to the next commit."
    },
    {
        "q": "When should you generally **avoid rebasing**?",
        "options": ["Before creating your own feature branch", "On a private local branch", "When commits have already been pushed to a shared branch", "Before making a commit"],
        "correctOption": 2,
        "explanation": "Rebasing rewrites history. If you rebase commits that others already have, it causes major merge conflicts for your team."
    }
]

path = r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day009.json"

with open(path, "r", encoding="utf-8") as f:
    data = json.load(f)

for mission in data["missions"]:
    if mission["id"] == "python_mission":
        for t in mission["tasks"]:
            if t["id"] == "07":
                t["questions"] = py_quiz
    elif mission["id"] == "dsa_mission":
        for t in mission["tasks"]:
            if t["id"] == "07":
                t["questions"] = dsa_quiz
    elif mission["id"] == "sql_mission":
        for t in mission["tasks"]:
            if t["id"] == "07":
                t["questions"] = sql_quiz
    elif mission["id"] in ["linux_mission", "git_mission"]:
        for t in mission["tasks"]:
            if t["id"] == "07":
                t["questions"] = git_quiz

with open(path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print("Day 9 Quizzes updated successfully.")
