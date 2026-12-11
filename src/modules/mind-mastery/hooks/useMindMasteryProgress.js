import { useCallback, useEffect, useState } from 'react';
import { CHAPTERS_META } from '../data/chaptersMeta';

const MM_STORAGE_KEY = 'sg360_mind_mastery_v1';

function createInitialProgress() {
  return {
    startedChapters: [],
    completedChapters: [],
    bookmarkedChapters: [],
    favoriteStories: [], // e.g. 'ch-01-s1'
    savedAffirmations: [], // { id, textTe, textEn }
    notes: [], // { id, chapterId, title, text, updatedAt }
    completedExercises: [], // e.g. 'ch-01-ex1'
    quizResults: {}, // { 'ch-01': { score, total, completedAt } }
    readingPositions: {}, // { 'ch-01': 0..100 }
    readingHistory: [], // { chapterId, visitedAt }
    lastOpenedChapterId: null,
    challengeDaysDone: [], // 1..30
  };
}

function loadProgress() {
  const base = createInitialProgress();
  try {
    const raw = localStorage.getItem(MM_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;
    return { ...base, ...parsed };
  } catch {
    return base;
  }
}

export function useMindMasteryProgress() {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(MM_STORAGE_KEY, JSON.stringify(progress));
      window.dispatchEvent(new CustomEvent('sg360-mm-updated'));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const markChapterVisited = useCallback((chapterId) => {
    setProgress((prev) => {
      const started = prev.startedChapters.includes(chapterId)
        ? prev.startedChapters
        : [...prev.startedChapters, chapterId];
      const filteredHistory = prev.readingHistory.filter(
        (item) => item.chapterId !== chapterId
      );
      const nextHistory = [
        { chapterId, visitedAt: new Date().toISOString() },
        ...filteredHistory,
      ].slice(0, 12);

      return {
        ...prev,
        startedChapters: started,
        lastOpenedChapterId: chapterId,
        readingHistory: nextHistory,
      };
    });
  }, []);

  const toggleChapterComplete = useCallback((chapterId) => {
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(chapterId);
      const nextCompleted = exists
        ? prev.completedChapters.filter((id) => id !== chapterId)
        : [...prev.completedChapters, chapterId];
      return {
        ...prev,
        completedChapters: nextCompleted,
        readingPositions: exists
          ? prev.readingPositions
          : { ...prev.readingPositions, [chapterId]: 100 },
      };
    });
  }, []);

  const updateReadingPosition = useCallback((chapterId, percent) => {
    const clamped = Math.max(0, Math.min(100, Math.round(percent)));
    setProgress((prev) => {
      const current = prev.readingPositions[chapterId] || 0;
      if (clamped <= current && current !== 0) return prev;
      return {
        ...prev,
        readingPositions: {
          ...prev.readingPositions,
          [chapterId]: clamped,
        },
      };
    });
  }, []);

  const toggleBookmarkChapter = useCallback((chapterId) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedChapters.includes(chapterId);
      return {
        ...prev,
        bookmarkedChapters: exists
          ? prev.bookmarkedChapters.filter((id) => id !== chapterId)
          : [...prev.bookmarkedChapters, chapterId],
      };
    });
  }, []);

  const toggleFavoriteStory = useCallback((storyKey) => {
    setProgress((prev) => {
      const exists = prev.favoriteStories.includes(storyKey);
      return {
        ...prev,
        favoriteStories: exists
          ? prev.favoriteStories.filter((id) => id !== storyKey)
          : [...prev.favoriteStories, storyKey],
      };
    });
  }, []);

  const toggleSavedAffirmation = useCallback((affObj) => {
    setProgress((prev) => {
      const exists = prev.savedAffirmations.some((a) => a.id === affObj.id);
      return {
        ...prev,
        savedAffirmations: exists
          ? prev.savedAffirmations.filter((a) => a.id !== affObj.id)
          : [affObj, ...prev.savedAffirmations],
      };
    });
  }, []);

  const toggleExerciseComplete = useCallback((exerciseId) => {
    setProgress((prev) => {
      const exists = prev.completedExercises.includes(exerciseId);
      return {
        ...prev,
        completedExercises: exists
          ? prev.completedExercises.filter((id) => id !== exerciseId)
          : [...prev.completedExercises, exerciseId],
      };
    });
  }, []);

  const saveQuizResult = useCallback((chapterId, score, total) => {
    setProgress((prev) => ({
      ...prev,
      quizResults: {
        ...prev.quizResults,
        [chapterId]: {
          score,
          total,
          completedAt: new Date().toISOString(),
        },
      },
    }));
  }, []);

  const addNote = useCallback((chapterId, title, text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const note = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      chapterId,
      title: title.trim(),
      text: trimmed,
      updatedAt: new Date().toISOString(),
    };
    setProgress((prev) => ({
      ...prev,
      notes: [note, ...prev.notes],
    }));
  }, []);

  const updateNote = useCallback((noteId, title, text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setProgress((prev) => ({
      ...prev,
      notes: prev.notes.map((n) =>
        n.id === noteId
          ? {
              ...n,
              title: title.trim(),
              text: trimmed,
              updatedAt: new Date().toISOString(),
            }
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

  const toggleChallengeDay = useCallback((dayNum) => {
    setProgress((prev) => {
      const exists = prev.challengeDaysDone.includes(dayNum);
      return {
        ...prev,
        challengeDaysDone: exists
          ? prev.challengeDaysDone.filter((d) => d !== dayNum)
          : [...prev.challengeDaysDone, dayNum].sort((a, b) => a - b),
      };
    });
  }, []);

  const restartChallenge = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      challengeDaysDone: [],
    }));
  }, []);

  const resetMindMasteryData = useCallback(() => {
    const fresh = createInitialProgress();
    setProgress(fresh);
    try {
      localStorage.removeItem(MM_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const totalChapters = CHAPTERS_META.length;
  const completedCount = progress.completedChapters.length;
  const overallPercent =
    totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  const recommendedChapterId =
    CHAPTERS_META.find((c) => !progress.completedChapters.includes(c.id))?.id ||
    CHAPTERS_META[0].id;

  return {
    progress,
    totalChapters,
    completedCount,
    overallPercent,
    recommendedChapterId,
    markChapterVisited,
    toggleChapterComplete,
    updateReadingPosition,
    toggleBookmarkChapter,
    toggleFavoriteStory,
    toggleSavedAffirmation,
    toggleExerciseComplete,
    saveQuizResult,
    addNote,
    updateNote,
    deleteNote,
    toggleChallengeDay,
    restartChallenge,
    resetMindMasteryData,
  };
}
