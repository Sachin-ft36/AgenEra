import os
import glob
import re

files = glob.glob('src/components/learning/*.tsx')

# We want to replace the first <h1> tag in the file (which is the Hero heading)
# with a standardized inline style.
standard_h1 = '<h1 style={{ fontSize: \'2.8rem\', fontWeight: 900, letterSpacing: \'-1.5px\', marginTop: 0, marginBottom: \'16px\', color: \'#f8fafc\', lineHeight: 1.2 }}>'

# Files to skip
skip_files = ['Documentation.tsx', 'Quiz.tsx', 'ProjectBriefView.tsx', 'Sidebar.tsx']

for f in files:
    filename = os.path.basename(f)
    if filename in skip_files:
        continue
        
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # Replace the FIRST <h1 ...> tag found
    # Using a non-greedy match for the tag attributes
    # The pattern looks for <h1 followed by space, any chars, and >
    
    # re.sub with count=1 replaces only the first occurrence
    new_content = re.sub(r'<h1[^>]*>', standard_h1, content, count=1)
    
    if new_content != content:
        with open(f, 'w', encoding='utf-8') as file:
            file.write(new_content)
        print(f"Updated {filename}")

print("Done!")
