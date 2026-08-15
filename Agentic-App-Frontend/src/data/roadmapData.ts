export interface RoadmapDay {
  id: string;
  title: string;
  lessons: number;
  status: 'locked' | 'in_progress' | 'completed';
  completion: number; // percentage
  mastery: boolean;
  project: boolean;
  interview: boolean;
}

export interface RoadmapWeek {
  id: string;
  title: string;
  days: RoadmapDay[];
  goal: string;
  focus: string[];
  milestone?: string;
}

export interface RoadmapMonth {
  id: string;
  title: string;
  description: string;
  weeks: RoadmapWeek[];
}

export interface RoadmapPhase {
  id: string;
  phaseNum: number;
  title: string;
  subtitle: string;
  startDay: number;
  endDay: number;
  status: 'locked' | 'in_progress' | 'completed';
  progress: number;
  focusAreas: string[];
  months?: RoadmapMonth[]; // A phase can map to one or more months, or weeks directly. For simplicity, we can use weeks directly and group by month in the UI, or represent it here. We'll use weeks.
  weeks: RoadmapWeek[];
  milestone: string;
  projects: string[];
  masteryGate: string;
  skills: string[];
}

export const roadmapData: RoadmapPhase[] = [
  {
    id: 'phase_01',
    phaseNum: 1,
    title: 'ENGINEERING FOUNDATION',
    subtitle: 'Build the programming and engineering mental model required for everything that follows.',
    startDay: 1,
    endDay: 14,
    status: 'in_progress',
    progress: 33, // Example progress
    focusAreas: [
      'Python fundamentals', 'Values', 'Names', 'Types', 'input()', 'Type conversion', 'Expressions', 
      'Arithmetic operators', 'Comparisons', 'Boolean values', 'Basic program flow', 'Prediction before running',
      'Reading errors', 'Evidence-first debugging', 'Engineering loop', 'Technical communication', 'Mini programs', 'Projects', 'Day mastery gates'
    ],
    milestone: 'Foundation Proven',
    projects: ['Mini Python Programs'],
    masteryGate: 'Day 1 Mastery Gate',
    skills: ['Python', 'Problem Solving'],
    weeks: [
      {
        id: 'phase_01_week_01',
        title: 'Python Mental Model',
        goal: 'Understand the fundamental execution model of Python.',
        focus: ['Values', 'Names', 'Types', 'Input'],
        days: [
          { id: 'day_01', title: 'Python Foundation', lessons: 5, status: 'in_progress', completion: 50, mastery: true, project: false, interview: true },
          { id: 'day_02', title: 'Engineering Thinking', lessons: 4, status: 'locked', completion: 0, mastery: false, project: false, interview: true },
          { id: 'day_03', title: 'Expressions & Operators', lessons: 3, status: 'locked', completion: 0, mastery: false, project: false, interview: false },
          { id: 'day_04', title: 'Boolean Logic', lessons: 4, status: 'locked', completion: 0, mastery: false, project: false, interview: false },
        ]
      },
      {
        id: 'phase_01_week_02',
        title: 'Values, Types & Input',
        goal: 'Move from theory to interactive programs.',
        focus: ['Type conversion', 'Expressions', 'Arithmetic operators'],
        days: [
          { id: 'day_05', title: 'Control Flow', lessons: 5, status: 'locked', completion: 0, mastery: false, project: false, interview: false },
          { id: 'day_06', title: 'Reading Errors', lessons: 4, status: 'locked', completion: 0, mastery: false, project: false, interview: false },
          { id: 'day_07', title: 'Debugging Basics', lessons: 3, status: 'locked', completion: 0, mastery: false, project: false, interview: false },
        ]
      },
      {
        id: 'phase_01_week_03',
        title: 'Core Data Structures',
        goal: 'Learn how to store and manipulate collections of data.',
        focus: ['Lists', 'Tuples', 'Dictionaries'],
        days: [
          { id: 'day_08', title: 'List Operations', lessons: 4, status: 'locked', completion: 0, mastery: false, project: false, interview: false },
          { id: 'day_09', title: 'Dictionary Magic', lessons: 5, status: 'locked', completion: 0, mastery: false, project: false, interview: false },
          { id: 'day_10', title: 'Sets & Tuples', lessons: 3, status: 'locked', completion: 0, mastery: false, project: false, interview: false },
          { id: 'day_11', title: 'Data Structures Lab', lessons: 2, status: 'locked', completion: 0, mastery: false, project: false, interview: false },
        ]
      },
      {
        id: 'phase_01_week_04',
        title: 'Functions & Scope',
        goal: 'Write reusable code blocks and understand variable scope.',
        focus: ['Functions', 'Arguments', 'Return values', 'Scope'],
        days: [
          { id: 'day_12', title: 'Defining Functions', lessons: 5, status: 'locked', completion: 0, mastery: false, project: false, interview: false },
          { id: 'day_13', title: 'Scope & Closures', lessons: 4, status: 'locked', completion: 0, mastery: false, project: false, interview: false },
          { id: 'day_14', title: 'Mastery Gate', lessons: 1, status: 'locked', completion: 0, mastery: true, project: false, interview: true },
        ]
      }
    ]
  },
  {
    id: 'phase_02',
    phaseNum: 2,
    title: 'PYTHON PROBLEM SOLVING',
    subtitle: 'Move from isolated syntax to solving actual programming problems.',
    startDay: 15,
    endDay: 30,
    status: 'locked',
    progress: 0,
    focusAreas: [
      'Conditionals', 'Loops', 'Functions', 'Parameters', 'Return values', 'Scope', 
      'Strings', 'Lists', 'Tuples', 'Sets', 'Dictionaries', 'Nested data', 'I/O', 
      'Error handling', 'Problem decomposition', 'Tracing', 'Edge cases', 'Testing', 'Debugging'
    ],
    milestone: 'DSA Problem Solver',
    projects: ['Mini Checkout System'],
    masteryGate: 'Problem Solving Gate',
    skills: ['Problem Solving', 'Python'],
    weeks: [
      {
        id: 'phase_02_week_01',
        title: 'Functions & Data',
        goal: 'Learn to encapsulate logic and manipulate lists/dictionaries.',
        focus: ['Functions', 'Lists', 'Dictionaries'],
        days: [
          { id: 'day_15', title: 'Functions', lessons: 4, status: 'locked', completion: 0, mastery: false, project: false, interview: false },
        ]
      }
    ]
  },
  {
    id: 'phase_03',
    phaseNum: 3,
    title: 'DATA STRUCTURES & ALGORITHMS',
    subtitle: 'Learn to solve problems systematically.',
    startDay: 31,
    endDay: 60,
    status: 'locked',
    progress: 0,
    focusAreas: [
      'Complexity', 'Big O', 'Arrays', 'Strings', 'Hashing', 'Stacks', 'Queues', 
      'Linked Lists', 'Recursion', 'Searching', 'Sorting', 'Trees', 'Graphs', 'DP'
    ],
    milestone: 'Backend API Builder', // Actually prompt says Phase 03: Backend API Builder, wait Phase 02 is DSA Problem Solver. Let's align exactly:
    // Prompt says Phase 02: DSA Problem Solver. Wait!
    // Prompt Milestone list:
    // PHASE 01: Foundation Proven
    // PHASE 02: DSA Problem Solver
    // PHASE 03: Backend API Builder
    // PHASE 04: AI Fundamentals Proven
    // PHASE 05: LLM Application Builder
    // PHASE 06: Agent Builder
    // PHASE 07: Production AI Engineer
    projects: ['DSA Problem Set'],
    masteryGate: 'DSA Gate',
    skills: ['DSA', 'Problem Solving'],
    weeks: []
  },
  {
    id: 'phase_04',
    phaseNum: 4,
    title: 'BACKEND ENGINEERING',
    subtitle: 'Build real software systems instead of isolated scripts.',
    startDay: 61,
    endDay: 90,
    status: 'locked',
    progress: 0,
    focusAreas: [
      'FastAPI', 'REST APIs', 'HTTP', 'JSON', 'Authentication', 'SQL', 'PostgreSQL', 
      'Database design', 'CRUD', 'ORM concepts', 'API validation', 'Error handling', 'Deployment'
    ],
    milestone: 'AI Fundamentals Proven', // Aligning to prompt milestones
    projects: ['Backend API', 'Database Application'],
    masteryGate: 'Backend Gate',
    skills: ['Backend', 'Databases', 'System Design'],
    weeks: []
  },
  {
    id: 'phase_05',
    phaseNum: 5,
    title: 'AI & MACHINE LEARNING',
    subtitle: 'Understand how modern AI systems work before using high-level agent frameworks.',
    startDay: 91,
    endDay: 120,
    status: 'locked',
    progress: 0,
    focusAreas: [
      'NumPy', 'Pandas', 'Data visualization', 'Statistics', 'Probability', 'Linear algebra',
      'Supervised learning', 'Unsupervised learning', 'Model evaluation', 'Neural networks', 'Embeddings', 'NLP'
    ],
    milestone: 'LLM Application Builder',
    projects: ['ML Project'],
    masteryGate: 'AI Gate',
    skills: ['AI/ML', 'Python'],
    weeks: []
  },
  {
    id: 'phase_06',
    phaseNum: 6,
    title: 'LLM ENGINEERING',
    subtitle: 'Move from traditional software to AI-powered software.',
    startDay: 121,
    endDay: 145,
    status: 'locked',
    progress: 0,
    focusAreas: [
      'Tokens', 'Context windows', 'Prompt engineering', 'Structured outputs', 'Function calling',
      'Tool calling', 'LLM APIs', 'Vector databases', 'Semantic search', 'RAG', 'Chunking'
    ],
    milestone: 'Agent Builder',
    projects: ['LLM Application', 'RAG Application'],
    masteryGate: 'LLM Gate',
    skills: ['LLMs', 'System Design'],
    weeks: []
  },
  {
    id: 'phase_07',
    phaseNum: 7,
    title: 'AGENTIC AI ENGINEERING',
    subtitle: 'Build AI systems that can reason, use tools, maintain state, and execute multi-step workflows.',
    startDay: 146,
    endDay: 170,
    status: 'locked',
    progress: 0,
    focusAreas: [
      'Agent loop', 'Reasoning', 'Planning', 'Tool use', 'Memory', 'State', 'Context management',
      'Agent orchestration', 'Multi-step workflows', 'LangChain', 'LangGraph', 'Multi-agent systems'
    ],
    milestone: 'Production AI Engineer',
    projects: ['Tool-Using Agent', 'Multi-Step Agent'],
    masteryGate: 'Agent Gate',
    skills: ['Agents', 'LLMs', 'System Design'],
    weeks: []
  },
  {
    id: 'phase_08',
    phaseNum: 8,
    title: 'PRODUCTION AI SYSTEMS',
    subtitle: 'Turn prototypes into reliable engineering systems.',
    startDay: 171,
    endDay: 180,
    status: 'locked',
    progress: 0,
    focusAreas: [
      'Architecture', 'Scalability', 'Caching', 'Observability', 'Logging', 'Tracing', 'Evaluation',
      'Cost optimization', 'Security', 'Deployment', 'CI/CD', 'Docker', 'Cloud fundamentals'
    ],
    milestone: 'AGENTIC AI ENGINEER',
    projects: ['FINAL CAPSTONE'],
    masteryGate: 'Production Gate',
    skills: ['System Design', 'Backend'],
    weeks: []
  }
];
