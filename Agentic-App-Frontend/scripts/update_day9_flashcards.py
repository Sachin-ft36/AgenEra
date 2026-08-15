import json

python_fc = [
    {"q": "Python slicing kya hai?", "a": "```python\nsequence[start:stop:step]\n```\nSequence ka selected portion extract karna."},
    {"q": "Basic list slice ka output kya hoga?\n```python\nnums = [10, 20, 30, 40, 50]\nprint(nums[1:4])\n```", "a": "```text\n[20, 30, 40]\n```"},
    {"q": "Stop index include hota hai?", "a": "Nahi. `stop` exclusive hota hai."},
    {"q": "`nums[:3]` kya karta hai?", "a": "Beginning se index `3` se pehle tak elements leta hai.\n```python\nnums[:3]\n```"},
    {"q": "`nums[3:]` kya karta hai?", "a": "Index `3` se end tak elements leta hai."},
    {"q": "Step parameter kya karta hai?", "a": "Selected elements ke beech jump/interval control karta hai.\n```python\nnums[::2]\n```"},
    {"q": "Output predict karo:\n```python\nnums = [1, 2, 3, 4, 5, 6]\nprint(nums[::2])\n```", "a": "```text\n[1, 3, 5]\n```"},
    {"q": "Negative indexing ka kya meaning hai?", "a": "Sequence ke end se counting.\n```python\nnums[-1]\n```\nlast element deta hai."},
    {"q": "Last 3 elements kaise nikaloge?", "a": "```python\nnums[-3:]\n```"},
    {"q": "First 3 elements kaise nikaloge?", "a": "```python\nnums[:3]\n```"},
    {"q": "List reverse kaise karoge?", "a": "```python\nnums[::-1]\n```"},
    {"q": "`[::-1]` ko break karke samjhao.", "a": "```text\nstart → omitted\nstop  → omitted\nstep  → -1\n```\nIsliye sequence end se beginning ki taraf read hota hai."},
    {"q": "Output predict karo:\n```python\ntext = \"Python\"\nprint(text[::-1])\n```", "a": "```text\nnohtyP\n```"},
    {"q": "Kya slicing original list ko modify karti hai?", "a": "Normally nahi. Slicing ek new sequence/copy produce karti hai."},
    {"q": "Original list ko preserve karke reverse copy kaise banaoge?", "a": "```python\nreversed_nums = nums[::-1]\n```"},
    {"q": "Every second element kaise loge?", "a": "```python\nnums[::2]\n```"},
    {"q": "Har second element end se kaise loge?", "a": "```python\nnums[::-2]\n```"},
    {"q": "Output predict karo:\n```python\nnums = [1, 2, 3, 4, 5]\nprint(nums[-1:-4:-1])\n```", "a": "```text\n[5, 4, 3]\n```"},
    {"q": "String par slicing kaam karti hai?", "a": "Haan.\n```python\n\"Programming\"[0:6]\n```"},
    {"q": "Tuple par slicing kaam karti hai?", "a": "Haan.\n```python\nsubjects = (\"Python\", \"SQL\", \"DSA\", \"Git\")\nsubjects[1:3]\n```\nResult:\n```text\n(\"SQL\", \"DSA\")\n```"},
    {"q": "Email se username slicing se kaise extract karoge?\n```python\nemail = \"sachin@gmail.com\"\n```", "a": "```python\nemail[:6]\n```"},
    {"q": "Slicing ka general syntax kya hai?", "a": "```text\n[start : stop : step]\n```"},
    {"q": "🔥 `nums[2:8:2]` ka meaning kya hai?", "a": "Index `2` se start, index `8` se pehle stop, aur har 2 positions par element select."},
    {"q": "🔥 Slicing me sabse common mistakes kya hain?", "a": "* `stop` ko inclusive samajhna\n* negative index confuse karna\n* `step = 0` use karna\n* reverse slicing ka direction bhoolna\n* unnecessary loops use karna jab simple slicing sufficient ho"}
]

