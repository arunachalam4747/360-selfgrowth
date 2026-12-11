import { Accessibility, BookOpenCheck, HeartHandshake, Languages } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../common/SectionHeader';
import './FeaturesSection.css';

const FEATURE_META = [
  { key: 'bilingual', icon: Languages, accent: 'indigo' },
  { key: 'practical', icon: BookOpenCheck, accent: 'teal' },
  { key: 'respectful', icon: HeartHandshake, accent: 'purple' },
  { key: 'accessible', icon: Accessibility, accent: 'indigo' },
];

export default function FeaturesSection() {
  const { t } = useLanguage();

  return (
    <section className="section section-alt" aria-labelledby="features-heading">
      <div className="container">
        <SectionHeader
          headingId="features-heading"
          badge={t.features.badge}
          title={t.features.title}
          subtitle={t.features.subtitle}
          badgeVariant="teal"
        />

        <div className="features-grid">
          {FEATURE_META.map((item) => {
            const Icon = item.icon;
            const copy = t.features.items[item.key];

            return (
              <article key={item.key} className="feature-card">
                <div className={`feature-icon feature-icon--${item.accent}`} aria-hidden="true">
                  <Icon size={22} />
                </div>
                <h3 className="feature-title">{copy.title}</h3>
                <p className="feature-desc">{copy.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
