import re

filepath = 'src/components/learning/diagrams/ArithmeticToolkit.tsx'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the options.map block
old_block = """                {options.map((opt, i) => (
                  <motion.button 
                    key={i} disabled={phase !== 'PREDICT'} 
                    onClick={() => {
                      if (opt === exactResult.toString()) {
                        setPrediction(opt);
                        setErrorOpt(null);
                      } else {
                        setErrorOpt(opt);
                        setTimeout(() => setErrorOpt(null), 500);
                      }
                    }}
                    animate={errorOpt === opt ? { x: [-10, 10, -10, 10, 0] } : {}}
                    transition={{ duration: 0.4 }}
                    style={{
                      padding: '16px', borderRadius: '12px', 
                      border: errorOpt === opt ? '2px solid #ef4444' : (prediction === opt ? `2px solid ${activeColor}` : '1px solid #334155'),
                      background: errorOpt === opt ? 'rgba(239, 68, 68, 0.2)' : (prediction === opt ? `${activeColor}20` : '#1e293b'),
                      color: errorOpt === opt ? '#ef4444' : '#fff', fontSize: '1.1rem', fontFamily: 'monospace', fontWeight: 700, cursor: phase === 'PREDICT' ? 'pointer' : 'default',
                      opacity: phase !== 'PREDICT' && prediction !== opt ? 0.4 : 1, transition: 'all 0.2s'
                    }}
                  >
                    {opt}
                  </motion.button>
                ))}"""

new_block = """                {options.map((opt, i) => {
                  const isCorrectOpt = opt === exactResult.toString();
                  const isSelected = prediction === opt;
                  const isDone = phase === 'DONE';

                  let border = '1px solid #334155';
                  let bg = '#1e293b';
                  let color = '#fff';

                  if (isDone) {
                    if (isCorrectOpt) {
                      border = '2px solid #10b981';
                      bg = 'rgba(16, 185, 129, 0.2)';
                      color = '#10b981';
                    } else if (isSelected) {
                      border = '2px solid #ef4444';
                      bg = 'rgba(239, 68, 68, 0.2)';
                      color = '#ef4444';
                    }
                  } else {
                    if (isSelected) {
                      border = `2px solid ${activeColor}`;
                      bg = `${activeColor}20`;
                    }
                  }

                  let opacity = 1;
                  if (phase !== 'PREDICT' && !isSelected && !(isDone && isCorrectOpt)) opacity = 0.4;

                  return (
                    <motion.button 
                      key={i} disabled={phase !== 'PREDICT'} 
                      onClick={() => setPrediction(opt)}
                      style={{
                        padding: '16px', borderRadius: '12px', 
                        border, background: bg, color, fontSize: '1.1rem', fontFamily: 'monospace', fontWeight: 700, cursor: phase === 'PREDICT' ? 'pointer' : 'default',
                        opacity, transition: 'all 0.2s'
                      }}
                    >
                      {opt}
                    </motion.button>
                  );
                })}"""

content = content.replace(old_block, new_block)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Done replacing options block!")
