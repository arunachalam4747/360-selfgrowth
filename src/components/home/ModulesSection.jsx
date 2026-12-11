import { useState } from 'react';
import { ChevronDown, ChevronUp, Clock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { MODULES_DATA } from '../../data/modulesData';
import SectionHeader from '../common/SectionHeader';
import './ModulesSection.css';

export default function ModulesSection() {
  const { t } = useLanguage();
  const [expandedId, setExpandedId] = useState('mindMastery');

  const toggleModule = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="modules" className="section" aria-labelledby="modules-heading">
      <div className="container">
        <SectionHeader
          headingId="modules-heading"
          badge={t.modules.badge}
          title={t.modules.title}
          subtitle={t.modules.subtitle}
          badgeVariant="indigo"
        />

        <div className="modules-grid">
          {MODULES_DATA.map((mod) => {
            const Icon = mod.icon;
            const copy = t.modules.items[mod.id];
            const isExpanded = expandedId === mod.id;
            const panelId = `module-topics-${mod.id}`;

            return (
              <article
                key={mod.id}
                className={`module-card module-card--${mod.accent}`}
              >
                <div className="module-card-top">
                  <div className={`module-icon module-icon--${mod.accent}`} aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <span className="status-pill">
                    <Clock size={13} aria-hidden="true" />
                    <span>{t.modules.comingSoonLabel}</span>
                  </span>
                </div>

                <div className="module-meta-row">
                  <span className="module-number">{mod.number}</span>
                </div>

                <h3 className="module-title">{copy.title}</h3>
                <p className="module-desc">{copy.shortDesc}</p>

                <div className="module-footer">
                  <button
                    type="button"
                    className="module-toggle-btn"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleModule(mod.id)}
                  >
                    <span>
                      {isExpanded ? t.modules.collapseBtn : t.modules.expandBtn}
                    </span>
                    {isExpanded ? (
                      <ChevronUp size={16} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={16} aria-hidden="true" />
                    )}
                  </button>
                </div>

                {isExpanded && (
                  <div id={panelId} className="module-topics-panel">
                    <p className="module-topics-label">{t.modules.topicsLabel}</p>
                    <ul className="module-topics-list">
                      {copy.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
