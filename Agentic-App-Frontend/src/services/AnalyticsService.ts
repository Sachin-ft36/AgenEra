import type { HistoryMap } from './HistoryService';
import { HistoryService } from './HistoryService';
import { ActivityEngine } from '../engines/ActivityEngine';
import { XPEngine } from '../engines/XPEngine';

export interface DashboardStats {
  currentStreak: number;
  longestStreak: number;
  daysActive: number;
  totalStudyMinutes: number;
  xpEarned: number;
  completionRate: number;
  problemsSolved: number;
  videosCompleted: number;
  projectsBuilt: number;
}

class AnalyticsServiceImpl {
  
  async getDashboardStats(year: string): Promise<DashboardStats> {
    const fullHistory = await HistoryService.getFullYearHistory(year);
    
    const stats: DashboardStats = {
      currentStreak: 0,
      longestStreak: 0,
      daysActive: 0,
      totalStudyMinutes: 0,
      xpEarned: 0,
      completionRate: 0,
      problemsSolved: 0,
      videosCompleted: 0,
      projectsBuilt: 0,
    };

    let currentStreakCounter = 0;
    let maxStreakCounter = 0;
    let totalScoreableDays = 0;

    // To calculate streaks, we need sorted dates
    const sortedDates = Object.keys(fullHistory).sort();
    
    for (const dateStr of sortedDates) {
      const day = fullHistory[dateStr];
      const activityScore = ActivityEngine.calculateScore(day);
      
      // Update cumulative stats
      if (activityScore > 0) {
        stats.daysActive++;
        currentStreakCounter++;
        if (currentStreakCounter > maxStreakCounter) {
          maxStreakCounter = currentStreakCounter;
        }
      } else {
        // Streak breaks if score is 0
        currentStreakCounter = 0;
      }
      
      stats.totalStudyMinutes += day.studyTime || 0;
      stats.xpEarned += XPEngine.calculateXPForDay(day);
      stats.problemsSolved += day.practiceCompleted || 0;
      stats.videosCompleted += day.videosCompleted || 0;
      stats.projectsBuilt += day.projectsCompleted || 0;
      
      totalScoreableDays++;
    }

    stats.currentStreak = currentStreakCounter;
    stats.longestStreak = maxStreakCounter;
    
    if (totalScoreableDays > 0) {
      stats.completionRate = Number(((stats.daysActive / totalScoreableDays) * 100).toFixed(1));
    }

    return stats;
  }
}

export const AnalyticsService = new AnalyticsServiceImpl();
