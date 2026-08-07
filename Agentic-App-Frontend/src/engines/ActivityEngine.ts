import type { DayHistory } from '../services/HistoryService';

class ActivityEngineImpl {
  
  /**
   * Calculates the 0-4 activity score based on the user's specific actions,
   * not just study time, rewarding actual learning completion.
   */
  calculateScore(dayHistory: DayHistory | null): number {
    if (!dayHistory) return 0;
    
    let rawScore = 0;

    // Base score from study time (max 1 point just for being active)
    if (dayHistory.studyTime > 0) rawScore += 0.5;
    if (dayHistory.studyTime > 60) rawScore += 0.5; // Up to 1 point total for time

    // High value actions
    rawScore += dayHistory.videosCompleted * 0.5;
    rawScore += dayHistory.docsCompleted * 0.25;
    rawScore += dayHistory.practiceCompleted * 1.0; // Practice is heavily weighted
    rawScore += dayHistory.projectsCompleted * 2.0; // Projects give huge activity bumps

    // Cap the final score between 0 and 4 for the heatmap color mapping
    return Math.min(Math.max(Math.floor(rawScore), 0), 4);
  }
}

export const ActivityEngine = new ActivityEngineImpl();
