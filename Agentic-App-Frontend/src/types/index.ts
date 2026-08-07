export interface CurriculumV2 {
  day: number;
  week: number;
  month: number;
  mission: string;
  estimatedHours: number;
  subjects: SubjectV2[];
}

export interface SubjectV2 {
  id: string; // e.g. "python", "dsa"
  resource: string; // ID of the resource e.g. "corey-schafer"
  videos: SubjectVideoRef[]; 
  project?: string; // e.g. "calculator"
  mentor?: string; // e.g. "mentor-python-day1"
}

export interface SubjectVideoRef {
  videoId: string; // e.g. "python-basics-install"
  docsId?: string; // e.g. "python-doc-variable"
  starterCodeId?: string; // e.g. "starter-variable"
  practiceId?: string; // e.g. "practice-variable"
}

// Resource Layer Models

export interface ResourcePlaylist {
  id: string; // "corey-schafer"
  title: string;
  author: string;
  platform: string; // "YouTube"
  playlistId?: string;
  language: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  videos: ResourceVideo[];
}

export interface ResourceVideo {
  id: string; // "python-basics-install"
  youtubeId: string;
  title: string;
  duration: string; // "18:22"
  tags: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

export interface ResourceDoc {
  id: string;
  title: string;
  url: string;
}

export interface ResourcePractice {
  id: string;
  platform: string;
  title: string;
  url: string;
}

export interface ProjectData {
  id: string;
  title: string;
  description: string;
  starterCode?: string;
}

export interface MentorPromptData {
  id: string;
  systemPrompt: string;
}

// Runtime Merged UI Model (Output of CurriculumResolver)
export interface ResolvedDay {
  day: number;
  mission: string;
  estimatedHours: number;
  subjects: ResolvedSubject[];
}

export interface ResolvedSubject {
  id: string;
  name: string; 
  resourceTitle: string;
  videos: ResolvedVideoRef[]; // Replaces plain videos array
  project?: ProjectData;
  mentorPrompt?: string;
}

export interface ResolvedVideoRef {
  video: ResourceVideo;
  doc?: ResourceDoc;
  starterCode?: string; // fetched raw snippet
  practice?: ResourcePractice;
}

// ==========================================
// DEPRECATED V1 TYPES (For AdminPanel legacy)
// ==========================================
export interface Curriculum {
  months: Month[];
}
export interface Month {
  id: string; title: string; weeks: Week[];
}
export interface Week {
  id: string; title: string; days: Day[];
}
export interface Day {
  id: string; dayNumber: number; mission: string; subjects: Subject[];
}
export interface Subject {
  id: string; title: string; durationMins: number; icon: string; videos: Video[]; docs: Doc[]; practice: Practice[]; leetcode: LeetCode[]; notesTemplate: string[]; mentorPrompt: string; codeSnippet?: string;
}
export interface Video {
  id: string; title: string; youtubeId: string; durationStr?: string; startSec?: number; endSec?: number; isCompleted?: boolean;
}
export interface Doc { id: string; title: string; url: string; }
export interface Practice { id: string; title: string; url: string; }
export interface LeetCode { id: string; title: string; difficulty: "Easy" | "Medium" | "Hard"; url: string; }

