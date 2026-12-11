export const BASE = '/dashboard/modules/healthWellness';
export const STORAGE_KEY = 'sg360_health_v1';
export const UPDATED_EVENT = 'sg360-health-updated';

const levels = [
  ['Sleep and Brain Health', 'నిద్ర మరియు మెదడు ఆరోగ్యం', [
    ['Importance of Sleep', 'నిద్ర యొక్క ప్రాముఖ్యత'],
    ['How the Brain Works During Sleep', 'నిద్రలో మెదడు ఎలా పనిచేస్తుంది'],
    ['Understanding Sleep Stages', 'నిద్ర దశలను అర్థం చేసుకోవడం'],
    ['Circadian Rhythm and the Body Clock', 'శరీర గడియారం మరియు నిద్ర చక్రం'],
    ['Age-Appropriate Sleep Requirements', 'వయసు ప్రకారం నిద్ర అవసరం'],
    ['Effects of Sleep Deprivation', 'నిద్రలేమి ప్రభావాలు'],
    ['Sleep, Memory and Concentration', 'నిద్ర, జ్ఞాపకశక్తి మరియు ఏకాగ్రత'],
    ['Habits That Interfere with Sleep', 'నిద్రకు ఆటంకం కలిగించే అలవాట్లు'],
    ['Developing Quality Sleep Habits', 'నాణ్యమైన నిద్ర అలవాట్లను పెంచుకోవడం'],
    ['Creating a Healthy Sleep Plan', 'ఆరోగ్యకరమైన నిద్ర ప్రణాళికను రూపొందించడం'],
  ]],
  ['Exercise and Physical Health', 'వ్యాయామం మరియు శారీరక ఆరోగ్యం', [
    ['Importance of Physical Activity', 'శారీరక శ్రమ మరియు కదలిక ప్రాముఖ్యత'],
    ['Benefits of Walking', 'నడక యొక్క ప్రయోజనాలు'],
    ['Benefits of Running', 'పరుగు యొక్క ప్రయోజనాలు'],
    ['Exercise and Brain Health', 'వ్యాయామం మరియు మెదడు ఆరోగ్యం'],
    ['Heart and Lung Health', 'గుండె మరియు ఊపిరితిత్తుల ఆరోగ్యం'],
    ['Muscle and Bone Health', 'కండరాలు మరియు ఎముకల ఆరోగ్యం'],
    ['Flexibility and Stretching', 'వశ్యత మరియు స్ట్రెచింగ్'],
    ['Yoga and Breathing Awareness', 'యోగా మరియు శ్వాసపై అవగాహన'],
    ['Exercise Recovery and Rest', 'వ్యాయామం తర్వాత విశ్రాంతి మరియు కోలుకోవడం'],
    ['Creating a Healthy Movement Plan', 'ఆరోగ్యకరమైన కదలిక ప్రణాళికను రూపొందించడం'],
  ]],
  ['Nutrition, Water and Rest', 'పోషకాహారం, నీరు మరియు విశ్రాంతి', [
    ['Importance of Balanced Nutrition', 'సమతుల్య పోషకాహార ప్రాముఖ్యత'],
    ['Carbohydrates, Proteins and Fats', 'కార్బోహైడ్రేట్లు, ప్రోటీన్లు మరియు కొవ్వులు'],
    ['Vitamins and Minerals', 'విటమిన్లు మరియు ఖనిజాలు'],
    ['Importance of Fruits and Vegetables', 'పండ్లు మరియు కూరగాయల ప్రాముఖ్యత'],
    ['Nutrition and Brain Health', 'పోషకాహారం మరియు మెదడు ఆరోగ్యం'],
    ['Importance of Water and Hydration', 'నీరు మరియు హైడ్రేషన్ ప్రాముఖ్యత'],
    ['Developing Healthy Eating Habits', 'ఆరోగ్యకరమైన ఆహారపు అలవాట్లు'],
    ['Food and Physical Energy', 'ఆహారం మరియు శారీరక శక్తి'],
    ['Physical and Mental Rest', 'శారీరక మరియు మానసిక విశ్రాంతి'],
    ['Creating a Healthy Daily Lifestyle Plan', 'ఆరోగ్యకరమైన రోజువారీ జీవనశైలి ప్రణాళిక'],
  ]],
];

let count = 0;
export const learningLevels = levels.map(([en, te, titles], index) => ({
  id: index + 1,
  title: { en, te },
  chapters: titles.map(([en, te]) => {
    const number = String(++count).padStart(2, '0');
    return { id: 'hw-' + number, number, en: { title: en }, te: { title: te } };
  }),
}));

export const publishedChapters = learningLevels.flatMap(level => level.chapters);
const publishedIds = new Set(publishedChapters.map(chapter => chapter.id));

export function readHealthProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
}

export function readCompletedHealthChapters() {
  const completed = readHealthProgress().completed;
  return Array.isArray(completed) ? [...new Set(completed.filter(id => publishedIds.has(id)))] : [];
}
