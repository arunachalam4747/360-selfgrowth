import { useLanguage } from '../../../context/LanguageContext';

export function DisciplineHeroIllustration() {
  const { language } = useLanguage();
  const label =
    language === 'te'
      ? 'క్రమశిక్షణ, రోజువారీ అలవాట్లు మరియు స్థిరమైన ఎదుగుదలను చూపే చిత్రం'
      : 'Original illustration symbolizing discipline, steady habits, and balanced daily growth';

  return (
    <svg
      viewBox="0 0 380 260"
      role="img"
      aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', maxWidth: '340px' }}
    >
      <defs>
        <linearGradient id="dhHeroGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0d9488" />
          <stop offset="50%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect x="16" y="16" width="348" height="228" rx="26" fill="var(--bg-badge-indigo)" />
      {/* Ascending habit stepping blocks */}
      <rect x="46" y="176" width="54" height="36" rx="10" fill="#0d9488" />
      <rect x="112" y="142" width="54" height="70" rx="10" fill="#4f46e5" />
      <rect x="178" y="106" width="54" height="106" rx="10" fill="#7c3aed" />
      {/* Growing plant beside blocks */}
      <path d="M276 212 V112" stroke="url(#dhHeroGrad)" strokeWidth="5" strokeLinecap="round" />
      <path d="M276 164 C254 160 246 146 250 132 C266 135 274 148 276 164 Z" fill="#14b8a6" />
      <path d="M276 142 C298 138 306 124 302 110 C286 113 278 126 276 142 Z" fill="#7c3aed" />
      <circle cx="276" cy="96" r="12" fill="#4f46e5" />
      {/* Steady daily rhythm dots */}
      <circle cx="73" cy="154" r="7" fill="#14b8a6" />
      <circle cx="139" cy="120" r="7" fill="#818cf8" />
      <circle cx="205" cy="84" r="9" fill="#a78bfa" />
    </svg>
  );
}

