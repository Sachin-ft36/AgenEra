import sqlite3
import os

print("🐍 Python Environment Active!")

# 1. Check & read file created by Linux Bash
if os.path.exists('hello_linux.txt'):
    with open('hello_linux.txt', 'r') as f:
        print("📄 Read from Linux:", f.read().strip())
else:
    print("❌ Cannot find hello_linux.txt (Run the bash script first!)")

# 2. Create & Write to a SQLite Database
print("🗄️ Connecting to shared_db.db...")
conn = sqlite3.connect('shared_db.db')
cursor = conn.cursor()

cursor.execute("CREATE TABLE IF NOT EXISTS integration_logs (id INTEGER PRIMARY KEY, message TEXT, source TEXT);")
cursor.execute("INSERT INTO integration_logs (message, source) VALUES ('Python was here!', 'Python Script');")
conn.commit()

print("✅ Successfully wrote data to shared_db.db!")
conn.close()
