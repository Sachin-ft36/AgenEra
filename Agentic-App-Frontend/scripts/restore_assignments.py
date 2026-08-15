import json

def restore_assignments(day_file, py_content, dsa_content, sql_content, linux_content):
    with open(day_file, "r", encoding="utf-8") as f:
        data = json.load(f)

    for mission in data["missions"]:
        if mission["id"] == "python_mission":
            has_05 = any(t["id"] == "05" for t in mission["tasks"])
            if not has_05:
                # Insert at index 4
                mission["tasks"].insert(4, {
                    "id": "05",
                    "type": "project",
                    "title": "Code Assignment",
                    "content": py_content
                })
        elif mission["id"] == "dsa_mission":
            has_05 = any(t["id"] == "05" for t in mission["tasks"])
            if not has_05:
                mission["tasks"].insert(4, {
                    "id": "05",
                    "type": "project",
                    "title": "Code Assignment",
                    "content": dsa_content
                })
        elif mission["id"] == "sql_mission":
            has_05 = any(t["id"] == "05" for t in mission["tasks"])
            if not has_05:
                mission["tasks"].insert(4, {
                    "id": "05",
                    "type": "project",
                    "title": "Code Assignment",
                    "content": sql_content
                })
        elif mission["id"] in ["linux_mission", "git_mission"]:
            has_05 = any(t["id"] == "05" for t in mission["tasks"])
            if not has_05:
                mission["tasks"].insert(4, {
                    "id": "05",
                    "type": "project",
                    "title": "Code Assignment",
                    "content": linux_content
                })
    
    with open(day_file, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)

# Day 8 Contents
day8_py = """## 🐍 Code Assignment: Session & Configuration Manager

Create `python_app/main.py`.

Starter:
```python
app_name = "DevToolkit"
total_sessions = 0

def start_session(username):
    # TODO:
    # 1. Access app_name
    # 2. Increase total_sessions
    # 3. Create a local session message
    # 4. Display the session information
    pass

start_session("Sachin")
start_session("Aman")

print("Total Sessions:", total_sessions)
```

**Requirements:**
1. Maintain `total_sessions` globally.
2. Increase it every time `start_session()` runs using `global`.
3. Access the global `app_name`.
4. Create at least one local variable.
5. Print the final session count.

**🧠 Mastery Test:** Add a nested function `show_app()` that accesses `app_name`. Explain where Python found it (Local → Enclosing → Global → Built-in).
"""

day8_dsa = """## 🧠 Code Assignment: Fast Student Record System

Create a Hash Map based student system with CRUD operations.

Initial data:
```python
students = {
    "Amit": 91,
    "Sachin": 98,
    "Riya": 87,
    "Ankit": 92
}
```

**Features to implement:**
1. Search Student
2. Add Student
3. Update Marks
4. Delete Student
5. Display All

**🔥 DSA Mastery Round (Answer in comments):**
1. Why is dictionary lookup fast?
2. What is the average lookup complexity?
3. What happens if the key does not exist?
"""

day8_sql = """## 🗄️ Code Assignment: Employee Performance Ranking System

Create an `employees` table with `id, name, department, salary`. Insert 10 employees across 3 departments.

**Queries to write:**
1. **Row Number**: Generate row numbers sorted by salary highest to lowest using `ROW_NUMBER()`.
2. **Salary Rank**: Use `RANK()` and observe ties.
3. **Dense Rank**: Use `DENSE_RANK()`.
4. **Department Ranking**: Introduce `PARTITION BY department` to rank within departments.
5. **Compare All**: Produce one table with ROW_NUMBER, RANK, and DENSE_RANK. Add comments explaining the difference.
"""

day8_linux = """## 🌐 Code Assignment: API Testing Console

Build a small API testing workflow.

**Tasks:**
1. **GET**: Send a GET request to a public API and save it (`curl <API_URL> -o response.json`).
2. **Headers**: Inspect response headers (`curl -I <API_URL>`). Identify HTTP Status and Content-Type.
3. **POST**: Send JSON data to a public testing API (`curl -X POST ... -H ... -d ...`).
4. **Investigation**: Compare a 200 Success and a 404 Not Found response.
"""

restore_assignments(r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day008.json", day8_py, day8_dsa, day8_sql, day8_linux)


# Day 9 Contents
day9_py = """## 🐍 Code Assignment: Smart Text & Data Slicer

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
"""

day9_dsa = """## 🧠 Code Assignment: Two Sum Interview Solver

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
"""

day9_sql = """## 🗄️ Code Assignment: JSONB Student Profile Database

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
"""

day9_git = """## 🌿 Code Assignment: Git Workflow Simulator

Perform a complete feature-branch workflow using Merge and Rebase.

**Mission 1 — Create Repository:** `git init`, create `README.md`, commit.
**Mission 2 — Feature Branch:** Create `feature-profile` branch.
**Mission 3 — Create Commits:** Make at least 3 commits.
**Mission 4 — Main Branch Changes:** Switch to `main`, modify `README.md`, commit.
**Mission 5 — Rebase:** Switch to `feature-profile`, run `git rebase main`. Inspect history.
**Mission 6 — Create a Conflict 🔥:** Modify same line on both branches. Rebase and resolve conflict.
**Mission 7 — Interactive Rebase:** Create small commits and run `git rebase -i HEAD~5`. Use `pick`, `squash`, and `reword`.
"""

restore_assignments(r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day009.json", day9_py, day9_dsa, day9_sql, day9_git)
print("Assignments restored in individual missions for Day 8 and 9.")
