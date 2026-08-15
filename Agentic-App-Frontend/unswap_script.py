import os
import glob
import re

files = glob.glob('src/components/learning/*.tsx')

for f in files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # We want to swap the H1 and the SECTION div back.
    # Current state: H1 is followed by the SECTION div.
    # Pattern to match:
    # <h1 ...>...</h1>
    # <div ...>SECTION 0X</div>
    
    pattern = r'(<h1[^>]*?>.*?</h1>)\s*(<div[^>]*?>\s*(?:SECTION|Section)\s*\d+.*?</div>)'
    
    # We want to replace it with Block 2 followed by Block 1
    new_content = re.sub(pattern, r'\2\n        \1', content, flags=re.IGNORECASE | re.DOTALL)
    
    if new_content != content:
        with open(f, 'w', encoding='utf-8') as file:
            file.write(new_content)
        print(f"Reverted {f}")

print("Done!")
