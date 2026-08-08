import { EventBus, AppEvents } from '../lib/EventBus';

class ProgressServiceImpl {
  /**
   * Tracks user progress for different tasks (video, docs, exercises, projects).
   * Emits PROGRESS_UPDATED event upon change.
   */
  markTaskComplete(subjectId: string, taskId: string, type: 'video' | 'doc' | 'exercise' | 'project') {
    console.log(`[ProgressService] Marked ${type} ${taskId} for ${subjectId} as complete.`);
    // Simulate updating DB
    
    // Emit event so Heatmap/XP engines can react
    EventBus.emit(AppEvents.TASK_COMPLETED, { subjectId, taskId, type });
    EventBus.emit(AppEvents.PROGRESS_UPDATED, { subjectId, taskId, type });
  }

  // Gets completion percentage for a subject or module
  getModuleProgress(_subjectId: string): number {
    return 0; // Mock 0% initially
  }
}

export const ProgressService = new ProgressServiceImpl();