dsa_fc = [
    {"q": "Two Sum problem kya hai?", "a": "Array me do numbers find karna jinka sum target ke equal ho aur normally unke indices return karna."},
    {"q": "Example:\n```python\nnums = [2, 7, 11, 15]\ntarget = 9\n```\nAnswer?", "a": "```text\n[0, 1]\n```"},
    {"q": "Brute-force Two Sum ka idea kya hai?", "a": "Har possible pair check karo."},
    {"q": "Brute-force Two Sum ki time complexity?", "a": "```text\nO(n²)\n```"},
    {"q": "Optimized Two Sum me kaunsa data structure use hota hai?", "a": "HashMap / Python dictionary."},
    {"q": "Complement kya hota hai?", "a": "```python\ncomplement = target - current\n```"},
    {"q": "Agar target `10` aur current number `4` hai, complement?", "a": "```text\n6\n```"},
    {"q": "HashMap me kya store karte hain?", "a": "```text\nnumber → index\n```"},
    {"q": "Example:\n```python\nnums = [2, 7]\n```\n2 process hone ke baad map?", "a": "```python\n{2: 0}\n```"},
    {"q": "Current number `7`, target `9`. Complement?", "a": "```text\n2\n```\nAgar `2` map me already hai, pair mil gaya."},
    {"q": "Optimized Two Sum ki average time complexity?", "a": "```text\nO(n)\n```"},
    {"q": "Optimized Two Sum ki space complexity?", "a": "```text\nO(n)\n```"},
    {"q": "Duplicates ka example:\n```python\nnums = [3, 3]\ntarget = 6\n```\nAnswer?", "a": "```text\n[0, 1]\n```"},
    {"q": "Negative numbers Two Sum me work karte hain?", "a": "Haan.\n```python\n[-3, 4, 3, 90]\ntarget = 0\n```\nAnswer:\n```text\n[0, 2]\n```"},
    {"q": "No solution hone par kya return kar sakte hain?", "a": "```python\n[]\n```\nya problem specification ke according `None`."},
    {"q": "Two Sum ko function kaise define karoge?", "a": "```python\ndef two_sum(nums, target):\n    pass\n```"},
    {"q": "HashMap solution brute force se faster kyun hai?", "a": "Har current number ke complement ko dictionary me direct lookup kar sakte hain instead of every possible pair checking."},
    {"q": "Python dictionary lookup average-case complexity?", "a": "```text\nO(1)\n```"},
    {"q": "Dry run:\n```python\nnums = [2, 7, 11]\ntarget = 9\n```\nFirst iteration me map me kya hoga?", "a": "```text\n{}\n```\n2 ka complement 7 hai, nahi mila → `2:0` store."},
    {"q": "Second iteration me 7 ka complement?", "a": "```text\n9 - 7 = 2\n```\n2 already map me hai → answer `[0, 1]`."},
    {"q": "Two Sum me values store karna important hai ya indices?", "a": "Standard Two Sum me **value → index** mapping useful hoti hai kyunki final answer indices chahiye."},
    {"q": "Brute force aur HashMap approach compare karo.", "a": "```text\nBrute Force → O(n²)\nHashMap     → O(n)\n```\nHashMap extra space use karta hai."},
    {"q": "🔥 HashMap approach me `seen` dictionary ka role kya hai?", "a": "Previously processed numbers ko remember karna, taaki future element ka complement immediately lookup ho sake."},
    {"q": "🔥 Interview me Two Sum explain karte waqt sabse important 4 points?", "a": "```text\n1. Complement = target - current\n2. HashMap me value → index\n3. Average lookup O(1)\n4. Overall time O(n), space O(n)\n```"}
]

