import React from 'react';
import { CheckCircle, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useLearningStore } from '../../store/useLearningStore';

interface QuizProps {
  questions: any[];
}

export const Quiz: React.FC<QuizProps> = ({ questions }) => {
  const { quizAnswers, setQuizAnswers } = useLearningStore();
  
  // Note: we can add setQuizAnswers to useLearningStore, but wait, the store doesn't have an updater for just one answer yet, we can do it directly.
  // Actually I didn't add setQuizAnswers to the store. Let's assume we can add it, or we just use openMissions style updates.
  // I'll add setQuizAnswers to the store. Wait, I should probably check if it's there.
  // Let me just write the component first, and I can update the store if needed.
  // wait, the store I wrote earlier: `quizAnswers` wasn't added explicitly! Let me check the store.
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: 0 }}>
      {questions.map((q: any, i: number) => {
        const isAnswered = quizAnswers?.[i] !== undefined;
        
        return (
          <div key={i} style={{ padding: '25px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontWeight: 600, marginBottom: '20px', fontSize: '1.05rem', color: '#fff' }}>
              <div style={{ marginBottom: '10px', color: '#a855f7' }}>Question {i+1}</div>
              <div className="markdown-content" style={{ lineHeight: 1.6 }}>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{q.q}</ReactMarkdown>
              </div>
            </div>
            
            {q.options ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {q.options.map((opt: string, optIdx: number) => {
                  const isSelected = quizAnswers?.[i] === optIdx;
                  const isOptionCorrect = q.correctOption === optIdx;
                  
                  let bgColor = 'rgba(255,255,255,0.03)';
                  let borderColor = 'rgba(255,255,255,0.1)';
                  let textColor = '#e4e4e7';
                  
                  if (isAnswered) {
                    if (isOptionCorrect) {
                      bgColor = 'rgba(16, 185, 129, 0.1)';
                      borderColor = '#10b981';
                      textColor = '#10b981';
                    } else if (isSelected) {
                      bgColor = 'rgba(239, 68, 68, 0.1)';
                      borderColor = '#ef4444';
                      textColor = '#ef4444';
                    }
                  }
  
                  return (
                    <button 
                      key={optIdx}
                      onClick={() => {
                        if (!isAnswered) {
                          setQuizAnswers(prev => ({ ...prev, [i]: optIdx }));
                        }
                      }}
                      style={{
                        textAlign: 'left',
                        padding: '12px 20px',
                        background: bgColor,
                        border: `1px solid ${borderColor}`,
                        borderRadius: '8px',
                        color: textColor,
                        cursor: isAnswered ? 'default' : 'pointer',
                        transition: 'all 0.2s',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.95rem'
                      }}
                    >
                      <span>{opt}</span>
                      {isAnswered && isOptionCorrect && <CheckCircle size={18} />}
                      {isAnswered && isSelected && !isOptionCorrect && <X size={18} />}
                    </button>
                  );
                })}
                {isAnswered && q.explanation && (
                  <div style={{ marginTop: '15px', padding: '15px', background: 'rgba(16, 185, 129, 0.05)', borderLeft: '4px solid #10b981', color: '#e4e4e7', borderRadius: '4px', fontSize: '0.9rem' }}>
                    <strong style={{ color: '#10b981', marginRight: '8px' }}>Explanation:</strong> {q.explanation}
                  </div>
                )}
              </div>
            ) : (
              <div style={{ padding: '15px 20px', background: 'rgba(16, 185, 129, 0.05)', borderLeft: '4px solid #10b981', color: '#e4e4e7', borderRadius: '4px', fontSize: '0.95rem' }}>
                <strong style={{ color: '#10b981', marginRight: '8px' }}>Ans:</strong> {q.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
