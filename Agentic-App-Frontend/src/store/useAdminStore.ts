import { create } from 'zustand';
import type { Curriculum, Subject } from '../types';

const initialCurriculum: Curriculum = {
  months: [
    {
      id: 'month-01',
      title: 'Month 1',
      weeks: [
        {
          id: 'week-01',
          title: 'Week 1',
          days: [
            {
              id: 'day-001',
              dayNumber: 1,
              mission: 'Python Foundation',
              subjects: []
            }
          ]
        }
      ]
    }
  ]
};

interface AdminState {
  curriculum: Curriculum;
  activeMonthIdx: number;
  activeWeekIdx: number;
  activeDayIdx: number;
  activeSubjectIdx: number | null;

  setCurriculum: (curriculum: Curriculum) => void;
  setActiveIndices: (monthIdx: number, weekIdx: number, dayIdx: number) => void;
  setActiveSubjectIdx: (idx: number | null) => void;
  updateActiveSubject: (updates: Partial<Subject>) => void;
  addSubject: () => void;
  handleExportJSON: () => void;
}

export const useAdminStore = create<AdminState>((set, get) => ({
  curriculum: initialCurriculum,
  activeMonthIdx: 0,
  activeWeekIdx: 0,
  activeDayIdx: 0,
  activeSubjectIdx: null,

  setCurriculum: (curriculum) => set({ curriculum }),
  
  setActiveIndices: (monthIdx, weekIdx, dayIdx) => set({ 
    activeMonthIdx: monthIdx, 
    activeWeekIdx: weekIdx, 
    activeDayIdx: dayIdx,
    activeSubjectIdx: null
  }),

  setActiveSubjectIdx: (idx) => set({ activeSubjectIdx: idx }),

  updateActiveSubject: (updates) => {
    const state = get();
    if (state.activeSubjectIdx === null) return;
    
    const newCurriculum = JSON.parse(JSON.stringify(state.curriculum));
    const day = newCurriculum.months[state.activeMonthIdx].weeks[state.activeWeekIdx].days[state.activeDayIdx];
    day.subjects[state.activeSubjectIdx] = { ...day.subjects[state.activeSubjectIdx], ...updates };
    
    set({ curriculum: newCurriculum });
  },

  addSubject: () => {
    const state = get();
    const newCurriculum = JSON.parse(JSON.stringify(state.curriculum));
    const day = newCurriculum.months[state.activeMonthIdx].weeks[state.activeWeekIdx].days[state.activeDayIdx];
    
    day.subjects.push({
      id: `subj-${Date.now()}`,
      title: 'New Subject',
      durationMins: 60,
      icon: '📚',
      videos: [],
      docs: [],
      practice: [],
      leetcode: [],
      notesTemplate: [],
      mentorPrompt: 'Teach this topic to a beginner.'
    });
    
    set({ curriculum: newCurriculum, activeSubjectIdx: day.subjects.length - 1 });
  },

  handleExportJSON: () => {
    const { curriculum } = get();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(curriculum, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "curriculum.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  }
}));
