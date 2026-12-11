import { chapterSceneAlt } from './learningSceneAlt.js';

// Update filenames or descriptions here to change an image across placements.
const chapterImages = {
  'ch-01': {
    file: 'mind-mastery/human-mind',
    alt: { en: "Human brain in side view with branching neural cells in the background", te: "మానవ మెదడు పక్క దృశ్యం, వెనుక శాఖలుగా విస్తరించిన నాడీకణాలు" },
    caption: { en: "Educational rendering of brain anatomy and neural cells shown at different scales.", te: "మెదడు నిర్మాణం, నాడీకణాలను వేర్వేరు పరిమాణాల్లో చూపించే విద్యా చిత్రం." },
  },
  'ch-02': {
    file: 'mind-mastery/conscious-processes',
    alt: { en: "Iceberg with a small tip above the water and a large mass submerged", te: "నీటిపై చిన్న కొన, నీటి కింద పెద్ద భాగం ఉన్న మంచుకొండ" },
    caption: { en: "This iceberg serves only as a visual metaphor for the lesson.", te: "ఈ మంచుకొండను పాఠంలోని భావాన్ని వివరించే ఉపమానంగా మాత్రమే చూపించాం." },
  },
  'ch-03': {
    file: 'mind-mastery/understanding-thoughts',
    alt: { en: "A woman looks thoughtfully through a rain-speckled window", te: "వాన చినుకులు పడిన కిటికీ గుండా ఆలోచిస్తూ చూస్తున్న యువతి" },
  },
  'ch-04': {
    file: 'mind-mastery/overthinking',
    alt: { en: "A man reflects quietly on a sofa at home", te: "ఇంట్లో సోఫాపై ప్రశాంతంగా ఆలోచిస్తున్న యువకుడు" },
  },
  'ch-05': {
    file: 'mind-mastery/negative-thinking',
    alt: { en: "A woman writes her thoughts in a journal", te: "తన ఆలోచనలను డైరీలో రాస్తున్న యువతి" },
  },
  'ch-06': {
    file: 'mind-mastery/managing-fear',
    alt: { en: "A learner rehearses with cue cards outside a classroom", te: "తరగతి గది బయట చిన్న కార్డులతో మాట్లాడటం సాధన చేస్తున్న విద్యార్థి" },
  },
  'ch-07': {
    file: 'mind-mastery/anger-management',
    alt: { en: "Two people talk calmly across a kitchen table", te: "వంటగది బల్ల దగ్గర ప్రశాంతంగా మాట్లాడుకుంటున్న ఇద్దరు" },
  },
  'ch-08': {
    file: 'mind-mastery/stress-management',
    alt: { en: "A person takes a quiet break in a green courtyard", te: "పచ్చని మొక్కల మధ్య ప్రశాంతంగా విశ్రాంతి తీసుకుంటున్న వ్యక్తి" },
  },
  'ch-09': {
    file: 'mind-mastery/emotional-intelligence',
    alt: { en: "Two friends talk and listen attentively on a veranda", te: "వరండాలో ఒకరి మాట మరొకరు శ్రద్ధగా వింటున్న ఇద్దరు స్నేహితులు" },
  },
  'ch-10': {
    file: 'mind-mastery/focus-and-concentration',
    alt: { en: "A student studies beside a library window", te: "గ్రంథాలయ కిటికీ దగ్గర శ్రద్ధగా చదువుతున్న విద్యార్థి" },
  },
  'ch-11': {
    file: 'mind-mastery/self-confidence',
    alt: { en: "A confident learner presents to a small class", te: "చిన్న తరగతి ముందు ఆత్మవిశ్వాసంతో మాట్లాడుతున్న విద్యార్థిని" },
    focalPoint: '50% 44%',
  },
  'ch-12': {
    file: 'mind-mastery/mindfulness',
    alt: { en: "A person quietly observes a tree-lined lake at sunrise", te: "సూర్యోదయ వేళ చెట్ల మధ్య సరస్సును ప్రశాంతంగా గమనిస్తున్న వ్యక్తి" },
  },
  'ch-13': {
    file: 'mind-mastery/meditation-and-relaxation',
    alt: { en: "A person meditates on a mat in soft window light", te: "కిటికీ వెలుతురులో చాపపై కూర్చుని ధ్యానం చేస్తున్న వ్యక్తి" },
    focalPoint: '50% 44%',
  },
  'ch-14': {
    file: 'mind-mastery/positive-realistic-thinking',
    alt: { en: "A man pauses to reflect with an open journal", te: "డైరీ తెరిచి ఆలోచిస్తున్న యువకుడు" },
  },
  'ch-15': {
    file: 'mind-mastery/growth-mindset',
    alt: { en: "A beginner learns to shape a clay bowl with an instructor", te: "శిక్షకుడి సహాయంతో మట్టి గిన్నె చేయడం నేర్చుకుంటున్న వ్యక్తి" },
  },
  'ch-16': {
    file: 'mind-mastery/decision-making',
    alt: { en: "A person compares two columns of options in a notebook", te: "నోటుపుస్తకంలో రెండు వరుసల్లో ఉన్న ఎంపికలను పోల్చుకుంటున్న వ్యక్తి" },
  },
  'ch-17': {
    file: 'mind-mastery/mental-resilience',
    alt: { en: "An art learner starts a new watercolor beside an earlier attempt", te: "ముందరి ప్రయత్నాన్ని పక్కన పెట్టి కొత్త నీటిరంగుల చిత్రం మొదలుపెడుతున్న విద్యార్థి" },
  },
  'ch-18': {
    file: 'mind-mastery/neuroplasticity',
    alt: { en: "Branching nerve cells with visible cell bodies and long fibers", te: "కణదేహాలు, పొడవాటి తంతువులతో శాఖలుగా విస్తరించిన నాడీకణాలు" },
    caption: { en: "Educational illustration of neurons and their branches.", te: "నాడీకణాలు, వాటి శాఖలను చూపించే విద్యా చిత్రం." },
  },
  'ch-19': {
    file: 'mind-mastery/self-awareness',
    alt: { en: "A woman looks back over her personal notes by a window", te: "కిటికీ పక్కన తన వ్యక్తిగత నోట్స్‌ను తిరిగి చూస్తున్న యువతి" },
  },
  'ch-20': {
    file: 'mind-mastery/healthy-mindset',
    alt: { en: "Two friends take a morning walk in a neighborhood park", te: "కాలనీలోని పార్కులో ఉదయం నడుస్తున్న ఇద్దరు స్నేహితులు" },
  },
  'dh-01': {
    file: 'discipline/self-discipline',
    alt: { en: "A learner starts a planned task at a desk at home", te: "ఇంట్లో బల్ల దగ్గర ముందుగా నిర్ణయించిన పనిని మొదలుపెడుతున్న విద్యార్థి" },
  },
  'dh-02': {
    file: 'discipline/habit-formation',
    alt: { en: "A student returns to a familiar desk to review flash cards", te: "రోజూ చదివే బల్ల దగ్గర ఫ్లాష్ కార్డులను తిరిగి చూస్తున్న విద్యార్థి" },
  },
  'dh-03': {
    file: 'discipline/habit-loop',
    alt: { en: "A hand places a cup of tea beside a notebook and calendar", te: "నోటుపుస్తకం, క్యాలెండర్ పక్కన టీ కప్పు పెడుతున్న వ్యక్తి" },
  },
  'dh-04': {
    file: 'discipline/consistent-practice',
    alt: { en: "A design learner makes another small practice sketch", te: "సాధన కోసం మరో చిన్న బొమ్మ గీస్తున్న డిజైన్ విద్యార్థి" },
  },
  'dh-05': {
    file: 'discipline/time-management',
    alt: { en: "A person plans their day with a notebook and clock", te: "నోటుపుస్తకం, గడియారం సహాయంతో రోజువారీ పనులను ప్లాన్ చేస్తున్న వ్యక్తి" },
  },
  'dh-06': {
    file: 'discipline/starting-a-task',
    alt: { en: "A person makes rough notes with a timer nearby", te: "పక్కన టైమర్ పెట్టుకుని మొదటి నోట్స్ రాస్తున్న వ్యక్తి" },
  },
  'dh-07': {
    file: 'discipline/prioritizing-tasks',
    alt: { en: "A person chooses one priority from several task cards", te: "పని కార్డుల్లో ఒక ముఖ్యమైన పనిని ఎంచుకుంటున్న వ్యక్తి" },
  },
  'dh-08': {
    file: 'discipline/balanced-daily-routine',
    alt: { en: "A person closes a laptop beside a meal and a glass of water", te: "భోజనం, నీటి గ్లాసు పక్కన ల్యాప్‌టాప్‌ను మూస్తున్న వ్యక్తి" },
  },
  'dh-09': {
    file: 'discipline/morning-evening-routine',
    alt: { en: "A woman prepares her bag and notebook for the next morning", te: "మరుసటి ఉదయం కోసం బ్యాగ్‌, నోటుపుస్తకం సిద్ధం చేస్తున్న యువతి" },
    focalPoint: '50% 44%',
  },
  'dh-10': {
    file: 'discipline/focused-study',
    alt: { en: "A student reads beside a small desk clock", te: "చిన్న గడియారం ఉన్న బల్ల దగ్గర పుస్తకాన్ని శ్రద్ధగా చదువుతున్న విద్యార్థి" },
  },
  'dh-11': {
    file: 'discipline/deep-work',
    alt: { en: "A writer works on one project in a quiet study", te: "ప్రశాంతమైన గదిలో ఒక పనిపైనే దృష్టి పెట్టిన రచయిత" },
  },
  'dh-12': {
    file: 'discipline/digital-wellbeing',
    alt: { en: "A family talks over a screen-free dinner", te: "ఫోన్లు పక్కన పెట్టి భోజనం చేస్తూ మాట్లాడుకుంటున్న కుటుంబం" },
  },
  'dh-13': {
    file: 'discipline/habit-environment',
    alt: { en: "A person places a book next to a lamp as a reading cue", te: "చదవడం గుర్తుండేలా దీపం పక్కన పుస్తకం పెడుతున్న వ్యక్తి" },
  },
  'dh-14': {
    file: 'discipline/small-goal-steps',
    alt: { en: "A person pins task notes in order on a board", te: "పనిని చిన్న దశలుగా చూపించే చీటీలను బోర్డుపై వరుసగా పెడుతున్న వ్యక్తి" },
  },
  'dh-15': {
    file: 'discipline/replacing-a-habit',
    alt: { en: "A person takes a short courtyard walk with a water bottle", te: "నీళ్ల సీసాతో ప్రాంగణంలో కాసేపు నడుస్తున్న వ్యక్తి" },
  },
  'dh-16': {
    file: 'discipline/goal-setting',
    alt: { en: "A learner writes a specific learning goal in a planner", te: "నేర్చుకోవాల్సిన లక్ష్యాన్ని ప్లానర్‌లో రాస్తున్న విద్యార్థి" },
  },
  'dh-17': {
    file: 'discipline/gentle-progress-tracking',
    alt: { en: "A paper calendar tracks practice with dots and unmarked days", te: "సాధన చేసిన రోజులకు చుక్కలు, మిగిలిన రోజులు ఖాళీగా ఉన్న క్యాలెండర్" },
  },
  'dh-18': {
    file: 'discipline/self-accountability',
    alt: { en: "A woman checks a personal commitment in her planner", te: "తనకు తాను ఇచ్చిన మాటను ప్లానర్‌లో చూసి గుర్తు పెడుతున్న యువతి" },
  },
  'dh-19': {
    file: 'discipline/consistency-with-low-motivation',
    alt: { en: "A person ties their shoes before a short walk on a cloudy morning", te: "మబ్బుగా ఉన్న ఉదయం కొద్దిసేపు నడవడానికి షూ లేసులు కడుతున్న వ్యక్తి" },
  },
  'dh-20': {
    file: 'discipline/patience-and-perseverance',
    alt: { en: "An artist compares an early sketch with a later drawing", te: "మొదటి బొమ్మను తర్వాత సాధన చేసి గీసిన బొమ్మతో పోల్చుకుంటున్న కళాకారుడు" },
  },
  'dh-21': {
    file: 'discipline/managing-impulses',
    alt: { en: "A person pauses beside a laptop to drink water", te: "ల్యాప్‌టాప్‌ పక్కన కాసేపు ఆగి నీళ్లు తాగుతున్న వ్యక్తి" },
  },
  'dh-22': {
    file: 'discipline/habit-stacking',
    alt: { en: "A person stretches while water warms in a kettle", te: "కెటిల్‌లో నీళ్లు వేడెక్కుతుండగా శరీరాన్ని సాగదీస్తున్న వ్యక్తి" },
  },
  'dh-23': {
    file: 'discipline/restarting-a-habit',
    alt: { en: "A learner opens an old study folder for a short review", te: "కాసేపు తిరిగి చదవడానికి పాత స్టడీ ఫోల్డర్‌ను తెరుస్తున్న విద్యార్థి" },
  },
  'dh-24': {
    file: 'discipline/rest-and-recovery',
    alt: { en: "A person closes a book beside a lamp at bedtime", te: "నిద్రవేళ దీపం పక్కన పుస్తకాన్ని మూస్తున్న వ్యక్తి" },
  },
  'dh-25': {
    file: 'discipline/sustainable-lifestyle',
    alt: { en: "Two friends stroll along a sunny park path", te: "పార్కు దారిలో తీరిగ్గా నడుస్తున్న ఇద్దరు స్నేహితులు" },
  },
};

