import { publishedChapterByLegacyId, publishedLessonIds } from './readingCatalog.js';

export const BASE = '/dashboard/modules/communicationSkills';
export const STORAGE_KEY = 'sg360_communication_v1';
export const ARCHIVE_STORAGE_KEY = 'sg360_communication_legacy_archive_v1';
export const UPDATED_EVENT = 'sg360-communication-updated';

const legacyToolFields = [
  'reviewedWords', 'savedWords', 'practisedSentences', 'savedSentences',
  'completedConversations', 'sentenceBuilder', 'correctedGrammar', 'completedDays', 'sessions',
];
const chapterLists = ['startedChapters', 'completedChapters', 'bookmarks', 'favoriteStories', 'completedExercises', 'recent'];
const isLegacyChapterEntry = id => typeof id === 'string' && id.startsWith('com-');

export function archiveCommunicationProgress(storage = localStorage) {
  try {
    if (storage.getItem(ARCHIVE_STORAGE_KEY) !== null) return;
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return;
    const progress = JSON.parse(raw);
    if (!progress || typeof progress !== 'object') return;
    const hasLegacyData =
      legacyToolFields.some(field => progress[field]?.length) ||
      chapterLists.some(field => Array.isArray(progress[field]) && progress[field].some(isLegacyChapterEntry)) ||
      Object.keys(progress.reading ?? {}).some(isLegacyChapterEntry) ||
      Object.keys(progress.quizResults ?? {}).some(isLegacyChapterEntry) ||
      (Array.isArray(progress.notes) && progress.notes.some(note => isLegacyChapterEntry(note?.chapterId)));

    if (hasLegacyData) storage.setItem(ARCHIVE_STORAGE_KEY, raw);
  } catch {
    // The original record remains in place if browser storage is unavailable.
  }
}

export function readCommunicationProgress() {
  try {
    return migrateCommunicationProgress(JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {});
  } catch {
    return {};
  }
}

export function migrateCommunicationProgress(state) {
  const migrated = new Set(state.migratedReadingChapters ?? []);
  const pending = Object.keys(publishedChapterByLegacyId).filter(id => !migrated.has(id));
  if (!pending.length) return state;
  const redirectId = id => pending.includes(id) ? publishedChapterByLegacyId[id] : undefined;
  const copyChapterIds = ids => [...new Set([...ids, ...ids.map(redirectId).filter(Boolean)])];
  const oldReading = state.reading ?? {};
  const copiedReading = Object.fromEntries(
    Object.entries(oldReading).filter(([id]) => redirectId(id)).map(([id, value]) => [redirectId(id), value]),
  );
  const oldNotes = state.notes ?? [];
  const knownNotes = new Set(oldNotes.map(note => note.id));
  const copiedNotes = oldNotes.flatMap(note => {
    const chapterId = redirectId(note.chapterId);
    if (!chapterId) return [];
    const id = `${chapterId}-legacy-${note.id}`;
    return knownNotes.has(id) ? [] : [{ ...note, chapterId, id }];
  });
  const oldRecent = state.recent ?? [];

  return {
    ...state,
    migratedReadingChapters: [...migrated, ...pending],
    startedChapters: copyChapterIds(state.startedChapters ?? []),
    completedChapters: copyChapterIds(state.completedChapters ?? []),
    bookmarks: copyChapterIds(state.bookmarks ?? []),
    reading: { ...copiedReading, ...oldReading },
    notes: [...oldNotes, ...copiedNotes],
    recent: [...new Set(oldRecent.flatMap(id => [redirectId(id), id]).filter(Boolean))],
  };
}

export function readCompletedCommunicationChapters() {
  const completed = readCommunicationProgress().completedChapters;
  return Array.isArray(completed) ? completed.filter(id => publishedLessonIds.has(id)) : [];
}
