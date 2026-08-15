import glob

files = glob.glob('src/components/learning/**/*.tsx', recursive=True)

for f in files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    original = content
    
    # Hero wrapper margin bottoms
    content = content.replace("marginBottom: '60px'", "marginBottom: '24px'")
    content = content.replace("marginBottom: '40px'", "marginBottom: '24px'")
    
    # Subtitle margins
    content = content.replace("margin: '0 0 24px 0'", "margin: '0 0 12px 0'")
    content = content.replace('mb-[60px]', 'mb-[24px]')
    content = content.replace('mb-8', 'mb-4')
    
    if content != original:
        with open(f, 'w', encoding='utf-8') as file:
            file.write(content)
        print(f"Updated {f}")

print("Done reducing gaps!")
