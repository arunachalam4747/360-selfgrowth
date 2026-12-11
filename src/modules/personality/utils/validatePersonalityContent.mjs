import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { learningLevels, publishedChapters, readCompletedPersonalityChapters } from '../data/catalog.js';
import { cover, lessons } from '../data/lessons.js';

const chapters = learningLevels.flatMap(level => level.chapters);
assert.deepEqual(learningLevels.map(level => level.chapters.length), [6, 7, 7, 7, 6, 7, 5, 5]);
assert.equal(chapters.length, 50);
assert.equal(new Set(chapters.map(chapter => chapter.id)).size, 50);
const expectedCount = Number(process.argv[2] ?? 50);
assert.ok(Number.isInteger(expectedCount) && expectedCount >= 33 && expectedCount <= 50);
const expectedIds = chapters.slice(0, expectedCount).map(chapter => chapter.id);
assert.deepEqual(lessons.map(chapter => chapter.id), expectedIds);
assert.deepEqual(publishedChapters.map(chapter => chapter.id), expectedIds);

const wordCount = text => text.trim().split(/\s+/u).length;
const validateCopy = ({ en, te }, location) => {
  assert.ok(en.trim() && te.trim(), location);
  assert.doesNotMatch(en, /[\u0c00-\u0c7f]/u, location);
  assert.match(te, /[\u0c00-\u0c7f]/u, location);
  const teluguLetters = [...te.matchAll(/[\p{L}\p{M}]/gu)].map(match => match[0]);
  assert.ok(teluguLetters.every(char => /[\u0c00-\u0c7f]/u.test(char)), location);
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

const newTeaching = new Map([['en', new Set()], ['te', new Set()]]);
for (const lesson of lessons) {
  const expanded = Number(lesson.number) >= 34;
  for (const [field, count] of Object.entries({ objectives: 3, examples: expanded ? 5 : 10, stories: expanded ? 1 : 2, exercises: expanded ? 5 : 10, quiz: 10, reflection: 5, affirmations: 5 })) {
    assert.equal(lesson[field].length, count, lesson.id + '.' + field);
  }
  checkTranslations(lesson, lesson.id);
  for (const field of ['introduction', 'explanation', 'psychology', 'importance', 'difficulties', 'application', 'summary']) {
    assert.ok(lesson[field].length, lesson.id + '.' + field);
    lesson[field].forEach(item => validateCopy(item, lesson.id + '.' + field));
  }
  for (const field of ['definition', 'source', 'challenge']) {
    validateCopy(lesson[field], lesson.id + '.' + field);
  }
  assert.match(lesson.source.href, /^https:\/\//, lesson.id + ' source');
  for (const field of ['method', 'mistakes']) {
    assert.ok(lesson[field].length >= 3, lesson.id + '.' + field);
    lesson[field].forEach(pair => assert.equal(pair.length, 2, lesson.id + '.' + field));
  }
  for (const item of lesson.examples) {
    for (const field of ['title', 'scene', 'difficulty', 'before', 'after', 'alternative', 'reason', 'lesson', 'reflection']) {
      validateCopy(item[field], lesson.id + ' example ' + field);
    }
    assert.equal(item.steps.length, 2);
    item.steps.forEach((step, index) => validateCopy(step, lesson.id + ' example step ' + index));
  }
  for (const story of lesson.stories) {
    assert.ok(story.body.length >= 4);
    assert.ok(wordCount(story.body.map(paragraph => paragraph.en).join(' ')) >= (expanded ? 145 : 300), lesson.id + ' story length');
    validateCopy(story.lesson, 'Story takeaway');
    validateCopy(story.reflection, 'Story reflection');
  }
  for (const item of lesson.exercises) {
    for (const field of ['title', 'purpose', 'application', 'example', 'reflection']) validateCopy(item[field], lesson.id + ' exercise ' + field);
    assert.equal(item.steps.length, 2);
  }
  for (const item of lesson.quiz) {
    assert.equal(item.options.length, 3);
    assert.equal(new Set(item.options.map(option => option.en)).size, 3);
    if (expanded) assert.equal(new Set(item.options.map(option => option.te)).size, 3);
    assert.ok(item.options[item.correctIndex]);
  }
  assert.equal(lesson.decision.choices.length, 3);
  validateCopy(lesson.decision.title, lesson.id + ' decision title');
  validateCopy(lesson.decision.scene, lesson.id + ' decision scene');
  lesson.decision.choices.forEach(choice => assert.equal(choice.length, 2));
  const body = [...lesson.introduction, lesson.definition, ...lesson.explanation, ...lesson.psychology, ...lesson.importance, ...lesson.difficulties, ...lesson.method.flat(), ...lesson.summary];
  const counts = items => ['en', 'te'].map(language => wordCount(items.map(item => item[language]).join(' ')));
  const core = counts(body);
  if (Number(lesson.number) < 7) {
    assert.ok(core[0] >= 1500, lesson.id + ' needs more core educational prose');
    assert.ok(core[1] >= 950, lesson.id + ' needs more core Telugu educational prose');
    console.log(lesson.id + ': ' + core.join(' / ') + ' core teaching words (English / Telugu)');
  } else {
    const narrative = lesson.stories.flatMap(story => story.body);
    const cases = lesson.examples.flatMap(item => [
      item.scene, item.difficulty, item.before, item.after, item.alternative, item.reason, item.lesson,
    ]);
    const coreTeaching = [...body, ...narrative, ...cases];
    if (expanded) {
      assert.equal(lesson.week.length, 7, lesson.id + ' seven-day challenge');
      for (const field of ['principles', 'benefits', 'takeaways', 'application']) {
        assert.ok(lesson[field].length >= 3, lesson.id + '.' + field);
        lesson[field].forEach(item => validateCopy(item, lesson.id + '.' + field));
      }
      lesson.week.forEach(item => validateCopy(item, lesson.id + ' challenge day'));
      assert.ok(wordCount(narrative.map(item => item.te).join(' ')) >= 95, lesson.id + ' Telugu story length');
      assert.ok(!lesson.image && !lesson.illustrations, lesson.id + ' must be text-only');
      const teaching = [
        ...coreTeaching, ...lesson.principles, ...lesson.benefits, ...lesson.takeaways,
        ...lesson.application, ...lesson.week,
        ...lesson.exercises.flatMap(item => [item.purpose, item.application, ...item.steps, item.example, item.reflection]),
      ];
      const [english, telugu] = counts(teaching);
      assert.ok(english >= 900 && telugu >= 650, lesson.id + ' expanded teaching length: ' + english + ' / ' + telugu);
      const uniqueCopy = [
        ...lesson.introduction, ...narrative, ...lesson.examples.map(item => item.scene),
        ...lesson.exercises.map(item => item.title), ...lesson.quiz.map(item => item.question), ...lesson.week,
      ];
      for (const [language, used] of newTeaching) {
        for (const item of uniqueCopy) {
          assert.ok(!used.has(item[language]), lesson.id + ' duplicate ' + language + ' copy: ' + item[language]);
          used.add(item[language]);
        }
      }
      console.log(lesson.id + ': ' + english + ' / ' + telugu + ' teaching words with exercises and plans (English / Telugu)');
    } else {
      const substantive = counts(coreTeaching);
      assert.ok(substantive.every(count => count >= 1500), lesson.id + ' needs more substantive bilingual teaching');
      console.log(lesson.id + ': ' + substantive.join(' / ') + ' teaching words including stories and worked situations (English / Telugu)');
    }
  }
}

function validateImage(image, sizes) {
  validateCopy(image.alt, image.file);
  for (const size of sizes) {
    const file = new URL('../../../assets/images/' + image.file + '-' + size + '.webp', import.meta.url);
    const data = readFileSync(file);
    assert.equal(data.toString('ascii', 8, 12), 'WEBP', image.file);
  }
}

const heroImages = [cover, ...lessons.map(chapter => chapter.image).filter(Boolean)];
heroImages.forEach(image => validateImage(image, [480, 800, 1280]));
assert.ok(lessons.slice(0, 6).every(chapter => chapter.image));
assert.ok(lessons.slice(2, 6).every(({ illustrations }) => (
  illustrations?.stories?.length === 2 && illustrations.practice && illustrations.concept
)));
const interiorImages = lessons.flatMap(({ illustrations }) => [
  ...illustrations?.stories ?? [], illustrations?.practice, illustrations?.concept,
]).filter(Boolean);
const imageCount = heroImages.length + interiorImages.length;
assert.equal(new Set([...heroImages, ...interiorImages].map(image => image.file)).size, imageCount);
interiorImages.forEach(image => validateImage(image, [480, 800]));

globalThis.localStorage = { getItem: () => JSON.stringify({ completed: ['pd-01', 'pd-01', 'pd-06', 'pd-07', 'pd-13', 'pd-14', 'pd-50', 'pd-51', 'cs-01'] }) };
assert.deepEqual(readCompletedPersonalityChapters(), ['pd-01', 'pd-06', 'pd-07', 'pd-13', 'pd-14', ...(expectedCount === 50 ? ['pd-50'] : [])]);
globalThis.localStorage = { getItem: () => 'invalid' };
assert.deepEqual(readCompletedPersonalityChapters(), []);
const total = field => lessons.reduce((count, lesson) => count + lesson[field].length, 0);
console.log('Personality: 50 entries, ' + lessons.length + ' bilingual chapters, ' + total('examples') + ' examples, ' + total('stories') + ' stories, ' + total('exercises') + ' exercises, ' + total('quiz') + ' quiz questions and ' + imageCount + ' responsive illustrations.');
