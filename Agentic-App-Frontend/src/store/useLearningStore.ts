import { create } from 'zustand';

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
  
  // User Gamification & Progress State
  xp: number;
  addXp: (amount: number) => void;
  streak: number;
  setStreak: (val: number) => void;
  completedTasks: Record<string, boolean>;
  toggleTaskCompleted: (taskId: string, xpReward?: number) => void;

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
  activeFileIndex: number;
  setActiveFileIndex: (index: number) => void;
  loadingFiles: boolean;
  fetchWorkspace: (subjectId: string) => Promise<void>;
  projectTests: any[];
  setProjectTests: (tests: any[] | ((prev: any[]) => any[])) => void;
}

export const useLearningStore = create<LearningState>((set, get) => ({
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

  // User Gamification & Progress State
  xp: parseInt(localStorage.getItem('user_xp') || '120', 10),
  addXp: (amount) => {
    const newXp = get().xp + amount;
    localStorage.setItem('user_xp', newXp.toString());
    set({ xp: newXp });
  },
  streak: parseInt(localStorage.getItem('user_streak') || '7', 10),
  setStreak: (val) => {
    localStorage.setItem('user_streak', val.toString());
    set({ streak: val });
  },
  completedTasks: JSON.parse(localStorage.getItem('completed_tasks') || '{"day001_01": true, "day001_02": true}'),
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
  activeMissionId: null,
  setActiveMissionId: (id) => set({ activeMissionId: id }),
  activeTaskId: null,
  setActiveTaskId: (id) => set({ activeTaskId: id }),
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
  files: [{ name: 'main.py', code: '' }],
  setFiles: (files) => set({ files }),
  activeFileIndex: 0,
  setActiveFileIndex: (index) => set({ activeFileIndex: index }),
  loadingFiles: false,
  fetchWorkspace: async (subjectId: string) => {
    set({ loadingFiles: true });
    try {
      const res = await fetch(`http://localhost:8000/api/list-files?subjectId=${subjectId}`);
      if (res.ok) {
        const files = await res.json();
        set({ files, activeFileIndex: 0 });
      }
    } catch (e) {
      console.error("Failed to fetch workspace", e);
    } finally {
      set({ loadingFiles: false });
    }
  },
  projectTests: [],
  setProjectTests: (tests) => set((state) => ({
    projectTests: typeof tests === 'function' ? tests(state.projectTests) : tests
  }))
}));
