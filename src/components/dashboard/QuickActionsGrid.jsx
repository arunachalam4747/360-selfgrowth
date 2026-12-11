import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  BookOpenText,
  Flag,
  Quote,
  Timer,
  TrendingUp,
  Wind,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './QuickActionsGrid.css';

export default function QuickActionsGrid() {
  const { t } = useLanguage();

  const actions = [
    {
      key: 'continueLearning',
      to: '/dashboard/modules/mindMastery',
      icon: BookOpen,
      accent: 'indigo',
    },
    {
      key: 'startFocus',
      to: '/dashboard/focus',
      icon: Timer,
      accent: 'teal',
    },
    {
      key: 'writeJournal',
      to: '/dashboard/journal',
      icon: BookOpenText,
      accent: 'purple',
    },
    {
      key: 'viewGoals',
      to: '/dashboard/goals',
      icon: Flag,
      accent: 'indigo',
    },
    {
      key: 'exploreAffirmations',
      to: '/dashboard/affirmations',
      icon: Quote,
      accent: 'purple',
    },
    {
      key: 'viewJourney',
      to: '/dashboard/journey',
      icon: TrendingUp,
      accent: 'teal',
    },
    {
      key: 'relaxationCenter',
      to: '/dashboard/relaxation',
      icon: Wind,
      accent: 'purple',
    },
  ];

  return (
    <section aria-labelledby="quick-actions-heading">
      <div className="d2-section-head">
        <div>
          <h2 id="quick-actions-heading" className="d2-section-title">
            {t.d2.quickActions.title}
          </h2>
          <p className="d2-section-subtitle">{t.d2.quickActions.subtitle}</p>
        </div>
      </div>

      <div className="d2-quick-grid">
        {actions.map((item) => {
          const Icon = item.icon;
          const copy = t.d2.quickActions.items[item.key];
          return (
            <Link key={item.key} to={item.to} className="d2-quick-card">
              <span className={`module-icon module-icon--${item.accent}`} aria-hidden="true">
                <Icon size={20} />
              </span>
              <div className="d2-quick-copy">
                <h3>{copy.title}</h3>
                <p>{copy.desc}</p>
              </div>
              <ArrowRight size={17} className="d2-quick-arrow" aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
