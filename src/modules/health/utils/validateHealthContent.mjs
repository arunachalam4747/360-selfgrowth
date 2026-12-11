import assert from 'node:assert/strict';
import { learningLevels, publishedChapters, readCompletedHealthChapters } from '../data/catalog.js';
import { lessons } from '../data/lessons.js';

const chapters = learningLevels.flatMap(level => level.chapters);
assert.deepEqual(learningLevels.map(level => level.chapters.length), [10, 10, 10]);
assert.equal(chapters.length, 30);
assert.equal(new Set(chapters.map(chapter => chapter.id)).size, 30);

const expectedCount = Number(process.argv[2] ?? 30);
assert.ok(Number.isInteger(expectedCount) && expectedCount >= 1 && expectedCount <= 30);
const expectedIds = chapters.slice(0, expectedCount).map(chapter => chapter.id);
assert.deepEqual(lessons.slice(0, expectedCount).map(chapter => chapter.id), expectedIds);
assert.deepEqual(publishedChapters.slice(0, expectedCount).map(chapter => chapter.id), expectedIds);

const wordCount = text => text.trim().split(/\s+/u).length;
const validateCopy = ({ en, te }, location) => {
  assert.ok(en?.trim() && te?.trim(), location);
  assert.doesNotMatch(en, /[\u0c00-\u0c7f]/u, location + ' (EN contains Telugu)');
  assert.match(te, /[\u0c00-\u0c7f]/u, location + ' (TE missing Telugu)');
  const teluguLetters = [...te.matchAll(/[\p{L}\p{M}]/gu)].map(match => match[0]);
  const stray = teluguLetters.filter(char => !/[\u0c00-\u0c7f]/u.test(char));
  assert.equal(stray.length, 0, `${location} (TE contains non-Telugu letters: ${stray.join('')})`);
};

for (const level of learningLevels) validateCopy(level.title, 'Level ' + level.id);
for (const chapter of chapters) validateCopy({ en: chapter.en.title, te: chapter.te.title }, chapter.id);

function checkTranslations(value, location) {
  if (value === null || typeof value !== 'object') return;
  if (typeof value.en === 'string' && typeof value.te === 'string') {
    validateCopy(value, location);
    return;
  }
  for (const [key, child] of Object.entries(value)) checkTranslations(child, location + '.' + key);
}

