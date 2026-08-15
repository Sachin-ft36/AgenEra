import json
import os

python_questions = [
    {
        "name": "01 — Scope Detective 🕵️",
        "content": "Output predict karo:\n\n```python\nname = \"Global\"\n\ndef show():\n    name = \"Local\"\n    print(name)\n\nshow()\nprint(name)\n```\n\n**Question:** Dono `print()` me different values kyun aa rahi hain?"
    },
    {
        "name": "02 — Fix the Bug 🐛",
        "content": "Code me error hai:\n\n```python\nscore = 0\n\ndef add_score():\n    score += 10\n\nadd_score()\nprint(score)\n```\n\n**Task:** Code ko modify karo taaki output ho:\n\n```text\n10\n```\n\n**Restriction:** `score` ko function ke argument me mat bhejna."
    },
    {
        "name": "03 — LEGB Challenge 🧠",
        "content": "```python\nx = \"Global\"\n\ndef outer():\n    x = \"Enclosing\"\n\n    def inner():\n        x = \"Local\"\n        print(x)\n\n    inner()\n\nouter()\n```\n\n**Tasks:**\n1. Output predict karo.\n2. `x` ke liye Python ko kaunsa scope pehle mila?\n3. `Local` wali line remove karne par output kya hoga?"
    },
    {
        "name": "04 — Nested Function 🔍",
        "content": "```python\ndef university():\n    course = \"Python\"\n\n    def student():\n        print(course)\n\n    student()\n\nuniversity()\n```\n\n**Task:** Explain karo ki `student()` ko `course` kaise mila.\n\n**Concept:** Enclosing Scope."
    },
    {
        "name": "05 — Global Counter ⚙️",
        "content": "Ek program banao jisme:\n\n```text\nInitial Login Count = 0\n\nUser login\nUser login\nUser login\n\nTotal Logins: 3\n```\n\n`login()` function ke andar counter update hona chahiye.\n\n**Concepts:** Global variable + function + `global`."
    },
    {
        "name": "06 — Scope Debug Mission 🔥",
        "content": "Given:\n\n```python\nx = 100\n\ndef outer():\n    x = 200\n\n    def inner():\n        print(x)\n\n    x = 300\n    inner()\n\nouter()\n```\n\n**Tasks:**\n* Exact output predict karo.\n* Explain karo `inner()` ko kaunsa `x` mila.\n* Is question ko **LEGB dry-run** ke form me solve karo."
    }
]

dsa_questions = [
    {
        "name": "01 — Student Marks Lookup 🎓",
        "content": "Given:\n\n```python\nmarks = {\n    \"Aman\": 78,\n    \"Riya\": 91,\n    \"Sachin\": 88,\n    \"Neha\": 95\n}\n```\n\nUser se student ka naam lo.\nOutput:\n```text\nEnter student: Sachin\nMarks: 88\n```\n\nAgar naam nahi mile:\n```text\nStudent Not Found\n```"
    },
    {
        "name": "02 — Frequency Counter 🔢",
        "content": "Given:\n\n```python\nnumbers = [2, 3, 2, 5, 3, 2, 7, 5]\n```\n\nDictionary ka use karke har number ki frequency calculate karo.\n\nExpected:\n```text\n2 → 3\n3 → 2\n5 → 2\n7 → 1\n```\n\n**Concept:** Hash Map as frequency table."
    },
    {
        "name": "03 — First Duplicate 🚨",
        "content": "Given:\n\n```python\nnumbers = [4, 7, 2, 7, 9, 4]\n```\n\nHash Map/Set-based approach se **first repeated number** find karo.\n\nExpected:\n```text\nFirst duplicate: 7\n```\n\n**Challenge:** Brute-force nested loop use mat karo."
    },
    {
        "name": "04 — Two Sum 🎯",
        "content": "Given:\n\n```python\nnumbers = [2, 7, 11, 15]\ntarget = 9\n```\n\nHash Map ka use karke do numbers find karo jinka sum `target` ke equal ho.\n\nExpected:\n```text\n2 + 7 = 9\n```\n\n**Important:** Student ko solution ka **lookup idea** explain karna bhi hoga."
    },
    {
        "name": "05 — Phone Book 📱",
        "content": "Ek phone-book program banao:\n\n```text\n1. Add Contact\n2. Search Contact\n3. Delete Contact\n4. View Contacts\n5. Exit\n```\n\nDictionary use karo:\n\n```python\nphone_book = {}\n```\n\n**Requirements:**\n* Add name + phone\n* Search by name\n* Delete contact\n* Unknown contact handle karo"
    },
    {
        "name": "06 — Hash Map Complexity Challenge 🔥",
        "content": "Neeche ke operations ke average-case complexity batao:\n\n```python\ndata[key]\ndata[key] = value\ndel data[key]\nkey in data\n```\n\nPhir explain karo:\n> Hash Map me ye operations generally `O(1)` kyun hote hain?\n\n**Bonus:** Collision hone par performance kyun affect ho sakti hai?"
    }
]

