export const text = (en, te) => ({ en, te });

export const example = (title, situation, problem, lessEffective, better, explanation, lesson) =>
  ({ title, situation, problem, lessEffective, better, explanation, lesson });

export const story = (title, paragraphs, lesson, reflection) => ({ title, paragraphs, lesson, reflection });

export const exercise = (title, durationMin, purpose, steps, example, reflection) =>
  ({ title, durationMin, purpose, steps, example, reflection });

export const question = (question, options, correctIndex, explanation) =>
  ({ question, options, correctIndex, explanation });

export const response = (label, benefit, risk, adjustment, perspective) =>
  ({ label, benefit, risk, adjustment, perspective });
