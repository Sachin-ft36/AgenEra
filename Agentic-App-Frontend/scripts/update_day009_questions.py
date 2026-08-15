import json

python_questions = [
    {
        "name": "Problem 1 — Student Scores",
        "content": "Given:\n```python\nscores = [45, 67, 78, 89, 92, 56, 71, 84, 95, 63]\n```\nUse slicing to print:\n1. First 5 scores\n2. Last 3 scores\n3. Scores from index `2` to `6`\n4. Every second score\n\n**Restriction:** `for` loop use nahi karna."
    },
    {
        "name": "Problem 2 — Recent Transactions 💰",
        "content": "```python\ntransactions = [1200, 450, 780, 2300, 560, 900, 1500, 3200]\n```\nAssume last transaction is the most recent.\nPrint:\n```text\nLast 3 Transactions\n```\nusing slicing only."
    },
    {
        "name": "Problem 3 — Reverse Data 🔄",
        "content": "Given:\n```python\nnumbers = [10, 20, 30, 40, 50]\n```\nCreate a reversed copy **without modifying the original list**.\nExpected:\n```text\nOriginal : [10, 20, 30, 40, 50]\nReversed : [50, 40, 30, 20, 10]\n```"
    },
    {
        "name": "Problem 4 — Extract Username 📧",
        "content": "Given:\n```python\nemail = \"sachin.singh@gmail.com\"\n```\nUsing slicing, extract:\n```text\nsachin.singh\n```\n**Restriction:** `.split()` use nahi karna."
    },
    {
        "name": "Problem 5 — Text Processor 📝",
        "content": "Given:\n```python\ntext = \"Python Programming\"\n```\nPrint:\n```text\nFirst 6 characters\nLast 11 characters\nEvery second character\nReverse\n```"
    },
    {
        "name": "Problem 6 — Tuple Data 🔥",
        "content": "Given:\n```python\nsubjects = (\n    \"Python\",\n    \"DSA\",\n    \"SQL\",\n    \"Linux\",\n    \"Git\",\n    \"AI\"\n)\n```\nUse slicing to display:\n```text\nFirst 3 subjects\nLast 2 subjects\nEvery second subject\nReverse order\n```\n**Restriction:** Original tuple modify nahi karna."
    }
]

dsa_questions = [
    {
        "name": "Problem 1 — Basic Two Sum",
        "content": "```python\nnums = [2, 7, 11, 15]\ntarget = 9\n```\nFind the **indices** of the two numbers whose sum is `9`.\nExpected:\n```text\n[0, 1]\n```"
    },
    {
        "name": "Problem 2 — Different Target",
        "content": "```python\nnums = [3, 2, 4]\ntarget = 6\n```\nReturn:\n```text\n[1, 2]\n```"
    },
    {
        "name": "Problem 3 — Duplicate Numbers",
        "content": "```python\nnums = [3, 3]\ntarget = 6\n```\nFind the two indices.\nExpected:\n```text\n[0, 1]\n```"
    },
    {
        "name": "Problem 4 — Return Values",
        "content": "```python\nnums = [5, 8, 12, 3]\ntarget = 11\n```\nInstead of indices, return the actual pair:\n```text\n[8, 3]\n```"
    },
    {
        "name": "Problem 5 — Pair Exists?",
        "content": "Create a function:\n```python\ndef has_two_sum(nums, target):\n    ...\n```\nReturn `True` if any two numbers produce the target. Otherwise `False`."
    },
    {
        "name": "Problem 6 — Complexity Challenge 🔥",
        "content": "Solve Two Sum in **two different ways**:\n\n### Approach A\nBrute force using nested loops.\n\n### Approach B\nHashMap.\n\nThen write:\n```text\nBrute Force:\nTime  = ?\nSpace = ?\n\nHashMap:\nTime  = ?\nSpace = ?\n```\nFinally explain:\n> Why does storing previously seen values allow the HashMap solution to avoid checking every pair?"
    }
]

