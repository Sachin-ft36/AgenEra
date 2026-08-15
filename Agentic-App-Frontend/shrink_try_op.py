import re

filepath = 'src/components/learning/diagrams/ValueTypeOperationResultBlock.tsx'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Shrink TRY AN OPERATION block
content = content.replace("marginBottom: '30px', padding: '20px'", "marginBottom: '16px', padding: '16px'")
content = content.replace("marginBottom: '16px', fontWeight: 700", "marginBottom: '12px', fontWeight: 700")
content = content.replace("gap: '40px'", "gap: '24px'")
content = content.replace("marginBottom: '8px'", "marginBottom: '4px'")
content = content.replace("fontSize: '1.2rem'", "fontSize: '1.1rem'")
content = content.replace("padding: '8px 16px',\\n                            background", "padding: '6px 12px',\\n                            background")
content = content.replace("marginTop: '24px', paddingTop: '24px'", "marginTop: '16px', paddingTop: '16px'")
content = content.replace("marginBottom: '16px', fontWeight: 600", "marginBottom: '12px', fontWeight: 600")
content = content.replace("gap: '24px', flexWrap: 'wrap'", "gap: '16px', flexWrap: 'wrap'")
content = content.replace("padding: '10px 16px'", "padding: '8px 12px'")

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Done shrinking TRY AN OPERATION block!")
