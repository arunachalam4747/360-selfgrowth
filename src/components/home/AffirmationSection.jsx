import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../common/SectionHeader';
import './AffirmationSection.css';

export default function AffirmationSection() {
  const { t } = useLanguage();
  const items = t.affirmation.items;
  const [index, setIndex] = useState(0);

  const current = items[index] || items[0];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section className="section" aria-labelledby="affirmation-heading">
      <div className="container">
        <SectionHeader
          headingId="affirmation-heading"
          badge={t.affirmation.badge}
          title={t.affirmation.title}
          subtitle={t.affirmation.subtitle}
          badgeVariant="purple"
        />

        <div className="affirmation-card">
          <div className="affirmation-top-row">
            <span className="affirmation-quote-icon" aria-hidden="true">
              <Quote size={22} />
            </span>
            <span className="affirmation-counter">
              {t.affirmation.counterPrefix} {index + 1} / {items.length}
            </span>
          </div>

          <blockquote className="affirmation-quote">
            “{current.quote}”
          </blockquote>

          <div className="affirmation-reflection">
            <span className="affirmation-reflection-label">
              {t.affirmation.reflectionLabel}
            </span>
            <p className="affirmation-reflection-text">{current.reflection}</p>
          </div>

          <div className="affirmation-controls">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handlePrev}
              aria-label={t.a11y.prevAffirmation}
            >
              <ChevronLeft size={18} aria-hidden="true" />
              <span>{t.affirmation.prevBtn}</span>
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleNext}
              aria-label={t.a11y.nextAffirmation}
            >
              <span>{t.affirmation.nextBtn}</span>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
