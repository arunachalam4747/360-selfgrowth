import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../common/SectionHeader';
import JourneyIllustration from '../illustrations/JourneyIllustration';
import './JourneySection.css';

export default function JourneySection() {
  const { t } = useLanguage();

  return (
    <section id="journey" className="section section-alt" aria-labelledby="journey-heading">
      <div className="container">
        <SectionHeader
          headingId="journey-heading"
          badge={t.journey.badge}
          title={t.journey.title}
          subtitle={t.journey.subtitle}
          badgeVariant="teal"
        />

        <div className="journey-grid">
          <div className="journey-visual">
            <JourneyIllustration />
          </div>

          <div className="journey-steps">
            {t.journey.steps.map((item) => (
              <article key={item.step} className="journey-step-card">
                <span className="journey-step-badge">{item.step}</span>
                <div className="journey-step-body">
                  <h3 className="journey-step-title">{item.title}</h3>
                  <p className="journey-step-desc">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