sql_fc = [
    {"q": "JSON kya hai?", "a": "Structured data store/exchange karne ka lightweight format."},
    {"q": "PostgreSQL me JSON ke liye kaunse main data types hain?", "a": "```text\nJSON\nJSONB\n```"},
    {"q": "JSONB ka main advantage?", "a": "Binary storage, faster searching aur indexing support."},
    {"q": "Production me JSONB commonly preferred kyun hai?", "a": "Efficient querying aur indexing ki wajah se."},
    {"q": "JSONB column kaise create karoge?", "a": "```sql\nCREATE TABLE users (\n    id SERIAL PRIMARY KEY,\n    profile JSONB\n);\n```"},
    {"q": "JSON data insert kaise karoge?", "a": "```sql\nINSERT INTO users(profile)\nVALUES (\n    '{\"name\":\"Sachin\",\"age\":22}'\n);\n```"},
    {"q": "`->` operator kya karta hai?", "a": "JSON value/object return karta hai.\n```sql\nprofile -> 'name'\n```"},
    {"q": "`->>` operator kya karta hai?", "a": "JSON value ko plain text ke roop me return karta hai.\n```sql\nprofile ->> 'name'\n```"},
    {"q": "`->` aur `->>` ka difference?", "a": "```text\n->  → JSON\n->> → Text\n```"},
    {"q": "Given:\n```json\n{\n  \"name\": \"Sachin\"\n}\n```\nName text ke form me kaise retrieve karoge?", "a": "```sql\nprofile ->> 'name'\n```"},
    {"q": "Nested JSON kya hota hai?", "a": "JSON ke andar another object.\n```json\n{\n  \"address\": {\n    \"city\": \"Rewa\"\n  }\n}\n```"},
    {"q": "Nested JSON ko path ke through access karne ke liye kaunse operators important hain?", "a": "```text\n#>\n#>>\n```"},
    {"q": "`#>` kya return karta hai?", "a": "Nested JSON value/object."},
    {"q": "`#>>` kya return karta hai?", "a": "Nested JSON ko text ke form me."},
    {"q": "Nested city retrieve karo:\n```json\n{\n  \"address\": {\n    \"city\": \"Rewa\"\n  }\n}\n```", "a": "```sql\nprofile #>> '{address,city}'\n```"},
    {"q": "JSON array kya hai?", "a": "JSON ke andar ordered values ka collection.\n```json\n\"skills\": [\"Python\", \"SQL\", \"DSA\"]\n```"},
    {"q": "JSONB me array store kar sakte hain?", "a": "Haan."},
    {"q": "JSONB update ka purpose kya hai?", "a": "Pura JSON object replace kiye bina specific field update karna."},
    {"q": "Student ka age `22` se `23` karna ho to conceptually kya karoge?", "a": "JSONB ke specific key/value ko update karoge, complete document replace nahi."},
    {"q": "JSONB indexing useful kyun hai?", "a": "JSON data par queries ko efficiently search karne ke liye."},
    {"q": "JSON aur JSONB me kaunsa original formatting preserve karta hai?", "a": "`JSON`."},
    {"q": "JSONB data internally kaise store hota hai?", "a": "Binary representation me."},
    {"q": "🔥 `->` kab use karoge aur `->>` kab?", "a": "```text\nJSON/object chahiye → ->\nPlain text chahiye   → ->>\n```"},
    {"q": "🔥 Day 9 JSONB ka practical workflow kya hai?", "a": "```text\nCREATE TABLE\n      ↓\nJSONB column\n      ↓\nINSERT JSON\n      ↓\n-> / ->>\n      ↓\nNested JSON\n      ↓\nUpdate fields\n      ↓\nIndex/query efficiently\n```"}
]

