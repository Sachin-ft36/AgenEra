import { create } from 'zustand';

export interface Note {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  iconBg: string;
  isStarred: boolean;
  content: string;
}

const defaultNotes: Note[] = [
  {
    id: '1',
    title: 'Python Variables and Data Types',
    subtitle: 'Day 001 • Python Foundation',
    time: '2 min ago',
    iconBg: 'rgba(124, 58, 237, 0.1)',
    isStarred: true,
    content: `# Python Variables and Data Types\n\nVariables are used to store data values. In Python, we don't need to declare variables with a specific type.\n\n## 1. Variables\n\n\`\`\`python\nname = "Sachin"\nage = 20\nis_student = True\n\`\`\`\n\n* \`name\` is a string\n* \`age\` is an integer\n* \`is_student\` is a boolean\n\n## 2. Data Types\n\nPython has the following built-in data types:\n\n| Type | Example | Description |\n|---|---|---|\n| int | 10, -5, 100 | Integer numbers |\n| float | 10.5, -3.14 | Floating point numbers |\n| str | "Hello", 'AgenEra' | Strings |\n| bool | True, False | Boolean values |\n`
  },
  { id: '2', title: 'Strings in Python', subtitle: 'Day 001 • Python Foundation', time: '15 min ago', iconBg: 'rgba(59, 130, 246, 0.1)', isStarred: false, content: '# Strings in Python\n\nStrings are sequences of characters...' },
  { id: '3', title: 'Integers and Floats', subtitle: 'Day 001 • Python Foundation', time: '30 min ago', iconBg: 'rgba(16, 185, 129, 0.1)', isStarred: false, content: '# Integers and Floats\n\nNumbers in Python...' },
  { id: '4', title: 'Lists, Tuples and Sets', subtitle: 'Day 001 • Python Foundation', time: 'Yesterday', iconBg: 'rgba(245, 158, 11, 0.1)', isStarred: false, content: '# Data Structures\n\nLists are mutable arrays...' },
];

interface NotesState {
  notes: Note[];
  activeNoteId: string;
  activeTab: string;
  searchQuery: string;
  isPreviewMode: boolean;

  setNotes: (notes: Note[]) => void;
  setActiveNoteId: (id: string) => void;
  setActiveTab: (tab: string) => void;
  setSearchQuery: (query: string) => void;
  setIsPreviewMode: (mode: boolean) => void;

  handleAddNote: () => void;
  handleDeleteNote: () => void;
  handleUpdateNote: (id: string, updates: Partial<Note>) => void;
}

const getInitialNotes = (): Note[] => {
  const saved = localStorage.getItem('codedex_notes');
  if (saved) return JSON.parse(saved);
  return defaultNotes;
};

export const useNotesStore = create<NotesState>((set, get) => ({
  notes: getInitialNotes(),
  activeNoteId: '1',
  activeTab: 'My Notes',
  searchQuery: '',
  isPreviewMode: false,

  setNotes: (notes) => {
    set({ notes });
    localStorage.setItem('codedex_notes', JSON.stringify(notes));
  },
  setActiveNoteId: (activeNoteId) => set({ activeNoteId }),
  setActiveTab: (activeTab) => set({ activeTab }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setIsPreviewMode: (isPreviewMode) => set({ isPreviewMode }),

  handleAddNote: () => {
    const { notes } = get();
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      subtitle: 'New Note',
      time: 'Just now',
      iconBg: 'rgba(124, 58, 237, 0.1)',
      isStarred: false,
      content: ''
    };
    const updatedNotes = [newNote, ...notes];
    set({ notes: updatedNotes, activeNoteId: newNote.id, isPreviewMode: false });
    localStorage.setItem('codedex_notes', JSON.stringify(updatedNotes));
  },

  handleDeleteNote: () => {
    const { notes, activeNoteId } = get();
    if (!activeNoteId) return;
    const updatedNotes = notes.filter(n => n.id !== activeNoteId);
    set({ notes: updatedNotes, activeNoteId: updatedNotes.length > 0 ? updatedNotes[0].id : '' });
    localStorage.setItem('codedex_notes', JSON.stringify(updatedNotes));
  },

  handleUpdateNote: (id, updates) => {
    const { notes } = get();
    const updatedNotes = notes.map(n => n.id === id ? { ...n, ...updates } : n);
    set({ notes: updatedNotes });
    localStorage.setItem('codedex_notes', JSON.stringify(updatedNotes));
  }
}));
