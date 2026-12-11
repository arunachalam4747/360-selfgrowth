const descriptions = [
  ["A student explaining where to meet a classmate after class", "సంభాషణ పరిచయం సాధన చేస్తున్న వ్యక్తులు"],
  ["A small group comparing a written message with a face-to-face explanation", "సంభాషణ రకాలు సాధన చేస్తున్న వ్యక్తులు"],
];

const placement = {
  'story-1': { en: 'Fictional practice scene', te: 'కల్పిత సాధన దృశ్యం' },
  'story-2': { en: 'Fictional conversation scene', te: 'కల్పిత సంభాషణ దృశ్యం' },
  exercise: { en: 'Learner rehearsing a communication skill', te: 'మాట్లాడే నైపుణ్యాన్ని సాధన చేస్తున్న విద్యార్థి' },
  'conversation-1': { en: 'Two people practising a conversation', te: 'సంభాషణను సాధన చేస్తున్న ఇద్దరు వ్యక్తులు' },
};

export const communicationCover = {
  file: 'communication/module-cover',
  alt: { en: 'Adults listening to a classmate in a classroom', te: 'తరగతి గదిలో తోటి విద్యార్థి మాట వింటున్న పెద్దలు' },
};

export function communicationImage(chapter, scene = 'hero') {
  const [en, te] = descriptions[chapter.number - 1];
  const key = String(chapter.number).padStart(2, '0');
  return {
    file: 'communication/' + key + '-' + scene,
    alt: scene === 'hero' ? { en, te } : placement[scene],
  };
}
