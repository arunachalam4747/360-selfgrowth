import { useEffect, useState } from 'react';
import { readPersonalityProgress, STORAGE_KEY, UPDATED_EVENT } from '../data/catalog';

export default function usePersonalityProgress() {
  const [progress, setProgress] = useState(() => ({
    started: [], completed: [], exercises: [], situations: [], bookmarks: [], notes: [],
    quizzes: {}, reading: {}, challenges: [],
    ...readPersonalityProgress(),
  }));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      window.dispatchEvent(new Event(UPDATED_EVENT));
    } catch {
      // Keep the current session usable when storage is disabled.
    }
  }, [progress]);

  const toggle = (field, id) => setProgress(state => ({
    ...state,
    [field]: state[field].includes(id) ? state[field].filter(item => item !== id) : [...state[field], id],
  }));
  const mark = (field, id) => setProgress(state =>
    state[field].includes(id) ? state : { ...state, [field]: [...state[field], id] },
  );
  const read = (id, percent) => setProgress(state =>
    percent <= (state.reading[id] ?? 0) ? state : { ...state, reading: { ...state.reading, [id]: percent } },
  );
  const saveQuiz = (id, score, total) => setProgress(state => ({
    ...state, quizzes: { ...state.quizzes, [id]: { score, total } },
  }));
  const addNote = (chapterId, title, message) => {
    const note = { id: crypto.randomUUID(), chapterId, title, text: message };
    setProgress(state => ({ ...state, notes: [...state.notes, note] }));
  };
  const updateNote = (id, title, message) => setProgress(state => ({
    ...state, notes: state.notes.map(note => note.id === id ? { ...note, title, text: message } : note),
  }));
  const deleteNote = id => setProgress(state => ({ ...state, notes: state.notes.filter(note => note.id !== id) }));

  return { progress, toggle, mark, read, saveQuiz, addNote, updateNote, deleteNote };
}
