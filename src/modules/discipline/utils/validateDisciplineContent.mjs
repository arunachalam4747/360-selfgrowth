import { getChapterImage } from '../../../data/learningImages.js';
import fs from 'node:fs';
import { DISCIPLINE_CHAPTERS } from '../data/chapters/index.js';
import { DISCIPLINE_CHAPTERS_META } from '../data/chaptersMeta.js';
import { DISCIPLINE_CHALLENGE_30 } from '../data/challenge30Data.js';

const errors = [];

if (DISCIPLINE_CHAPTERS_META.length !== 25) {
  errors.push(`Expected 25 meta items, got ${DISCIPLINE_CHAPTERS_META.length}`);
}

if (DISCIPLINE_CHAPTERS.length !== 25) {
  errors.push(`Expected 25 chapters, got ${DISCIPLINE_CHAPTERS.length}`);
}

if (DISCIPLINE_CHALLENGE_30.length !== 30) {
  errors.push(`Expected 30 challenge days, got ${DISCIPLINE_CHALLENGE_30.length}`);
}

const seenIds = new Set();
const seenImages = new Set();
let totalStories = 0;
let totalExercises = 0;
let totalQuizQuestions = 0;
let totalAffirmations = 0;
let totalExamples = 0;

for (const ch of DISCIPLINE_CHAPTERS) {
  if (seenIds.has(ch.id)) {
    errors.push(`Duplicate chapter id: ${ch.id}`);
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
      errors.push(`${ch.id} missing ${lang} object`);
      continue;
    }

    const requiredStrings = [
      'title',
      'shortDesc',
      'heroAlt',
      'exerciseAlt',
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
      if (typeof c[key] !== 'string' || c[key].trim().length < 10) {
        errors.push(`${ch.id}.${lang}.${key} is missing or too short`);
      }
    }

    if (!Array.isArray(c.objectives) || c.objectives.length < 3) {
      errors.push(`${ch.id}.${lang}.objectives must have >= 3 items`);
    }
    if (!Array.isArray(c.detailedExplanation) || c.detailedExplanation.length < 3) {
      errors.push(`${ch.id}.${lang}.detailedExplanation must have >= 3 paragraphs`);
    }
    if (!Array.isArray(c.causes) || c.causes.length < 4) {
      errors.push(`${ch.id}.${lang}.causes must have >= 4 items`);
    }
    if (!Array.isArray(c.examples) || c.examples.length !== 5) {
      errors.push(`${ch.id}.${lang}.examples must have 5 items (found ${c.examples?.length})`);
    }
    if (!Array.isArray(c.stories) || c.stories.length !== 2) {
      errors.push(`${ch.id}.${lang}.stories must have 2 items (found ${c.stories?.length})`);
    } else {
      c.stories.forEach((s, idx) => {
        for (const sk of ['title', 'character', 'illustrationAlt', 'situation', 'response', 'conclusion', 'lesson', 'reflection']) {
          if (typeof s[sk] !== 'string' || !s[sk].trim()) {
            errors.push(`${ch.id}.${lang}.stories[${idx}].${sk} empty`);
          }
        }
      });
    }
    if (!c.diagram || !Array.isArray(c.diagram.nodes) || c.diagram.nodes.length !== 4) {
      errors.push(`${ch.id}.${lang}.diagram.nodes must have 4 nodes`);
    }
    if (!Array.isArray(c.misconceptions) || c.misconceptions.length < 3) {
      errors.push(`${ch.id}.${lang}.misconceptions must have >= 3 items`);
    }
    if (!Array.isArray(c.strategies) || c.strategies.length < 4) {
      errors.push(`${ch.id}.${lang}.strategies must have >= 4 items`);
    }
    if (!Array.isArray(c.exercises) || c.exercises.length !== 5) {
      errors.push(`${ch.id}.${lang}.exercises must have 5 items (found ${c.exercises?.length})`);
    } else {
      c.exercises.forEach((ex, idx) => {
        for (const ek of ['title', 'purpose', 'instructions', 'example', 'reflection']) {
          if (typeof ex[ek] !== 'string' || !ex[ek].trim()) {
            errors.push(`${ch.id}.${lang}.exercises[${idx}].${ek} empty`);
          }
        }
        if (typeof ex.durationMin !== 'number' || ex.durationMin < 1) {
          errors.push(`${ch.id}.${lang}.exercises[${idx}].durationMin invalid`);
        }
      });
    }
    if (!Array.isArray(c.dailySteps) || c.dailySteps.length < 4) {
      errors.push(`${ch.id}.${lang}.dailySteps must have >= 4 items`);
    }
    if (!Array.isArray(c.reflectionQuestions) || c.reflectionQuestions.length !== 3) {
      errors.push(`${ch.id}.${lang}.reflectionQuestions must have 3 items`);
    }
    if (!Array.isArray(c.quiz) || c.quiz.length !== 10) {
      errors.push(`${ch.id}.${lang}.quiz must have 10 items (found ${c.quiz?.length})`);
    } else {
      c.quiz.forEach((q, idx) => {
        if (!Array.isArray(q.options) || q.options.length !== 4) {
          errors.push(`${ch.id}.${lang}.quiz[${idx}] must have 4 options`);
        }
        if (typeof q.correctIndex !== 'number' || q.correctIndex < 0 || q.correctIndex > 3) {
          errors.push(`${ch.id}.${lang}.quiz[${idx}].correctIndex invalid`);
        }
        if (!q.explanation || !q.question) {
          errors.push(`${ch.id}.${lang}.quiz[${idx}] missing text`);
        }
      });
    }
    if (!Array.isArray(c.affirmations) || c.affirmations.length !== 5) {
      errors.push(`${ch.id}.${lang}.affirmations must have 5 items`);
    }
    if (!Array.isArray(c.takeaways) || c.takeaways.length < 4) {
      errors.push(`${ch.id}.${lang}.takeaways must have >= 4 items`);
    }
    if (!Array.isArray(c.relatedChapters) || c.relatedChapters.length < 2) {
      errors.push(`${ch.id}.${lang}.relatedChapters must have >= 2 items`);
    }
  }

  totalStories += ch.te.stories.length;
  totalExercises += ch.te.exercises.length;
  totalQuizQuestions += ch.te.quiz.length;
  totalAffirmations += ch.te.affirmations.length;
  totalExamples += ch.te.examples.length;
}

if (errors.length > 0) {
  console.error('Discipline Content Validation FAILED:');
  errors.forEach((e) => console.error(' -', e));
  process.exit(1);
} else {
  console.log('Discipline Content Validation PASSED!');
  console.log({
    chapters: DISCIPLINE_CHAPTERS.length,
    storiesPerLang: totalStories,
    exercisesPerLang: totalExercises,
    quizQuestionsPerLang: totalQuizQuestions,
    affirmationsPerLang: totalAffirmations,
    examplesPerLang: totalExamples,
    challengeDays: DISCIPLINE_CHALLENGE_30.length,
  });
}
