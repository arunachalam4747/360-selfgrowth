import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../common/SectionHeader';
import './AboutSection.css';

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-card">
          <SectionHeader
            headingId="about-heading"
            badge={t.about.badge}
            title={t.about.title}
            badgeVariant="teal"
            align="left"
          />

          <div className="about-grid">
            <div className="about-copy">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>

            <ul className="about-highlights">
              {t.about.highlights.map((item) => (
                <li key={item} className="about-highlight-item">
                  <CheckCircle2 size={20} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
