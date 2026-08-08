import { EventBus, AppEvents } from '../lib/EventBus';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Consistency' | 'Problem Solving' | 'Projects' | 'XP' | 'Learning Time' | 'Revision' | 'Documentation';
  unlockedAt?: string;
}

class AchievementEngineImpl {
  constructor() {
    // Listen for progress and xp events to trigger unlocks
    EventBus.on(AppEvents.PROGRESS_UPDATED, this.checkAchievements.bind(this));
    EventBus.on(AppEvents.DAY_COMPLETED, this.checkAchievements.bind(this));
  }

  private checkAchievements() {
    // In a real app, this would check the DB for conditions.
    // E.g., if AnalyticsService.getDashboardStats().currentStreak >= 100 
    // -> Unlock "Iron Discipline"
    
    // Example pseudo-unlock:
    // if (!this.unlockedAchievements.has('consistency_100')) {
    //   this.unlock('consistency_100');
    // }
  }
}

export const AchievementEngine = new AchievementEngineImpl();
