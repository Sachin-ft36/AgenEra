import json
import os

python_cards = """### Card 01
**Q:** Variable Scope kya hota hai?

**A:** Variable scope define karta hai ki program ke **kis part me variable ko access** kiya ja sakta hai.

```python
name = "Sachin"

def greet():
    print(name)

greet()
```

`name` global scope me hai, isliye function ke andar accessible hai.

### Card 02
**Q:** Global variable kya hota hai?

**A:** Jo variable kisi function ke bahar declare hota hai.

```python
language = "Python"

def show():
    print(language)

show()
```

Output:

```text
Python
```

### Card 03
**Q:** Local variable kya hota hai?

**A:** Jo variable function ke andar create hota hai.

```python
def greet():
    message = "Hello"
    print(message)

greet()
```

`message` sirf function ke scope me available hai.

### Card 04
**Q:** Local variable ko function ke bahar access karne par kya hoga?

**A:** `NameError` aayega.

```python
def test():
    age = 22

print(age)
```

```text
NameError
```

### Card 05
**Q:** LEGB Rule kya hai?

**A:** Python variable ko is order me search karta hai:

```text
L → Local
E → Enclosing
G → Global
B → Built-in
```

### Card 06
**Q:** LEGB me sabse pehle kaunsa scope search hota hai?

**A:** **Local scope**.

```python
def demo():
    x = 5
    print(x)
```

Python pehle current function ke andar `x` search karega.

### Card 07
**Q:** Enclosing Scope kya hota hai?

**A:** Nested function ke case me outer function ka scope **Enclosing Scope** hota hai.

```python
def outer():
    x = 20

    def inner():
        print(x)

    inner()

outer()
```

Output:

```text
20
```

### Card 08
**Q:** Global Scope ka example likho.

**A:**

```python
x = 50

def show():
    print(x)

show()
```

Output:

```text
50
```

### Card 09
**Q:** Built-in Scope kya hota hai?

**A:** Python ke predefined names/functions ka scope.

```python
numbers = [5, 3, 1]

print(len(numbers))
```

Yahan `len()` built-in function hai.

### Card 10
**Q:** Python variable `x` ko kis order me search karega?

**A:**

```text
Local
↓
Enclosing
↓
Global
↓
Built-in
```

### Card 11
**Q:** Function ke andar global variable ko directly modify kar sakte hain?

**A:** Normally nahi.

```python
count = 0

def increase():
    count += 1
```

Isse:

```text
UnboundLocalError
```

aa sakta hai.

### Card 12
**Q:** Global variable modify karne ke liye kaunsa keyword use hota hai?

**A:** `global`

```python
count = 0

def increase():
    global count
    count += 1

increase()

print(count)
```

Output:

```text
1
```

### Card 13
**Q:** `global` keyword ka basic syntax kya hai?

**A:**

```python
global variable_name
```

Example:

```python
count = 0

def increase():
    global count
    count += 1
```

### Card 14
**Q:** Same variable name local aur global dono jagah ho to kya hota hai?

**A:** Function ke andar local variable use hota hai.

```python
x = 10

def demo():
    x = 20
    print(x)

demo()
print(x)
```

Output:

```text
20
10
```

### Card 15
**Q:** Function ke andar `x = 20` likhne se kya global `x` change hota hai?

**A:** Nahi.

```python
x = 10

def demo():
    x = 20

demo()

print(x)
```

Output:

```text
10
```

### Card 16
**Q:** Nested function outer variable ko kaise access karta hai?

**A:**

```python
def outer():
    x = 20

    def inner():
        print(x)

    inner()

outer()
```

`inner()` ko `x` enclosing scope me milta hai.

### Card 17
**Q:** Local variable function ke baad accessible kyun nahi hota?

**A:** Kyunki local variable function ke scope/lifetime se associated hota hai.

```python
def test():
    age = 22

test()
print(age)
```

Result:

```text
NameError
```

### Card 18
**Q:** `list` ko variable name banana kyun avoid karna chahiye?

**A:** Kyunki `list` Python ka built-in name hai.

```python
list = [1, 2, 3]
```

Isse built-in `list()` ko override kar diya jata hai.

### Card 19
**Q:** Kin built-in names ko variable name nahi banana chahiye?

**A:**

```text
list
str
sum
len
dict
```

### Card 20
**Q:** `len()` LEGB me kis scope se milta hai?

**A:** **Built-in scope**.

```python
numbers = [1, 2, 3]

print(len(numbers))
```

### Card 21
**Q:** Agar local variable nahi mila to Python kya karega?

**A:** Enclosing scope search karega.

```text
Local
↓
Enclosing
```

### Card 22
**Q:** Agar Local aur Enclosing dono me variable nahi mila to?

**A:** Python Global scope search karega.

```text
Local → Enclosing → Global
```

### Card 23
**Q:** Agar Global me bhi variable nahi mila to?

**A:** Python Built-in scope check karega.

```text
Local
→ Enclosing
→ Global
→ Built-in
```

Agar kahin nahi mila to generally `NameError`.

### Card 24 ⭐
**Q:** Is code ka output kya hoga?

```python
x = 10

def outer():
    x = 20

    def inner():
        print(x)

    inner()

outer()
```

**A:**

```text
20
```

**Why?**

`inner()` me `x` local nahi hai, isliye Python Enclosing Scope me `x = 20` find karta hai. Ye directly **LEGB** ka practical example hai.
"""

