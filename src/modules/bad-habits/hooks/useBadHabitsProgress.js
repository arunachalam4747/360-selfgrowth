import { useCallback, useEffect, useState } from 'react';
import { STORAGE_KEY, UPDATED_EVENT, publishedChapters } from '../data/catalog';

const VALID_IDS = new Set(publishedChapters.map((c) => c.id));

function readLegacyCompleted() {
  try {
    const raw = localStorage.getItem('sg360_growth_v1');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed?.completedLessons)) return [];
    return parsed.completedLessons.filter((id) => VALID_IDS.has(id));
  } catch {
    return [];
  }
}

function emptyProgress() {
  return {
    started: [],
    completed: [],
    exercises: [],
    bookmarks: [],
    reading: {},
    notes: [],
    lastOpenedChapterId: null,
  };
}

function loadProgress() {
  const fallback = emptyProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const legacyCompleted = readLegacyCompleted();
    if (!raw) {
      return { ...fallback, completed: legacyCompleted };
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return { ...fallback, completed: legacyCompleted };
    }
    const cleanIds = (arr) =>
      Array.isArray(arr) ? arr.filter((id) => VALID_IDS.has(id)) : [];
    const mergedCompleted = Array.from(
      new Set([...cleanIds(parsed.completed), ...legacyCompleted])
    );
    return {
      started: cleanIds(parsed.started),
      completed: mergedCompleted,
      exercises: Array.isArray(parsed.exercises) ? parsed.exercises : [],
      bookmarks: cleanIds(parsed.bookmarks),
      reading: parsed.reading && typeof parsed.reading === 'object' ? parsed.reading : {},
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      lastOpenedChapterId: VALID_IDS.has(parsed.lastOpenedChapterId)
        ? parsed.lastOpenedChapterId
        : null,
    };
  } catch {
    return fallback;
  }
}

export function useBadHabitsProgress() {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      window.dispatchEvent(new Event(UPDATED_EVENT));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const markStarted = useCallback((chapterId) => {
    if (!VALID_IDS.has(chapterId)) return;
    setProgress((prev) => ({
      ...prev,
      lastOpenedChapterId: chapterId,
      started: prev.started.includes(chapterId)
        ? prev.started
        : [...prev.started, chapterId],
    }));
  }, []);

  const toggle = useCallback((field, id) => {
    setProgress((prev) => {
      const list = Array.isArray(prev[field]) ? prev[field] : [];
      const exists = list.includes(id);
      return {
        ...prev,
        [field]: exists ? list.filter((x) => x !== id) : [...list, id],
      };
    });
  }, []);

  const updateReading = useCallback((chapterId, pct) => {
    if (!VALID_IDS.has(chapterId)) return;
    setProgress((prev) => {
      const prevPct = prev.reading[chapterId] || 0;
      if (pct <= prevPct) return prev;
      return {
        ...prev,
        reading: {
          ...prev.reading,
          [chapterId]: pct,
        },
      };
    });
  }, []);

  const addNote = useCallback((chapterId, text) => {
    const clean = text.trim();
    if (!clean) return;
    setProgress((prev) => ({
      ...prev,
      notes: [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          chapterId,
          text: clean,
          updatedAt: new Date().toISOString(),
        },
        ...prev.notes,
      ],
    }));
  }, []);

  const updateNote = useCallback((noteId, text) => {
    const clean = text.trim();
    if (!clean) return;
    setProgress((prev) => ({
      ...prev,
      notes: prev.notes.map((n) =>
        n.id === noteId ? { ...n, text: clean, updatedAt: new Date().toISOString() } : n
      ),
    }));
  }, []);

  const deleteNote = useCallback((noteId) => {
    setProgress((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
    }));
  }, []);

  const totalCount = publishedChapters.length;
  const completedCount = progress.completed.length;
  const overallPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return {
    progress,
    totalCount,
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
