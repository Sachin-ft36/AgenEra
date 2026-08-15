import json
import os

python_mc = """## 🔢 Global Visit Counter

### 🎯 Mission
Ek simple visitor counter banao jo **global variable + function + `global` keyword** practice karaye.

Starter:
```python
visitor_count = 0

def visit():
    # update visitor_count
    # print current count
    pass

visit()
visit()
visit()

print("Total Visitors:", visitor_count)
```

### Expected Output
```text
Visitor 1
Visitor 2
Visitor 3

Total Visitors: 3
```

### Requirements
* `visitor_count` global hona chahiye.
* `visit()` function use karo.
* `global` keyword correctly use karo.
* Har function call par count `+1` hona chahiye.

### ⭐ Bonus
Explain karo:
```text
visitor_count → Global Scope
count/message → Local Scope
```

**Reward: +30 XP**
"""

dsa_mc = """## 🎓 Student Marks Lookup

Given:
```python
marks = {
    "Amit": 91,
    "Sachin": 98,
    "Riya": 87,
    "Ankit": 92
}
```
User se naam input lo.

### Example 1
```text
Enter student name: Sachin

Marks Found
Marks: 98
```

### Example 2
```text
Enter student name: Rahul

Student Not Found
```

### Requirements
* Dictionary use karo.
* User input lo.
* Key existence check karo.
* Matching value display karo.
* Missing key ko safely handle karo.

### ⭐ Bonus
Program ke end me batao:
```text
Average Lookup Complexity: O(1)
```

**Reward: +30 XP**
"""

sql_mc = """## 🏆 Employee Salary Leaderboard

Given `employees` table:
```text
name     department    salary
--------------------------------
Aman     IT             90000
Riya     IT             80000
Rahul    IT             80000
Neha     IT             70000
Sachin   Sales          95000
Priya    Sales          85000
Karan    Sales          85000
```

### Mission
Ek leaderboard query banao jo display kare:
```text
Employee
Department
Salary
Row Number
Rank
Dense Rank
```
Salary: `Highest → Lowest`

### Required Functions
```sql
ROW_NUMBER()
RANK()
DENSE_RANK()
OVER()
ORDER BY
```

### Expected Concept
Agar salary `90000, 80000, 80000, 70000` hai to output ranking:
```text
ROW_NUMBER: 1, 2, 3, 4
RANK: 1, 2, 2, 4
DENSE_RANK: 1, 2, 2, 3
```

### ⭐ Bonus
Department-wise ranking try karo:
```sql
PARTITION BY department
```

**Reward: +30 XP**
"""

linux_mc = """## 🌦️ API Response Tester

### 🎯 Mission
cURL se ek public API ko call karo aur response ko save karo.

### Step 1 — GET Request
Public API ko call karo:
```bash
curl <API_URL>
```

### Step 2 — Response Save Karo
Response ko `weather.json` me save karo.

### Step 3 — Response Inspect Karo
Terminal me verify karo ki JSON response mila.

### Step 4 — Status Check
Request ke HTTP response ko inspect karo.
Student ko identify karna hai:
```text
200 → Success
404 → Not Found
```

### ⭐ Bonus
Headers display karo:
```bash
curl -I <API_URL>
```
Aur identify karo:
```text
Content-Type
HTTP Status
```

**Reward: +30 XP**
"""

path = r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day008.json"

with open(path, "r", encoding="utf-8") as f:
    data = json.load(f)

for mission in data["missions"]:
    if mission["id"] == "python_mission":
        for task in mission["tasks"]:
            if task["id"] == "04":
                task["content"] = python_mc
    elif mission["id"] == "dsa_mission":
        for task in mission["tasks"]:
            if task["id"] == "04":
                task["content"] = dsa_mc
    elif mission["id"] == "sql_mission":
        for task in mission["tasks"]:
            if task["id"] == "04":
                task["content"] = sql_mc
    elif mission["id"] == "linux_mission":
        for task in mission["tasks"]:
            if task["id"] == "04":
                task["content"] = linux_mc

with open(path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print("Mini Challenges updated successfully.")