for (const lesson of lessons.slice(0, expectedCount)) {
  assert.ok(lesson.minutes >= 12, lesson.id + ' minutes');
  for (const [field, count] of Object.entries({
    objectives: 3,
    examples: 10,
    stories: 2,
    exercises: 10,
    affirmations: 5,
  })) {
    assert.equal(lesson[field]?.length, count, lesson.id + '.' + field);
  }
  if (lesson.reflection) assert.equal(lesson.reflection.length, 5, lesson.id + '.reflection');
  checkTranslations(lesson, lesson.id);

  for (const field of [
    'introduction', 'explanation', 'scientific', 'importance',
    'benefits', 'principles', 'application', 'seekSupport', 'takeaways', 'summary',
  ]) {
    assert.ok(lesson[field]?.length >= (['benefits', 'principles', 'takeaways'].includes(field) ? 3 : 1), lesson.id + '.' + field);
    lesson[field].forEach(item => validateCopy(item, lesson.id + '.' + field));
  }
  for (const field of ['definition']) {
    validateCopy(lesson[field], lesson.id + '.' + field);
  }
  if (lesson.challenge) validateCopy(lesson.challenge, lesson.id + '.challenge');

  for (const field of ['misconceptions', 'practices', 'mistakes']) {
    assert.ok(lesson[field]?.length >= 3, lesson.id + '.' + field);
    lesson[field].forEach(pair => {
      assert.equal(pair.length, 2, lesson.id + '.' + field + ' pair');
      validateCopy(pair[0], lesson.id + '.' + field + '[0]');
      validateCopy(pair[1], lesson.id + '.' + field + '[1]');
    });
  }
  if (lesson.habitsCompare) {
    assert.ok(lesson.habitsCompare.length >= 3, lesson.id + '.habitsCompare');
    lesson.habitsCompare.forEach(pair => {
      assert.equal(pair.length, 2, lesson.id + '.habitsCompare pair');
      validateCopy(pair[0], lesson.id + '.habitsCompare[0]');
      validateCopy(pair[1], lesson.id + '.habitsCompare[1]');
    });
  }

  for (const item of lesson.examples) {
    for (const field of ['title', 'scene', 'difficulty', 'before', 'after', 'alternative', 'reason', 'lesson', 'reflection']) {
      validateCopy(item[field], lesson.id + ' example ' + field);
    }
    assert.equal(item.steps.length, 2, lesson.id + ' example steps');
    item.steps.forEach((step, idx) => validateCopy(step, lesson.id + ' example step ' + idx));
  }

  for (const story of lesson.stories) {
    assert.ok(story.body.length >= 4, lesson.id + ' story paragraphs');
    assert.ok(wordCount(story.body.map(p => p.en).join(' ')) >= 250, lesson.id + ' story EN words >= 250');
    validateCopy(story.title, lesson.id + ' story title');
    validateCopy(story.lesson, lesson.id + ' story lesson');
    validateCopy(story.reflection, lesson.id + ' story reflection');
  }

  for (const item of lesson.exercises) {
    for (const field of ['title', 'purpose', 'application', 'example', 'reflection']) {
      validateCopy(item[field], lesson.id + ' exercise ' + field);
    }
    assert.equal(item.steps.length, 2);
  }

  if (lesson.decision) {
    assert.equal(lesson.decision.choices?.length, 3, lesson.id + ' decision choices');
    validateCopy(lesson.decision.title, lesson.id + ' decision title');
    validateCopy(lesson.decision.scene, lesson.id + ' decision scene');
    lesson.decision.choices.forEach(c => assert.equal(c.length, 2));
  }

  assert.ok(lesson.references?.length >= 1, lesson.id + ' references');
  lesson.references.forEach(ref => {
    assert.match(ref.href, /^https:\/\//, lesson.id + ' reference href');
    validateCopy(ref.label ?? ref, lesson.id + ' reference');
  });

  assert.ok(lesson.diagram?.nodes?.length >= 3, lesson.id + ' diagram nodes');

  const body = [
    ...lesson.introduction,
    lesson.definition,
    ...lesson.explanation,
    ...lesson.scientific,
    ...lesson.importance,
    ...lesson.benefits,
    ...lesson.principles,
    ...lesson.misconceptions.flat(),
    ...lesson.practices.flat(),
    ...(lesson.habitsCompare ? lesson.habitsCompare.flat() : []),
    ...lesson.mistakes.flat(),
    ...lesson.application,
    ...lesson.seekSupport,
    ...lesson.takeaways,
    ...lesson.summary,
  ];
  const narrative = lesson.stories.flatMap(s => s.body);
  const cases = lesson.examples.flatMap(item => [
    item.scene, item.difficulty, item.before, item.after, item.alternative, item.reason, item.lesson,
  ]);
  const counts = items => ['en', 'te'].map(lang => wordCount(items.map(i => i[lang]).join(' ')));
  const [enWords, teWords] = counts([...body, ...narrative, ...cases]);
  assert.ok(enWords >= 1500, `${lesson.id} EN words ${enWords} < 1500`);
  assert.ok(teWords >= 1150, `${lesson.id} TE words ${teWords} < 1150`);
  console.log(`${lesson.id}: ${enWords} / ${teWords} substantive words (English / Telugu)`);
}

globalThis.localStorage = {
  getItem: () => JSON.stringify({ completed: ['hw-01', 'hw-01', 'hw-10', 'hw-20', 'hw-30', 'hw-31', 'pd-01'] }),
};
assert.deepEqual(
  readCompletedHealthChapters(),
  ['hw-01', 'hw-10', 'hw-20', 'hw-30']
);
globalThis.localStorage = { getItem: () => 'invalid' };
assert.deepEqual(readCompletedHealthChapters(), []);
console.log(`Health & Wellness: verified ${expectedCount} / 30 bilingual chapters.`);
