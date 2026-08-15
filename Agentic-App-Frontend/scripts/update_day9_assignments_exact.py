import json

day9_py = """## 🐍 Code Assignment: Smart Text & Data Slicer

### 🎯 Objective
Create a Python program that uses slicing to analyze different types of data.

### Starter Data
```python
students = [
    "Aman",
    "Riya",
    "Sachin",
    "Neha",
    "Rahul",
    "Priya",
    "Ankit",
    "Pooja"
]

message = "Python Programming"

scores = (78, 91, 84, 67, 95, 88, 72, 90)
```

### Requirements
Your program must produce:

### 1. First 3 Students
```text
First 3 Students:
Aman
Riya
Sachin
```
Use slicing.

### 2. Last 3 Students
```text
Last 3 Students:
Pooja
Ankit
Priya
```
Use negative slicing.

### 3. Alternate Students
Display every second student.
```text
Aman
Sachin
Rahul
Ankit
```

### 4. Reverse Students
Display the list in reverse order.
**Restriction:** Do not use `list.reverse()`. Use slicing.

### 5. Message Analyzer
For:
```python
message = "Python Programming"
```
display:
```text
First 6 Characters:
Python

Last 11 Characters:
Programming

Reverse:
gnimmargorP nohtyP
```

### 6. Score Analysis
Using slicing on `scores`, display:
```text
Top 3 Scores:
95
91
90
```
and the last 3 scores.
> **Important:** Don't sort the tuple just to solve this. The point of this assignment is slicing.

### 🔥 Mastery Challenge
Ask the user: `Enter N:`
Then dynamically display:
```text
First N elements
Last N elements
Every Nth element
```
"""

day9_dsa = """## 🧠 Code Assignment: Two Sum Interview Solver

### 🎯 Objective
Build a reusable **Two Sum Solver** using a HashMap.

### Starter
```python
def two_sum(nums, target):
    # Your solution
    pass

nums = [2, 7, 11, 15]
target = 9

result = two_sum(nums, target)
print(result)
```
### Expected
```text
[0, 1]
```

### Requirements
Your function must:
1. Return indices.
2. Handle duplicates (`nums = [3, 3]`, target `6` → `[0, 1]`).
3. Handle negative numbers (`nums = [-3, 4, 3, 90]`, target `0` → `[0, 2]`).
4. Handle no solution (`nums = [1, 2, 3]`, target `100` → `No Pair Found`).

### 🧠 Required Explanation
Code ke neeche comments me explain karo:
1. Complement kya hota hai?
2. HashMap me kya store kar rahe ho?
3. Lookup kaise ho raha hai?
4. Time complexity kya hai?
5. Space complexity kya hai?

### 🔥 Mastery Challenge
Same problem ko **brute force** aur **HashMap** dono approaches se solve karo.
Then print:
```text
Brute Force : O(n²)
HashMap     : O(n)
```
"""

day9_sql = """## 🗄️ Code Assignment: JSONB Student Profile Database

### 🎯 Objective
PostgreSQL me real-world JSONB student profiles store aur query karna.

### Step 1 — Create Table
```sql
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    profile JSONB
);
```

### Step 2 — Insert Data
At least **5 students** insert karo.
Example:
```json
{
  "name": "Sachin",
  "age": 22,
  "course": "Computer Science",
  "address": {
    "city": "Rewa",
    "state": "Madhya Pradesh"
  },
  "skills": ["Python", "SQL", "DSA"]
}
```

### Query Requirements
1. Extract only the student's name using `->>`.
2. Extract `Rewa` from nested JSON.
3. Retrieve the `skills` JSON array.
4. Extract `Madhya Pradesh` using a nested JSON operator.
5. Update `age: 22 → 23` without replacing the complete JSON document.
6. Update `Rewa → Indore` inside the nested `address` object.

### 🔥 Mastery Challenge
Create profiles where different students have different `skills`, `city`, `age`, `course`.
Then write queries to retrieve specific nested values.
Finally answer:
> Why would you choose JSONB instead of JSON for a production application?
"""

day9_git = """## 🌿 Code Assignment: Git Workflow Simulator

### 🎯 Objective
Perform a complete feature-branch workflow using **Merge and Rebase**.
This module should be done in an **actual Git repository**, not merely written as theory.

### Mission 1 — Create Repository
```bash
mkdir day9-git-project
cd day9-git-project
git init
```
Create `README.md` and commit it.

### Mission 2 — Feature Branch
Create `feature-profile` branch.
```bash
git switch -c feature-profile
```

### Mission 3 — Create Commits
Make at least **3 meaningful commits** (Add profile section, Add profile validation, Update profile UI).

### Mission 4 — Main Branch Changes
Switch to `main`. Make a change to `README.md`. Commit it. Now the branches have diverged.

### Mission 5 — Rebase
Switch back to `feature-profile`. Rebase onto `main`.
```bash
git rebase main
```
Student must inspect the resulting history.

### Mission 6 — Create a Conflict 🔥
Modify the **same line** in `README.md` on both branches. Then perform a rebase.
When Git reports a conflict, resolve it manually. Then:
```bash
git add .
git rebase --continue
```

### Mission 7 — Interactive Rebase
Create several small commits and run:
```bash
git rebase -i HEAD~5
```
Student should demonstrate at least `pick`, `squash`, and `reword`.
"""

path = r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day009.json"

with open(path, "r", encoding="utf-8") as f:
    data = json.load(f)

for mission in data["missions"]:
    if mission["id"] == "python_mission":
        for t in mission["tasks"]:
            if t["id"] == "05":
                t["content"] = day9_py
    elif mission["id"] == "dsa_mission":
        for t in mission["tasks"]:
            if t["id"] == "05":
                t["content"] = day9_dsa
    elif mission["id"] == "sql_mission":
        for t in mission["tasks"]:
            if t["id"] == "05":
                t["content"] = day9_sql
    elif mission["id"] in ["linux_mission", "git_mission"]:
        for t in mission["tasks"]:
            if t["id"] == "05":
                t["content"] = day9_git

with open(path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print("Exact Day 9 Assignments restored in individual missions.")
