import { createContext, useContext, useEffect, useState } from 'react';
import { archiveCommunicationProgress, readCommunicationProgress, STORAGE_KEY, UPDATED_EVENT } from '../data/catalog';

const ProgressContext = createContext(null);

const initialPlan90 = { active: false, paused: false, completedDays: [], restDays: [] };

const initial = {
  startedChapters: [], completedChapters: [], bookmarks: [], favoriteStories: [],
  completedExercises: [], completedReadingChallenges: [], quizResults: {}, reading: {}, notes: [], recent: [],
  simulatorDone: {}, respondDone: [], thinkDrafts: [], speakingPracticed: [],
  plan90: initialPlan90, journalEntries: [],
};

export function CommunicationProgressProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = readCommunicationProgress();
    return {
      ...initial,
      ...saved,
      plan90: { ...initialPlan90, ...(saved?.plan90 || {}) },
    };
  });
  useEffect(() => {
    try {
      archiveCommunicationProgress();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      window.dispatchEvent(new Event(UPDATED_EVENT));
    } catch {
      // Practice remains usable if this browser disables local storage.
    }
  }, [state]);

  const toggle = (field, id) => setState(prev => ({
    ...prev,
    [field]: prev[field].includes(id) ? prev[field].filter(x => x !== id) : [...prev[field], id],
  }));
  const visit = id => setState(prev => ({
    ...prev,
    startedChapters: prev.startedChapters.includes(id) ? prev.startedChapters : [...prev.startedChapters, id],
    recent: [id, ...prev.recent.filter(x => x !== id)],
  }));
  const rememberReading = (id, percent) => setState(prev =>
    percent <= (prev.reading[id] ?? 0) ? prev : { ...prev, reading: { ...prev.reading, [id]: percent } },
  );
  const saveQuiz = (id, score, total) => setState(prev => ({
    ...prev, quizResults: { ...prev.quizResults, [id]: { score, total } },
  }));
  const addNote = (chapterId, title, text) => {
    const entry = { id: crypto.randomUUID(), chapterId, title, text: text.trim() };
    setState(prev => ({ ...prev, notes: [...prev.notes, entry] }));
  };
  const updateNote = (id, title, text) => setState(prev => ({
    ...prev, notes: prev.notes.map(note => note.id === id ? { ...note, title, text: text.trim() } : note),
  }));
  const deleteNote = id => setState(prev => ({ ...prev, notes: prev.notes.filter(note => note.id !== id) }));
  const markSimulator = (id, optionId, helpful) => setState(prev => ({
    ...prev,
    simulatorDone: { ...prev.simulatorDone, [id]: { optionId, helpful: Boolean(helpful) } },
  }));
  const saveThinkDraft = (draft) => {
    const entry = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...draft };
    setState(prev => ({ ...prev, thinkDrafts: [entry, ...prev.thinkDrafts] }));
    return entry;
  };
  const deleteThinkDraft = id => setState(prev => ({
    ...prev, thinkDrafts: prev.thinkDrafts.filter(item => item.id !== id),
  }));
  const markRespond = id => toggle('respondDone', id);
  const markSpeaking = id => setState(prev => ({
    ...prev,
    speakingPracticed: prev.speakingPracticed.includes(id) ? prev.speakingPracticed : [...prev.speakingPracticed, id],
  }));
  const togglePlanDay = day => setState(prev => {
    const cur = prev.plan90.completedDays;
    const nextDays = cur.includes(day) ? cur.filter(d => d !== day) : [...cur, day];
    return { ...prev, plan90: { ...prev.plan90, active: true, completedDays: nextDays } };
  });
  const togglePlanRest = day => setState(prev => {
    const cur = prev.plan90.restDays;
    const nextRest = cur.includes(day) ? cur.filter(d => d !== day) : [...cur, day];
    return { ...prev, plan90: { ...prev.plan90, active: true, restDays: nextRest } };
  });
  const setPlanStatus = patch => setState(prev => ({
    ...prev, plan90: { ...prev.plan90, ...patch },
  }));
  const resetPlan90 = () => setState(prev => ({ ...prev, plan90: initialPlan90 }));
  const addJournalEntry = ({ date, title, mood, learned, practiced, improvement, tag }) => {
    const entry = {
      id: crypto.randomUUID(),
      date: date || new Date().toISOString().slice(0, 10),
      title: (title || '').trim(),
      mood: (mood || '').trim(),
      learned: (learned || '').trim(),
      practiced: (practiced || '').trim(),
      improvement: (improvement || '').trim(),
      tag: (tag || '').trim(),
    };
    setState(prev => ({ ...prev, journalEntries: [entry, ...prev.journalEntries] }));
    return entry;
  };
  const updateJournalEntry = (id, patch) => setState(prev => ({
    ...prev,
    journalEntries: prev.journalEntries.map(item => (item.id === id ? { ...item, ...patch } : item)),
  }));
  const deleteJournalEntry = id => setState(prev => ({
    ...prev, journalEntries: prev.journalEntries.filter(item => item.id !== id),
  }));
  return (
    <ProgressContext.Provider value={{
      state, toggle, visit, rememberReading, saveQuiz, addNote, updateNote, deleteNote,
      markSimulator, saveThinkDraft, deleteThinkDraft, markRespond, markSpeaking,
      togglePlanDay, togglePlanRest, setPlanStatus, resetPlan90,
      addJournalEntry, updateJournalEntry, deleteJournalEntry,
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useCommunicationProgress() {
  return useContext(ProgressContext);
}
