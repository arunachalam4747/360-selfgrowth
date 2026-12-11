import { useCallback, useEffect, useState } from 'react';
import { publishedChapters, readHealthProgress, STORAGE_KEY, UPDATED_EVENT } from '../data/catalog';

const EMPTY_STATE = {
  started: [],
  completed: [],
  exercises: [],
  bookmarks: [],
  reading: {},
  notes: [],
  lastOpenedChapterId: null,
};

export default function useHealthProgress() {
  const [progress, setProgress] = useState(() => ({
    ...EMPTY_STATE,
    ...readHealthProgress(),
  }));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      window.dispatchEvent(new Event(UPDATED_EVENT));
    } catch {
      // Keep reading usable if browser storage is restricted.
    }
  }, [progress]);

  const markStarted = useCallback((chapterId) => {
    setProgress((prev) => {
      const started = prev.started.includes(chapterId)
        ? prev.started
        : [...prev.started, chapterId];
      if (prev.lastOpenedChapterId === chapterId && started === prev.started) return prev;
      return { ...prev, started, lastOpenedChapterId: chapterId };
    });
  }, []);

  const toggle = useCallback((field, id) => {
    setProgress((prev) => {
      const list = Array.isArray(prev[field]) ? prev[field] : [];
      const nextList = list.includes(id)
        ? list.filter((item) => item !== id)
        : [...list, id];
      return { ...prev, [field]: nextList };
    });
  }, []);

  const updateReading = useCallback((chapterId, percent) => {
    setProgress((prev) => {
      const current = prev.reading[chapterId] ?? 0;
      if (percent <= current) return prev;
      return { ...prev, reading: { ...prev.reading, [chapterId]: percent } };
    });
  }, []);

  const addNote = useCallback((chapterId, title, text) => {
    const note = {
      id: typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      chapterId,
      title,
      text: text.trim(),
      updatedAt: new Date().toISOString(),
    };
    setProgress((prev) => ({ ...prev, notes: [...prev.notes, note] }));
  }, []);

  const updateNote = useCallback((noteId, title, text) => {
    setProgress((prev) => ({
      ...prev,
      notes: prev.notes.map((n) =>
        n.id === noteId
          ? { ...n, title, text: text.trim(), updatedAt: new Date().toISOString() }
          : n
      ),
    }));
  }, []);

  const deleteNote = useCallback((noteId) => {
    setProgress((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
    }));
  }, []);

  const totalChapters = publishedChapters.length;
  const completedSet = new Set(progress.completed);
  const completedCount = publishedChapters.filter((ch) => completedSet.has(ch.id)).length;
  const overallPercent = totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  return {
    progress,
    totalChapters,
    completedCount,
    overallPercent,
    markStarted,
    toggle,
    updateReading,
    addNote,
    updateNote,
    deleteNote,
  };
}
