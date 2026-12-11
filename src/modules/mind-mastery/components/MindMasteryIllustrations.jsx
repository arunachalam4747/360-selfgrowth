import { useLanguage } from '../../../context/LanguageContext';

export function MindMasteryHeroIllustration() {
  const { language } = useLanguage();
  const label =
    language === 'te'
      ? 'మెదడు, ఆలోచనలు, ఏకాగ్రత మరియు వ్యక్తిగత అభివృద్ధిని సూచించే దృశ్య చిత్రం'
      : 'Original illustration representing the human mind, thoughts, attention, and growth';

  return (
    <svg
      viewBox="0 0 380 260"
      role="img"
      aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', maxWidth: '340px' }}
    >
      <defs>
        <linearGradient id="mmHeroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
      </defs>
      <circle cx="190" cy="130" r="108" fill="var(--bg-badge-indigo)" />
      <circle
        cx="190"
        cy="130"
        r="86"
        fill="none"
        stroke="var(--accent-indigo)"
        strokeOpacity="0.35"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      {/* Stylized balanced brain hemispheres */}
      <path
        d="M188 76 C152 76, 130 98, 130 128 C130 156, 150 176, 188 176 Z"
        fill="#4f46e5"
        opacity="0.9"
      />
      <path
        d="M192 76 C228 76, 250 98, 250 128 C250 156, 230 176, 192 176 Z"
        fill="#0d9488"
        opacity="0.9"
      />
      {/* Subtle neural pathways */}
      <path d="M148 112 Q165 102 178 118" fill="none" stroke="#e0e7ff" strokeWidth="3" strokeLinecap="round" />
      <path d="M144 138 Q166 130 180 148" fill="none" stroke="#e0e7ff" strokeWidth="3" strokeLinecap="round" />
      <path d="M232 112 Q215 102 202 118" fill="none" stroke="#ccfbf1" strokeWidth="3" strokeLinecap="round" />
      <path d="M236 138 Q214 130 200 148" fill="none" stroke="#ccfbf1" strokeWidth="3" strokeLinecap="round" />
      {/* Growth sprout rising above */}
      <path d="M190 76 V42" stroke="url(#mmHeroGrad)" strokeWidth="4" strokeLinecap="round" />
      <path d="M190 58 C174 56 168 46 170 34 C182 36 189 45 190 58 Z" fill="#14b8a6" />
      <path d="M190 52 C206 50 212 40 210 28 C198 30 191 39 190 52 Z" fill="#7c3aed" />
      {/* Orbiting thought/attention nodes */}
      <circle cx="96" cy="86" r="10" fill="var(--bg-surface)" stroke="#7c3aed" strokeWidth="3" />
      <circle cx="284" cy="86" r="10" fill="var(--bg-surface)" stroke="#14b8a6" strokeWidth="3" />
      <circle cx="104" cy="184" r="8" fill="#818cf8" />
      <circle cx="276" cy="184" r="8" fill="#2dd4bf" />
    </svg>
  );
}

