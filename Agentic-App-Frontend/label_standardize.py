import os
import glob
import re

files = glob.glob('src/components/learning/*.tsx')
skip_files = ['Documentation.tsx', 'Quiz.tsx', 'ProjectBriefView.tsx', 'Sidebar.tsx']

for f in files:
    filename = os.path.basename(f)
    if filename in skip_files:
        continue
        
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # Find the section label div. It typically contains "SECTION 0" or "Section 0"
    def repl(m):
        # m.group(1) is the content inside the div
        return f'<div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">\n          {m.group(1).strip()}\n        </div>'
        
    # Match <div ...> followed by SECTION 0X followed by </div>
    # Using non-greedy match inside the div to ensure we don't eat too much html
    pattern = r'<div[^>]*?>\s*(SECTION\s*\d+.*?|Section\s*\d+.*?)\s*</div>'
    
    new_content = re.sub(pattern, repl, content, count=1, flags=re.IGNORECASE | re.DOTALL)
    
    if new_content != content:
        with open(f, 'w', encoding='utf-8') as file:
            file.write(new_content)
        print(f"Updated {filename}")

print("Done!")
