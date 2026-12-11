import { useState } from 'react';
import LearningImage from '../../../components/common/LearningImage';
import { collectionImages } from '../../../data/learningImages';
import { CheckCircle2, Clock, Pause, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export default function DailyMindChallenge({
  challenges,
  completedDays,
  onToggleDay,
  onRestart,
}) {
  const { language } = useLanguage();
  const [paused, setPaused] = useState(false);

  const pct = Math.round((completedDays.length / challenges.length) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <section className="d2-panel">
        <div className="learning-challenge-cover">
          <LearningImage image={collectionImages.mindChallenge} placement="cover" priority />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <div>
            <h2 className="d2-section-title" style={{ marginBottom: '4px' }}>
              {language === 'te'
                ? '30 రోజుల మైండ్ మాస్టరీ ఛాలెంజ్ (ఐచ్ఛికం)'
                : '30-Day Mind Mastery Challenge (Optional)'}
            </h2>
            <p className="d2-section-subtitle">
              {language === 'te'
                ? 'ఏ రోజైనా తప్పినా చింత లేదు; మీ వేగంతో కొనసాగించండి.'
                : 'Missed days are never penalized. Pause, skip, or restart calmly anytime.'}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setPaused((p) => !p)}
            >
              <Pause size={15} aria-hidden="true" />
              <span>
                {paused
                  ? language === 'te'
                    ? 'కొనసాగించండి'
                    : 'Resume'
                  : language === 'te'
                    ? 'తాత్కాలిక విరామం'
                    : 'Pause Challenge'}
              </span>
            </button>

            <button type="button" className="btn btn-ghost" onClick={onRestart}>
              <RotateCcw size={15} aria-hidden="true" />
              <span>{language === 'te' ? 'మళ్ళీ ప్రారంభించండి' : 'Restart'}</span>
            </button>
          </div>
        </div>

        <div className="d2-module-progress-meta" style={{ marginBottom: '6px' }}>
          <span>{language === 'te' ? 'పూర్తయిన రోజులు' : 'Days Completed'}</span>
          <strong>
            {completedDays.length} / {challenges.length} ({pct}%)
          </strong>
        </div>
        <div className="d2-progress-track" aria-hidden="true">
          <div className="d2-progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </section>

      <div className="mm-examples-grid" style={{ opacity: paused ? 0.65 : 1 }}>
        {challenges.map((item) => {
          const c = language === 'te' ? item.te : item.en;
          const done = completedDays.includes(item.day);

          return (
            <article
              key={item.day}
              className="d2-lesson-card"
              style={{ borderColor: done ? 'var(--accent-teal)' : undefined }}
            >
              <div className="d2-lesson-top">
                <span className="mm-tag mm-tag--saved">
                  {language === 'te' ? `రోజు ${item.day}` : `Day ${item.day}`}
                </span>
                <span className="d2-lesson-duration">
                  <Clock size={12} aria-hidden="true" />
                  <span>
                    {item.durationMin} {language === 'te' ? 'నిమి.' : 'min'}
                  </span>
                </span>
              </div>

              <h3 style={{ margin: '0 0 8px', fontSize: '1.03rem', color: 'var(--text-primary)' }}>
                {c.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                {c.explanation}
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
                <strong>{language === 'te' ? 'కార్యక్రమం: ' : 'Activity: '}</strong>
                {c.activity}
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                <strong>{language === 'te' ? 'ఆలోచన ప్రశ్న: ' : 'Reflection: '}</strong>
                {c.reflection}
              </p>

              <button
                type="button"
                className={`btn ${done ? 'btn-secondary' : 'btn-primary'}`}
                aria-pressed={done}
                onClick={() => onToggleDay(item.day)}
              >
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>
                  {done
                    ? language === 'te'
                      ? 'పూర్తయింది'
                      : 'Completed'
                    : language === 'te'
                      ? 'పూర్తయినట్లు గుర్తించండి'
                      : 'Mark Day Done'}
                </span>
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
