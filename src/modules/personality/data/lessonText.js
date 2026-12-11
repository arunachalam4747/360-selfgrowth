export function lines(source) {
  return source.trim().split('\n').map(line => {
    const [en, te] = line.split('|');
    if (!en?.trim() || !te?.trim()) throw new Error('Incomplete bilingual personality lesson line');
    return { en: en.trim(), te: te.trim() };
  });
}

export const paragraphs = lines;
export const blocks = source => source.trim().split(/\n\s*\n/).map(lines);

export function situations(source) {
  return blocks(source).map(([title, scene, difficulty, before, after, alternative, reason, first, second, lesson, reflection]) =>
    ({ title, scene, difficulty, before, after, alternative, reason, steps: [first, second], lesson, reflection }));
}

export function stories(source) {
  return blocks(source).map(([title, lesson, reflection, ...body]) => ({ title, body, lesson, reflection }));
}

export function exercises(source) {
  return blocks(source).map(([title, purpose, application, first, second, example, reflection]) =>
    ({ title, purpose, application, steps: [first, second], example, reflection }));
}

export function questions(source, answerPositions) {
  return blocks(source).map(([question, correct, first, second, explanation], index) => {
    const correctIndex = answerPositions?.[index] ?? index % 3;
    const options = [first, second];
    options.splice(correctIndex, 0, correct);
    return { question, options, correctIndex, explanation };
  });
}

// Each compact entry has one line per language with matching fields.
export function pairedRows(source) {
  return source.trim().split(/\n\s*\n/).map(entry => {
    const translations = entry.split('\n').map(line => line.trim().split(' | '));
    const [english, telugu] = translations;
    if (translations.length !== 2 || english.length !== telugu.length) {
      throw new Error('Incomplete paired personality lesson entry');
    }
    return english.map((field, index) => field + '|' + telugu[index]).join('\n');
  }).join('\n\n');
}
