import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { RELAXATION_CONTENT } from '../../features/relaxation/relaxationData';
import GuidedBreathingCard from '../../features/relaxation/GuidedBreathingCard';
import GroundingExerciseCard from '../../features/relaxation/GroundingExerciseCard';
import NatureSoundsCard from '../../features/relaxation/NatureSoundsCard';
import {
  MindRelaxationSection,
  OverthinkingReliefSection,
  SafetyNoticeSection,
  SleepRelaxationSection,
} from '../../features/relaxation/MindOverthinkingSleep';
import './DashboardPages.css';
import '../../features/relaxation/RelaxationCenter.css';

export default function RelaxationCenterView() {
  const { language, t } = useLanguage();
  const copy = RELAXATION_CONTENT[language] || RELAXATION_CONTENT.en;

  useEffect(() => {
    document.title = t.d2.meta.relaxation;
    window.scrollTo(0, 0);
  }, [t.d2.meta.relaxation]);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className="rc-page">
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{copy.backDashboard}</span>
        </Link>
      </div>

      <section className="rc-hero" aria-labelledby="rc-hero-heading">
        <div className="rc-hero-copy">
          <span className="rc-hero-badge">
            <Sparkles size={15} aria-hidden="true" />
            <span>{copy.hero.badge}</span>
          </span>
          <h1 id="rc-hero-heading" className="rc-hero-title">
            {copy.hero.title}
          </h1>
          <p className="rc-hero-subtitle">{copy.hero.subtitle}</p>

          <div className="rc-jump-bar" aria-label={copy.hero.quickJumpLabel}>
            {copy.hero.pills.map((pill) => (
              <button
                key={pill.id}
                type="button"
                className="rc-jump-pill"
                onClick={() => jumpTo(pill.id)}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rc-hero-visual">
          <div className="rc-artwork-card rc-artwork-card--hero">
            <img
              src="/images/relaxation/relaxation-hero.webp"
              alt={copy.hero.imageAlt}
              width={1152}
              height={864}
              loading="eager"
              decoding="async"
              className="rc-artwork-img"
            />
          </div>
        </div>
      </section>

      <SafetyNoticeSection copy={copy.safety} />

      <GuidedBreathingCard copy={copy.breathing} />

      <GroundingExerciseCard copy={copy.grounding} />

      <NatureSoundsCard copy={copy.sounds} />

      <MindRelaxationSection copy={copy.mindRelaxation} />

      <OverthinkingReliefSection copy={copy.overthinking} />

      <SleepRelaxationSection copy={copy.sleep} />
    </div>
  );
}
