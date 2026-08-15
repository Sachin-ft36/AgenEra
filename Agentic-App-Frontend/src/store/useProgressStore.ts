import { create } from 'zustand';
import { roadmapData } from '../data/roadmapData';

export interface UserProgressState {
  completedDays: string[];
  completedLessons: string[];
  currentDayId: string;
  currentPhaseId: string;
  
  streak: number;
  longestStreak: number;
  learningTimeThisWeek: number; // in minutes
  learningTimeThisMonth: number;
  xpEarned: number;
  
  // Projects & Masteries
  completedProjects: string[];
  completedMasteryGates: string[];
  
  // Actions
  completeLesson: (lessonId: string, dayId: string) => void;
  completeDay: (dayId: string) => void;
  setMockData: () => void;
  
  // Derived Selectors (we can implement them as getters or external functions, but keeping them here for convenience if needed, though usually zustand allows external derived selectors)
}

export const useProgressStore = create<UserProgressState>((set, get) => ({
  completedDays: [],
  completedLessons: [],
  currentDayId: 'day_01',
  currentPhaseId: 'phase_01',
  
  streak: 0,
  longestStreak: 0,
  learningTimeThisWeek: 0,
  learningTimeThisMonth: 0,
  xpEarned: 0,
  
  completedProjects: [],
  completedMasteryGates: [],
  
  completeLesson: (lessonId: string, dayId: string) => set((state) => {
    const newLessons = state.completedLessons.includes(lessonId) 
      ? state.completedLessons 
      : [...state.completedLessons, lessonId];
    return { completedLessons: newLessons, xpEarned: state.xpEarned + 10 };
  }),
  
  completeDay: (dayId: string) => set((state) => {
    const newDays = state.completedDays.includes(dayId) 
      ? state.completedDays 
      : [...state.completedDays, dayId];
    
    // Find next day logic could go here, but for now we just update state
    return { completedDays: newDays, xpEarned: state.xpEarned + 50 };
  }),

  setMockData: () => set({
    completedDays: ['day_01'],
    completedLessons: ['day_01_lesson_1', 'day_01_lesson_2', 'day_01_lesson_3', 'day_01_lesson_4', 'day_01_lesson_5', 'day_02_lesson_1', 'day_02_lesson_2', 'day_02_lesson_3'],
    currentDayId: 'day_02',
    currentPhaseId: 'phase_01',
    streak: 7,
    longestStreak: 7,
    learningTimeThisWeek: 9 * 60, // 9 hours in minutes
    learningTimeThisMonth: 36 * 60, // 36 hours in minutes
    xpEarned: 1450,
    completedProjects: [],
    completedMasteryGates: []
  })
}));

// Derived Selectors
export const selectOverallProgress = (state: UserProgressState) => {
  const totalDays = 180;
  return {
    percentage: ((state.completedDays.length / totalDays) * 100).toFixed(1),
    completed: state.completedDays.length,
    total: totalDays
  };
};

export const selectCurrentPhaseProgress = (state: UserProgressState) => {
  const phase = roadmapData.find(p => p.id === state.currentPhaseId);
  if (!phase) return { completed: 0, total: 14, percentage: 0 };
  
  // Find all day IDs in this phase
  const phaseDayIds: string[] = [];
  phase.weeks.forEach(w => w.days.forEach(d => phaseDayIds.push(d.id)));
  
  const completedInPhase = phaseDayIds.filter(id => state.completedDays.includes(id)).length;
  const totalInPhase = phaseDayIds.length || (phase.endDay - phase.startDay + 1);
  
  return {
    completed: completedInPhase,
    total: totalInPhase,
    percentage: Math.round((completedInPhase / totalInPhase) * 100),
    phase
  };
};
