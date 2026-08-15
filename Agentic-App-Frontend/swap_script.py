import os
import glob
import re

files = glob.glob('src/components/learning/*.tsx')

for f in files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # We want to swap the SECTION div and the H1.
    # Pattern to match the section div. It looks like:
    # <div ...>SECTION 0X</div> or <div ...>Section 0X</div>
    # followed by <h1 ...>...</h1>
    
    # Let's use a very general pattern that captures both blocks
    # Block 1: the div containing "SECTION" or "Section"
    # Block 2: the h1 following it
    
    pattern = r'(<div[^>]*?>\s*(?:SECTION|Section)\s*\d+.*?</div>)\s*(<h1[^>]*?>.*?</h1>)'
    
    # We want to replace it with Block 2 followed by Block 1
    new_content = re.sub(pattern, r'\2\n        \1', content, flags=re.IGNORECASE | re.DOTALL)
    
    # Also adjust the gap ("torda upper kar")
    # Change paddingTop: '40px' to '10px' in the style tag we added earlier
    new_content = new_content.replace("paddingTop: '40px'", "paddingTop: '10px'")
    new_content = new_content.replace("pt-[40px]", "pt-[10px]")
    
    if new_content != content:
        with open(f, 'w', encoding='utf-8') as file:
            file.write(new_content)
        print(f"Updated {f}")

print("Done!")