sql_questions = [
    {
        "name": "Problem 1 — Create JSONB Table",
        "content": "Create `users` table with:\n```text\nid\nprofile JSONB\n```"
    },
    {
        "name": "Problem 2 — Insert Profile",
        "content": "Insert this JSON:\n```json\n{\n  \"name\": \"Sachin\",\n  \"age\": 22,\n  \"city\": \"Rewa\",\n  \"skills\": [\"Python\", \"SQL\", \"DSA\"]\n}\n```"
    },
    {
        "name": "Problem 3 — Extract Name",
        "content": "Write a query that returns:\n```text\nSachin\n```\nusing `->>`."
    },
    {
        "name": "Problem 4 — Extract City",
        "content": "Return only:\n```text\nRewa\n```\nfrom the JSONB profile."
    },
    {
        "name": "Problem 5 — Nested Data 🔥",
        "content": "Change the JSON structure to:\n```json\n{\n  \"name\": \"Sachin\",\n  \"address\": {\n    \"city\": \"Rewa\",\n    \"state\": \"Madhya Pradesh\"\n  }\n}\n```\nWrite a query that extracts `Madhya Pradesh` using the appropriate JSON operator."
    },
    {
        "name": "Problem 6 — Update JSON",
        "content": "Given:\n```json\n{\n  \"name\": \"Sachin\",\n  \"age\": 22,\n  \"city\": \"Rewa\"\n}\n```\nUpdate `age → 23`, `city → Indore` without replacing the complete JSON document.\n**Bonus:** Add a `skills` array and retrieve it."
    }
]

linux_questions = [
    {
        "name": "Problem 1 — Merge",
        "content": "You are currently on `feature-login`.\nWrite the commands required to merge it into `main`."
    },
    {
        "name": "Problem 2 — Rebase",
        "content": "You are working on `feature-dashboard` and want to replay your commits on the latest `main`.\nWrite the commands."
    },
    {
        "name": "Problem 3 — Predict the History",
        "content": "Suppose:\n```text\nmain:\nA → B → C\n\nfeature:\n     B → D → E\n```\nAfter `git merge feature`, what type of history/commit should you expect?"
    },
    {
        "name": "Problem 4 — Rebase Prediction",
        "content": "Using the same situation:\n```text\nmain:\nA → B → C\n\nfeature:\n     B → D → E\n```\nWhat happens after `git rebase main`?\nExplain the resulting history conceptually."
    },
    {
        "name": "Problem 5 — Conflict Resolution",
        "content": "You run `git rebase main` and Git reports a conflict.\nWrite the correct workflow:\n```text\nResolve conflict\n↓\n?\n↓\n?\n```"
    },
    {
        "name": "Problem 6 — Professional Workflow 🔥",
        "content": "Your feature branch has 5 messy commits:\n```text\nfix\ntest\nagain\nfinal\nfinal-final\n```\nBefore opening a Pull Request, you want to reorder commits, squash related commits, and rename commit messages.\nWhich Git feature should you use? Write the command you would start with.\nAlso answer:\n> Why should you avoid rebasing commits that are already being used by other people on a shared branch?"
    }
]

path = r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day009.json"

with open(path, "r", encoding="utf-8") as f:
    data = json.load(f)

for mission in data["missions"]:
    if mission["id"] == "python_mission":
        for task in mission["tasks"]:
            if task["id"] == "03":
                task["tasks"] = python_questions
    elif mission["id"] == "dsa_mission":
        for task in mission["tasks"]:
            if task["id"] == "03":
                task["tasks"] = dsa_questions
    elif mission["id"] == "sql_mission":
        for task in mission["tasks"]:
            if task["id"] == "03":
                task["tasks"] = sql_questions
    elif mission["id"] in ["linux_mission", "git_mission"]:
        for task in mission["tasks"]:
            if task["id"] == "03":
                task["tasks"] = linux_questions

with open(path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print("Day 9 Practice Questions updated successfully.")
