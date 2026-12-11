export const BASE = '/dashboard/modules/careerSkillDev';
export const STORAGE_KEY = 'sg360_career_v1';
export const UPDATED_EVENT = 'sg360-career-updated';

const VALID_IDS = new Set(['csd-1', 'csd-2', 'csd-3']);

export const publishedChapters = [
  {
    id: 'csd-1',
    number: '01',
    en: {
      title: 'A Structured Plan to Learn Any Skill',
      shortDesc:
        'Explore personal strengths and career directions, set realistic learning goals, manage daily practice time, use digital tools and AI ethically, and build steady fundamentals step by step.',
    },
    te: {
      title: 'క్రమపద్ధతిలో కొత్త నైపుణ్యం నేర్చుకోవడం',
      shortDesc:
        'వ్యక్తిగత ఆసక్తులు మరియు బలాలను గుర్తించి, వాస్తవిక కెరీర్ లక్ష్యాలతో ప్రతిరోజూ క్రమపద్ధతిలో కొత్త నైపుణ్యాలను మరియు డిజిటల్-ఏఐ సాధనాలను బాధ్యతగా నేర్చుకోవడం.',
    },
  },
  {
    id: 'csd-2',
    number: '02',
    en: {
      title: 'Building Reliability and Ownership',
      shortDesc:
        'Develop workplace punctuality, transparent communication, problem-solving, calm adaptability, and steady accountability without sacrificing personal boundaries or health.',
    },
    te: {
      title: 'పనిలో విశ్వసనీయత మరియు బాధ్యత',
      shortDesc:
        'సమయపాలన, స్పష్టమైన కమ్యూనికేషన్, సమస్య పరిష్కారం, మార్పులకు అనుకూలత మరియు వృత్తిపరమైన బాధ్యతను ఆరోగ్యకర హద్దులతో పెంపొందించుకోవడం.',
    },
  },
  {
    id: 'csd-3',
    number: '03',
    en: {
      title: 'Learning by Creating Small Projects',
      shortDesc:
        'Escape passive tutorial watching by building modest hands-on projects, documenting your process clearly, preparing naturally for interviews, and verifying your own work honestly.',
    },
    te: {
      title: 'చిన్న ప్రాజెక్టుల ద్వారా నేర్చుకోవడం',
      shortDesc:
        'కేవలం వీడియోలు చూడడం దాటి చిన్న ఆచరణాత్మక ప్రాజెక్టులు స్వయంగా తయారుచేయడం, వాటిని ఇంటర్వ్యూలలో స్పష్టంగా వివరించడం మరియు నైపుణ్యాలను పటిష్టం చేయడం.',
    },
  },
];

export const catalog = publishedChapters;
export const catalogById = Object.fromEntries(publishedChapters.map((ch) => [ch.id, ch]));

export function readCompletedCareerChapters() {
  const completedSet = new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed?.completed)) {
        parsed.completed.forEach((id) => {
          if (VALID_IDS.has(id)) completedSet.add(id);
        });
      }
    }
  } catch {
    // Ignore storage read errors
  }
  try {
    const legacyRaw = localStorage.getItem('sg360_growth_v1');
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      if (Array.isArray(legacy?.completedLessons)) {
        legacy.completedLessons.forEach((id) => {
          if (VALID_IDS.has(id)) completedSet.add(id);
        });
      }
    }
  } catch {
    // Ignore legacy storage read errors
  }
  return Array.from(completedSet);
}
