import re

filepath = 'src/components/learning/diagrams/ValueTypeOperationResultBlock.tsx'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Make gap smaller
content = content.replace("gap: '16px' }", "gap: '8px' }")

# Make padding smaller
content = content.replace("padding: '16px'", "padding: '10px'")
content = content.replace("padding: '12px 24px'", "padding: '8px 16px'")
content = content.replace("marginBottom: '24px'", "marginBottom: '12px'")

# Make font sizes smaller
content = content.replace("fontSize: '1.5rem'", "fontSize: '1.2rem'")
content = content.replace("fontSize: '1.1rem'", "fontSize: '1rem'")

# Make arrows smaller
content = content.replace("size={20}", "size={16}")
content = content.replace("size={14}", "size={12}")

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Done shrinking pipeline blocks!")