dsa_cards = """### Card 01
**Q:** Hash Table kya hai?

**A:** Key → Value pairs store karne wali data structure.

```python
student = {
    "name": "Sachin",
    "age": 22
}
```

### Card 02
**Q:** Hash Table ko aur kis naam se jana jata hai?

**A:**

```text
Hash Map
Dictionary
```

Python me `dict` iska common example hai.

### Card 03
**Q:** Hash Table ka main advantage kya hai?

**A:** Fast:

```text
Search
Insert
Update
Delete
```

Average case me ye operations `O(1)` hote hain.

### Card 04
**Q:** Hash Table me data kis form me store hota hai?

**A:**

```text
Key → Value
```

Example:

```python
{
    "Sachin": 95
}
```

### Card 05
**Q:** Python Dictionary ka example?

**A:**

```python
student = {
    "name": "Sachin",
    "age": 22,
    "course": "Python"
}
```

### Card 06
**Q:** Dictionary se value kaise access karoge?

**A:**

```python
student["name"]
```

Output:

```text
Sachin
```

### Card 07
**Q:** Hash Function kya karta hai?

**A:** Key ko ek index/location me convert karta hai.

```text
Key
 ↓
Hash Function
 ↓
Index
 ↓
Memory Location
 ↓
Value
```

### Card 08
**Q:** Hash Table me insertion kaise karte hain?

**A:**

```python
students = {}

students["Sachin"] = 95
```

### Card 09
**Q:** Hash Table me value search kaise karte hain?

**A:**

```python
print(students["Sachin"])
```

Output:

```text
95
```

### Card 10
**Q:** Dictionary value update kaise karte hain?

**A:**

```python
students["Sachin"] = 100
```

### Card 11
**Q:** Dictionary se key delete kaise karte hain?

**A:**

```python
del students["Sachin"]
```

### Card 12
**Q:** Dictionary me key exist karti hai ya nahi kaise check karoge?

**A:**

```python
if "Sachin" in students:
    print("Found")
```

### Card 13
**Q:** Average Hash Table lookup complexity kya hai?

**A:**

```text
O(1)
```

### Card 14
**Q:** Hash Table insertion ki average complexity?

**A:**

```text
O(1)
```

### Card 15
**Q:** Hash Table deletion ki average complexity?

**A:**

```text
O(1)
```

### Card 16
**Q:** Hash Table ka worst-case complexity kya ho sakta hai?

**A:**

```text
O(n)
```

Average:

```text
O(1)
```

### Card 17
**Q:** Hash Collision kya hai?

**A:** Jab **do different keys same index** generate karte hain.

```text
Apple
  ↓
Index 5

Orange
  ↓
Index 5
```

### Card 18
**Q:** Hash Collision handle karne ki kuch techniques?

**A:**

```text
Chaining
Open Addressing
Linear Probing
```

Beginner level par collision ko identify karna enough hai.

### Card 19
**Q:** Hash Table ka real-world example do.

**A:**

```text
Patient ID → Medical Record
```

Ya:

```text
Account Number → Account Details
```

### Card 20
**Q:** Student marks lookup ke liye Hash Map kaise use karoge?

**A:**

```python
marks = {
    "Amit": 91,
    "Sachin": 98,
    "Riya": 87
}

print(marks["Sachin"])
```

Output:

```text
98
```

### Card 21
**Q:** Agar student dictionary me nahi hai to safe lookup ka idea kya hai?

**A:**

```python
if name in marks:
    print(marks[name])
else:
    print("Student Not Found")
```

### Card 22
**Q:** Hash Table kab useful hoti hai?

**A:** Jab hume kisi **key ke basis par fast lookup** karna ho.

Examples:

```text
Username → Profile
Patient ID → Record
Student Name → Marks
Account Number → Details
```

### Card 23
**Q:** Hash Table aur normal linear search me basic difference kya hai?

**A:** Linear search generally elements ko one-by-one check karta hai, jabki Hash Table key ke through fast lookup provide karti hai.

Average Hash lookup:

```text
O(1)
```

### Card 24 ⭐
**Q:** Phone Book ko Hash Map se kaise represent karoge?

**A:**

```python
phone_book = {
    "Sachin": "9876543210",
    "Amit": "9123456780",
    "Riya": "9988776655"
}

name = input("Enter name: ")

if name in phone_book:
    print(phone_book[name])
else:
    print("Contact Not Found")
```

Ye directly Day 008 ke **Phone Book Application** concept ko practice karata hai.
"""

