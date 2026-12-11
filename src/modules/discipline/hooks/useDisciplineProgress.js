import { useCallback, useEffect, useState } from 'react';
import { DISCIPLINE_CHAPTERS_META } from '../data/chaptersMeta';

export const DH_STORAGE_KEY = 'sg360_discipline_v1';

function getTodayDateKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function createInitialState() {
  return {
    startedChapters: [],
    completedChapters: [],
    bookmarkedChapters: [],
    favoriteStories: [],
    savedAffirmations: [],
    notes: [],
    completedExercises: [],
    quizResults: {},
    readingPositions: {},
    readingHistory: [],
    lastOpenedChapterId: null,
    challengeDaysDone: [],
    // Smart Habit Tracker
    habits: [], // { id, title, category, frequency, reminderTime, status: 'active'|'paused'|'archived', completions: { 'YYYY-MM-DD': true }, createdAt }
    // Daily Routine Planner
    routineMode: 'weekday', // 'weekday' | 'weekend'
    routines: {
      weekday: [], // { id, title, category, startTime, endTime, completed }
      weekend: [],
    },
    // Priority Matrix
    matrixTasks: [], // { id, text, quadrant: 'q1'|'q2'|'q3'|'q4' }
    // Small Steps Goal Builder
    smallStepGoals: [], // { id, goalTitle, steps: [{ id, text, done }] }
    // Focus Sessions
    focusSessionsCompleted: 0,
    focusMinutesLogged: 0,
  };
}

function loadState() {
  const base = createInitialState();
  try {
    const raw = localStorage.getItem(DH_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;
    return {
      ...base,
      ...parsed,
      routines: {
        ...base.routines,
        ...(parsed.routines || {}),
      },
    };
  } catch {
    return base;
  }
}

export function useDisciplineProgress() {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(DH_STORAGE_KEY, JSON.stringify(state));
      window.dispatchEvent(new CustomEvent('sg360-dh-updated'));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const markChapterVisited = useCallback((chapterId) => {
    setState((prev) => {
      const started = prev.startedChapters.includes(chapterId)
        ? prev.startedChapters
        : [...prev.startedChapters, chapterId];
      const filteredHistory = prev.readingHistory.filter(
        (item) => item.chapterId !== chapterId
      );
      return {
        ...prev,
        startedChapters: started,
        lastOpenedChapterId: chapterId,
        readingHistory: [
          { chapterId, visitedAt: new Date().toISOString() },
          ...filteredHistory,
        ].slice(0, 12),
      };
    });
  }, []);

  const toggleChapterComplete = useCallback((chapterId) => {
    setState((prev) => {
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
    setState((prev) => {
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
    setState((prev) => {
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
    setState((prev) => {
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
    setState((prev) => {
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
    setState((prev) => {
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
    setState((prev) => ({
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
      id: `dh-note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      chapterId,
      title: title.trim(),
      text: trimmed,
      updatedAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, notes: [note, ...prev.notes] }));
  }, []);

  const updateNote = useCallback((noteId, title, text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      notes: prev.notes.map((n) =>
        n.id === noteId
          ? { ...n, title: title.trim(), text: trimmed, updatedAt: new Date().toISOString() }
          : n
      ),
    }));
  }, []);

  const deleteNote = useCallback((noteId) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
    }));
  }, []);

  const toggleChallengeDay = useCallback((dayNum) => {
    setState((prev) => {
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
    setState((prev) => ({ ...prev, challengeDaysDone: [] }));
  }, []);

  // Habit Tracker Actions
  const addHabit = useCallback((habitData) => {
    const title = (habitData.title || '').trim();
    if (!title) return;
    const newHabit = {
      id: `habit-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title,
      category: habitData.category || 'learning',
      frequency: habitData.frequency || 'daily',
      reminderTime: habitData.reminderTime || '',
      status: 'active',
      completions: {},
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, habits: [newHabit, ...prev.habits] }));
  }, []);

  const updateHabit = useCallback((habitId, patch) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => (h.id === habitId ? { ...h, ...patch } : h)),
    }));
  }, []);

  const deleteHabit = useCallback((habitId) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== habitId),
    }));
  }, []);

  const toggleHabitCompletion = useCallback((habitId, dateKey = getTodayDateKey()) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== habitId) return h;
        const nextComp = { ...(h.completions || {}) };
        if (nextComp[dateKey]) {
          delete nextComp[dateKey];
        } else {
          nextComp[dateKey] = true;
        }
        return { ...h, completions: nextComp };
      }),
    }));
  }, []);

  // Routine Planner Actions
  const setRoutineMode = useCallback((mode) => {
    setState((prev) => ({ ...prev, routineMode: mode }));
  }, []);

  const saveRoutineItems = useCallback((mode, items) => {
    setState((prev) => ({
      ...prev,
      routines: {
        ...prev.routines,
        [mode]: items,
      },
    }));
  }, []);

  // Matrix Actions
  const setMatrixTasks = useCallback((updater) => {
    setState((prev) => ({
      ...prev,
      matrixTasks:
        typeof updater === 'function' ? updater(prev.matrixTasks) : updater,
    }));
  }, []);

  // Small Steps Goal Builder Actions
  const setSmallStepGoals = useCallback((updater) => {
    setState((prev) => ({
      ...prev,
      smallStepGoals:
        typeof updater === 'function' ? updater(prev.smallStepGoals) : updater,
    }));
  }, []);

  const recordFocusSession = useCallback((minutes) => {
    if (!minutes || minutes <= 0) return;
    setState((prev) => ({
      ...prev,
      focusSessionsCompleted: prev.focusSessionsCompleted + 1,
      focusMinutesLogged: prev.focusMinutesLogged + minutes,
    }));
  }, []);

  const totalChapters = DISCIPLINE_CHAPTERS_META.length;
  const completedCount = state.completedChapters.length;
  const overallPercent =
    totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  const recommendedChapterId =
    DISCIPLINE_CHAPTERS_META.find((c) => !state.completedChapters.includes(c.id))?.id ||
    DISCIPLINE_CHAPTERS_META[0].id;

  const todayKey = getTodayDateKey();
  const activeHabits = state.habits.filter((h) => h.status === 'active');
  const todayHabitsCompleted = activeHabits.filter(
    (h) => h.completions && h.completions[todayKey]
  ).length;

  return {
    progress: state,
    todayKey,
    totalChapters,
    completedCount,
    overallPercent,
    recommendedChapterId,
    activeHabitsCount: activeHabits.length,
    todayHabitsCompleted,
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
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitCompletion,
    setRoutineMode,
    saveRoutineItems,
    setMatrixTasks,
    setSmallStepGoals,
    recordFocusSession,
  };
}
