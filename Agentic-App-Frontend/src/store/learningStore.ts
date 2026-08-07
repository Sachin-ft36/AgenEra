import { create } from 'zustand';

interface LearningState {
  activeSubjectIndex: number;
  activeVideoIndex: number;
  completedVideoIds: Set<string>;
  
  // Actions
  setActiveSubject: (index: number) => void;
  setActiveVideo: (index: number) => void;
  markVideoComplete: (videoId: string) => void;
  nextVideo: (currentSubjectVideosLength: number) => void;
}

export const useLearningStore = create<LearningState>((set) => ({
  activeSubjectIndex: 0,
  activeVideoIndex: 0,
  completedVideoIds: new Set<string>(),

  setActiveSubject: (index: number) => set({ activeSubjectIndex: index, activeVideoIndex: 0 }),
  
  setActiveVideo: (index: number) => set({ activeVideoIndex: index }),
  
  markVideoComplete: (videoId: string) => set((state) => {
    const newSet = new Set(state.completedVideoIds);
    newSet.add(videoId);
    return { completedVideoIds: newSet };
  }),

  nextVideo: (length: number) => set((state) => {
    if (state.activeVideoIndex < length - 1) {
      return { activeVideoIndex: state.activeVideoIndex + 1 };
    } else {
      // Reached the end of the subject videos, auto-advance subject
      return { activeSubjectIndex: state.activeSubjectIndex + 1, activeVideoIndex: 0 };
    }
  })
}));
