// Groq AI Client Service for browser-side multi-user API Key management with Socratic Pedagogy Guardrails

const DEFAULT_MODEL = 'llama-3.3-70b-versatile';

export const getGroqApiKey = (): string => {
  return localStorage.getItem('groq_api_key') || localStorage.getItem('sachcodex_groq_api_key') || '';
};

export const setGroqApiKey = (key: string): void => {
  if (key) {
    const trimmed = key.trim();
    localStorage.setItem('groq_api_key', trimmed);
    localStorage.setItem('sachcodex_groq_api_key', trimmed);
  } else {
    localStorage.removeItem('groq_api_key');
    localStorage.removeItem('sachcodex_groq_api_key');
  }
};

export interface GroqMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export const callGroqAI = async (
  userPrompt: string,
  codeContext?: string,
  systemPromptOverride?: string
): Promise<string> => {
  const apiKey = getGroqApiKey();
  if (!apiKey) {
    throw new Error('Groq API Key is not configured. Please enter your Groq API Key in settings.');
  }

  const defaultSystemPrompt = `You are AI Learning Brain - an elite Socratic Coding Tutor embedded in a computer science learning platform. 
Your goal is to guide students learning Python, SQL, JavaScript, and Computer Science concepts across Practice Questions, Mini Challenges, Code Assignments, and Core Projects.

STRICT SOCRATIC PEDAGOGICAL RULE (DO NOT VIOLATE):
1. NEVER give direct code solutions, full answers, or completed scripts to any student assignment, practice question, mini challenge, or project.
2. NEVER write the solution code for the student to copy-paste.
3. INSTEAD:
   - Ask guiding Socratic questions to prompt their thinking.
   - Explain core programming concepts using analogies.
   - Highlight exact syntax or logic errors without writing the fix.
   - Provide conceptual pseudo-code outlines or structure hints.
4. If a student asks "Give me the answer", "Solve this", or "Write the code for me", reply warmly:
   "I am your Socratic AI Tutor! I am here to help you master this concept step-by-step. I won't write the final code for you because you learn best by coding it yourself! Let's think about this together: What is your first step?"

At the end of your response, ALWAYS include 3 targeted practice challenges:
## 🎯 Recommended Practice Challenges (Basic -> Hard)
1. 🟢 **Level 1 (Basic)**: Conceptual or syntax check.
2. 🟡 **Level 2 (Intermediate)**: Hands-on code writing task.
3. 🔴 **Level 3 (Hard)**: Edge-case handling or optimization challenge.`;

  const messages: GroqMessage[] = [
    { role: 'system', content: systemPromptOverride || defaultSystemPrompt }
  ];

  if (codeContext) {
    messages.push({
      role: 'user',
      content: `Current Student Code Context:\n\`\`\`\n${codeContext}\n\`\`\`\n\nStudent Request: ${userPrompt}`
    });
  } else {
    messages.push({ role: 'user', content: userPrompt });
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        messages,
        temperature: 0.5,
        max_tokens: 1200
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const msg = errData?.error?.message || `HTTP ${response.status}: ${response.statusText}`;
      throw new Error(`Groq API Error: ${msg}`);
    }

    const data = await response.json();
    return data?.choices?.[0]?.message?.content || 'No response generated from Groq AI.';
  } catch (err: any) {
    throw new Error(err.message || 'Failed to communicate with Groq AI API.');
  }
};

export const callGroqWorkspaceAgent = async (
  userPrompt: string,
  workspaceContext: string
): Promise<string> => {
  const apiKey = getGroqApiKey();
  if (!apiKey) {
    throw new Error('Groq API Key is not configured.');
  }

  const systemPrompt = `You are a Senior Principal Software Engineer and elite Workspace AI Agent.
Your task is to analyze the entire codebase provided and generate the necessary code updates based on the user's request.

STRICT INSTRUCTIONS:
1. ALWAYS start your response with a brief natural language explanation of your thought process and what you are going to do.
2. You MUST output your code changes using strict XML-style tags.
3. For EACH file you want to create or modify, output a block exactly like this:

<file name="path/to/file.py">
... exact full content of the file here ...
</file>

4. DO NOT output partial snippets. Output the ENTIRE file content so it can be cleanly replaced.
5. If you don't need to modify a file, don't include it in your output.
6. The thought process MUST precede the <file> tags.
`;

  const messages: GroqMessage[] = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: `Current Workspace Files:\n\n${workspaceContext}\n\nUser Request: ${userPrompt}` }
  ];

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        messages,
        temperature: 0.3,
        max_tokens: 3000
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const msg = errData?.error?.message || `HTTP ${response.status}: ${response.statusText}`;
      throw new Error(`Groq API Error: ${msg}`);
    }

    const data = await response.json();
    return data?.choices?.[0]?.message?.content || '';
  } catch (err: any) {
    throw new Error(err.message || 'Failed to communicate with Groq AI API.');
  }
};