// 20 unique SVG illustrations for Chapters 01–20
export function ChapterHeroIllustration({ chapterId, altText }) {
  const renderScene = () => {
    switch (chapterId) {
      case 'ch-01': // Understanding the Human Mind: brain, thoughts, attention, memory
        return (
          <>
            <circle cx="150" cy="70" r="52" fill="var(--bg-badge-indigo)" />
            <path d="M148 34 C122 34 108 50 108 70 C108 90 124 104 148 104 Z" fill="#4f46e5" />
            <path d="M152 34 C178 34 192 50 192 70 C192 90 176 104 152 104 Z" fill="#7c3aed" />
            <circle cx="72" cy="48" r="14" fill="var(--bg-surface)" stroke="#0d9488" strokeWidth="3" />
            <circle cx="228" cy="48" r="14" fill="var(--bg-surface)" stroke="#6366f1" strokeWidth="3" />
            <circle cx="228" cy="96" r="12" fill="var(--bg-surface)" stroke="#7c3aed" strokeWidth="3" />
            <line x1="86" y1="54" x2="112" y2="64" stroke="#0d9488" strokeWidth="2.5" strokeDasharray="3 3" />
            <line x1="214" y1="54" x2="188" y2="64" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="3 3" />
          </>
        );
      case 'ch-02': // Conscious & Unconscious: iceberg / surface & deep layers
        return (
          <>
            <rect x="20" y="64" width="260" height="60" rx="10" fill="var(--bg-badge-teal)" />
            <line x1="20" y1="64" x2="280" y2="64" stroke="#0d9488" strokeWidth="3" />
            <polygon points="150,20 184,64 116,64" fill="#4f46e5" />
            <polygon points="116,64 184,64 206,118 94,118" fill="#7c3aed" opacity="0.72" />
            <circle cx="236" cy="36" r="10" fill="#14b8a6" />
          </>
        );
      case 'ch-03': // Understanding Your Thoughts: thought clouds & observation lens
        return (
          <>
            <circle cx="110" cy="68" r="24" fill="#6366f1" opacity="0.85" />
            <circle cx="138" cy="58" r="28" fill="#7c3aed" opacity="0.85" />
            <circle cx="164" cy="70" r="22" fill="#0d9488" opacity="0.85" />
            <circle cx="212" cy="72" r="26" fill="var(--bg-surface)" stroke="#4f46e5" strokeWidth="4" />
            <line x1="230" y1="90" x2="248" y2="108" stroke="#4f46e5" strokeWidth="5" strokeLinecap="round" />
          </>
        );
      case 'ch-04': // Managing Overthinking: tangled thread becoming calm straight line
        return (
          <>
            <path d="M40 70 C54 34, 82 104, 96 52 C110 24, 122 108, 138 66" fill="none" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" />
            <path d="M138 66 C168 66, 200 66, 256 66" fill="none" stroke="#0d9488" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="256" cy="66" r="9" fill="#14b8a6" />
            <polygon points="184,56 198,66 184,76" fill="#4f46e5" />
          </>
        );
      case 'ch-05': // Managing Negative Thinking: dark cloud balanced by light perspective prism
        return (
          <>
            <rect x="48" y="48" width="76" height="44" rx="22" fill="#475569" opacity="0.7" />
            <polygon points="154,32 192,102 116,102" fill="none" stroke="#4f46e5" strokeWidth="3.5" />
            <line x1="184" y1="68" x2="250" y2="48" stroke="#14b8a6" strokeWidth="4" strokeLinecap="round" />
            <line x1="184" y1="74" x2="254" y2="74" stroke="#6366f1" strokeWidth="4" strokeLinecap="round" />
            <line x1="184" y1="80" x2="250" y2="100" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'ch-06': // Managing Fear: small step across bridge toward calm light
        return (
          <>
            <path d="M36 100 Q150 48 264 100" fill="none" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" />
            <circle cx="88" cy="76" r="12" fill="#7c3aed" />
            <circle cx="222" cy="68" r="22" fill="#14b8a6" opacity="0.25" />
            <circle cx="222" cy="68" r="11" fill="#0d9488" />
          </>
        );
      case 'ch-07': // Anger Management: noticing heated wave & choosing calm pause
        return (
          <>
            <path d="M40 82 L64 46 L86 92 L110 40 L132 76" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="148" y="42" width="32" height="52" rx="10" fill="var(--bg-surface)" stroke="#4f46e5" strokeWidth="3" />
            <line x1="159" y1="56" x2="159" y2="80" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" />
            <line x1="169" y1="56" x2="169" y2="80" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" />
            <path d="M194 72 Q226 52 260 72" fill="none" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'ch-08': // Stress Management: heavy stones balanced by calm breathing circles
        return (
          <>
            <line x1="70" y1="92" x2="230" y2="92" stroke="var(--border-strong)" strokeWidth="4" strokeLinecap="round" />
            <polygon points="150,92 138,112 162,112" fill="#4f46e5" />
            <circle cx="96" cy="70" r="18" fill="#7c3aed" opacity="0.85" />
            <circle cx="204" cy="68" r="22" fill="var(--bg-badge-teal)" stroke="#0d9488" strokeWidth="3" />
            <circle cx="204" cy="68" r="10" fill="#14b8a6" />
          </>
        );
      case 'ch-09': // Emotional Intelligence: heart & mind connected harmoniously
        return (
          <>
            <circle cx="110" cy="68" r="32" fill="#4f46e5" opacity="0.85" />
            <circle cx="190" cy="68" r="32" fill="#0d9488" opacity="0.85" />
            <path d="M142 68 H158" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            <circle cx="150" cy="68" r="12" fill="#7c3aed" stroke="#ffffff" strokeWidth="2.5" />
          </>
        );
      case 'ch-10': // Focus and Concentration: student desk / open book & spotlight beam
        return (
          <>
            <polygon points="150,18 94,104 206,104" fill="var(--bg-badge-indigo)" />
            <rect x="96" y="78" width="108" height="32" rx="6" fill="var(--bg-surface)" stroke="#4f46e5" strokeWidth="3" />
            <line x1="150" y1="78" x2="150" y2="110" stroke="#4f46e5" strokeWidth="2.5" />
            <circle cx="150" cy="36" r="12" fill="#14b8a6" />
          </>
        );
      case 'ch-11': // Self Confidence: upright figure / glowing pillar & star
        return (
          <>
            <rect x="132" y="48" width="36" height="64" rx="10" fill="#4f46e5" />
            <circle cx="150" cy="30" r="12" fill="#14b8a6" />
            <circle cx="90" cy="68" r="18" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="4 4" />
            <circle cx="210" cy="68" r="18" fill="none" stroke="#0d9488" strokeWidth="2.5" strokeDasharray="4 4" />
          </>
        );
      case 'ch-12': // Mindfulness: concentric present-moment ripples
        return (
          <>
            <circle cx="150" cy="68" r="48" fill="none" stroke="#4f46e5" strokeOpacity="0.3" strokeWidth="3" />
            <circle cx="150" cy="68" r="34" fill="none" stroke="#7c3aed" strokeOpacity="0.6" strokeWidth="3" />
            <circle cx="150" cy="68" r="20" fill="#0d9488" />
            <circle cx="150" cy="68" r="7" fill="#ffffff" />
          </>
        );
      case 'ch-13': // Meditation and Relaxation: soft wave & crescent calm
        return (
          <>
            <path d="M36 88 Q90 48 150 82 T264 68" fill="none" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" />
            <path d="M36 102 Q96 72 156 96 T264 88" fill="none" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
            <circle cx="150" cy="44" r="18" fill="#7c3aed" opacity="0.85" />
          </>
        );
      case 'ch-14': // Positive and Realistic Thinking: balanced two-sided lens
        return (
          <>
            <rect x="64" y="40" width="80" height="56" rx="14" fill="#4f46e5" opacity="0.88" />
            <rect x="156" y="40" width="80" height="56" rx="14" fill="#0d9488" opacity="0.88" />
            <line x1="88" y1="68" x2="120" y2="68" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            <line x1="180" y1="68" x2="212" y2="68" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            <line x1="196" y1="52" x2="196" y2="84" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'ch-15': // Growth Mindset: learner gradually climbing stepping stones + sprouting leaf
        return (
          <>
            <rect x="52" y="88" width="42" height="22" rx="6" fill="#0d9488" />
            <rect x="106" y="68" width="42" height="42" rx="6" fill="#4f46e5" />
            <rect x="160" y="46" width="42" height="64" rx="6" fill="#7c3aed" />
            <path d="M226 104 V52" stroke="#14b8a6" strokeWidth="4" strokeLinecap="round" />
            <path d="M226 70 C244 68 250 56 246 42 C232 46 226 56 226 70 Z" fill="#14b8a6" />
          </>
        );
      case 'ch-16': // Decision Making: fork in path with compass indicator
        return (
          <>
            <path d="M64 96 H134 L196 42" fill="none" stroke="#0d9488" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M134 96 L196 106" fill="none" stroke="var(--border-strong)" strokeWidth="4" strokeDasharray="5 5" strokeLinecap="round" />
            <circle cx="134" cy="96" r="10" fill="#4f46e5" />
            <circle cx="212" cy="40" r="14" fill="#14b8a6" />
          </>
        );
      case 'ch-17': // Mental Resilience: flexible tree/reed bending in breeze without breaking
        return (
          <>
            <path d="M96 112 Q112 66 156 38" fill="none" stroke="#0d9488" strokeWidth="6" strokeLinecap="round" />
            <path d="M156 38 C176 34 188 46 184 60 C168 60 158 50 156 38 Z" fill="#14b8a6" />
            <path d="M134 62 C116 54 108 40 118 28 C132 34 138 48 134 62 Z" fill="#7c3aed" />
            <path d="M46 54 H88 M52 72 H82" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'ch-18': // Neuroplasticity: conceptual neural connections lighting up
        return (
          <>
            <line x1="74" y1="48" x2="150" y2="68" stroke="#6366f1" strokeWidth="3.5" />
            <line x1="74" y1="92" x2="150" y2="68" stroke="#7c3aed" strokeWidth="3.5" />
            <line x1="150" y1="68" x2="226" y2="44" stroke="#0d9488" strokeWidth="4" />
            <line x1="150" y1="68" x2="226" y2="92" stroke="#14b8a6" strokeWidth="3" strokeDasharray="4 4" />
            <circle cx="74" cy="48" r="10" fill="#4f46e5" />
            <circle cx="74" cy="92" r="10" fill="#7c3aed" />
            <circle cx="150" cy="68" r="15" fill="var(--bg-surface)" stroke="#4f46e5" strokeWidth="4" />
            <circle cx="226" cy="44" r="11" fill="#0d9488" />
            <circle cx="226" cy="92" r="9" fill="#2dd4bf" />
          </>
        );
      case 'ch-19': // Self Awareness: calm mirror reflection & inner compass
        return (
          <>
            <ellipse cx="150" cy="68" rx="44" ry="50" fill="var(--bg-badge-indigo)" stroke="#4f46e5" strokeWidth="3.5" />
            <circle cx="150" cy="54" r="14" fill="#7c3aed" />
            <path d="M126 92 C126 76, 174 76, 174 92" fill="#0d9488" />
          </>
        );
      case 'ch-20': // Building a Healthy Mindset: 360 harmonious garden of habits
      default:
        return (
          <>
            <circle cx="150" cy="68" r="46" fill="none" stroke="url(#ch20Grad)" strokeWidth="5" />
            <defs>
              <linearGradient id="ch20Grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4f46e5" />
                <stop offset="50%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#14b8a6" />
              </linearGradient>
            </defs>
            <path d="M150 96 V50" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" />
            <path d="M150 74 C132 70 126 56 130 44 C144 48 150 58 150 74 Z" fill="#14b8a6" />
            <path d="M150 66 C168 62 174 48 170 36 C156 40 150 50 150 66 Z" fill="#7c3aed" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 300 136"
      role="img"
      aria-label={altText}
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: '100%',
        height: '132px',
        borderRadius: '14px',
        background: 'var(--gradient-soft)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {renderScene()}
    </svg>
  );
}

export function StoryIllustration({ variant = 1, altText }) {
  return (
    <svg
      viewBox="0 0 180 110"
      role="img"
      aria-label={altText}
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: '100%',
        maxWidth: '180px',
        height: 'auto',
        borderRadius: '12px',
        background: 'var(--bg-surface-alt)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {variant === 1 ? (
        <>
          <circle cx="54" cy="46" r="16" fill="#4f46e5" />
          <path d="M32 90 C32 70, 76 70, 76 90" fill="#6366f1" />
          <rect x="94" y="28" width="62" height="36" rx="10" fill="#0d9488" />
          <line x1="106" y1="42" x2="144" y2="42" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <line x1="106" y1="52" x2="132" y2="52" stroke="#ccfbf1" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="126" cy="46" r="16" fill="#7c3aed" />
          <path d="M104 90 C104 70, 148 70, 148 90" fill="#a78bfa" />
          <path d="M28 76 Q58 40 88 64" fill="none" stroke="#14b8a6" strokeWidth="4" strokeLinecap="round" />
          <circle cx="88" cy="64" r="7" fill="#0d9488" />
        </>
      )}
    </svg>
  );
}

export function ExerciseIllustration({ altText }) {
  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={altText}
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: '100%',
        maxWidth: '220px',
        height: 'auto',
        borderRadius: '12px',
        background: 'var(--gradient-soft)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <rect x="34" y="22" width="152" height="68" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
      <circle cx="62" cy="44" r="8" fill="#0d9488" />
      <path d="M58 44 L61 47 L67 41" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <line x1="80" y1="44" x2="162" y2="44" stroke="var(--accent-indigo)" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="62" cy="68" r="8" fill="#7c3aed" />
      <line x1="80" y1="68" x2="146" y2="68" stroke="var(--accent-teal)" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
