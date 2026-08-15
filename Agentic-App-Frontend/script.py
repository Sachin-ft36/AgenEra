import os
import glob
import re

files = glob.glob('src/components/learning/*.tsx')
new_style = 'style={{ textAlign: \'center\', marginBottom: \'60px\', paddingTop: \'40px\', fontFamily: \'"Inter", sans-serif\' }}'

for f in files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # Replace style={{ textAlign: 'center', marginBottom: '10px'... }} and variants
    content = re.sub(r'style=\{\{\s*textAlign:\s*[\'\"]center[\'\"],.*?marginBottom:.*?(?:px|rem).*?\}\}', new_style, content)
    
    # For DebugStringNumberBoundary.tsx which uses className
    if 'DebugStringNumberBoundary.tsx' in f:
        content = content.replace('className="text-center mb-16"', 'className="text-center mb-[60px] pt-[40px] font-sans"')
        
    with open(f, 'w', encoding='utf-8') as file:
        file.write(content)
print('Done!')
