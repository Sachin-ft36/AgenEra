import { create } from 'zustand';
import { WorkspaceManager } from '../services/WorkspaceManager';

interface LearningState {
  // UI State
  isPlaylistOpen: boolean;
  setIsPlaylistOpen: (val: boolean) => void;
  isRightPaneOpen: boolean;
  setIsRightPaneOpen: (val: boolean) => void;
  activeTab: 'learn' | 'official' | 'ai';
  setActiveTab: (val: 'learn' | 'official' | 'ai') => void;
  isHeaderVisible: boolean;
  setIsHeaderVisible: (val: boolean) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (val: boolean) => void;
  isMainSidebarOpen: boolean;
  setIsMainSidebarOpen: (val: boolean) => void;
  isNotesOpen: boolean;
  setIsNotesOpen: (val: boolean) => void;
  isAIBrainOpen: boolean;
  setIsAIBrainOpen: (val: boolean) => void;
  pendingAiQuery: string | null;
  setPendingAiQuery: (query: string | null) => void;

  // User Gamification & Progress State
  xp: number;
  addXp: (amount: number) => void;
  streak: number;
  setStreak: (val: number) => void;
  completedTasks: Record<string, boolean>;
  completedDays: Record<string, boolean>;
  evidence: Record<string, any>;
  recordEvidence: (taskId: string, evidenceType: string, data?: any) => void;
  toggleTaskCompleted: (taskId: string, xpReward?: number) => void;
  markDayCompleted: (dayId: string) => void;

  // Data State
  dayData: any | null;
  setDayData: (data: any) => void;
  loading: boolean;
  setLoading: (val: boolean) => void;
  errorMsg: string | null;
  setErrorMsg: (val: string | null) => void;

  // Mission State
  activeMissionId: string | null;
  setActiveMissionId: (id: string | null) => void;
  activeTaskId: string | null;
  setActiveTaskId: (id: string | null) => void;
  openMissions: Record<string, boolean>;
  setOpenMissions: (missions: Record<string, boolean>) => void;
  completedVideos: Record<string, boolean>;
  setCompletedVideos: (videos: Record<string, boolean>) => void;
  watchTime: Record<string, number>;
  setWatchTime: (times: Record<string, number>) => void;
  quizAnswers: Record<number, number>;
  setQuizAnswers: (answers: Record<number, number> | ((prev: Record<number, number>) => Record<number, number>)) => void;

  // IDE State
  files: { name: string; code: string }[];
  setFiles: (files: { name: string; code: string }[]) => void;
  addFile: (name: string, code: string) => void;
  updateFileContent: (name: string, code: string) => void;
  deleteFile: (name: string) => void;
  getFile: (name: string) => { name: string; code: string } | undefined;
  activeFileIndex: number;
  setActiveFileIndex: (index: number) => void;
  loadingFiles: boolean;
  fetchWorkspace: (subjectId: string) => Promise<void>;
  refreshWorkspace: () => Promise<void>;
  projectTests: any[];
  setProjectTests: (tests: any[] | ((prev: any[]) => any[])) => void;
  aiPracticeChallenges: string | null;
  setAiPracticeChallenges: (challenges: string | null) => void;
  activePracticeTask: any | null;
  setActivePracticeTask: (task: any | null) => void;

  // Auth State
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  subscriptionStatus: 'FREE' | 'ACTIVE' | 'CANCELLED' | 'EXPIRED' | 'PAYMENT_FAILED' | 'PENDING';
  setSubscriptionStatus: (val: 'FREE' | 'ACTIVE' | 'CANCELLED' | 'EXPIRED' | 'PAYMENT_FAILED' | 'PENDING') => void;
}

