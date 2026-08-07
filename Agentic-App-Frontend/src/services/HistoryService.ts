export interface DayHistory {
  studyTime: number; // in minutes
  videosCompleted: number;
  docsCompleted: number;
  practiceCompleted: number;
  projectsCompleted: number;
  subjects: {
    python: string[];
    dsa: string[];
    sql: string[];
    git: string[];
    project: string[];
  };
}

export interface HistoryMap {
  [dateStr: string]: DayHistory;
}

class HistoryServiceImpl {
  private cache: Record<string, HistoryMap> = {};

  async getMonthlyHistory(year: string, monthName: string): Promise<HistoryMap> {
    const key = `${year}-${monthName}`;
    if (this.cache[key]) {
      return this.cache[key];
    }
    
    try {
      const response = await fetch(`/history/${year}/${monthName}.json`);
      if (!response.ok) return {};
      const data = await response.json();
      this.cache[key] = data;
      return data;
    } catch (e) {
      console.warn(`Could not load history for ${key}`);
      return {};
    }
  }

  // Load a full year of history by aggregating month files (lazy load simulation)
  async getFullYearHistory(year: string): Promise<HistoryMap> {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June', 
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    let fullHistory: HistoryMap = {};
    
    // In a real app, this would be an indexedDB query or paginated API.
    // For our prototype, we'll try to fetch all available months for the year.
    for (const month of months) {
      const monthData = await this.getMonthlyHistory(year, month);
      fullHistory = { ...fullHistory, ...monthData };
    }
    
    return fullHistory;
  }

  async getDay(dateStr: string): Promise<DayHistory | null> {
    const date = new Date(dateStr);
    const year = date.getFullYear().toString();
    const month = date.toLocaleString('default', { month: 'long' });
    
    const history = await this.getMonthlyHistory(year, month);
    return history[dateStr] || null;
  }
}

export const HistoryService = new HistoryServiceImpl();
