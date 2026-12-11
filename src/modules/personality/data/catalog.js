export const BASE = '/dashboard/modules/personalityDevelopment';
export const STORAGE_KEY = 'sg360_personality_v1';
export const UPDATED_EVENT = 'sg360-personality-updated';

const levels = [
  ['Understanding Yourself', 'మిమ్మల్ని మీరు అర్థం చేసుకోవడం', [
    ['Understanding Personality', 'వ్యక్తిత్వాన్ని అర్థం చేసుకోవడం'],
    ['Self-Awareness', 'స్వీయ అవగాహన'],
    ['Understanding Your Strengths and Areas for Improvement', 'మీ బలాలు, మెరుగుపరచుకోవాల్సిన అంశాలు'],
    ['Understanding Your Thoughts, Feelings and Behavior', 'మీ ఆలోచనలు, భావాలు, ప్రవర్తనను అర్థం చేసుకోవడం'],
    ['Personal Values and Beliefs', 'వ్యక్తిగత విలువలు, నమ్మకాలు'],
    ['Developing a Growth Mindset', 'నేర్చుకుంటూ ఎదిగే దృక్పథం'],
  ]],
  ['Self-Confidence and Self-Respect', 'ఆత్మవిశ్వాసం, ఆత్మగౌరవం', [
    ['Building Genuine Self-Confidence', 'నిజమైన ఆత్మవిశ్వాసాన్ని పెంపొందించుకోవడం'],
    ['Developing Self-Respect', 'ఆత్మగౌరవాన్ని పెంపొందించుకోవడం'],
    ['Understanding Self-Doubt', 'మీపై మీకు వచ్చే సందేహాన్ని అర్థం చేసుకోవడం'],
    ['Managing Fear of Failure', 'ఓటమి భయాన్ని ఎదుర్కోవడం'],
    ["Managing Fear of Other People's Opinions", 'ఇతరుల అభిప్రాయాలపై భయాన్ని ఎదుర్కోవడం'],
    ['Developing Courage', 'ధైర్యాన్ని పెంపొందించుకోవడం'],
    ['Building a Healthy Self-Image', 'మీ గురించి సమతుల్యమైన అవగాహన పెంచుకోవడం'],
  ]],
  ['Emotional Maturity', 'భావోద్వేగ పరిపక్వత', [
    ['Understanding Emotional Intelligence', 'భావోద్వేగ అవగాహనను అర్థం చేసుకోవడం'],
    ['Recognizing and Managing Emotions', 'భావాలను గుర్తించి వాటికి తగినట్టు స్పందించడం'],
    ['Developing Patience', 'ఓపికను పెంచుకోవడం'],
    ['Responding to Frustration', 'నిరాశ, చిరాకుకు స్పందించే తీరు'],
    ['Handling Rejection', 'తిరస్కారాన్ని ఎదుర్కోవడం'],
    ['Handling Criticism and Feedback', 'విమర్శలు, సూచనలను స్వీకరించడం'],
    ['Developing Emotional Resilience', 'భావోద్వేగ ఇబ్బందుల నుంచి కోలుకోవడం'],
  ]],
  ['Thinking and Decision-Making', 'ఆలోచన, నిర్ణయం', [
    ['Developing Independent Thinking', 'స్వతంత్రంగా ఆలోచించడం'],
    ['Critical Thinking Skills', 'పరిశీలనాత్మక ఆలోచనా నైపుణ్యాలు'],
    ['Logical Thinking', 'తార్కికంగా ఆలోచించడం'],
    ['Creative Thinking', 'సృజనాత్మకంగా ఆలోచించడం'],
    ['Problem-Solving Skills', 'సమస్య పరిష్కార నైపుణ్యాలు'],
    ['Effective Decision-Making', 'ఆలోచించి నిర్ణయం తీసుకోవడం'],
    ['Learning from Mistakes', 'పొరపాట్ల నుంచి నేర్చుకోవడం'],
  ]],
  ['Character and Personal Behavior', 'వ్యక్తిగత విలువలు, ప్రవర్తన', [
    ['Developing Honesty and Integrity', 'నిజాయతీని, మాటకు కట్టుబాటును పెంచుకోవడం'],
    ['Taking Personal Responsibility', 'వ్యక్తిగత బాధ్యత తీసుకోవడం'],
    ['Developing Reliability', 'నమ్మదగిన వ్యక్తిగా మెలగడం'],
    ['Respecting Yourself and Others', 'మిమ్మల్ని మీరు, ఇతరులను గౌరవించడం'],
    ['Developing Humility', 'వినయాన్ని అలవర్చుకోవడం'],
    ['Developing a Positive Attitude', 'ఆశావహ దృక్పథాన్ని పెంపొందించుకోవడం'],
  ]],
  ['Social Skills', 'సామాజిక నైపుణ్యాలు', [
    ['Developing Social Awareness', 'సామాజిక అవగాహన పెంచుకోవడం'],
    ['Understanding Social Situations', 'సామాజిక సందర్భాలను అర్థం చేసుకోవడం'],
    ['Making a Good First Impression', 'తొలి పరిచయంలో మంచి ముద్ర వేయడం'],
    ['Social Etiquette', 'సామాజిక సందర్భాల్లో మర్యాదగా మెలగడం'],
    ['Building Healthy Relationships', 'ఆరోగ్యకరమైన సంబంధాలను పెంచుకోవడం'],
    ['Establishing Personal Boundaries', 'వ్యక్తిగత హద్దులను ఏర్పరచుకోవడం'],
    ['Handling Peer Pressure', 'తోటివారి ఒత్తిడిని ఎదుర్కోవడం'],
  ]],
  ['Professional Personality Development', 'వృత్తిపరమైన వ్యక్తిత్వ వికాసం', [
    ['Workplace Behaviour', 'పని ప్రదేశంలో ప్రవర్తన'],
    ['Professional Appearance and Etiquette', 'వృత్తి సందర్భానికి తగిన తీరు, మర్యాద'],
    ['Taking Initiative', 'చొరవ చూపడం'],
    ['Adaptability', 'మార్పులకు అనుగుణంగా మెలగడం'],
    ['Teamwork and Collaboration', 'బృందంగా పని చేయడం, సహకరించడం'],
  ]],
  ['Leadership and Personal Growth', 'నాయకత్వం, వ్యక్తిగత ఎదుగుదల', [
    ['Understanding Leadership', 'నాయకత్వాన్ని అర్థం చేసుకోవడం'],
    ['Developing Leadership Qualities', 'నాయకత్వ లక్షణాలను పెంపొందించుకోవడం'],
    ['Responsible Influence and Motivation', 'బాధ్యతగా ప్రభావం చూపడం, ప్రోత్సహించడం'],
    ['Choosing a Direction for Your Future', 'మీ భవిష్యత్తుకు ఒక దిశను ఎంచుకోవడం'],
    ['Creating a Personal Growth Plan', 'వ్యక్తిగత ఎదుగుదల ప్రణాళికను రూపొందించడం'],
  ]],
];

let count = 0;
export const learningLevels = levels.map(([en, te, titles], index) => ({
  id: index + 1,
  title: { en, te },
  chapters: titles.map(([en, te]) => {
    const number = String(++count).padStart(2, '0');
    return { id: 'pd-' + number, number, en: { title: en }, te: { title: te } };
  }),
}));

const publishedCount = 50;
export const publishedChapters = learningLevels.flatMap(level => level.chapters).slice(0, publishedCount);
const publishedIds = new Set(publishedChapters.map(chapter => chapter.id));

export function readPersonalityProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
}

export function readCompletedPersonalityChapters() {
  const completed = readPersonalityProgress().completed;
  return Array.isArray(completed) ? [...new Set(completed.filter(id => publishedIds.has(id)))] : [];
}