sql_questions = [
    {
        "name": "01 — Employee Leaderboard 🏆",
        "content": "Har employee ko salary ke basis par rank karo.\n\nOutput:\n```text\nname | salary | salary_rank\n```\n\n**Requirement:** `RANK()` + `OVER()` use karo.\nHighest salary = Rank 1."
    },
    {
        "name": "02 — Ranking Ties 🥇🥇",
        "content": "Data:\n\n```text\nAman   90000\nRiya   80000\nSachin 80000\nNeha   70000\n```\n\n`RANK()` aur `DENSE_RANK()` dono calculate karo.\n\n**Question:** Output me difference kya hoga?"
    },
    {
        "name": "03 — Employee Number 🔢",
        "content": "Har employee ko salary descending order me unique number do.\n\nExample:\n```text\nAman   → 1\nRiya   → 2\nSachin → 3\nNeha   → 4\n```\n\n**Requirement:** `ROW_NUMBER()`."
    },
    {
        "name": "04 — Department Leaderboard 🏢",
        "content": "Har department ke andar employees ko salary ke basis par rank karo.\n\nExpected:\n```text\nIT\n  Employee A → 1\n  Employee B → 2\n\nSales\n  Employee C → 1\n  Employee D → 2\n```\n\n**Requirement:**\n```sql\nPARTITION BY department\n```"
    },
    {
        "name": "05 — Top Employee Per Department 🔥",
        "content": "Har department ka **highest-paid employee** find karo.\n\n**Hint:** Pehle:\n```sql\nROW_NUMBER() OVER(\n    PARTITION BY department\n    ORDER BY salary DESC\n)\n```\nuse karke ranking banao.\n\nThen sirf rank `1` wale records return karo."
    },
    {
        "name": "06 — Ranking Investigation 🧠",
        "content": "Given:\n\n```text\nname   salary\n----------------\nAman   100000\nRiya    90000\nSachin  90000\nNeha    80000\nRaj     70000\n```\n\nCalculate:\n```text\nROW_NUMBER()\nRANK()\nDENSE_RANK()\n```\n\n**Task:** Final output table khud predict karo.\n\nThen answer:\n> Agar company ko **competition ranking** chahiye to `RANK()` better hai ya `DENSE_RANK()`? Why?"
    }
]

linux_questions = [
    {
        "name": "01 — API Explorer 🌐",
        "content": "Use cURL to fetch:\n```text\nhttps://jsonplaceholder.typicode.com/posts/1\n```\n\n**Task:**\n* Request execute karo.\n* Response identify karo.\n* Batao response JSON hai ya plain text."
    },
    {
        "name": "02 — Download Manager 📥",
        "content": "cURL se kisi publicly available file ko download karo.\n\n**Requirements:**\n* Original filename preserve karo.\n* File successfully local directory me save honi chahiye.\n\n**Concept:** `-O`"
    },
    {
        "name": "03 — Custom Download 📄",
        "content": "Same type ki file ko custom filename ke saath save karo:\n```text\noriginal-file → day08-data.json\n```\n\n**Requirement:** `-o` use karo."
    },
    {
        "name": "04 — API POST Request 🚀",
        "content": "JSONPlaceholder API par POST request bhejo.\n\nData:\n```json\n{\n  \"title\": \"AgenEra\",\n  \"body\": \"Day 008 Practice\"\n}\n```\n\nUse:\n```text\n-X POST\n-H \"Content-Type: application/json\"\n-d\n```\n\n**Task:** Response me server ne kya return kiya identify karo."
    },
    {
        "name": "05 — HTTP Status Detective 🔎",
        "content": "cURL response se status codes identify karo:\n```text\n200\n201\n400\n401\n403\n404\n500\n```\n\nHar status ka one-line meaning likho.\n\n**Bonus:** Aisi URL request karo jo `404` return kare."
    },
    {
        "name": "06 — Real API Debug Mission 🔥",
        "content": "Tumhe ek API request di gayi:\n```bash\ncurl -X POST https://api.example.com/users \\\n-H \"Content-Type: application/json\" \\\n-d '{\"name\":\"Sachin\"}'\n```\n\nServer response:\n```text\n401 Unauthorized\n```\n\n**Tasks:**\n1. `401` ka meaning batao.\n2. Request me kya missing ho sakta hai?\n3. Authorization header ka example likho:\n```bash\n-H \"Authorization: Bearer YOUR_API_KEY\"\n```\n4. Explain karo API key ko code/repository me hard-code karna risky kyun hai."
    }
]

path = r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day008.json"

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
    elif mission["id"] == "linux_mission":
        for task in mission["tasks"]:
            if task["id"] == "03":
                task["tasks"] = linux_questions

with open(path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print("Practice questions updated successfully.")
