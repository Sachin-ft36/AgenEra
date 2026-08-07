import { create } from 'zustand';
import { AnalyticsService } from '../services/AnalyticsService';
import type { DashboardStats } from '../services/AnalyticsService';
import { HistoryService } from '../services/HistoryService';
import type { HistoryMap, DayHistory } from '../services/HistoryService';
import type { ResolvedDay } from '../types';
import { CurriculumResolver } from '../lib/CurriculumResolver';

interface DashboardState {
  stats: DashboardStats;
  heatmapHistory: HistoryMap;
  currentDay: ResolvedDay | null;
  isLoading: boolean;
  hoveredDay: { dateStr: string; data: DayHistory | null; x: number; y: number } | null;
  selectedDay: { dateStr: string; data: DayHistory | null } | null;
  
  setHoveredDay: (day: { dateStr: string; data: DayHistory | null; x: number; y: number } | null) => void;
  setSelectedDay: (day: { dateStr: string; data: DayHistory | null } | null) => void;
  loadDashboardData: () => Promise<void>;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  stats: {
    currentStreak: 0,
    longestStreak: 0,
    daysActive: 0,
    totalStudyMinutes: 0,
    xpEarned: 0,
    completionRate: 0,
    problemsSolved: 0,
    videosCompleted: 0,
    projectsBuilt: 0,
  },
  heatmapHistory: {},
  currentDay: null,
  isLoading: true,
  hoveredDay: null,
  selectedDay: null,

  setHoveredDay: (day) => set({ hoveredDay: day }),
  setSelectedDay: (day) => set({ selectedDay: day }),

  loadDashboardData: async () => {
    try {
      set({ isLoading: true });
      const year = new Date().getFullYear().toString();
      const [newStats, history, dayData] = await Promise.all([
        AnalyticsService.getDashboardStats(year),
        HistoryService.getFullYearHistory(year),
        CurriculumResolver.resolveDay(1, 1, 1).catch(() => null)
      ]);
      set({ stats: newStats, heatmapHistory: history, currentDay: dayData, isLoading: false });
    } catch (err) {
      console.error("Failed to load dashboard data", err);
      set({ isLoading: false });
    }
  }
}));
