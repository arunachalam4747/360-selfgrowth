import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LESSONS_BY_MODULE } from '../data/lessonsData';
import { MODULES_DATA } from '../data/modulesData';
import { CHAPTERS_META } from '../modules/mind-mastery/data/chaptersMeta';
import { DISCIPLINE_CHAPTERS_META } from '../modules/discipline/data/chaptersMeta';
import {
  archiveCommunicationProgress,
  readCompletedCommunicationChapters,
  ARCHIVE_STORAGE_KEY as COMMUNICATION_ARCHIVE_STORAGE_KEY,
  STORAGE_KEY as COMMUNICATION_STORAGE_KEY,
  UPDATED_EVENT as COMMUNICATION_UPDATED_EVENT,
} from '../modules/communication/data/catalog';
import { publishedReadingChapters as communicationChapters } from '../modules/communication/data/readingCatalog';
import {
  publishedChapters as personalityChapters,
  readCompletedPersonalityChapters,
  STORAGE_KEY as PERSONALITY_STORAGE_KEY,
  UPDATED_EVENT as PERSONALITY_UPDATED_EVENT,
} from '../modules/personality/data/catalog';
import {
  publishedChapters as healthChapters,
  readCompletedHealthChapters,
  STORAGE_KEY as HEALTH_STORAGE_KEY,
  UPDATED_EVENT as HEALTH_UPDATED_EVENT,
} from '../modules/health/data/catalog';
import {
  publishedChapters as badHabitsChapters,
  readCompletedBadHabitsChapters,
  STORAGE_KEY as BAD_HABITS_STORAGE_KEY,
  UPDATED_EVENT as BAD_HABITS_UPDATED_EVENT,
} from '../modules/bad-habits/data/catalog';
import {
  publishedChapters as careerChapters,
  readCompletedCareerChapters,
  STORAGE_KEY as CAREER_STORAGE_KEY,
  UPDATED_EVENT as CAREER_UPDATED_EVENT,
} from '../modules/career/data/catalog';

const STORAGE_KEY = 'sg360_growth_v1';
const MM_STORAGE_KEY = 'sg360_mind_mastery_v1';
const DH_STORAGE_KEY = 'sg360_discipline_v1';

function readMindMasteryCompleted() {
  try {
    const raw = localStorage.getItem(MM_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed?.completedChapters) ? parsed.completedChapters : [];
  } catch {
    return [];
  }
}

function readDisciplineCompleted() {
  try {
    const raw = localStorage.getItem(DH_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed?.completedChapters) ? parsed.completedChapters : [];
  } catch {
    return [];
  }
}

function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const DEFAULT_ACTIVITY_IDS = [
  'readLesson',
  'listenWithAttention',
  'learnNew',
  'reflectThoughts',
  'physicalActivity',
  'adequateRest',
];

function createInitialState() {
  return {
    completedLessons: [], // array of lesson IDs e.g. 'mm-1'
    favoriteAffirmations: [], // array of affirmation IDs e.g. 'aff-01'
    customActivities: [], // array of { id, text }
    hiddenDefaultActivities: [], // array of default activity IDs removed by user
    dailyCompletions: {}, // { 'YYYY-MM-DD': ['readLesson', ...] }
    goals: [], // { id, title, category, completed, createdAt }
    journalEntries: [], // { id, title, body, mood, createdAt }
    focusMinutesTotal: 0,
    challengeDaysCompleted: [], // array of numbers 1..90
    dailyActivityLog: {}, // { 'YYYY-MM-DD': count }
    weeklyReflection: '',
    recentActivity: [], // { id, type, labelKey, detail, timestamp }
    profile: {
      displayName: '',
      focusNote: '',
    },
  };
}

function loadInitialState() {
  const base = createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;
    return {
      ...base,
      ...parsed,
      profile: {
        ...base.profile,
        ...(parsed.profile || {}),
      },
    };
  } catch {
    return base;
  }
}

const GrowthContext = createContext(null);