export const useLearningStore = create<LearningState>((set, get) => ({
  // Auth State
  isAuthenticated: false,
  setIsAuthenticated: (val) => set({ isAuthenticated: val }),
  subscriptionStatus: 'FREE',
  setSubscriptionStatus: (val) => set({ subscriptionStatus: val }),

  // UI State
  isPlaylistOpen: true,
  setIsPlaylistOpen: (val) => set({ isPlaylistOpen: val }),
  isRightPaneOpen: false,
  setIsRightPaneOpen: (val) => set({ isRightPaneOpen: val }),
  activeTab: 'learn',
  setActiveTab: (val) => set({ activeTab: val }),
  isHeaderVisible: true,
  setIsHeaderVisible: (val) => set({ isHeaderVisible: val }),
  isSidebarOpen: false,
  setIsSidebarOpen: (val) => set({ isSidebarOpen: val }),
  isMainSidebarOpen: false,
  setIsMainSidebarOpen: (val) => set({ isMainSidebarOpen: val }),
  isNotesOpen: false,
  setIsNotesOpen: (val) => set({ isNotesOpen: val }),
  isAIBrainOpen: false,
  setIsAIBrainOpen: (val) => set({ isAIBrainOpen: val }),
  pendingAiQuery: null,
  setPendingAiQuery: (query) => set({ pendingAiQuery: query }),

  // User Gamification & Progress State
  xp: parseInt(localStorage.getItem('user_xp') || '0', 10),
  addXp: (amount) => {
    const newXp = get().xp + amount;
    localStorage.setItem('user_xp', newXp.toString());
    set({ xp: newXp });
  },
  streak: parseInt(localStorage.getItem('user_streak') || '0', 10),
  setStreak: (val) => {
    localStorage.setItem('user_streak', val.toString());
    set({ streak: val });
  },
  completedTasks: JSON.parse(localStorage.getItem('completed_tasks') || '{}'),
  completedDays: JSON.parse(localStorage.getItem('completed_days') || '{}'),
  evidence: JSON.parse(localStorage.getItem('task_evidence') || '{}'),
  recordEvidence: (taskId, evidenceType, data = true) => {
    const current = get().evidence;
    const taskEvidence = current[taskId] || {};
    const updated = {
      ...current,
      [taskId]: {
        ...taskEvidence,
        [evidenceType]: data
      }
    };
    localStorage.setItem('task_evidence', JSON.stringify(updated));
    set({ evidence: updated });
  },
  markDayCompleted: (dayId) => {
    const current = get().completedDays;
    const updated = { ...current, [dayId]: true };
    localStorage.setItem('completed_days', JSON.stringify(updated));
    set({ completedDays: updated });
  },
  toggleTaskCompleted: (taskId, xpReward = 50) => {
    const current = get().completedTasks;
    const isAlreadyCompleted = !!current[taskId];
    const updated = { ...current, [taskId]: !isAlreadyCompleted };
    localStorage.setItem('completed_tasks', JSON.stringify(updated));

    if (!isAlreadyCompleted) {
      get().addXp(xpReward);
    }
    set({ completedTasks: updated });
  },

  // Data State
  dayData: null,
  setDayData: (data) => set({ dayData: data }),
  loading: true,
  setLoading: (val) => set({ loading: val }),
  errorMsg: null,
  setErrorMsg: (val) => set({ errorMsg: val }),

  // Mission State
  activeMissionId: localStorage.getItem('active_mission_id') || null,
  setActiveMissionId: (id) => {
    if (id) localStorage.setItem('active_mission_id', id);
    else localStorage.removeItem('active_mission_id');
    set({ activeMissionId: id });
  },
  activeTaskId: localStorage.getItem('active_task_id') || null,
  setActiveTaskId: (id) => {
    if (id) localStorage.setItem('active_task_id', id);
    else localStorage.removeItem('active_task_id');
    set({ activeTaskId: id });
  },
  openMissions: {},
  setOpenMissions: (missions) => set({ openMissions: missions }),
  completedVideos: JSON.parse(localStorage.getItem('completedVideos') || '{}'),
  setCompletedVideos: (videos) => {
    localStorage.setItem('completedVideos', JSON.stringify(videos));
    set({ completedVideos: videos });
  },
  watchTime: {},
  setWatchTime: (times) => set({ watchTime: times }),
  quizAnswers: {},
  setQuizAnswers: (answers) => set((state) => ({
    quizAnswers: typeof answers === 'function' ? answers(state.quizAnswers) : answers
  })),

  // IDE State
  files: [
    { name: 'MY-PYTHON-JOURNEY/day-01/main.py', code: '# Write your code for this task below:\\n' },
    { name: 'MY-PYTHON-JOURNEY/day-02/practice.py', code: '# Day 2 Practice\\n' },
    { name: 'MY-PYTHON-JOURNEY/projects/mini-checkout/README.md', code: '# Mini Checkout Project\\n' }
  ],
  setFiles: (files) => set({ files }),
  addFile: (name, code) => set((state) => {
    if (!state.files.find(f => f.name === name)) {
      return { files: [...state.files, { name, code }] };
    }
    return state;
  }),
  updateFileContent: (name, code) => set((state) => ({
    files: state.files.map(f => f.name === name ? { ...f, code } : f)
  })),
  deleteFile: (name) => set((state) => {
    const newFiles = state.files.filter(f => f.name !== name);
    return {
      files: newFiles,
      activeFileIndex: Math.min(state.activeFileIndex, Math.max(0, newFiles.length - 1))
    };
  }),
  getFile: (name) => get().files.find(f => f.name === name),
  activeFileIndex: 0,
  setActiveFileIndex: (index) => set({ activeFileIndex: index }),
  loadingFiles: false,
  fetchWorkspace: async (subjectId: string) => {
    set({ loadingFiles: true });
    try {
      WorkspaceManager.setWorkspaceScope(subjectId);
      const files = await WorkspaceManager.listFiles();
      set({ files, activeFileIndex: 0 });
    } catch (e) {
      console.error("Failed to fetch workspace", e);
    } finally {
      set({ loadingFiles: false });
    }
  },
  refreshWorkspace: async () => {
    set({ loadingFiles: true });
    try {
      const files = await WorkspaceManager.listFiles();
      // Keep the active index valid
      const currentActiveIndex = get().activeFileIndex;
      set({
        files,
        activeFileIndex: Math.min(currentActiveIndex, Math.max(0, files.length - 1))
      });
    } catch (e) {
      console.error("Failed to refresh workspace", e);
    } finally {
      set({ loadingFiles: false });
    }
  },
  projectTests: [],
  setProjectTests: (tests) => set((state) => ({
    projectTests: typeof tests === 'function' ? tests(state.projectTests) : tests
  })),
  aiPracticeChallenges: null,
  setAiPracticeChallenges: (challenges) => set({ aiPracticeChallenges: challenges }),
  activePracticeTask: null,
  setActivePracticeTask: (task) => set({ activePracticeTask: task })
}));
