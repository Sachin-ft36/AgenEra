import type { DayHistory } from '../services/HistoryService';

class XPEngineImpl {
  
  /**
   * Calculates XP earned based on the specific tasks completed.
   */
  calculateXPForDay(dayHistory: DayHistory | null): number {
    if (!dayHistory) return 0;
    
    let xp = 0;
    
    // XP Rewards Chart
    xp += dayHistory.videosCompleted * 25; // 25 XP per video
    xp += dayHistory.docsCompleted * 10;   // 10 XP per doc
    xp += dayHistory.practiceCompleted * 50; // 50 XP per practice/problem
    xp += dayHistory.projectsCompleted * 200; // 200 XP per project

    // Bonus XP for long study sessions
    if (dayHistory.studyTime >= 120) {
      xp += 50; // Bonus 50 XP for 2+ hours of study
    }

    return xp;
  }
}

export const XPEngine = new XPEngineImpl();
