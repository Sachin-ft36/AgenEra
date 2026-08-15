import os
import glob
import re

files = glob.glob('src/components/learning/**/*.tsx', recursive=True)

for f in files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    original_content = content
    
    # 1. Reduce main H1 sizes
    content = content.replace("fontSize: '2.8rem'", "fontSize: '2.25rem'")
    content = content.replace('text-4xl', 'text-3xl')
    
    # 2. Reduce subtitle p tags and H2/H3
    content = content.replace("fontSize: '1.25rem'", "fontSize: '1.1rem'")
    content = content.replace("fontSize: '1.2rem'", "fontSize: '1.1rem'")
    
    # 3. Reduce tailwind text sizes
    content = content.replace('"text-xl', '"text-lg')
    content = content.replace(' className="text-xl', ' className="text-lg')
    
    # 4. Standardize labels in diagrams if they missed it
    # We will do a generic replacement for the labels to be sure
    def label_repl(m):
        return f'<div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">\n          {m.group(1).strip()}\n        </div>'
    
    pattern = r'<div[^>]*style={{[^}]*letterSpacing:\s*\'2px\'[^}]*}}[^>]*>\s*(SECTION\s*\d+.*?|Section\s*\d+.*?)\s*</div>'
    content = re.sub(pattern, label_repl, content, count=0, flags=re.IGNORECASE | re.DOTALL)
    
    if content != original_content:
        with open(f, 'w', encoding='utf-8') as file:
            file.write(content)
        print(f"Updated {f}")

print("Done shrinking text!")
