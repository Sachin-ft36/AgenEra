import sqlite3
import csv
import os
import sys

# Force UTF-8 encoding for Windows terminals
sys.stdout.reconfigure(encoding='utf-8')

print("🐍 Python Processor Started")

if not os.path.exists('raw_data.csv'):
    print("❌ Error: raw_data.csv not found! Did you run the bash script first?")
    sys.exit(1)

# Connect to SQLite database
conn = sqlite3.connect('company.db')
cursor = conn.cursor()

# Create table
cursor.execute('''
    CREATE TABLE IF NOT EXISTS employees (
        id INTEGER PRIMARY KEY,
        name TEXT,
        role TEXT,
        salary INTEGER
    )
''')

# Clear existing data just in case
cursor.execute('DELETE FROM employees')

# Read CSV and insert into database
print("📖 Reading raw_data.csv...")
with open('raw_data.csv', 'r') as f:
    reader = csv.DictReader(f)
    count = 0
    for row in reader:
        cursor.execute('INSERT INTO employees (id, name, role, salary) VALUES (?, ?, ?, ?)', 
                       (row['id'], row['name'], row['role'], row['salary']))
        count += 1

conn.commit()
conn.close()

print(f"✅ Successfully inserted {count} records into company.db SQLite database!")