// 25 unique original SVG scenes for Chapters dh-01 through dh-25
export function DisciplineChapterIllustration({ chapterId, altText }) {
  const renderScene = () => {
    switch (chapterId) {
      case 'dh-01': // Self Discipline: choosing meaningful task
        return (
          <>
            <rect x="52" y="34" width="84" height="68" rx="12" fill="var(--bg-surface)" stroke="#cbd5e1" strokeWidth="2.5" />
            <rect x="164" y="28" width="88" height="78" rx="14" fill="#4f46e5" />
            <circle cx="208" cy="60" r="16" fill="#14b8a6" />
            <path d="M201 60 L206 65 L216 54" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
      case 'dh-02': // Power of Habits: compounding chain rings
        return (
          <>
            <circle cx="84" cy="68" r="24" fill="none" stroke="#0d9488" strokeWidth="6" />
            <circle cx="128" cy="68" r="24" fill="none" stroke="#4f46e5" strokeWidth="6" />
            <circle cx="172" cy="68" r="24" fill="none" stroke="#7c3aed" strokeWidth="6" />
            <circle cx="216" cy="68" r="24" fill="none" stroke="#14b8a6" strokeWidth="6" />
          </>
        );
      case 'dh-03': // Science of Habit Formation: cue -> routine -> outcome loop
        return (
          <>
            <circle cx="150" cy="68" r="44" fill="none" stroke="#6366f1" strokeWidth="4" strokeDasharray="8 6" />
            <circle cx="150" cy="24" r="14" fill="#0d9488" />
            <circle cx="192" cy="88" r="14" fill="#4f46e5" />
            <circle cx="108" cy="88" r="14" fill="#7c3aed" />
          </>
        );
      case 'dh-04': // Consistency: plant growing gradually with regular drops
        return (
          <>
            <rect x="116" y="96" width="68" height="22" rx="8" fill="#4f46e5" />
            <path d="M150 96 V44" stroke="#0d9488" strokeWidth="5" strokeLinecap="round" />
            <path d="M150 74 C128 72 122 58 126 44 C140 48 148 58 150 74 Z" fill="#14b8a6" />
            <path d="M150 62 C172 60 178 46 174 32 C160 36 152 46 150 62 Z" fill="#7c3aed" />
            <circle cx="96" cy="36" r="6" fill="#38bdf8" />
            <circle cx="204" cy="36" r="6" fill="#38bdf8" />
          </>
        );
      case 'dh-05': // Time Management: balanced calendar grid
        return (
          <>
            <rect x="76" y="24" width="148" height="90" rx="12" fill="var(--bg-surface)" stroke="#4f46e5" strokeWidth="3" />
            <rect x="76" y="24" width="148" height="24" rx="8" fill="#4f46e5" />
            <rect x="92" y="58" width="32" height="20" rx="5" fill="#0d9488" />
            <rect x="134" y="58" width="32" height="20" rx="5" fill="#7c3aed" />
            <rect x="176" y="58" width="32" height="20" rx="5" fill="#818cf8" />
            <rect x="92" y="84" width="74" height="18" rx="5" fill="var(--bg-badge-teal)" />
          </>
        );
      case 'dh-06': // Managing Procrastination: big block divided into small steps
        return (
          <>
            <rect x="44" y="34" width="68" height="68" rx="12" fill="#7c3aed" opacity="0.85" />
            <polygon points="128,60 144,68 128,76" fill="#4f46e5" />
            <rect x="160" y="34" width="30" height="28" rx="6" fill="#0d9488" />
            <rect x="198" y="34" width="30" height="28" rx="6" fill="#14b8a6" />
            <rect x="160" y="70" width="30" height="28" rx="6" fill="#4f46e5" />
            <rect x="198" y="70" width="30" height="28" rx="6" fill="#6366f1" />
          </>
        );
      case 'dh-07': // Morning Routine: calm sunrise & checklist
        return (
          <>
            <path d="M54 92 H246" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" />
            <path d="M104 92 A46 46 0 0 1 196 92" fill="#f59e0b" opacity="0.88" />
            <line x1="150" y1="22" x2="150" y2="36" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
            <line x1="98" y1="44" x2="110" y2="54" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
            <line x1="202" y1="44" x2="190" y2="54" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'dh-08': // Evening Routine: crescent moon & calm book
        return (
          <>
            <circle cx="116" cy="64" r="32" fill="#4f46e5" />
            <circle cx="132" cy="56" r="26" fill="var(--bg-surface)" />
            <rect x="166" y="54" width="70" height="48" rx="8" fill="#7c3aed" />
            <line x1="180" y1="70" x2="222" y2="70" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <line x1="180" y1="84" x2="210" y2="84" stroke="#e0e7ff" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'dh-09': // Daily Routine Planning: timeline blocks
        return (
          <>
            <line x1="56" y1="68" x2="244" y2="68" stroke="var(--border-strong)" strokeWidth="4" />
            <rect x="58" y="40" width="46" height="24" rx="8" fill="#0d9488" />
            <rect x="122" y="72" width="54" height="24" rx="8" fill="#4f46e5" />
            <rect x="192" y="40" width="50" height="24" rx="8" fill="#7c3aed" />
            <circle cx="81" cy="68" r="6" fill="#0d9488" />
            <circle cx="149" cy="68" r="6" fill="#4f46e5" />
            <circle cx="217" cy="68" r="6" fill="#7c3aed" />
          </>
        );
      case 'dh-10': // Focus and Concentration: target rings
        return (
          <>
            <circle cx="150" cy="68" r="46" fill="none" stroke="#6366f1" strokeWidth="4" />
            <circle cx="150" cy="68" r="30" fill="none" stroke="#7c3aed" strokeWidth="4" />
            <circle cx="150" cy="68" r="14" fill="#0d9488" />
          </>
        );
      case 'dh-11': // Deep Work: clean distraction-free desk lamp
        return (
          <>
            <rect x="64" y="88" width="172" height="16" rx="6" fill="#4f46e5" />
            <rect x="92" y="56" width="84" height="32" rx="6" fill="var(--bg-surface)" stroke="#0d9488" strokeWidth="3" />
            <path d="M214 88 V40 L186 30" fill="none" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" />
            <circle cx="182" cy="36" r="10" fill="#14b8a6" />
          </>
        );
      case 'dh-12': // Digital Distraction Management: muted notification bells
        return (
          <>
            <rect x="114" y="22" width="72" height="94" rx="14" fill="var(--bg-surface)" stroke="#4f46e5" strokeWidth="3.5" />
            <circle cx="150" cy="66" r="20" fill="var(--bg-badge-teal)" />
            <path d="M138 66 H162" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" />
            <circle cx="206" cy="40" r="14" fill="#7c3aed" opacity="0.3" />
          </>
        );
      case 'dh-13': // Mobile Phone Management: phone parked beside open book
        return (
          <>
            <rect x="64" y="34" width="44" height="72" rx="10" fill="#475569" />
            <rect x="70" y="42" width="32" height="48" rx="4" fill="#0f172a" />
            <rect x="132" y="36" width="108" height="68" rx="10" fill="#0d9488" />
            <line x1="186" y1="36" x2="186" y2="104" stroke="#ffffff" strokeWidth="3" />
          </>
        );
      case 'dh-14': // Building Healthy Habits: stack of building blocks
        return (
          <>
            <rect x="92" y="86" width="116" height="22" rx="7" fill="#0d9488" />
            <rect x="108" y="58" width="84" height="22" rx="7" fill="#4f46e5" />
            <rect x="124" y="30" width="52" height="22" rx="7" fill="#7c3aed" />
          </>
        );
      case 'dh-15': // Changing Unhelpful Habits: swap arrows
        return (
          <>
            <rect x="52" y="44" width="66" height="48" rx="12" fill="#475569" opacity="0.65" />
            <rect x="182" y="44" width="66" height="48" rx="12" fill="#0d9488" />
            <path d="M126 56 H172" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" />
            <polygon points="174,56 164,48 164,64" fill="#4f46e5" />
            <circle cx="215" cy="68" r="10" fill="#ffffff" />
          </>
        );
      case 'dh-16': // Goal Setting: flag on clear summit
        return (
          <>
            <polygon points="64,108 148,36 236,108" fill="var(--bg-badge-indigo)" stroke="#4f46e5" strokeWidth="3" />
            <line x1="148" y1="36" x2="148" y2="18" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" />
            <polygon points="148,18 186,28 148,38" fill="#0d9488" />
          </>
        );
      case 'dh-17': // Prioritization: 4-quadrant matrix visual
        return (
          <>
            <rect x="94" y="24" width="52" height="40" rx="8" fill="#4f46e5" />
            <rect x="154" y="24" width="52" height="40" rx="8" fill="#0d9488" />
            <rect x="94" y="72" width="52" height="40" rx="8" fill="#7c3aed" opacity="0.55" />
            <rect x="154" y="72" width="52" height="40" rx="8" fill="var(--border-strong)" />
          </>
        );
      case 'dh-18': // Motivation vs Discipline: spark vs steady railway track
        return (
          <>
            <path d="M48 44 L84 26 L76 54 L108 42" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
            <line x1="138" y1="54" x2="252" y2="54" stroke="#4f46e5" strokeWidth="5" strokeLinecap="round" />
            <line x1="138" y1="84" x2="252" y2="84" stroke="#0d9488" strokeWidth="5" strokeLinecap="round" />
            <line x1="160" y1="48" x2="160" y2="90" stroke="#7c3aed" strokeWidth="4" />
            <line x1="196" y1="48" x2="196" y2="90" stroke="#7c3aed" strokeWidth="4" />
            <line x1="232" y1="48" x2="232" y2="90" stroke="#7c3aed" strokeWidth="4" />
          </>
        );
      case 'dh-19': // Self Accountability: clipboard checklist
        return (
          <>
            <rect x="102" y="22" width="96" height="94" rx="12" fill="var(--bg-surface)" stroke="#4f46e5" strokeWidth="3" />
            <rect x="130" y="14" width="40" height="16" rx="6" fill="#7c3aed" />
            <path d="M122 52 L128 58 L138 46" fill="none" stroke="#0d9488" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="148" y1="52" x2="180" y2="52" stroke="#6366f1" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M122 80 L128 86 L138 74" fill="none" stroke="#0d9488" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="148" y1="80" x2="180" y2="80" stroke="#6366f1" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
      case 'dh-20': // Patience & Perseverance: hourglass / steady pebbles
        return (
          <>
            <ellipse cx="150" cy="96" rx="52" ry="14" fill="#4f46e5" />
            <ellipse cx="150" cy="74" rx="38" ry="12" fill="#7c3aed" />
            <ellipse cx="150" cy="54" rx="26" ry="10" fill="#0d9488" />
            <circle cx="150" cy="34" r="10" fill="#14b8a6" />
          </>
        );
      case 'dh-21': // Managing Impulses: pause sign & calm path
        return (
          <>
            <circle cx="116" cy="68" r="32" fill="#4f46e5" />
            <rect x="104" y="52" width="8" height="32" rx="3" fill="#ffffff" />
            <rect x="120" y="52" width="8" height="32" rx="3" fill="#ffffff" />
            <path d="M164 68 H242" stroke="#0d9488" strokeWidth="5" strokeLinecap="round" />
            <circle cx="242" cy="68" r="10" fill="#14b8a6" />
          </>
        );
      case 'dh-22': // Productive Learning: open book + lightbulb
        return (
          <>
            <rect x="68" y="66" width="100" height="44" rx="8" fill="var(--bg-surface)" stroke="#4f46e5" strokeWidth="3" />
            <line x1="118" y1="66" x2="118" y2="110" stroke="#4f46e5" strokeWidth="3" />
            <circle cx="212" cy="54" r="22" fill="#14b8a6" />
            <rect x="204" y="76" width="16" height="14" rx="4" fill="#7c3aed" />
          </>
        );
      case 'dh-23': // Rest and Recovery: balanced scale between book & pillow/leaf
        return (
          <>
            <line x1="74" y1="68" x2="226" y2="68" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" />
            <polygon points="150,68 138,98 162,98" fill="#7c3aed" />
            <rect x="66" y="42" width="42" height="22" rx="6" fill="#4f46e5" />
            <circle cx="212" cy="48" r="18" fill="#0d9488" />
          </>
        );
      case 'dh-24': // Learning from Setbacks: curve dipping & rising higher
        return (
          <>
            <path d="M46 54 Q104 114 156 76 T252 32" fill="none" stroke="#0d9488" strokeWidth="5" strokeLinecap="round" />
            <circle cx="110" cy="88" r="9" fill="#7c3aed" />
            <circle cx="252" cy="32" r="10" fill="#4f46e5" />
          </>
        );
      case 'dh-25': // Sustainable Lifestyle: 360 harmonious cycle
      default:
        return (
          <>
            <circle cx="150" cy="68" r="44" fill="none" stroke="#0d9488" strokeWidth="6" strokeDasharray="110 40" />
            <circle cx="150" cy="68" r="26" fill="none" stroke="#4f46e5" strokeWidth="5" />
            <circle cx="150" cy="68" r="10" fill="#7c3aed" />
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
