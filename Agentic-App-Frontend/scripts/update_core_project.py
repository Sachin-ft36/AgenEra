import json

core_project_content = """## 🧠 Mission: Build a Developer Operations Toolkit

**Difficulty:** 🟡 Intermediate  
**Estimated Time:** 60–90 Minutes  

### 🎯 Mission Objective
Build a small **Developer Operations Toolkit** containing four independent modules.
You must apply today's concepts:
* 🐍 Python → Scope & LEGB
* 🧠 DSA → Hash Tables / Dictionaries
* 🗄️ SQL → Window Functions
* 🌐 cURL → HTTP API Requests

> **Rule:** Assignment ko unnecessarily advanced libraries/frameworks se solve nahi karna hai. Today's concepts ko directly demonstrate karna hai.

---

### 🐍 PART 1 — Python: Session & Configuration Manager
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

---

### 🧠 PART 2 — DSA: Fast Student Record System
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

---

### 🗄️ PART 3 — SQL: Employee Performance Ranking System
Create an `employees` table with `id, name, department, salary`. Insert 10 employees across 3 departments.

**Queries to write:**
1. **Row Number**: Generate row numbers sorted by salary highest to lowest using `ROW_NUMBER()`.
2. **Salary Rank**: Use `RANK()` and observe ties.
3. **Dense Rank**: Use `DENSE_RANK()`.
4. **Department Ranking**: Introduce `PARTITION BY department` to rank within departments.
5. **Compare All**: Produce one table with ROW_NUMBER, RANK, and DENSE_RANK. Add comments explaining the difference.

---

### 🌐 PART 4 — cURL: API Testing Console
Build a small API testing workflow.

**Tasks:**
1. **GET**: Send a GET request to a public API and save it (`curl <API_URL> -o response.json`).
2. **Headers**: Inspect response headers (`curl -I <API_URL>`). Identify HTTP Status and Content-Type.
3. **POST**: Send JSON data to a public testing API (`curl -X POST ... -H ... -d ...`).
4. **Investigation**: Compare a 200 Success and a 404 Not Found response.

---

### 🧩 FINAL INTEGRATION & SUBMISSION
Connect the concepts in your `README.md`:
> You have 1 million student records. Why would a Hash Map be useful for finding a student by ID, while SQL Window Functions are useful for ranking students?

**Submission Structure:**
```text
day008/
├── python/main.py
├── dsa/student_records.py
├── sql/leaderboard.sql
├── api/api_commands.txt
└── README.md
```

**Reward:** +150 XP
"""

path = r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day008.json"

with open(path, "r", encoding="utf-8") as f:
    data = json.load(f)

for mission in data["missions"]:
    if mission["id"] in ["python_mission", "dsa_mission", "sql_mission", "linux_mission"]:
        # Remove task 05 (individual code assignment)
        mission["tasks"] = [task for task in mission["tasks"] if task["id"] != "05"]
    elif mission["id"] == "core_project_mission":
        for task in mission["tasks"]:
            if task["id"] == "01":
                task["title"] = "🚀 Core Project — Developer Operations Toolkit"
                task["content"] = core_project_content

with open(path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print("Core Project updated successfully and individual assignments removed.")
