import re

filepath = 'src/components/learning/diagrams/PredictCalculatorLab.tsx'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update the input styling
old_input = """                <input 
                  type="text" 
                  placeholder="What is the result?" 
                  value={prediction}
                  onChange={(e) => setPrediction(e.target.value)}
                  disabled={revealed}
                  style={{
                    width: '100%', background: '#09090b', border: '2px solid #3f3f46', borderRadius: '12px',
                    padding: '16px 20px', color: '#fff', fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace',
                    textAlign: 'center', outline: 'none', transition: 'all 0.3s',
                    opacity: revealed ? 0.7 : 1
                  }}
                  autoFocus
                />"""

new_input = """                <input 
                  type="text" 
                  placeholder="What is the result?" 
                  value={prediction}
                  onChange={(e) => setPrediction(e.target.value)}
                  disabled={revealed}
                  style={{
                    width: '100%', background: '#09090b', 
                    border: revealed ? (prediction.trim() === current.ans ? '2px solid #10b981' : '2px solid #ef4444') : '2px solid #3f3f46', 
                    borderRadius: '12px',
                    padding: '16px 20px', 
                    color: revealed ? (prediction.trim() === current.ans ? '#10b981' : '#ef4444') : '#fff', 
                    fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace',
                    textAlign: 'center', outline: 'none', transition: 'all 0.3s',
                    opacity: revealed ? 0.9 : 1
                  }}
                  autoFocus
                />
                
                {revealed && (
                  <div style={{ color: prediction.trim() === current.ans ? '#10b981' : '#ef4444', fontSize: '0.9rem', textAlign: 'center', fontWeight: 700, marginTop: '-8px' }}>
                    {prediction.trim() === current.ans ? '✓ Correct Prediction' : '✗ Incorrect Prediction'}
                  </div>
                )}"""

content = content.replace(old_input, new_input)

# 2. Update the explanation title
old_explanation_title = """                    <span style={{ color: '#38bdf8', fontSize: '0.85rem', fontWeight: 700 }}>EXPLANATION</span>"""

new_explanation_title = """                    <span style={{ color: '#38bdf8', fontSize: '0.85rem', fontWeight: 700 }}>
                      {prediction.trim() === current.ans ? 'EXPLANATION' : 'WHY YOUR PREDICTION WAS INCORRECT'}
                    </span>"""

content = content.replace(old_explanation_title, new_explanation_title)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Done updating PredictCalculatorLab!")