export const collectionImages = {
  mindMastery: {
    file: 'mind-mastery/module-cover',
    alt: {
      en: 'A person sits with a notebook and looks out into a courtyard',
      te: 'నోటుపుస్తకంతో కూర్చుని ప్రాంగణం వైపు చూస్తున్న వ్యక్తి',
    },
  },
  disciplineHabits: {
    file: 'discipline/module-cover',
    alt: {
      en: 'A learner opens a planner at the breakfast table',
      te: 'అల్పాహారం బల్ల దగ్గర రోజు ప్లానర్‌ను తెరుస్తున్న విద్యార్థి',
    },
  },
  mindChallenge: {
    file: 'challenges/mind-mastery-practice',
    alt: {
      en: 'A diary and cup of tea ready for a short reflection break',
      te: 'కొద్దిసేపు ఆలోచనలు రాసుకోవడానికి సిద్ధంగా ఉన్న డైరీ, టీ కప్పు',
    },
  },
  disciplineChallenge: {
    file: 'challenges/discipline-practice',
    alt: {
      en: 'A learner uses a calendar and checklist to plan daily practice',
      te: 'రోజువారీ సాధనకు క్యాలెండర్‌, చెక్‌లిస్ట్‌ వాడుతున్న విద్యార్థి',
    },
  },
};

const sceneFolders = {
  'story-1': 'stories',
  'story-2': 'stories',
  example: 'examples',
  exercise: 'exercises',
  challenge: 'challenges',
};

export function getChapterImage(chapterId) {
  return chapterImages[chapterId];
}

export function getChapterScene(chapterId, section, alt, caption) {
  const chapter = chapterImages[chapterId];
  const description = alt || chapterSceneAlt[chapterId]?.[section];
  if (!chapter || !description || !sceneFolders[section]) return undefined;
  const name = chapter.file.replace('/', '-');
  return { file: `${sceneFolders[section]}/${name}-${section}`, alt: description, caption };
}
