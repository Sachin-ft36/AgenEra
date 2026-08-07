export type TrackId = 'python' | 'dsa' | 'sql' | 'git' | 'project' | 'revision';

export interface Track {
  id: TrackId;
  title: string;
  color: string;
  iconName: string; // Used to map to Lucide icons dynamically
}

export interface ResourceItem {
  id: string; // e.g., 'corey-schafer-vid-1'
  title: string;
  type: 'video' | 'article' | 'docs';
  url: string;
  duration?: string;
}

export interface ResourceCollection {
  id: string; // e.g., 'corey-schafer'
  title: string;
  items: ResourceItem[];
}

export interface Subject {
  type: TrackId;
  resourceId?: string; // e.g., 'corey-schafer'
  items: string[]; // Descriptions like "Install Python", "Variables"
  completedCount?: number; // e.g., 4
  totalCount?: number;     // e.g., 4
  status?: 'locked' | 'in-progress' | 'completed';
}

export interface DayNode {
  id: string;
  dayNumber: number; // e.g., 1 for Day 001
  title: string;
  status: 'locked' | 'in-progress' | 'completed';
  subjects: Subject[];
}

export interface WeekNode {
  id: string;
  weekNumber: number;
  title: string;
  duration: string; // e.g., '7 Days'
  days: DayNode[]; // Nested directly for easy mapping
}

export interface MonthNode {
  id: string;
  monthNumber: number;
  title: string;
  duration: string; // e.g., '28 Days'
  iconName: string;
  color: string;
  bgColor: string;
  weeks: WeekNode[];
}

export interface PhaseNode {
  id: string;
  phaseNumber: number;
  title: string;
  months: MonthNode[];
}

export interface Curriculum {
  phases: PhaseNode[];
}
