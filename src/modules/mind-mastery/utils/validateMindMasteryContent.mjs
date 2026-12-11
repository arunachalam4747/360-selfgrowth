import { getChapterImage } from '../../../data/learningImages.js';
import fs from 'node:fs';
import { CHAPTERS_LIST } from '../data/chapters/index.js';
import { CHAPTERS_META } from '../data/chaptersMeta.js';
import { CHALLENGE_30_DAYS } from '../data/challenge30Data.js';

const errors = [];

if (CHAPTERS_LIST.length !== 20) {
  errors.push(`Expected 20 chapters in CHAPTERS_LIST, found ${CHAPTERS_LIST.length}`);
}

if (CHAPTERS_META.length !== 20) {
  errors.push(`Expected 20 chapters in CHAPTERS_META, found ${CHAPTERS_META.length}`);
}

if (CHALLENGE_30_DAYS.length !== 30) {
  errors.push(`Expected 30 daily challenges, found ${CHALLENGE_30_DAYS.length}`);
}

const seenIds = new Set();
const seenImages = new Set();
let totalQuizQuestions = 0;
let totalExercises = 0;
let totalStories = 0;
let totalAffirmations = 0;

for (const ch of CHAPTERS_LIST) {
  if (!ch.id || seenIds.has(ch.id)) {
    errors.push(`Duplicate or missing chapter id: ${ch.id}`);
  }
  seenIds.add(ch.id);

  const image = getChapterImage(ch.id);
  if (!image || seenImages.has(image.file) || !image.alt.en || !image.alt.te) {
    errors.push(ch.id + " needs a unique chapter image with English and Telugu alt text");
  } else {
    seenImages.add(image.file);
    for (const width of [480, 800, 1280]) {
      const file = new URL("../../../assets/images/" + image.file + "-" + width + ".webp", import.meta.url);
      if (!fs.existsSync(file)) errors.push(ch.id + " is missing " + width + "px image: " + file.pathname);
    }
  }

  for (const lang of ['te', 'en']) {
    const c = ch[lang];
    if (!c) {
      errors.push(`${ch.id} missing language block: ${lang}`);
      continue;
    }

    const requiredStrings = [
      'title',
      'shortDesc',
      'heroAlt',
      'introduction',
      'definition',
      'scientificExplanation',
      'whyItMatters',
      'dailyLifeMechanism',
      'dailyChallenge',
      'summary',
      'references',
    ];
    for (const key of requiredStrings) {
      if (!c[key] || typeof c[key] !== 'string' || !c[key].trim()) {
        errors.push(`${ch.id}.${lang} missing or empty string: ${key}`);
      }
    }

    if (!Array.isArray(c.detailedExplanation) || c.detailedExplanation.length < 3) {
      errors.push(`${ch.id}.${lang} detailedExplanation must have >= 3 paragraphs`);
    }
    if (!Array.isArray(c.causes) || c.causes.length < 3) {
      errors.push(`${ch.id}.${lang} causes missing`);
    }
    if (!Array.isArray(c.examples) || c.examples.length !== 5) {
      errors.push(`${ch.id}.${lang} must have exactly 5 examples`);
    }
    if (!Array.isArray(c.stories) || c.stories.length !== 2) {
      errors.push(`${ch.id}.${lang} must have exactly 2 stories`);
    } else if (lang === 'en') {
      totalStories += c.stories.length;
    }

    if (!c.diagram || !Array.isArray(c.diagram.nodes) || c.diagram.nodes.length < 3) {
      errors.push(`${ch.id}.${lang} diagram.nodes invalid`);
    }
    if (!Array.isArray(c.misconceptions) || c.misconceptions.length < 2) {
      errors.push(`${ch.id}.${lang} misconceptions missing`);
    }
    if (!Array.isArray(c.strategies) || c.strategies.length < 3) {
      errors.push(`${ch.id}.${lang} strategies missing`);
    }
    if (!Array.isArray(c.exercises) || c.exercises.length !== 5) {
      errors.push(`${ch.id}.${lang} must have exactly 5 exercises`);
    } else if (lang === 'en') {
      totalExercises += c.exercises.length;
    }
    if (!Array.isArray(c.dailySteps) || c.dailySteps.length < 3) {
      errors.push(`${ch.id}.${lang} dailySteps missing`);
    }
    if (!Array.isArray(c.reflectionQuestions) || c.reflectionQuestions.length !== 3) {
      errors.push(`${ch.id}.${lang} must have exactly 3 reflectionQuestions`);
    }
    if (!Array.isArray(c.quiz) || c.quiz.length !== 10) {
      errors.push(`${ch.id}.${lang} must have exactly 10 quiz questions`);
    } else {
      c.quiz.forEach((q, idx) => {
        if (
          !q.question ||
          !Array.isArray(q.options) ||
          q.options.length < 2 ||
          typeof q.correctIndex !== 'number' ||
          q.correctIndex < 0 ||
          q.correctIndex >= q.options.length ||
          !q.explanation
        ) {
          errors.push(`${ch.id}.${lang}.quiz[${idx}] invalid structure or correctIndex`);
        }
      });
      if (lang === 'en') totalQuizQuestions += c.quiz.length;
    }
    if (!Array.isArray(c.affirmations) || c.affirmations.length !== 5) {
      errors.push(`${ch.id}.${lang} must have exactly 5 affirmations`);
    } else if (lang === 'en') {
      totalAffirmations += c.affirmations.length;
    }
    if (!Array.isArray(c.takeaways) || c.takeaways.length < 3) {
      errors.push(`${ch.id}.${lang} takeaways missing`);
    }
  }
}

for (const day of CHALLENGE_30_DAYS) {
  if (!day.te?.title || !day.te?.activity || !day.en?.title || !day.en?.activity) {
    errors.push(`Day ${day.day} of CHALLENGE_30_DAYS missing fields`);
  }
}

console.log('Mind Mastery Validation Summary:');
console.log('- Chapters:', CHAPTERS_LIST.length);
console.log('- Unique IDs:', seenIds.size);
console.log('- Quiz Questions (per language):', totalQuizQuestions);
console.log('- Practical Exercises (per language):', totalExercises);
console.log('- Original Stories (per language):', totalStories);
console.log('- Original Affirmations (per language):', totalAffirmations);
console.log('- 30-Day Challenge Days:', CHALLENGE_30_DAYS.length);
console.log('- Validation Errors:', errors.length);

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