sql_cards = """### Card 01
**Q:** SQL Window Function kya hota hai?

**A:** Aisi function jo related rows par calculation karti hai **lekin result me individual rows ko retain rakhti hai**.

### Card 02
**Q:** Window Function aur `GROUP BY` me main difference?

**A:**

`GROUP BY` rows ko combine karta hai.

Window Function rows ko combine nahi karta.

### Card 03
**Q:** Window Function ka basic syntax?

**A:**

```sql
FUNCTION() OVER(...)
```

Example:

```sql
ROW_NUMBER() OVER()
```

### Card 04
**Q:** `OVER()` ka purpose kya hai?

**A:** SQL ko batata hai ki Window Function ko rows par kaise apply karna hai.

Isme commonly:

```sql
ORDER BY
PARTITION BY
```

use hote hain.

### Card 05
**Q:** Basic `ROW_NUMBER()` query likho.

**A:**

```sql
SELECT
    name,
    salary,
    ROW_NUMBER() OVER(ORDER BY salary DESC) AS row_no
FROM employees;
```

### Card 06
**Q:** `ROW_NUMBER()` kya karta hai?

**A:** Har row ko **unique sequential number** deta hai.

```text
1
2
3
4
```

### Card 07
**Q:** Agar do employees ki salary same ho to `ROW_NUMBER()` kya karega?

**A:** Dono ko different row numbers dega.

Example:

```text
Sachin  80000 → 1
Ankit   80000 → 2
```

### Card 08
**Q:** `RANK()` kya karta hai?

**A:** Equal values ko same rank deta hai aur tie ke baad rank skip karta hai.

```text
80000 → 1
80000 → 1
65000 → 3
50000 → 4
```

### Card 09
**Q:** `DENSE_RANK()` kya karta hai?

**A:** Equal values ko same rank deta hai **lekin next rank skip nahi karta**.

```text
80000 → 1
80000 → 1
65000 → 2
50000 → 3
```

### Card 10
**Q:** `ROW_NUMBER()` vs `RANK()`?

**A:**

```text
ROW_NUMBER()
→ duplicate values ko same number nahi deta

RANK()
→ duplicate values ko same rank deta
→ gap create karta
```

### Card 11
**Q:** `RANK()` vs `DENSE_RANK()`?

**A:**

```text
RANK()
1
1
3

DENSE_RANK()
1
1
2
```

`RANK()` gap karta hai; `DENSE_RANK()` nahi.

### Card 12
**Q:** Teeno functions ko ek line me compare karo.

**A:**

```text
ROW_NUMBER → unique numbers
RANK       → ties + gaps
DENSE_RANK → ties + no gaps
```

### Card 13
**Q:** `PARTITION BY` kya karta hai?

**A:** Data ko groups me divide karta hai aur har group ke andar Window Function apply hota hai.

### Card 14
**Q:** Department-wise ranking ka query likho.

**A:**

```sql
SELECT
    department,
    name,
    salary,
    RANK() OVER(
        PARTITION BY department
        ORDER BY salary DESC
    ) AS rank
FROM employees;
```

### Card 15
**Q:** `ORDER BY salary DESC` ka purpose kya hai?

**A:** Highest salary ko pehle rank karna.

```text
80000
65000
50000
```

### Card 16
**Q:** Highest salary ko rank 1 kaise doge?

**A:**

```sql
RANK() OVER(
    ORDER BY salary DESC
)
```

### Card 17
**Q:** `PARTITION BY department` ka practical meaning?

**A:** Har department ki ranking alag start hogi.

```text
IT:
Sachin → 1
Riya   → 2

Sales:
Amit   → 1
Ankit  → 2
```

### Card 18
**Q:** Window Function ka common real-world use?

**A:**

```text
Leaderboards
Salary Ranking
Top Products
Banking Rankings
Sales Dashboards
```

### Card 19
**Q:** Top-selling products rank karne ke liye Window Function useful hai?

**A:** Haan.

Concept:

```sql
RANK() OVER(
    ORDER BY sales DESC
)
```

### Card 20
**Q:** Company-wide employee salary ranking query?

**A:**

```sql
SELECT
    name,
    salary,
    RANK() OVER(
        ORDER BY salary DESC
    ) AS salary_rank
FROM employees;
```

### Card 21
**Q:** Department-wise salary ranking aur company-wide ranking me difference?

**A:**

```sql
-- Company-wide
RANK() OVER(ORDER BY salary DESC)

-- Department-wise
RANK() OVER(
    PARTITION BY department
    ORDER BY salary DESC
)
```

### Card 22
**Q:** Kaunsa function always unique number deta hai?

**A:**

```sql
ROW_NUMBER()
```

### Card 23
**Q:** Kaunsa function ties ke baad number skip karta hai?

**A:**

```sql
RANK()
```

Example:

```text
1
1
3
```

### Card 24 ⭐
**Q:** Ek query me ROW_NUMBER, RANK aur DENSE_RANK kaise use karoge?

**A:**

```sql
SELECT
    name,
    salary,

    ROW_NUMBER() OVER(
        ORDER BY salary DESC
    ) AS row_no,

    RANK() OVER(
        ORDER BY salary DESC
    ) AS rank_no,

    DENSE_RANK() OVER(
        ORDER BY salary DESC
    ) AS dense_rank_no

FROM employees;
```

Ye Day 008 ke **Employee Performance Dashboard** ka core pattern hai.
"""

