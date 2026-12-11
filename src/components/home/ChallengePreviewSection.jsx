import { CalendarRange } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../common/SectionHeader';
import ChallengeIllustration from '../illustrations/ChallengeIllustration';
import './ChallengePreviewSection.css';

export default function ChallengePreviewSection() {
  const { t } = useLanguage();

  return (
    <section
      id="challenge"
      className="section section-alt"
      aria-labelledby="challenge-heading"
    >
      <div className="container">
        <SectionHeader
          headingId="challenge-heading"
          badge={t.challengePreview.badge}
          title={t.challengePreview.title}
          subtitle={t.challengePreview.subtitle}
          badgeVariant="purple"
        />

        <div className="challenge-layout">
          <div className="challenge-phases">
            {t.challengePreview.phases.map((phase, idx) => (
              <article key={phase.range} className="challenge-phase-card">
                <div className="challenge-phase-header">
                  <span className={`challenge-range challenge-range--${idx + 1}`}>
                    {phase.range}
                  </span>
                  <span className="status-pill status-pill--teal">
                    <CalendarRange size={13} aria-hidden="true" />
                    <span>{t.challengePreview.statusBadge}</span>
                  </span>
                </div>
                <h3 className="challenge-phase-title">{phase.title}</h3>
                <p className="challenge-phase-desc">{phase.desc}</p>
              </article>
            ))}
          </div>

          <div className="challenge-visual">
            <ChallengeIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
