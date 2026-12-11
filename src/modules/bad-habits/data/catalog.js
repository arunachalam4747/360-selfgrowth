export const BASE = '/dashboard/modules/badHabitsRecovery';
export const STORAGE_KEY = 'sg360_bad_habits_v1';
export const UPDATED_EVENT = 'sg360-bh-updated';

const VALID_IDS = new Set(['bh-1', 'bh-2', 'bh-3']);

export const publishedChapters = [
  {
    id: 'bh-1',
    number: '01',
    en: {
      title: 'Identifying Bad Habit Triggers',
      shortDesc:
        'Understand the internal feelings, routines, environments, and social cues that trigger unhelpful habits — so you can pause with awareness instead of guilt.',
    },
    te: {
      title: 'చెడు అలవాటుకు కారణమయ్యే ట్రిగ్గర్‌ను గుర్తించడం',
      shortDesc:
        'చెడు అలవాట్లకు దారితీసే అంతర్గత భావాలు, పరిస్థితులు, సమయ-స్థల సంకేతాలను అపరాధ భావం లేకుండా శాంతంగా గుర్తించడం నేర్చుకోండి.',
    },
  },
  {
    id: 'bh-2',
    number: '02',
    en: {
      title: 'Replacing Habits Instead of Removing Them',
      shortDesc:
        'Discover why sheer willpower burns out and how keeping the cue while swapping the middle routine for a healthy, satisfying alternative creates lasting change.',
    },
    te: {
      title: 'అలవాటును తీసేయడం కాదు — మార్చడం',
      shortDesc:
        'కేవలం సంకల్పశక్తితో ఆపుకోవడం ఎందుకు అలసిపోతుందో, మరియు పాత అలవాటు స్థానంలో ఉపయోగకరమైన మంచి ప్రత్యామ్నాయ పనిని ఎలా అమర్చాలో తెలుసుకోండి.',
    },
  },
  {
    id: 'bh-3',
    number: '03',
    en: {
      title: 'Restarting Without Guilt',
      shortDesc:
        'Break the all-or-nothing guilt cycle after a missed day or slip by using calm, self-compassionate review and gentle small restarts.',
    },
    te: {
      title: 'అపరాధ భావం లేకుండా తిరిగి ప్రారంభించడం',
      shortDesc:
        'ఒకరోజు తప్పు జరిగినా నిరాశ, స్వీయ నిందతో పూర్తిగా ఆగిపోకుండా దయతో మరుసటి క్షణం నుండే మళ్లీ ప్రశాంతంగా ప్రారంభించడం నేర్చుకోండి.',
    },
  },
];

export const catalog = publishedChapters;
export const catalogById = Object.fromEntries(publishedChapters.map((ch) => [ch.id, ch]));

export function readCompletedBadHabitsChapters() {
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
    // Ignore storage read issues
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
    // Ignore legacy read issues
  }
  return Array.from(completedSet);
}
