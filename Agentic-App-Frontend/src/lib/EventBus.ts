type EventCallback = (payload?: any) => void;

class EventBusService {
  private events: Record<string, EventCallback[]> = {};

  on(eventName: string, callback: EventCallback) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(callback);
    
    // Return unsubscribe function
    return () => {
      this.events[eventName] = this.events[eventName].filter(cb => cb !== callback);
    };
  }

  emit(eventName: string, payload?: any) {
    if (this.events[eventName]) {
      this.events[eventName].forEach(callback => {
        try {
          callback(payload);
        } catch (e) {
          console.error(`Error executing event ${eventName}:`, e);
        }
      });
    }
  }

  off(eventName: string, callback: EventCallback) {
    if (this.events[eventName]) {
      this.events[eventName] = this.events[eventName].filter(cb => cb !== callback);
    }
  }
}

export const EventBus = new EventBusService();

// Typed Event Names for consistency
export const AppEvents = {
  TASK_COMPLETED: 'TASK_COMPLETED', // Generic task completed (video, doc, etc.)
  XP_UPDATED: 'XP_UPDATED',
  HEATMAP_UPDATED: 'HEATMAP_UPDATED',
  ACHIEVEMENT_UNLOCKED: 'ACHIEVEMENT_UNLOCKED',
  PROGRESS_UPDATED: 'PROGRESS_UPDATED',
  DAY_COMPLETED: 'DAY_COMPLETED'
};
