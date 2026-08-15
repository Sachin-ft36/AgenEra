import json

core_project_content = """## 🧩 Four-Module Developer Challenge

**Difficulty:** 🟡 Intermediate  
**Estimated Time:** 90–120 Minutes  
**XP Reward:** ⭐ +200 XP

### 🎯 Mission
Build four small real-world developer tools. Each module must demonstrate **today's exact topic**:
* 🐍 Python  → Slicing
* 🧠 DSA     → Two Sum + HashMap
* 🗄️ SQL     → JSON / JSONB
* 🌿 Git     → Merge + Rebase Workflow

---

### 🐍 MODULE 1 — Smart Text & Data Slicer
Create a Python program that uses slicing to analyze data.

**Starter Data:**
```python
students = ["Aman", "Riya", "Sachin", "Neha", "Rahul", "Priya", "Ankit", "Pooja"]
message = "Python Programming"
scores = (78, 91, 84, 67, 95, 88, 72, 90)
```

**Requirements:**
1. **First 3 Students**: Use slicing.
2. **Last 3 Students**: Use negative slicing.
3. **Alternate Students**: Every second student.
4. **Reverse Students**: Use slicing, NO `list.reverse()`.
5. **Message Analyzer**: First 6 chars, last 11 chars, and reversed.
6. **Score Analysis**: Top 3 scores and last 3 scores using slicing (do not sort the tuple).

**🔥 Mastery Challenge:** Ask the user `Enter N:` and dynamically display First N, Last N, and Every Nth element.

---

### 🧠 MODULE 2 — Two Sum Interview Solver
Build a reusable Two Sum Solver using a HashMap.

**Starter:**
```python
def two_sum(nums, target):
    pass

print(two_sum([2, 7, 11, 15], 9)) # Expected: [0, 1]
```

**Requirements:**
1. Return indices.
2. Handle duplicates (e.g., `[3, 3]`, target `6` → `[0, 1]`).
3. Handle negative numbers.
4. Handle no solution (return `No Pair Found`).

**🧠 Required Explanation (in comments):**
1. Complement kya hota hai?
2. HashMap me kya store kar rahe ho?
3. Lookup kaise ho raha hai?
4. Time & Space complexity kya hai?

**🔥 Mastery Challenge:** Print complexity for both Brute Force and HashMap approaches.

---

### 🗄️ MODULE 3 — JSONB Student Profile Database
PostgreSQL me real-world JSONB student profiles store aur query karna.

**Step 1 — Create Table:**
```sql
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    profile JSONB
);
```

**Step 2 — Insert Data:** Insert at least 5 students with nested JSON data (name, age, course, address, skills).

**Query Requirements:**
1. Extract student's name using `->>`.
2. Extract city from nested JSON.
3. Retrieve the `skills` JSON array.
4. Extract nested `state`.
5. Update `age` without replacing the complete document.
6. Update `city` inside the nested `address` object.

**🔥 Mastery Challenge:** Explain why you would choose JSONB instead of JSON for a production application.

---

### 🌿 MODULE 4 — Git Workflow Simulator
Perform a complete feature-branch workflow using Merge and Rebase.

**Mission 1 — Create Repository:** `git init`, create `README.md`, commit.
**Mission 2 — Feature Branch:** Create `feature-profile` branch.
**Mission 3 — Create Commits:** Make at least 3 commits.
**Mission 4 — Main Branch Changes:** Switch to `main`, modify `README.md`, commit.
**Mission 5 — Rebase:** Switch to `feature-profile`, run `git rebase main`. Inspect history.
**Mission 6 — Create a Conflict 🔥:** Modify same line on both branches. Rebase and resolve conflict.
**Mission 7 — Interactive Rebase:** Create small commits and run `git rebase -i HEAD~5`. Use `pick`, `squash`, and `reword`.

---

### 🧠 FINAL REFLECTION & SUBMISSION
In `README.md`, answer:
* **Python**: What does `[::-1]` do?
* **DSA**: Why is HashMap Two Sum `O(n)` instead of `O(n²)`?
* **SQL**: Difference between `->` and `->>`?
* **Git**: When should you use Merge and when should you use Rebase? Why avoid rebasing shared commits?

**Submission Structure:**
```text
day-009-code-assignment/
├── python/slice_analyzer.py
├── dsa/two_sum.py
├── sql/student_profiles.sql
├── git/git_workflow.md
└── README.md
```
"""

path = r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day009.json"

with open(path, "r", encoding="utf-8") as f:
    data = json.load(f)

for mission in data["missions"]:
    if mission["id"] in ["python_mission", "dsa_mission", "sql_mission", "linux_mission", "git_mission"]:
        mission["tasks"] = [task for task in mission["tasks"] if task["id"] != "05"]
    elif mission["id"] == "core_project_mission":
        for task in mission["tasks"]:
            if task["id"] == "01":
                task["title"] = "🚀 Core Project — Four-Module Developer Challenge"
                task["content"] = core_project_content

with open(path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print("Day 9 Core Project updated successfully.")
