import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { archiveCommunicationProgress, ARCHIVE_STORAGE_KEY, migrateCommunicationProgress, STORAGE_KEY } from '../data/catalog.js';
import { readingCatalog, publishedReadingChapters, publishedChapterByLegacyId, readingLevels } from '../data/readingCatalog.js';
import { readingLessons } from '../data/readingLessons.js';
import { SIMULATOR_SCENARIOS } from '../data/simulatorData.js';
import { RESPOND_CATEGORIES, RESPOND_PROMPTS } from '../data/respondLabData.js';
import { PLAN_90_PHASES, PLAN_90_DAYS } from '../data/plan90Data.js';
import { communicationCover } from '../data/images.js';

const localized = (item, description) => {
  assert.ok(item?.en?.trim(), description + ' is missing English');
  assert.match(item?.te ?? '', /[\u0c00-\u0c7f]/, description + ' is missing Telugu');
};
const unique = (items, label, key = 'id') => {
  const ids = items.map(item => item[key]);
  assert.ok(ids.every(id => typeof id === 'string' && id.trim()), label + ' has an empty ' + key);
  assert.equal(new Set(ids).size, ids.length, label + ' has a duplicate ' + key);
};

assert.equal(readingCatalog.length, 40);
unique(readingCatalog, 'Restructured course outline');
assert.deepEqual(readingLevels.map(level => level.end), [8, 16, 24, 32, 40]);
assert.deepEqual(readingLessons.map(chapter => chapter.id), publishedReadingChapters.map(chapter => chapter.id));

function checkSingleLanguagePairs(value, label) {
  if (!value || typeof value !== 'object') return;
  if (typeof value.en === 'string' && typeof value.te === 'string') {
    localized(value, label);
    assert.doesNotMatch(value.en, /[\u0c00-\u0c7f]/, label + ' has Telugu in English copy');
    assert.ok(Array.from(value.te.matchAll(/[\p{L}\p{M}]/gu), match => match[0]).every(char => /[\u0c00-\u0c7f]/.test(char)), label + ' has non-Telugu text');
    return;
  }
  Object.entries(value).forEach(([key, item]) => checkSingleLanguagePairs(item, label + '.' + key));
}

for (const chapter of readingCatalog) {
  checkSingleLanguagePairs({ en: chapter.en.title, te: chapter.te.title }, chapter.id + ' title');
}
checkSingleLanguagePairs(communicationCover.alt, 'Module cover');
assert.ok(existsSync(new URL('../../../assets/images/' + communicationCover.file + '-480.webp', import.meta.url)));

