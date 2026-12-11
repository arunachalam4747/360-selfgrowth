import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Timer } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useGrowth } from '../../context/GrowthContext';
import { WelcomeIllustration } from '../illustrations/DashboardIllustrations';
import './WelcomeBanner.css';

export default function WelcomeBanner({ onExploreLearning }) {
  const { t } = useLanguage();
  const { state } = useGrowth();

  const namePrefix = state.profile?.displayName
    ? `${state.profile.displayName} — `
    : '';

  return (
    <section className="d2-welcome-banner" aria-labelledby="welcome-heading">
      <div className="d2-welcome-copy">
        <span className="section-badge">
          <Sparkles size={14} aria-hidden="true" />
          <span>{namePrefix}{t.d2.welcome.badge}</span>
        </span>

        <h1 id="welcome-heading" className="d2-welcome-title">
          {t.d2.welcome.quote}
        </h1>
        <p className="d2-welcome-subtitle">{t.d2.welcome.subtitle}</p>

        <div className="d2-welcome-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onExploreLearning}
          >
            <span>{t.d2.welcome.exploreBtn}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>

          <Link to="/dashboard/focus" className="btn btn-secondary">
            <Timer size={17} aria-hidden="true" />
            <span>{t.d2.welcome.focusBtn}</span>
          </Link>
        </div>
      </div>

      <div className="d2-welcome-visual">
        <WelcomeIllustration />
      </div>
    </section>
  );
}
