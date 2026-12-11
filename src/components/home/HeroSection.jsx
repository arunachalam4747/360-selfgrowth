import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Compass, LayoutDashboard, Sparkles, Target } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import HeroIllustration from '../illustrations/HeroIllustration';
import './HeroSection.css';

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="section-badge">
            <Sparkles size={15} aria-hidden="true" />
            <span>{t.hero.badge}</span>
          </span>

          <h1 className="hero-title">
            {(t.hero.titleLines || [t.hero.title]).map((line, index) => (
              <span
                key={index}
                className={`hero-title-line ${
                  index === 1 ? 'hero-title-line--accent' : 'hero-title-line--primary'
                }`}
              >
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-subtitle">{t.hero.subtitle}</p>

          <div className="hero-actions">
            <a href="#modules" className="btn btn-primary">
              <span>{t.hero.primaryCta}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link to="/dashboard" className="btn btn-secondary">
              <LayoutDashboard size={18} aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </Link>
          </div>

          <div className="hero-pillars">
            <span className="hero-pillar-chip">
              <Brain size={15} aria-hidden="true" />
              <span>{t.hero.pillars.mind}</span>
            </span>
            <span className="hero-pillar-chip">
              <Target size={15} aria-hidden="true" />
              <span>{t.hero.pillars.habits}</span>
            </span>
            <span className="hero-pillar-chip">
              <Compass size={15} aria-hidden="true" />
              <span>{t.hero.pillars.skills}</span>
            </span>
          </div>

          <p className="hero-honest-note">{t.hero.honestNote}</p>
        </div>

        <div className="hero-visual">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}