export function GrowthProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [mmCompleted, setMmCompleted] = useState(readMindMasteryCompleted);
  const [dhCompleted, setDhCompleted] = useState(readDisciplineCompleted);
  const [communicationCompleted, setCommunicationCompleted] = useState(readCompletedCommunicationChapters);
  const [personalityCompleted, setPersonalityCompleted] = useState(readCompletedPersonalityChapters);
  const [healthCompleted, setHealthCompleted] = useState(readCompletedHealthChapters);
  const [badHabitsCompleted, setBadHabitsCompleted] = useState(readCompletedBadHabitsChapters);
  const [careerCompleted, setCareerCompleted] = useState(readCompletedCareerChapters);

  useEffect(() => {
    archiveCommunicationProgress();
    const syncModules = () => {
      setMmCompleted(readMindMasteryCompleted());
      setDhCompleted(readDisciplineCompleted());
      setCommunicationCompleted(readCompletedCommunicationChapters());
      setPersonalityCompleted(readCompletedPersonalityChapters());
      setHealthCompleted(readCompletedHealthChapters());
      setBadHabitsCompleted(readCompletedBadHabitsChapters());
      setCareerCompleted(readCompletedCareerChapters());
    };
    window.addEventListener('sg360-mm-updated', syncModules);
    window.addEventListener('sg360-dh-updated', syncModules);
    window.addEventListener(COMMUNICATION_UPDATED_EVENT, syncModules);
    window.addEventListener(PERSONALITY_UPDATED_EVENT, syncModules);
    window.addEventListener(HEALTH_UPDATED_EVENT, syncModules);
    window.addEventListener(BAD_HABITS_UPDATED_EVENT, syncModules);
    window.addEventListener(CAREER_UPDATED_EVENT, syncModules);
    window.addEventListener('storage', syncModules);
    return () => {
      window.removeEventListener('sg360-mm-updated', syncModules);
      window.removeEventListener('sg360-dh-updated', syncModules);
      window.removeEventListener(COMMUNICATION_UPDATED_EVENT, syncModules);
      window.removeEventListener(PERSONALITY_UPDATED_EVENT, syncModules);
      window.removeEventListener(HEALTH_UPDATED_EVENT, syncModules);
      window.removeEventListener(BAD_HABITS_UPDATED_EVENT, syncModules);
      window.removeEventListener(CAREER_UPDATED_EVENT, syncModules);
      window.removeEventListener('storage', syncModules);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const todayKey = getTodayKey();

  const recordLog = (prev, type, labelKey, detail = '') => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      labelKey,
      detail,
      timestamp: new Date().toISOString(),
    };
    const prevCount = prev.dailyActivityLog[todayKey] || 0;
    return {
      dailyActivityLog: {
        ...prev.dailyActivityLog,
        [todayKey]: prevCount + 1,
      },
      recentActivity: [entry, ...prev.recentActivity].slice(0, 15),
    };
  };

  const toggleLessonComplete = (lessonId, durationMin = 0, moduleTitle = '') => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const nextLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      const nextMinutes = exists
        ? Math.max(0, prev.focusMinutesTotal - durationMin)
        : prev.focusMinutesTotal + durationMin;

      const logPatch = exists
        ? {}
        : recordLog(prev, 'lesson', 'lessonCompleted', moduleTitle);

      return {
        ...prev,
        completedLessons: nextLessons,
        focusMinutesTotal: nextMinutes,
        ...logPatch,
      };
    });
  };

  const toggleFavoriteAffirmation = (affirmationId) => {
    setState((prev) => {
      const exists = prev.favoriteAffirmations.includes(affirmationId);
      const nextFavs = exists
        ? prev.favoriteAffirmations.filter((id) => id !== affirmationId)
        : [...prev.favoriteAffirmations, affirmationId];
      return {
        ...prev,
        favoriteAffirmations: nextFavs,
      };
    });
  };

  const toggleActivity = (activityId) => {
    setState((prev) => {
      const todayList = prev.dailyCompletions[todayKey] || [];
      const exists = todayList.includes(activityId);
      const nextToday = exists
        ? todayList.filter((id) => id !== activityId)
        : [...todayList, activityId];
      const logPatch = exists
        ? {}
        : recordLog(prev, 'activity', 'activityCompleted', activityId);

      return {
        ...prev,
        dailyCompletions: {
          ...prev.dailyCompletions,
          [todayKey]: nextToday,
        },
        ...logPatch,
      };
    });
  };

  const addCustomActivity = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      customActivities: [
        ...prev.customActivities,
        { id: `custom-${Date.now()}`, text: trimmed },
      ],
    }));
  };

  const removeActivity = (activityId, isDefault) => {
    setState((prev) => {
      const todayList = (prev.dailyCompletions[todayKey] || []).filter(
        (id) => id !== activityId
      );
      if (isDefault) {
        return {
          ...prev,
          hiddenDefaultActivities: prev.hiddenDefaultActivities.includes(activityId)
            ? prev.hiddenDefaultActivities
            : [...prev.hiddenDefaultActivities, activityId],
          dailyCompletions: {
            ...prev.dailyCompletions,
            [todayKey]: todayList,
          },
        };
      }
      return {
        ...prev,
        customActivities: prev.customActivities.filter((a) => a.id !== activityId),
        dailyCompletions: {
          ...prev.dailyCompletions,
          [todayKey]: todayList,
        },
      };
    });
  };

  const restoreDefaultActivities = () => {
    setState((prev) => ({
      ...prev,
      hiddenDefaultActivities: [],
    }));
  };

  const addGoal = (title, category = 'mindMastery') => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setState((prev) => {
      const nextGoal = {
        id: `goal-${Date.now()}`,
        title: trimmed,
        category,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      const logPatch = recordLog(prev, 'goal', 'goalAdded', trimmed);
      return {
        ...prev,
        goals: [nextGoal, ...prev.goals],
        ...logPatch,
      };
    });
  };

  const toggleGoalComplete = (goalId) => {
    setState((prev) => {
      let completedGoalTitle = '';
      const nextGoals = prev.goals.map((g) => {
        if (g.id !== goalId) return g;
        if (!g.completed) completedGoalTitle = g.title;
        return { ...g, completed: !g.completed };
      });
      const logPatch = completedGoalTitle
        ? recordLog(prev, 'goal', 'goalCompleted', completedGoalTitle)
        : {};
      return {
        ...prev,
        goals: nextGoals,
        ...logPatch,
      };
    });
  };

  const deleteGoal = (goalId) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId),
    }));
  };

  const addJournalEntry = (title, body, mood = 'calm') => {
    const trimmedBody = body.trim();
    if (!trimmedBody) return;
    setState((prev) => {
      const entry = {
        id: `journal-${Date.now()}`,
        title: title.trim(),
        body: trimmedBody,
        mood,
        createdAt: new Date().toISOString(),
      };
      const logPatch = recordLog(prev, 'journal', 'journalWritten', entry.title);
      return {
        ...prev,
        journalEntries: [entry, ...prev.journalEntries],
        ...logPatch,
      };
    });
  };

  const deleteJournalEntry = (entryId) => {
    setState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((e) => e.id !== entryId),
    }));
  };

  const logFocusMinutes = (minutes) => {
    if (!minutes || minutes <= 0) return;
    setState((prev) => {
      const logPatch = recordLog(prev, 'focus', 'focusCompleted', `${minutes}`);
      return {
        ...prev,
        focusMinutesTotal: prev.focusMinutesTotal + minutes,
        ...logPatch,
      };
    });
  };

  const toggleChallengeDay = (dayNumber) => {
    setState((prev) => {
      const exists = prev.challengeDaysCompleted.includes(dayNumber);
      const nextDays = exists
        ? prev.challengeDaysCompleted.filter((d) => d !== dayNumber)
        : [...prev.challengeDaysCompleted, dayNumber].sort((a, b) => a - b);
      const logPatch = exists
        ? {}
        : recordLog(prev, 'challenge', 'challengeDayLogged', `${dayNumber}`);
      return {
        ...prev,
        challengeDaysCompleted: nextDays,
        ...logPatch,
      };
    });
  };

  const saveWeeklyReflection = (text) => {
    setState((prev) => ({
      ...prev,
      weeklyReflection: text,
    }));
  };

  const updateLocalProfile = (profilePatch) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...profilePatch,
      },
    }));
  };

  const resetAllProgress = () => {
    const fresh = createInitialState();
    setState(fresh);
    setMmCompleted([]);
    setDhCompleted([]);
    setCommunicationCompleted([]);
    setPersonalityCompleted([]);
    setHealthCompleted([]);
    setBadHabitsCompleted([]);
    setCareerCompleted([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(MM_STORAGE_KEY);
      localStorage.removeItem(DH_STORAGE_KEY);
      localStorage.removeItem(COMMUNICATION_STORAGE_KEY);
      localStorage.removeItem(COMMUNICATION_ARCHIVE_STORAGE_KEY);
      localStorage.removeItem(PERSONALITY_STORAGE_KEY);
      localStorage.removeItem(HEALTH_STORAGE_KEY);
      localStorage.removeItem(BAD_HABITS_STORAGE_KEY);
      localStorage.removeItem(CAREER_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const metrics = useMemo(() => {
    const otherModulesLessonsTotal = MODULES_DATA.reduce(
      (sum, mod) =>
        mod.id === 'mindMastery' ||
        mod.id === 'disciplineHabits' ||
        mod.id === 'healthWellness' ||
        mod.id === 'badHabitsRecovery' ||
        mod.id === 'careerSkillDev'
          ? sum
          : sum + (LESSONS_BY_MODULE[mod.id]?.lessons.length || 0),
      0
    );
    const nonTrackedLegacyCompleted = state.completedLessons.filter(
      (id) => !id.startsWith('bh-') && !id.startsWith('csd-')
    ).length;
    const totalLessonsCount =
      CHAPTERS_META.length + DISCIPLINE_CHAPTERS_META.length + communicationChapters.length + personalityChapters.length + healthChapters.length + badHabitsChapters.length + careerChapters.length + otherModulesLessonsTotal;
    const completedLessonsCount =
      mmCompleted.length + dhCompleted.length + communicationCompleted.length + personalityCompleted.length + healthCompleted.length + badHabitsCompleted.length + careerCompleted.length + nonTrackedLegacyCompleted;
    const learningProgressPercent =
      totalLessonsCount > 0
        ? Math.round((completedLessonsCount / totalLessonsCount) * 100)
        : 0;

    const visibleDefaultIds = DEFAULT_ACTIVITY_IDS.filter(
      (id) => !state.hiddenDefaultActivities.includes(id)
    );
    const totalTodayActivities =
      visibleDefaultIds.length + state.customActivities.length;
    const todayCompletedIds = state.dailyCompletions[todayKey] || [];
    const activeIdsSet = new Set([
      ...visibleDefaultIds,
      ...state.customActivities.map((a) => a.id),
    ]);
    const completedTodayCount = todayCompletedIds.filter((id) =>
      activeIdsSet.has(id)
    ).length;

    const totalGoalsCount = state.goals.length;
    const completedGoalsCount = state.goals.filter((g) => g.completed).length;

    const getModuleProgress = (moduleId) => {
      if (moduleId === 'mindMastery') {
        const total = CHAPTERS_META.length;
        const done = mmCompleted.length;
        return {
          completed: done,
          total,
          percent: total > 0 ? Math.round((done / total) * 100) : 0,
        };
      }
      if (moduleId === 'disciplineHabits') {
        const total = DISCIPLINE_CHAPTERS_META.length;
        const done = dhCompleted.length;
        return {
          completed: done,
          total,
          percent: total > 0 ? Math.round((done / total) * 100) : 0,
        };
      }
      if (moduleId === 'communicationSkills') {
        const total = communicationChapters.length;
        const done = communicationCompleted.length;
        return { completed: done, total, percent: Math.round(done * 100 / total) };
      }
      if (moduleId === 'personalityDevelopment') {
        const total = personalityChapters.length;
        const done = personalityCompleted.length;
        return { completed: done, total, percent: Math.round(done * 100 / total) };
      }
      if (moduleId === 'healthWellness') {
        const total = healthChapters.length;
        const done = healthCompleted.length;
        return { completed: done, total, percent: Math.round(done * 100 / total) };
      }
      if (moduleId === 'badHabitsRecovery') {
        const total = badHabitsChapters.length;
        const done = badHabitsCompleted.length;
        return { completed: done, total, percent: Math.round(done * 100 / total) };
      }
      if (moduleId === 'careerSkillDev') {
        const total = careerChapters.length;
        const done = careerCompleted.length;
        return { completed: done, total, percent: Math.round(done * 100 / total) };
      }
      const modLessons = LESSONS_BY_MODULE[moduleId]?.lessons || [];
      if (modLessons.length === 0) return { completed: 0, total: 0, percent: 0 };
      const done = modLessons.filter((l) =>
        state.completedLessons.includes(l.id)
      ).length;
      return {
        completed: done,
        total: modLessons.length,
        percent: Math.round((done / modLessons.length) * 100),
      };
    };

    return {
      totalLessonsCount,
      completedLessonsCount,
      learningProgressPercent,
      visibleDefaultIds,
      totalTodayActivities,
      completedTodayCount,
      todayCompletedIds,
      totalGoalsCount,
      completedGoalsCount,
      learningMinutes: state.focusMinutesTotal,
      challengeDaysCount: state.challengeDaysCompleted.length,
      getModuleProgress,
    };
  }, [state, todayKey, mmCompleted, dhCompleted, communicationCompleted, personalityCompleted, healthCompleted, badHabitsCompleted, careerCompleted]);

  const value = {
    state,
    metrics,
    todayKey,
    toggleLessonComplete,
    toggleFavoriteAffirmation,
    toggleActivity,
    addCustomActivity,
    removeActivity,
    restoreDefaultActivities,
    addGoal,
    toggleGoalComplete,
    deleteGoal,
    addJournalEntry,
    deleteJournalEntry,
    logFocusMinutes,
    toggleChallengeDay,
    saveWeeklyReflection,
    updateLocalProfile,
    resetAllProgress,
  };

  return (
    <GrowthContext.Provider value={value}>{children}</GrowthContext.Provider>
  );
}

export function useGrowth() {
  const ctx = useContext(GrowthContext);
  if (!ctx) {
    throw new Error('useGrowth must be used within a GrowthProvider');
  }
  return ctx;
}
