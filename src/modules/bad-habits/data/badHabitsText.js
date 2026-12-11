export const lines = (raw) =>
  raw.trim().split('\n').map((s) => s.trim()).filter(Boolean).map((line) => {
    const [en, te] = line.split('|');
    if (!en?.trim() || !te?.trim()) {
      throw new Error('Incomplete bilingual bad-habits line: ' + line.slice(0, 60));
    }
    return { en: en.trim(), te: te.trim() };
  });

export const paragraphs = (raw) => lines(raw);

export const blocks = (raw) =>
  raw.trim().split(/\n\s*\n/).map((part) => lines(part));

export const pairedRows = (raw) =>
  raw.trim().split(/\n\s*\n/).map((block) => {
    const [enRow, teRow] = block.trim().split('\n').map((line) => line.trim());
    const enParts = enRow.split('|').map((s) => s.trim());
    const teParts = teRow.split('|').map((s) => s.trim());
    if (enParts.length !== teParts.length) {
      throw new Error(`Column mismatch (${enParts.length} vs ${teParts.length}): ${enParts[0]}`);
    }
    return enParts.map((en, i) => ({ en, te: teParts[i] }));
  });

export const stories = (raw) =>
  raw.trim().split(/\n\s*\n/).map((block) => {
    const [title, lesson, reflection, ...body] = lines(block);
    return { title, lesson, reflection, body };
  });

export const exercises = (rows) =>
  rows.map(([title, purpose, firstStep, nextStep, application, example, reflection]) => ({
    title,
    purpose,
    steps: [firstStep, nextStep],
    application,
    example,
    reflection,
  }));

export const situations = (rows) =>
  rows.map(([title, scene, difficulty, before, after, alternative, reason, firstStep, nextStep, lesson, reflection]) => ({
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
