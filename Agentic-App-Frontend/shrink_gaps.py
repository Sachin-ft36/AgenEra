import re

filepath = 'src/components/learning/diagrams/WhatIsAnExpression.tsx'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Reduce large margin bottoms across sections
content = content.replace("marginBottom: '100px'", "marginBottom: '40px'")
content = content.replace("marginBottom: '120px'", "marginBottom: '40px'")
content = content.replace("marginBottom: '80px'", "marginBottom: '40px'")
content = content.replace("marginTop: '70px'", "marginTop: '32px'")
content = content.replace("marginTop: '64px'", "marginTop: '32px'")
content = content.replace("marginBottom: '64px'", "marginBottom: '32px'")

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Done shrinking section gaps in WhatIsAnExpression!")
