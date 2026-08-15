import re

filepath = 'src/components/learning/OperatorMeaningLab.tsx'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

old_block = """            {/* Inspect Prediction */}
            <SectionTitle>8. Inspect Your Prediction</SectionTitle>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              {[
                { title: '10 // 3', pred: predFloor, act: '3', col: COLORS.amber },
                { title: '10 % 3', pred: predMod, act: '1', col: COLORS.red }
              ].map((item, i) => {
                const isCorrect = item.pred.trim() === item.act;
                return (
                  <div key={i} style={{ flex: 1, minWidth: '250px', background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '24px' }}>
                    <div style={{ fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '20px' }}>{item.title}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <span style={{ color: COLORS.subtext }}>Your Prediction:</span>
                      <span style={{ color: isCorrect ? COLORS.green : COLORS.red, fontWeight: 700 }}>
                        {item.pred || '(none)'} {isCorrect ? '✓' : '❌'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: COLORS.subtext }}>Python:</span>
                      <span style={{ color: item.col, fontWeight: 700 }}>{item.act} ✓</span>
                    </div>
                    
                    {!isCorrect && item.pred.trim() !== '' && (
                      <div style={{ marginTop: '20px', padding: '16px', background: 'rgba(59,130,246,0.1)', border: `1px solid rgba(59,130,246,0.2)`, borderRadius: '8px', color: COLORS.blue }}>
                        Good — this is exactly why we test our assumptions! The physical model shows us why Python arrived at its answer.
                      </div>
                    )}
                  </div>
                );
              })}
            </div>"""

new_block = """            {/* Inspect Prediction */}
            <SectionTitle>8. Inspect Your Prediction</SectionTitle>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              {[
                { title: '10 / 3', pred: predDiv, act: '3.3333333333333335', actDisplay: '3.333...', col: COLORS.blue, expName: 'Ordinary division (/) returns exact decimal values. It does not round or drop the decimal.' },
                { title: '10 // 3', pred: predFloor, act: '3', actDisplay: '3', col: COLORS.amber, expName: 'Floor division (//) only counts complete whole groups. You can fit exactly 3 groups of 3 in 10.' },
                { title: '10 % 3', pred: predMod, act: '1', actDisplay: '1', col: COLORS.red, expName: 'Modulo (%) gives the leftover remainder. 10 items minus 3 complete groups of 3 leaves exactly 1 item.' }
              ].map((item, i) => {
                let isCorrect = item.pred.trim() === item.act;
                if (item.title === '10 / 3') {
                  const pNum = parseFloat(item.pred);
                  if (!isNaN(pNum) && Math.abs(pNum - (10/3)) < 0.1) isCorrect = true;
                }
                
                return (
                  <div key={i} style={{ flex: 1, minWidth: '250px', background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '24px' }}>
                    <div style={{ fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '20px' }}>{item.title}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <span style={{ color: COLORS.subtext }}>Your Prediction:</span>
                      <span style={{ color: isCorrect ? COLORS.green : COLORS.red, fontWeight: 700 }}>
                        {item.pred || '(none)'} {isCorrect ? '✓' : '❌'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: COLORS.subtext }}>Python:</span>
                      <span style={{ color: item.col, fontWeight: 700 }}>{item.actDisplay} ✓</span>
                    </div>
                    
                    {!isCorrect && item.pred.trim() !== '' && (
                      <div style={{ marginTop: '20px', padding: '16px', background: 'rgba(244,63,94,0.1)', border: `1px solid rgba(244,63,94,0.2)`, borderRadius: '8px', color: COLORS.red, fontSize: '0.9rem', lineHeight: 1.5 }}>
                        {isNaN(Number(item.pred)) ? (
                          <><strong style={{fontWeight:800}}>Type Error:</strong> You entered "{item.pred}" which is text. Arithmetic operators always return numbers.</>
                        ) : (
                          <><strong style={{fontWeight:800}}>Incorrect:</strong> {item.expName}</>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>"""

content = content.replace(old_block, new_block)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Done updating inspect logic in OperatorMeaningLab!")
