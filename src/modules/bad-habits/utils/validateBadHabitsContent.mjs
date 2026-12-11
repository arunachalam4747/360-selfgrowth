import assert from 'node:assert/strict';
import { publishedChapters } from '../data/catalog.js';
import { chapters } from '../data/chapters.js';

const EXPECTED = [
  {
    id: 'bh-1',
    number: '01',
    en: 'Identifying Bad Habit Triggers',
    te: 'చెడు అలవాటుకు కారణమయ్యే ట్రిగ్గర్‌ను గుర్తించడం',
  },
  {
    id: 'bh-2',
    number: '02',
    en: 'Replacing Habits Instead of Removing Them',
    te: 'అలవాటును తీసేయడం కాదు — మార్చడం',
  },
  {
    id: 'bh-3',
    number: '03',
    en: 'Restarting Without Guilt',
    te: 'అపరాధ భావం లేకుండా తిరిగి ప్రారంభించడం',
  },
];

assert.equal(publishedChapters.length, 3, 'Catalog must contain strictly 3 chapters');
assert.equal(chapters.length, 3, 'Modules chapters array must contain strictly 3 chapters');

const asciiWords = (value) => (String(value || '').match(/[A-Za-z0-9']+/g) || []).length;
const nonEmptyWords = (value) => String(value || '').trim().split(/\s+/).filter(Boolean).length;

function assertPureLanguages(node, path) {
  if (typeof node === 'string') return;
  if (Array.isArray(node)) {
    node.forEach((item, idx) => assertPureLanguages(item, `${path}[${idx}]`));
    return;
  }
  if (!node || typeof node !== 'object') return;
  if ('en' in node && 'te' in node && typeof node.en === 'string' && typeof node.te === 'string') {
    assert(node.en.trim().length > 0, `Empty EN text at ${path}`);
    assert(node.te.trim().length > 0, `Empty TE text at ${path}`);
    assert(!/[\u0C00-\u0C7F]/.test(node.en), `Telugu script leaked into EN at ${path}`);
    assert(!/[A-Za-z]/.test(node.te), `Latin letters leaked into TE at ${path}: ${node.te.slice(0, 60)}`);
    assert(!/[\u0400-\u04FF\u0C80-\u0CFF]/.test(node.te), `Non-Telugu script character leaked into TE at ${path}`);
    return;
  }
  Object.entries(node).forEach(([k, v]) => assertPureLanguages(v, `${path}.${k}`));
}

function collectSubstantiveText(obj, out = { en: [], te: [] }) {
  if (!obj) return out;
  if (Array.isArray(obj)) {
    obj.forEach((item) => collectSubstantiveText(item, out));
    return out;
  }
  if (typeof obj === 'object') {
    if (typeof obj.en === 'string' && typeof obj.te === 'string') {
      out.en.push(obj.en);
      out.te.push(obj.te);
      return out;
    }
    Object.values(obj).forEach((v) => collectSubstantiveText(v, out));
  }
  return out;
}

chapters.forEach((ch, idx) => {
  const exp = EXPECTED[idx];
  const meta = publishedChapters[idx];
  assert.equal(meta.id, exp.id, `Catalog ID mismatch at ${idx}`);
  assert.equal(meta.number, exp.number, `Catalog number mismatch at ${idx}`);
  assert.equal(meta.en.title, exp.en, `Catalog EN title mismatch at ${idx}`);
  assert.equal(meta.te.title, exp.te, `Catalog TE title mismatch at ${idx}`);
  assert.equal(ch.id, exp.id, `Chapter ID mismatch at ${idx}`);
  assert.equal(ch.number, exp.number, `Chapter number mismatch at ${idx}`);

  assert.equal(ch.quiz, undefined, `${ch.id} must not include quizzes`);
  assert.equal(ch.challenge, undefined, `${ch.id} must not include daily challenges or 90-day plans`);

  assertPureLanguages(meta, `catalog[${idx}]`);
  assertPureLanguages(ch, ch.id);

  assert(ch.minutes >= 12, `${ch.id} minutes >= 12`);
  assert(ch.introduction.length >= 2, `${ch.id} intro >= 2 paragraphs`);
  assert.equal(ch.objectives.length, 4, `${ch.id} objectives == 4`);
  assert(ch.explanation.length >= 4, `${ch.id} explanation >= 4 paragraphs`);
  assert(ch.scientific.length >= 2, `${ch.id} scientific >= 2 paragraphs`);
  assert(ch.importance.length >= 2, `${ch.id} importance >= 2 paragraphs`);
  assert(ch.causesAndEffects.length >= 4, `${ch.id} causesAndEffects >= 4`);
  assert(ch.diagram?.nodes?.length >= 4, `${ch.id} diagram nodes >= 4`);
  assert.equal(ch.examples.length, 10, `${ch.id} examples == 10`);
  assert.equal(ch.stories.length, 2, `${ch.id} stories == 2`);
  ch.stories.forEach((story, sIdx) => {
    assert(story.body.length >= 4, `${ch.id} story[${sIdx}] body >= 4 paragraphs`);
    const enStoryWords = story.body.map((p) => p.en).join(' ');
    assert(asciiWords(enStoryWords) >= 250, `${ch.id} story[${sIdx}] EN words >= 250`);
  });
  assert(ch.misconceptions.length >= 4, `${ch.id} misconceptions >= 4`);
  assert(ch.mistakes.length >= 4, `${ch.id} mistakes >= 4`);
  assert(ch.practices.length >= 5, `${ch.id} practices >= 5`);
  assert.equal(ch.exercises.length, 5, `${ch.id} exercises == 5`);
  assert(ch.application.length >= 3, `${ch.id} application >= 3`);
  assert(ch.reflectionQuestions.length >= 4, `${ch.id} reflectionQuestions >= 4`);
  assert.equal(ch.affirmations.length, 5, `${ch.id} affirmations == 5`);
  assert(ch.takeaways.length >= 5, `${ch.id} takeaways >= 5`);
  assert(ch.summary.length >= 2, `${ch.id} summary >= 2 paragraphs`);
  assert(ch.support.length >= 1, `${ch.id} support >= 1 paragraph`);
  assert(ch.references.length >= 3, `${ch.id} references >= 3`);
  ch.references.forEach((ref) => assert(ref.href.startsWith('https://'), `${ch.id} ref https://`));

  const collected = collectSubstantiveText({
    introduction: ch.introduction,
    objectives: ch.objectives,
    definition: ch.definition,
    explanation: ch.explanation,
    scientific: ch.scientific,
    importance: ch.importance,
    causesAndEffects: ch.causesAndEffects,
    diagram: ch.diagram,
    examples: ch.examples,
    stories: ch.stories,
    misconceptions: ch.misconceptions,
    mistakes: ch.mistakes,
    practices: ch.practices,
    exercises: ch.exercises,
    application: ch.application,
    reflectionQuestions: ch.reflectionQuestions,
    affirmations: ch.affirmations,
    takeaways: ch.takeaways,
    summary: ch.summary,
    support: ch.support,
  });

  const enCount = asciiWords(collected.en.join(' '));
  const teCount = nonEmptyWords(collected.te.join(' '));
  assert(enCount >= 1800, `${ch.id} substantive EN words >= 1800 (got ${enCount})`);
  assert(teCount >= 1400, `${ch.id} substantive TE words >= 1400 (got ${teCount})`);
  console.log(`${ch.id}: ${enCount} / ${teCount} substantive words (English / Telugu)`);
});

console.log('Bad Habits Recovery: verified 3 / 3 book-style bilingual chapters.');
