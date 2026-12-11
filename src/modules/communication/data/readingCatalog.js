export const readingLevels = [
  { end: 8, en: 'Communication Fundamentals', te: 'సంభాషణ పునాదులు' },
  { end: 16, en: 'Speaking and Listening Skills', te: 'మాట్లాడటం, వినడం' },
  { end: 24, en: 'Social Communication', te: 'సామాజిక సంభాషణ' },
  { end: 32, en: 'Emotional and Interpersonal Skills', te: 'భావోద్వేగాలు, వ్యక్తుల మధ్య నైపుణ్యాలు' },
  { end: 40, en: 'Professional and Leadership Skills', te: 'వృత్తి, నాయకత్వ నైపుణ్యాలు' },
];

const titles = [
  ['Understanding Human Communication', 'మానవ సంభాషణను అర్థం చేసుకోవడం'],
  ['Types of Communication', 'సంభాషణ రకాలు'],
  ['Importance of Communication', 'సంభాషణ ప్రాముఖ్యత'],
  ['How Communication Works', 'సంభాషణ ఎలా జరుగుతుంది?'],
  ['Effective Communication', 'ప్రభావవంతమైన సంభాషణ'],
  ['Barriers to Communication', 'సంభాషణకు ఎదురయ్యే అడ్డంకులు'],
  ['Verbal Communication', 'మాటల ద్వారా సంభాషణ'],
  ['Non-Verbal Communication', 'మాటలు లేని సంభాషణ'],
  ['Active Listening', 'శ్రద్ధగా వినడం'],
  ["Understanding Other People's Perspectives", 'ఎదుటివారి దృష్టికోణాన్ని అర్థం చేసుకోవడం'],
  ['Thinking Clearly Before Speaking', 'మాట్లాడే ముందు స్పష్టంగా ఆలోచించడం'],
  ['Expressing Ideas Clearly', 'ఆలోచనలను స్పష్టంగా చెప్పడం'],
  ['Speaking with Confidence', 'ఆత్మవిశ్వాసంతో మాట్లాడటం'],
  ['Tone of Voice and Speaking Style', 'స్వర తీరు, మాట్లాడే విధానం'],
  ['Body Language', 'శరీర భాష'],
  ['Facial Expressions and Eye Contact', 'ముఖకవళికలు, చూపు'],
  ['Starting a Conversation', 'సంభాషణను మొదలుపెట్టడం'],
  ['Talking to New People', 'కొత్త వ్యక్తులతో మాట్లాడటం'],
  ['Maintaining Meaningful Conversations', 'అర్థవంతమైన సంభాషణను కొనసాగించడం'],
  ['Respectful Communication', 'గౌరవంగా సంభాషించడం'],
  ['Asking Effective Questions', 'ఉపయోగకరమైన ప్రశ్నలు అడగడం'],
  ['Expressing Thoughts and Feelings', 'ఆలోచనలు, భావాలు చెప్పడం'],
  ['Empathy and Understanding', 'సహానుభూతి, అవగాహన'],
  ['Building Healthy Relationships', 'ఆరోగ్యకరమైన సంబంధాలను పెంచుకోవడం'],
  ['Emotional Intelligence in Communication', 'సంభాషణలో భావోద్వేగ అవగాహన'],
  ['Assertive Communication', 'మర్యాదగా, దృఢంగా మాట్లాడటం'],
  ['Communicating During Anger', 'కోపంగా ఉన్నప్పుడు సంభాషించడం'],
  ['Handling Disagreements', 'అభిప్రాయ భేదాలను ఎదుర్కోవడం'],
  ['Managing Criticism and Feedback', 'విమర్శలు, సూచనలను స్వీకరించడం'],
  ['Setting Healthy Boundaries', 'ఆరోగ్యకరమైన హద్దులు పెట్టుకోవడం'],
  ['Conflict Resolution', 'ఘర్షణలను పరిష్కరించడం'],
  ['Storytelling Skills', 'కథ చెప్పే నైపుణ్యాలు'],
  ['Professional Communication', 'వృత్తిపరమైన సంభాషణ'],
  ['Self Introduction', 'స్వీయ పరిచయం'],
  ['Interview Communication', 'ముఖాముఖి ఎంపికలో సంభాషణ'],
  ['Group Discussion', 'బృంద చర్చ'],
  ['Public Speaking', 'వేదికపై మాట్లాడటం'],
  ['Presentation Skills', 'అంశాన్ని సభలో వివరించే నైపుణ్యాలు'],
  ['Leadership and Team Communication', 'నాయకత్వం, బృందంలో సంభాషణ'],
  ['Developing Your Communication Style', 'మీ సంభాషణ తీరును రూపొందించుకోవడం'],
];

export const readingCatalog = titles.map(([en, te], index) => {
  const number = String(index + 1).padStart(2, '0');
  return { id: `comm-${number}`, number, en: { title: en }, te: { title: te } };
});

export const publishedReadingChapters = readingCatalog;
export const publishedLessonIds = new Set(publishedReadingChapters.map(chapter => chapter.id));

// Evaluate the chapters independently of their positions in the old course.
// Combined or substantially different topics remain in the archive.
const matchingTopics = {
  '01': '01', '02': '02', '03': '05', '04': '09', '06': '13', '07': '15', '08': '16',
  '19': '17', '20': '18', '21': '20', '22': '22', '23': '21', '24': '26', '25': '28',
  '26': '32', '27': '33', '28': '34', '29': '35', '30': '36', '31': '38', '32': '37',
  '37': '25', '40': '40',
};

export const publishedChapterByLegacyId = Object.fromEntries(
  Object.entries(matchingTopics).map(([previous, current]) => [`com-${previous}`, `comm-${current}`])
    .filter(([, id]) => publishedLessonIds.has(id)),
);
