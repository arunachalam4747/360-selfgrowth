export function lines(source) {
  return source.trim().split('\n').map(line => line.trim()).filter(Boolean).map(line => {
    const [en, te] = line.split('|');
    if (!en?.trim() || !te?.trim()) throw new Error('Incomplete bilingual health line: ' + line.slice(0, 60));
    return { en: en.trim(), te: te.trim() };
  });
}

export function paragraphs(source) {
  return lines(source);
}

export function blocks(source) {
  return source.trim().split(/\n\s*\n/).map(entry => lines(entry));
}

export function stories(source) {
  return blocks(source).map(([title, lesson, reflection, ...body]) => ({
    title,
    lesson,
    reflection,
    body,
  }));
}

export function situations(source) {
  return blocks(source).map(([title, scene, difficulty, before, after, alternative, reason, firstStep, nextStep, lesson, reflection]) => ({
    title,
    scene,
    difficulty,
    before,
    after,
    alternative,
    reason,
    steps: [firstStep, nextStep],
    lesson,
    reflection,
  }));
}

export function exercises(source) {
  return blocks(source).map(([title, purpose, firstStep, nextStep, application, example, reflection]) => ({
    title,
    purpose,
    steps: [firstStep, nextStep],
    application,
    example,
    reflection,
  }));
}

export function questions(source, answerPositions) {
  return blocks(source).map(([question, correct, first, second, explanation], index) => {
    const correctIndex = answerPositions?.[index] ?? index % 3;
    const options = [first, second];
    options.splice(correctIndex, 0, correct);
    return { question, options, correctIndex, explanation };
  });
}

export function pairedRows(source) {
  return source.trim().split(/\n\s*\n/).map(entry => {
    const translations = entry.split('\n').map(line => line.trim().split(' | '));
    const [english, telugu] = translations;
    if (translations.length !== 2 || english.length !== telugu.length) {
      throw new Error('Incomplete paired health lesson entry: ' + (english?.[0] ?? '').slice(0, 50));
    }
    return english.map((field, index) => field + '|' + telugu[index]).join('\n');
  }).join('\n\n');
}
