import { useLanguage } from '../../context/LanguageContext';

export default function ChallengeIllustration() {
  const { t } = useLanguage();

  return (
    <svg
      viewBox="0 0 360 320"
      role="img"
      aria-label={t.a11y.challengeIllustration}
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', maxWidth: '340px', marginInline: 'auto' }}
    >
      <defs>
        <linearGradient id="arc1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0d9488" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
        <linearGradient id="arc2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id="arc3" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>

      <circle cx="180" cy="160" r="126" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1.5" />

      {/* Three 120-degree phase arcs around circumference r=104 (circumference ~ 653) */}
      <circle
        cx="180"
        cy="160"
        r="102"
        fill="none"
        stroke="url(#arc1)"
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray="185 456"
        transform="rotate(-90 180 160)"
      />
      <circle
        cx="180"
        cy="160"
        r="102"
        fill="none"
        stroke="url(#arc2)"
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray="185 456"
        transform="rotate(30 180 160)"
      />
      <circle
        cx="180"
        cy="160"
        r="102"
        fill="none"
        stroke="url(#arc3)"
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray="185 456"
        transform="rotate(150 180 160)"
      />

      {/* Inner center text */}
      <circle cx="180" cy="160" r="72" fill="var(--bg-surface-alt)" />
      <text
        x="180"
        y="156"
        textAnchor="middle"
        fill="var(--text-primary)"
        fontSize="36"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        90
      </text>
      <text
        x="180"
        y="182"
        textAnchor="middle"
        fill="var(--accent-indigo)"
        fontSize="13"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        30 · 60 · 90
      </text>
    </svg>
  );
}
