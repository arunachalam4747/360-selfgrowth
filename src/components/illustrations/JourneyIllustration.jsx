import { useLanguage } from '../../context/LanguageContext';

export default function JourneyIllustration() {
  const { t } = useLanguage();

  return (
    <svg
      viewBox="0 0 460 320"
      role="img"
      aria-label={t.a11y.journeyIllustration}
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', maxWidth: '460px', marginInline: 'auto' }}
    >
      <defs>
        <linearGradient id="journeyPathGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0d9488" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id="journeyFill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0d9488" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Background card frame */}
      <rect
        x="16"
        y="16"
        width="428"
        height="288"
        rx="24"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1.5"
      />

      {/* Soft area beneath ascending curve */}
      <path
        d="M52 252 C125 252, 145 190, 225 178 C300 166, 330 92, 404 78 L404 268 L52 268 Z"
        fill="url(#journeyFill)"
      />

      {/* Ascending growth path */}
      <path
        d="M52 252 C125 252, 145 190, 225 178 C300 166, 330 92, 404 78"
        fill="none"
        stroke="url(#journeyPathGrad)"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Stage 1 Node */}
      <circle cx="84" cy="244" r="18" fill="var(--bg-surface)" stroke="#0d9488" strokeWidth="4" />
      <text
        x="84"
        y="249"
        textAnchor="middle"
        fill="#0d9488"
        fontSize="12"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        01
      </text>

      {/* Stage 2 Node */}
      <circle cx="225" cy="178" r="20" fill="var(--bg-surface)" stroke="#6366f1" strokeWidth="4" />
      <text
        x="225"
        y="183"
        textAnchor="middle"
        fill="#6366f1"
        fontSize="12"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        02
      </text>

      {/* Stage 3 Node */}
      <circle cx="384" cy="84" r="22" fill="url(#journeyPathGrad)" />
      <text
        x="384"
        y="89"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="13"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        03
      </text>

      {/* Subtle guiding grid lines */}
      <line x1="52" y1="268" x2="408" y2="268" stroke="var(--border-subtle)" strokeWidth="1.5" />
    </svg>
  );
}
