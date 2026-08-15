import { create } from 'zustand';
import type { RoadmapPhase } from '../data/roadmapData';
import { roadmapData } from '../data/roadmapData';

export type RoadmapFilter = 'ALL' | 'CURRENT' | 'COMPLETED' | 'UPCOMING' | 'PROJECTS' | 'MASTERY GATES' | 'INTERVIEW';

interface RoadmapState {
  phases: RoadmapPhase[];
  activeFilter: RoadmapFilter;
  showLockModal: boolean;
  startDate: string | null;
  expandedPhases: Record<string, boolean>;
  
  setActiveFilter: (filter: RoadmapFilter) => void;
  setShowLockModal: (show: boolean) => void;
  setStartDate: (date: string) => void;
  togglePhaseExpansion: (phaseId: string) => void;
  loadRoadmapData: () => Promise<void>;
  
  // Progress calculations
  getOverallProgress: () => number;
  getTotalDaysCompleted: () => number;
}

export const useRoadmapStore = create<RoadmapState>((set, get) => ({
  phases: roadmapData,
  activeFilter: 'ALL',
  showLockModal: false,
  startDate: localStorage.getItem('cohortStartDate') || null,
  expandedPhases: { 'phase_01': true },

  setActiveFilter: (filter) => set({ activeFilter: filter }),
  setShowLockModal: (show) => set({ showLockModal: show }),
  setStartDate: (date) => {
    localStorage.setItem('cohortStartDate', date);
    set({ startDate: date });
  },
  togglePhaseExpansion: (phaseId) => set((state) => ({
    expandedPhases: { ...state.expandedPhases, [phaseId]: !state.expandedPhases[phaseId] }
  })),

  loadRoadmapData: async () => {
    // In the future, this could fetch user progress from the backend.
    // For now, it uses the static roadmapData defined locally.
    set({ phases: roadmapData });
  },

  getOverallProgress: () => {
    const totalDays = 180;
    const completedDays = get().getTotalDaysCompleted();
    return Math.round((completedDays / totalDays) * 100 * 10) / 10;
  },

  getTotalDaysCompleted: () => {
    let completed = 0;
    get().phases.forEach(phase => {
      phase.weeks?.forEach(week => {
        week.days?.forEach(day => {
          if (day.status === 'completed') {
            completed++;
          }
        });
      });
    });
    return completed;
  }
}));