linux_cards = """### Card 01
**Q:** cURL kya hai?

**A:** Command-line tool jo HTTP requests bhejne aur web servers/API ke saath communicate karne ke liye use hota hai.

### Card 02
**Q:** cURL ka basic syntax?

**A:**

```bash
curl <URL>
```

### Card 03
**Q:** Kisi API se GET data kaise fetch karoge?

**A:**

```bash
curl https://jsonplaceholder.typicode.com/posts/1
```

### Card 04
**Q:** cURL se GitHub API ko kaise call kar sakte ho?

**A:**

```bash
curl https://api.github.com
```

### Card 05
**Q:** GET request kya karti hai?

**A:** Server se data fetch karti hai.

```bash
curl https://example.com/api/users
```

### Card 06
**Q:** File ko original filename ke saath download karne ka command?

**A:**

```bash
curl -O https://example.com/file.zip
```

### Card 07
**Q:** `-O` ka purpose kya hai?

**A:** Remote file ko uske **original filename** ke saath save karta hai.

### Card 08
**Q:** Custom filename ke saath file kaise download karoge?

**A:**

```bash
curl -o notes.txt https://example.com/file.txt
```

### Card 09
**Q:** `-o` ka purpose?

**A:** Output ko custom filename ke saath save karna.

```bash
curl -o output.json <URL>
```

### Card 10
**Q:** Sirf HTTP headers kaise dekhoge?

**A:**

```bash
curl -I https://google.com
```

### Card 11
**Q:** `-I` kya karta hai?

**A:** HTTP response ke headers display karta hai.

### Card 12
**Q:** Redirect follow karne ke liye kaunsa option?

**A:**

```bash
-L
```

Example:

```bash
curl -L https://github.com
```

### Card 13
**Q:** POST request ka basic cURL structure?

**A:**

```bash
curl -X POST <URL>
```

### Card 14
**Q:** `-X` ka purpose?

**A:** HTTP method specify karta hai.

```bash
-X GET
-X POST
-X PUT
-X DELETE
```

### Card 15
**Q:** cURL me HTTP header kaise bhejte hain?

**A:**

```bash
-H "Content-Type: application/json"
```

`-H` header specify karta hai.

### Card 16
**Q:** Request body send karne ke liye kaunsa option?

**A:**

```bash
-d
```

Example:

```bash
-d '{"name":"Sachin"}'
```

### Card 17
**Q:** JSON POST request ka complete example?

**A:**

```bash
curl -X POST https://jsonplaceholder.typicode.com/posts \\
-H "Content-Type: application/json" \\
-d '{"title":"Hello","body":"Learning cURL"}'
```

### Card 18
**Q:** cURL me API key kaise send karte hain?

**A:**

```bash
-H "Authorization: Bearer YOUR_API_KEY"
```

Real API key ko source code ya public repository me expose nahi karna chahiye.

### Card 19
**Q:** HTTP 200 ka meaning?

**A:**

```text
Success
```

### Card 20
**Q:** HTTP 201 ka meaning?

**A:**

```text
Created
```

### Card 21
**Q:** HTTP 400, 401 aur 403 ka meaning?

**A:**

```text
400 → Bad Request
401 → Unauthorized
403 → Forbidden
```

### Card 22
**Q:** HTTP 404 aur 500 ka meaning?

**A:**

```text
404 → Not Found
500 → Internal Server Error
```

### Card 23
**Q:** cURL AI developers ke liye important kyun hai?

**A:** AI APIs ko terminal se directly test kar sakte ho.

```text
AI API
↓
HTTP Request
↓
cURL
↓
Terminal
```

Curriculum me OpenAI, Gemini aur Claude jaise AI APIs ko real-world examples ke roop me diya gaya hai.

### Card 24 ⭐
**Q:** Ek practical API testing command likho jisme POST + JSON + Header + Body ho.

**A:**

```bash
curl -X POST https://api.example.com/v1/chat \\
-H "Authorization: Bearer YOUR_API_KEY" \\
-H "Content-Type: application/json" \\
-d '{"message":"Hello AI"}'
```

Is pattern ko samajhne se tu actual REST/AI API requests padhna aur banana start kar sakta hai.
"""

path = r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day008.json"

with open(path, "r", encoding="utf-8") as f:
    data = json.load(f)

for mission in data["missions"]:
    if mission["id"] == "python_mission":
        for task in mission["tasks"]:
            if task["id"] == "08":
                task["content"] = python_cards
    elif mission["id"] == "dsa_mission":
        for task in mission["tasks"]:
            if task["id"] == "08":
                task["content"] = dsa_cards
    elif mission["id"] == "sql_mission":
        for task in mission["tasks"]:
            if task["id"] == "08":
                task["content"] = sql_cards
    elif mission["id"] == "linux_mission":
        for task in mission["tasks"]:
            if task["id"] == "08":
                task["content"] = linux_cards

with open(path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print("Flashcards updated successfully.")