git_fc = [
    {"q": "`git merge` kya karta hai?", "a": "Ek branch ke changes ko current branch me combine karta hai."},
    {"q": "Feature branch ko main me merge karne ka basic workflow?", "a": "```bash\ngit switch main\ngit merge feature-login\n```"},
    {"q": "`git rebase` kya karta hai?", "a": "Current branch ke commits ko target branch ke latest commits ke upar replay karta hai."},
    {"q": "Rebase ka major benefit?", "a": "Cleaner, more linear commit history."},
    {"q": "Merge vs Rebase?", "a": "```text\nMerge\n→ History preserve\n→ Merge commit possible\n\nRebase\n→ Commits replay\n→ Linear history\n→ History rewrite\n```"},
    {"q": "Feature branch ko main ke latest commits par rebase kaise karoge?", "a": "```bash\ngit switch feature-login\ngit rebase main\n```"},
    {"q": "Rebase history rewrite kyun kehlaata hai?", "a": "Commits ko naye parent/base par replay karke naye commit identities/history create ho sakti hain."},
    {"q": "Interactive rebase ka command?", "a": "```bash\ngit rebase -i HEAD~5\n```"},
    {"q": "Interactive rebase me `pick` kya karta hai?", "a": "Commit ko normally retain karta hai."},
    {"q": "`squash` kya karta hai?", "a": "Ek commit ke changes ko previous commit ke saath combine karta hai."},
    {"q": "`reword` kya karta hai?", "a": "Commit ka message change karne deta hai."},
    {"q": "Interactive rebase se commit history me kya clean kar sakte ho?", "a": "```text\nReorder\nSquash\nReword\n```"},
    {"q": "Rebase ke dauran conflict kyun aata hai?", "a": "Jab replayed changes aur target branch ke changes same/conflicting part ko modify karte hain."},
    {"q": "Conflict hone par first step?", "a": "Conflict file open karke manually resolve karo."},
    {"q": "Conflict resolve karne ke baad?", "a": "```bash\ngit add .\ngit rebase --continue\n```"},
    {"q": "Ongoing rebase cancel kaise karoge?", "a": "```bash\ngit rebase --abort\n```"},
    {"q": "`git rebase --continue` kab use hota hai?", "a": "Conflict resolve aur changes stage karne ke baad."},
    {"q": "`git rebase --abort` kya karta hai?", "a": "Ongoing rebase ko cancel karke pre-rebase state ki taraf return karta hai."},
    {"q": "Shared branch par rebase risky kyun hai?", "a": "Published history rewrite ho sakti hai aur teammates ke existing histories se conflict ho sakta hai."},
    {"q": "Private feature branch par rebase generally useful kyun hai?", "a": "Feature history ko clean/linear rakhne ke liye."},
    {"q": "Pull Request se pehle interactive rebase ka practical use?", "a": "Messy commits ko squash/reword karke clean professional history banana."},
    {"q": "Kab Merge prefer karna useful ho sakta hai?", "a": "Jab branch history preserve karni ho aur shared/public history rewrite nahi karni ho."},
    {"q": "🔥 Kab Rebase prefer kar sakte ho?", "a": "Private/unshared feature branch ko latest base par clean linear history ke saath update karne ke liye."},
    {"q": "🔥 Professional Git workflow yaad rakho:", "a": "```text\nFeature branch\n      ↓\nWork + commits\n      ↓\nLatest main\n      ↓\nRebase (if appropriate)\n      ↓\nResolve conflicts\n      ↓\nClean history\n      ↓\nPull Request\n```"}
]

path = r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day009.json"

with open(path, "r", encoding="utf-8") as f:
    data = json.load(f)

for mission in data["missions"]:
    if mission["id"] == "python_mission":
        for t in mission["tasks"]:
            if t["id"] == "08":
                t["flashcards"] = python_fc
    elif mission["id"] == "dsa_mission":
        for t in mission["tasks"]:
            if t["id"] == "08":
                t["flashcards"] = dsa_fc
    elif mission["id"] == "sql_mission":
        for t in mission["tasks"]:
            if t["id"] == "08":
                t["flashcards"] = sql_fc
    elif mission["id"] in ["linux_mission", "git_mission"]:
        for t in mission["tasks"]:
            if t["id"] == "08":
                t["flashcards"] = git_fc

with open(path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print("Day 9 Flashcards updated successfully.")
