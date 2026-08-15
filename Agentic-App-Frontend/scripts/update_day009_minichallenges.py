import json

python_mc = """## 🐍 Text Slice Analyzer

### 🎯 Mission
Ek program banao jo user ke sentence ko **slicing ke through analyze** kare.

### Input
```text
Enter a sentence: Python Programming
```

### Program ko display karna hai:
```text
===== TEXT ANALYZER =====

Original:
Python Programming

First 5 characters:
Pytho

Last 5 characters:
mming

Every second character:
Pto rgamn

Reversed:
gnimmargorP nohtyP
```

### Requirements
Use slicing for:
* First 5 characters → `[:5]`
* Last 5 characters → `[-5:]`
* Every second character → `[::2]`
* Reverse → `[::-1]`

**Restriction:** In operations ke liye loops use nahi karne hain.

### 🔥 Bonus
User se `N` input lo:
```text
Enter N: 7
```
Aur dynamically:
```python
text[:N]
text[-N:]
```
use karke first aur last `N` characters display karo.

**Reward: +30 XP**
"""

dsa_mc = """## 🧠 Two Sum Pair Finder

### 🎯 Mission
Ek program banao jo user se numbers aur target lekar **Two Sum pair** find kare.

### Input
```text
Enter numbers:
2 7 11 15

Enter target:
9
```

### Output
```text
===== TWO SUM RESULT =====

Pair Found!

Indices : [0, 1]
Values  : 2 + 7
Target  : 9
```

Agar pair nahi mile:
```text
No Valid Pair Found
```

### Requirements
* Numbers ko list me convert karo.
* Target input lo.
* Function banao:
```python
def two_sum(nums, target):
    ...
```
* **HashMap approach** use karo.
* Valid pair ke indices return karo.
* `O(n)` target complexity explain karo.

### 🔥 Bonus
Program me dono approaches implement karo:
```text
1. Brute Force
2. HashMap
```
Then display:
```text
Brute Force Complexity : O(n²)
HashMap Complexity     : O(n)
```

**Reward: +30 XP**
"""

sql_mc = """## 🗄️ Student JSON Profile Explorer

### 🎯 Mission
PostgreSQL me ek **JSONB-based student profile** create karo aur JSON ke andar se information extract karo.

### Step 1 — Table
Create:
```sql
students
----------------
id
profile JSONB
```

### Step 2 — Data
At least 3 students insert karo.
Example:
```json
{
  "name": "Sachin",
  "age": 22,
  "city": "Rewa",
  "college": "ABC College",
  "skills": ["Python", "SQL", "DSA"]
}
```

### Step 3 — Explorer Queries
Student ka:
```text
Name
City
College
```
extract karo.
Phir `skills` array se data retrieve karo.

### Step 4 — Update
Ek student's:
```text
city
```
ko JSON ke andar update karo.
Example: `Rewa → Indore`

### Expected Output
```text
===== STUDENT PROFILE =====

Name    : Sachin
City    : Indore
College : ABC College
```

### 🔥 Bonus
Nested structure use karo:
```json
{
  "name": "Sachin",
  "address": {
    "city": "Rewa",
    "state": "Madhya Pradesh"
  }
}
```
Then nested `state` retrieve karo.

**Reward: +30 XP**
"""

git_mc = """## 🌿 Feature Branch Cleanup Mission

### 🎯 Mission
Imagine tum ek team project par kaam kar rahe ho.
Tumhare paas:
```text
main
feature-login
```
branch hai.

Feature branch me kuch commits hain:
```text
Add login
Fix login
Fix login again
Update UI
Final changes
```
Ab tumhe branch ko **Pull Request ke liye clean** karna hai.

### Tasks
Student ko actual Git repository me:

### 1. Main par switch karna hai
```bash
git switch main
```

### 2. Feature branch par jaana hai
```bash
git switch feature-login
```

### 3. Latest main ko feature branch ke saath synchronize karna hai
Use **rebase**.

### 4. Messy commits ko clean karna hai
Use:
```bash
git rebase -i
```
Student ko:
* related commits squash karne hain
* commit messages improve karne hain
* unnecessary commit history clean karni hai

### 5. Conflict Simulation 🔥
Agar conflict aaye:
```text
Resolve
↓
git add .
↓
git rebase --continue
```
Agar student ko operation cancel karna ho:
```bash
git rebase --abort
```

### Final Task
Student explain kare:
> Is situation me `merge` ke bajay `rebase` kyun useful hai?

**Reward: +30 XP**
"""

path = r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day009.json"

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
    elif mission["id"] in ["linux_mission", "git_mission"]:
        for task in mission["tasks"]:
            if task["id"] == "04":
                task["content"] = git_mc

with open(path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print("Day 9 Mini Challenges updated successfully.")
