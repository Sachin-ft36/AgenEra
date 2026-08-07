import { create } from 'zustand';

interface RoadmapState {
  monthData: any;
  activeWeek: number;
  showLockModal: boolean;
  startDate: string | null;
  
  setMonthData: (data: any) => void;
  setActiveWeek: (weekIndex: number) => void;
  setShowLockModal: (show: boolean) => void;
  setStartDate: (date: string) => void;
  loadRoadmapData: () => Promise<void>;
}

export const useRoadmapStore = create<RoadmapState>((set) => ({
  monthData: null,
  activeWeek: 0,
  showLockModal: false,
  startDate: localStorage.getItem('cohortStartDate') || null,

  setMonthData: (data) => set({ monthData: data }),
  setActiveWeek: (weekIndex) => set({ activeWeek: weekIndex }),
  setShowLockModal: (show) => set({ showLockModal: show }),
  setStartDate: (date) => {
    localStorage.setItem('cohortStartDate', date);
    set({ startDate: date });
  },

  loadRoadmapData: async () => {
    try {
      const res = await fetch('/curriculum/months/month1.json');
      const data = await res.json();
      set({ monthData: data });
    } catch (err) {
      console.error("Failed to load month1 data", err);
    }
  }
}));