const restructuredPhotos = new Set();
function validateChapter(chapter) {
  const expanded = Number(chapter.number) >= 3;
  const count = expanded ? 10 : 5;
  for (const [key, expected] of Object.entries({ examples: count, stories: 2, exercises: count, quiz: 10, affirmations: 5 })) {
    assert.equal(chapter[key].length, expected, chapter.id + ' ' + key);
  }
  checkSingleLanguagePairs(chapter, chapter.id);
  assert.equal(chapter.diagram.nodes.length, chapter.diagram.descriptions.length, chapter.id);
  assert.ok(chapter.scenario.responses.length >= 3);
  for (const item of chapter.quiz) {
    assert.ok(item.options[item.correctIndex], chapter.id + ' has a missing correct option');
    unique(item.options, chapter.id + ' quiz options', 'en');
  }
  for (const story of chapter.stories) {
    assert.ok(story.paragraphs.length >= 3, chapter.id + ' story is missing detailed prose');
  }
  if (expanded) {
    for (const [key, count] of Object.entries({ conversations: 5, reflection: 5 })) {
      assert.equal(chapter[key].length, count, chapter.id + ' ' + key);
    }
    assert.ok(chapter.objectives.length >= 3 && chapter.dailySteps.length >= 3);
    assert.ok(chapter.introduction.length >= 2 && chapter.explanation.length >= 4 && chapter.summary.length >= 2);
    assert.match(chapter.source.href, /^https:\/\//);
    for (const item of chapter.conversations) assert.equal(item.turns.length, 4);
    const prose = [
      ...chapter.introduction, chapter.definition, ...chapter.explanation, chapter.how, chapter.importance, chapter.psychology,
      ...chapter.difficulties, ...chapter.diagram.descriptions, ...chapter.misconceptions.flat(), ...chapter.strategies,
      ...chapter.stories.flatMap(story => story.paragraphs),
      ...chapter.examples.flatMap(({ title, ...fields }) => Object.values(fields)),
      ...chapter.conversations.flatMap(item => [item.context, ...item.turns.map(([, message]) => message), item.debrief]),
      ...chapter.dailySteps, ...chapter.summary,
    ];
    const words = ['en', 'te'].map(language => prose.map(item => item[language]).join(' ').trim().split(/\s+/u).length);
    console.log(chapter.id + ' substantive teaching, stories, examples and conversations: ' + words.join(' / '));
    assert.ok(words.every(count => count >= 1500), chapter.id + ' needs more substantive teaching');
  }
  if (!chapter.photos) {
    assert.ok(expanded, chapter.id + ' is missing its original images');
    return;
  }
  const { hero, concept, stories, practice } = chapter.photos;
  for (const photo of [hero, concept, ...stories, practice].filter(Boolean)) {
    assert.ok(!restructuredPhotos.has(photo.file), photo.file + ' was reused');
    restructuredPhotos.add(photo.file);
    assert.ok(existsSync(new URL('../../../assets/images/' + photo.file + '-480.webp', import.meta.url)), photo.file);
  }
}

for (const chapter of readingLessons) validateChapter(chapter);
const draftNumber = process.argv[2];
if (draftNumber) {
  assert.match(draftNumber, /^(0[3-9]|[1-3]\d|40)$/);
  const draft = (await import('../data/chapters/reading-' + draftNumber + '.js')).default;
  const chapter = readingCatalog[Number(draftNumber) - 1];
  validateChapter({ ...chapter, ...draft });
}

const previousProgress = {
  startedChapters: ['com-01', 'com-04', 'com-09'],
  completedChapters: ['com-01', 'com-03', 'com-09'],
  bookmarks: ['com-02', 'com-03'],
  reading: { 'com-02': 37, 'com-03': 81 },
  notes: [{ id: 'note-one', chapterId: 'com-01', text: 'A saved personal note' }],
  quizResults: { 'com-01': { score: 7, total: 10 }, 'com-03': { score: 9, total: 10 } },
  completedExercises: ['com-01-exercise-1'],
  favoriteStories: ['com-02-story-1'],
  reviewedWords: ['word-1'],
  completedDays: ['day-1'],
  recent: ['com-02', 'com-04'],
  sessions: [{ id: 'voice-session' }],
};
const savedBeforeMigration = structuredClone(previousProgress);
const migrated = migrateCommunicationProgress(previousProgress);
assert.deepEqual(previousProgress, savedBeforeMigration);
assert.deepEqual(migrated.startedChapters, ['com-01', 'com-04', 'com-09', 'comm-01', 'comm-09']);
assert.deepEqual(migrated.completedChapters, ['com-01', 'com-03', 'com-09', 'comm-01', 'comm-05']);
assert.deepEqual(migrated.bookmarks, ['com-02', 'com-03', 'comm-02', 'comm-05']);
assert.deepEqual(migrated.reading, { 'com-02': 37, 'com-03': 81, 'comm-02': 37, 'comm-05': 81 });
assert.deepEqual(migrated.notes, [previousProgress.notes[0], { id: 'comm-01-legacy-note-one', chapterId: 'comm-01', text: 'A saved personal note' }]);
assert.deepEqual(migrated.recent, ['comm-02', 'com-02', 'comm-09', 'com-04']);
assert.deepEqual(migrated.migratedReadingChapters, [
  'com-19', 'com-20', 'com-21', 'com-22', 'com-23', 'com-24', 'com-25', 'com-26',
  'com-27', 'com-28', 'com-29', 'com-30', 'com-31', 'com-32', 'com-37', 'com-40',
  'com-01', 'com-02', 'com-03', 'com-04', 'com-06', 'com-07', 'com-08',
]);
assert.equal(readingLessons.length, 40, 'Expected all 40 communication chapters to be published');
for (const field of ['quizResults', 'completedExercises', 'favoriteStories', 'reviewedWords', 'completedDays', 'sessions']) {
  assert.deepEqual(migrated[field], previousProgress[field], field);
}
assert.equal(migrateCommunicationProgress(migrated), migrated);

const storageValues = new Map([[STORAGE_KEY, JSON.stringify(previousProgress)]]);
const storage = {
  getItem: key => storageValues.get(key) ?? null,
  setItem: (key, value) => storageValues.set(key, value),
};
archiveCommunicationProgress(storage);
assert.equal(storage.getItem(ARCHIVE_STORAGE_KEY), JSON.stringify(previousProgress));
assert.equal(storage.getItem(STORAGE_KEY), JSON.stringify(previousProgress));
storage.setItem(STORAGE_KEY, JSON.stringify(migrated));
archiveCommunicationProgress(storage);
assert.equal(storage.getItem(ARCHIVE_STORAGE_KEY), JSON.stringify(previousProgress));
storageValues.clear();
storage.setItem(STORAGE_KEY, JSON.stringify({ completedChapters: ['comm-01'], reading: { 'comm-01': 42 } }));
archiveCommunicationProgress(storage);
assert.equal(storage.getItem(ARCHIVE_STORAGE_KEY), null);
storage.setItem(STORAGE_KEY, JSON.stringify(previousProgress));
archiveCommunicationProgress({ ...storage, setItem() { throw new Error('Quota exceeded'); } });
assert.equal(storage.getItem(STORAGE_KEY), JSON.stringify(previousProgress));

// Interactive tools validation
assert.equal(SIMULATOR_SCENARIOS.length, 60, 'Expected 60 simulator scenarios');
unique(SIMULATOR_SCENARIOS, 'Simulator scenarios');
for (const level of [1, 2, 3, 4, 5]) {
  assert.equal(
    SIMULATOR_SCENARIOS.filter(item => item.level === level).length,
    12,
    `Simulator Level ${level} should have 12 scenarios`
  );
}
for (const scenario of SIMULATOR_SCENARIOS) {
  checkSingleLanguagePairs(scenario, `Simulator scenario ${scenario.id}`);
  assert.equal(scenario.options.length, 3, `Simulator ${scenario.id} should have 3 options`);
}

assert.equal(RESPOND_CATEGORIES.length, 10, 'Expected all 10 Respond Lab categories');
unique(RESPOND_CATEGORIES, 'Respond Lab categories');
for (const cat of RESPOND_CATEGORIES) {
  checkSingleLanguagePairs(cat, `Respond category ${cat.id}`);
}
assert.ok(RESPOND_PROMPTS.length >= 20, 'Expected 20+ Respond Lab prompts');
unique(RESPOND_PROMPTS, 'Respond Lab prompts');
for (const rp of RESPOND_PROMPTS) {
  checkSingleLanguagePairs(rp, `Respond prompt ${rp.id}`);
}

assert.equal(PLAN_90_PHASES.length, 6, 'Expected 6 phases in 90-Day Communication Plan');
assert.equal(PLAN_90_DAYS.length, 90, 'Expected 90 days in Communication Plan');
for (const phase of PLAN_90_PHASES) {
  checkSingleLanguagePairs(phase, `Plan 90 phase ${phase.id}`);
}
for (let i = 0; i < 90; i++) {
  assert.equal(PLAN_90_DAYS[i].day, i + 1, `Plan 90 missing sequential day ${i + 1}`);
  checkSingleLanguagePairs(PLAN_90_DAYS[i], `Plan 90 day ${i + 1}`);
}

console.log(`Communication: 40 outline entries, ${readingLessons.length} bilingual chapters (Levels 1-5), ${SIMULATOR_SCENARIOS.length} simulator scenarios, ${RESPOND_PROMPTS.length} respond prompts across ${RESPOND_CATEGORIES.length} categories, ${PLAN_90_DAYS.length} plan days, 10 photo placements, chapter migration, and browser archive validated.`);
