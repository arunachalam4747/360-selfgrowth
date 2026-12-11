import { example, exercise, question, response, story, text } from './readingContent.js';

export function passages(source) {
  return source.trim().split('\n').map(line => {
    const parts = line.split(' | ');
    if (parts.length !== 2 || parts.some(part => !part.trim())) {
      throw new Error('Expected a complete English and Telugu paragraph');
    }
    return text(...parts);
  });
}

export const passage = source => passages(source)[0];

function entries(source, count, convert) {
  return source.trim().split(/\n\s*\n/).map((block, index) => {
    const rows = block.split('\n').map(line => line.trim().split(' | '));
    const [english, telugu] = rows;
    if (rows.length !== 2 || english.length !== telugu.length || (count && english.length !== count)
      || rows.some(row => row.some(item => !item.trim()))) {
      throw new Error('Incomplete bilingual entry ' + (index + 1) + ': ' + english[0]);
    }
    return convert(english.map((item, i) => text(item, telugu[i])), index);
  });
}

export const examples = source => entries(source, 7, fields => example(...fields));
export const exercises = source => entries(source, 6, ([title, purpose, first, second, sample, reflection]) => (
  exercise(title, 5, purpose, [first, second], sample, reflection)
));
export const stories = source => entries(source, null, ([title, lesson, reflection, ...paragraphs]) => (
  story(title, paragraphs, lesson, reflection)
));
export const conversations = source => entries(source, 11, ([title, context, debrief, ...lines]) => ({
  title, context, debrief,
  turns: [[lines[0], lines[1]], [lines[2], lines[3]], [lines[4], lines[5]], [lines[6], lines[7]]],
}));
export const quiz = (source, positions) => entries(source, 5, ([prompt, correct, first, second, explanation], index) => {
  const options = [first, second];
  const position = positions[index];
  if (![0, 1, 2].includes(position)) throw new Error('Missing correct answer position');
  options.splice(position, 0, correct);
  return question(prompt, options, position, explanation);
});
export const pairs = source => entries(source, 2, fields => fields);
export const scenario = (situation, source) => ({
  situation: passage(situation),
  responses: entries(source, 5, fields => response(...fields)),
});
