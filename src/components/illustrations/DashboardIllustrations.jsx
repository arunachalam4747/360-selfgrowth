import { useLanguage } from '../../context/LanguageContext';

export function WelcomeIllustration() {
  const { t } = useLanguage();

  return (
    <svg
      viewBox="0 0 320 220"
      role="img"
      aria-label={t.d2.a11y.welcomeIllustration}
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', maxWidth: '280px' }}
    >
      <defs>
        <linearGradient id="welGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
        <linearGradient id="welSoft" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.24" />
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="296" height="196" rx="22" fill="url(#welSoft)" />
      {/* Horizon sun */}
      <circle cx="160" cy="116" r="46" fill="url(#welGrad)" opacity="0.9" />
      <circle cx="160" cy="116" r="64" fill="none" stroke="var(--accent-indigo)" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="5 6" />
      {/* Ascending hills */}
      <path d="M24 184 Q96 122 168 158 T296 130 L296 196 L24 196 Z" fill="var(--bg-surface)" opacity="0.92" />
      <path d="M24 184 Q102 140 176 164 T296 144" fill="none" stroke="url(#welGrad)" strokeWidth="4" strokeLinecap="round" />
      {/* Sprout emblem */}
      <path d="M160 154 V110" stroke="#0d9488" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M160 132 C145 130 138 120 140 108 C151 109 159 119 160 132 Z" fill="#14b8a6" />
      <path d="M160 124 C175 122 182 112 180 100 C169 101 161 111 160 124 Z" fill="#7c3aed" />
      {/* Guiding stars */}
      <circle cx="76" cy="54" r="5" fill="#818cf8" />
      <circle cx="246" cy="58" r="6" fill="#2dd4bf" />
      <circle cx="268" cy="84" r="3.5" fill="#a78bfa" />
    </svg>
  );
}

export function EmptyStateIllustration() {
  const { t } = useLanguage();

  return (
    <svg
      viewBox="0 0 220 150"
      role="img"
      aria-label={t.d2.a11y.emptyIllustration}
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '180px', height: 'auto', marginInline: 'auto' }}
    >
      <circle cx="110" cy="75" r="58" fill="var(--bg-badge-indigo)" />
      <rect x="66" y="42" width="88" height="68" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="82" y1="64" x2="138" y2="64" stroke="var(--accent-indigo)" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.6" />
      <line x1="82" y1="80" x2="126" y2="80" stroke="var(--accent-teal)" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.6" />
      <circle cx="152" cy="44" r="14" fill="var(--bg-badge-teal)" stroke="var(--accent-teal)" strokeWidth="2" />
      <path d="M152 50 V38 M146 44 H158" stroke="var(--accent-teal)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function ModuleIllustration({ moduleId, title }) {
  const { t } = useLanguage();
  const label = `${t.d2.a11y.moduleIllustrationPrefix} ${title}`;

  const renderArtwork = () => {
    switch (moduleId) {
      case 'mindMastery':
        return (
          <>
            <circle cx="140" cy="60" r="44" fill="var(--bg-badge-indigo)" />
            <circle cx="140" cy="60" r="28" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="4 4" />
            <path d="M140 82 C122 80 112 64 118 46 C130 52 138 64 140 82 Z" fill="#4f46e5" />
            <path d="M140 82 C158 80 168 64 162 46 C150 52 142 64 140 82 Z" fill="#7c3aed" />
            <path d="M140 78 C132 60 132 42 140 30 C148 42 148 60 140 78 Z" fill="#14b8a6" />
          </>
        );
      case 'disciplineHabits':
        return (
          <>
            <rect x="64" y="74" width="38" height="24" rx="6" fill="#0d9488" />
            <rect x="110" y="54" width="38" height="44" rx="6" fill="#4f46e5" />
            <rect x="156" y="34" width="38" height="64" rx="6" fill="#7c3aed" />
            <circle cx="206" cy="36" r="14" fill="var(--bg-surface)" stroke="#14b8a6" strokeWidth="3" />
            <path d="M200 36 L204 40 L213 31" fill="none" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
      case 'communicationSkills':
        return (
          <>
            <rect x="58" y="30" width="84" height="44" rx="14" fill="#4f46e5" />
            <path d="M74 74 L68 88 L88 74 Z" fill="#4f46e5" />
            <line x1="74" y1="47" x2="124" y2="47" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <line x1="74" y1="58" x2="110" y2="58" stroke="#c7d2fe" strokeWidth="3" strokeLinecap="round" />
            <rect x="136" y="48" width="86" height="44" rx="14" fill="#0d9488" />
            <path d="M202 92 L208 104 L188 92 Z" fill="#0d9488" />
            <circle cx="164" cy="70" r="4" fill="#ffffff" />
            <circle cx="179" cy="70" r="4" fill="#ffffff" />
            <circle cx="194" cy="70" r="4" fill="#ffffff" />
          </>
        );
      case 'personalityDevelopment':
        return (
          <>
            <circle cx="140" cy="60" r="44" fill="var(--bg-badge-purple)" />
            <polygon points="140,22 174,56 140,98 106,56" fill="#7c3aed" opacity="0.88" />
            <polygon points="140,22 174,56 140,56" fill="#a78bfa" />
            <polygon points="140,98 106,56 140,56" fill="#4f46e5" />
            <circle cx="196" cy="34" r="5" fill="#14b8a6" />
            <circle cx="84" cy="82" r="4" fill="#818cf8" />
          </>
        );
      case 'healthWellness':
        return (
          <>
            <circle cx="140" cy="60" r="44" fill="var(--bg-badge-teal)" />
            <path
              d="M72 62 H104 L116 38 L132 82 L146 48 L158 62 H208"
              fill="none"
              stroke="#0d9488"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="140" cy="24" r="7" fill="#7c3aed" />
          </>
        );
      case 'badHabitsRecovery':
        return (
          <>
            <path
              d="M140 20 L182 36 V64 C182 86 164 100 140 106 C116 100 98 86 98 64 V36 Z"
              fill="var(--bg-badge-purple)"
              stroke="#7c3aed"
              strokeWidth="3"
            />
            <path
              d="M156 58 A18 18 0 1 1 140 42"
              fill="none"
              stroke="#0d9488"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <polygon points="140,34 150,42 138,48" fill="#0d9488" />
          </>
        );
      case 'careerSkillDev':
      default:
        return (
          <>
            <path d="M58 92 L106 54 L146 72 L206 28" fill="none" stroke="#4f46e5" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <polygon points="208,26 194,28 202,38" fill="#14b8a6" />
            <circle cx="106" cy="54" r="7" fill="#7c3aed" />
            <circle cx="146" cy="72" r="7" fill="#0d9488" />
            <circle cx="206" cy="28" r="7" fill="#4f46e5" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 280 120"
      role="img"
      aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: '100%',
        height: '112px',
        borderRadius: '14px',
        background: 'var(--gradient-soft)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {renderArtwork()}
    </svg>
  );
}
