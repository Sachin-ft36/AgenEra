import os
import glob
import re

files = glob.glob('src/components/learning/*.tsx')

for f in files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # Replace 'py-12' with 'pt-2 pb-12' in outer divs to reduce top margin
    # We only want to replace it in the top level wrappers, but replacing all py-12 in classNames is generally safe here for hero sections
    new_content = content.replace(' py-12 ', ' pt-2 pb-12 ')
    new_content = new_content.replace('"py-12 ', '"pt-2 pb-12 ')
    new_content = new_content.replace(' py-12"', ' pt-2 pb-12"')
    
    if new_content != content:
        with open(f, 'w', encoding='utf-8') as file:
            file.write(new_content)
        print(f"Updated {f}")

print("Done!")
