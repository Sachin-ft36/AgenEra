import os
import glob

files = glob.glob('src/components/learning/*.tsx')

for f in files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # We want to add fontFamily: '"Inter", sans-serif' to the H1 inline style
    old_h1 = "style={{ fontSize: '2.8rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2 }}"
    new_h1 = "style={{ fontSize: '2.8rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '\"Inter\", sans-serif' }}"
    
    new_content = content.replace(old_h1, new_h1)
    
    if new_content != content:
        with open(f, 'w', encoding='utf-8') as file:
            file.write(new_content)
        print(f"Updated {f}")

print("Done!")
