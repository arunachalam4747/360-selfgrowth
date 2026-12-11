import { useState } from 'react';
import LearningImage from '../../../components/common/LearningImage';
import { collectionImages } from '../../../data/learningImages';
import { CheckCircle2, Clock, Pause, Play, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

const WEEKS = [
  { week: 1, te: 'వారం 1 — బలమైన పునాది', en: 'Week 1 — Foundation' },
  { week: 2, te: 'వారం 2 — ఏకాగ్రత & సమయం', en: 'Week 2 — Focus & Time' },
  { week: 3, te: 'వారం 3 — నిలకడ & అలవాట్లు', en: 'Week 3 — Consistency & Habits' },
  { week: 4, te: 'వారం 4 — సుస్థిరత & పరిణతి', en: 'Week 4 — Sustainability & Mastery' },
];

export default function DisciplineChallenge({
  challenges,
  completedDays,
  onToggleDay,
  onRestart,
}) {
  const { language } = useLanguage();
  const isTe = language === 'te';
  const [paused, setPaused] = useState(false);

  const pct = Math.round((completedDays.length / challenges.length) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <section className="d2-panel">
        <div className="learning-challenge-cover">
          <LearningImage image={collectionImages.disciplineChallenge} placement="cover" priority />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <div>
            <h2 className="d2-section-title" style={{ marginBottom: '4px' }}>
              {isTe
                ? '30 రోజుల క్రమశిక్షణ సవాలు (ఐచ్ఛికం)'
                : '30-Day Discipline Challenge (Optional)'}
            </h2>
            <p className="d2-section-subtitle">
              {isTe
                ? 'ఏ రోజైనా ఆగినా ఒత్తిడి లేదు — మీ స్వంత వేగంతో విరామం ఇచ్చి, దాటి లేదా తిరిగి ప్రారంభించవచ్చు.'
                : 'Missed days are never penalized. Pause, skip a busy day, or resume gently anytime.'}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              <span>
                {paused
                  ? isTe
                    ? 'కొనసాగించు'
                    : 'Resume Challenge'
                  : isTe
                    ? 'తాత్కాలిక విరామం'
                    : 'Pause Challenge'}
              </span>
            </button>

            <button type="button" className="btn btn-ghost" onClick={onRestart}>
              <RotateCcw size={15} aria-hidden="true" />
              <span>{isTe ? 'మళ్ళీ ప్రారంభించు' : 'Restart'}</span>
            </button>
          </div>
        </div>

        <div className="d2-module-progress-meta" style={{ marginBottom: '6px' }}>
          <span>{isTe ? 'పూర్తయిన రోజులు' : 'Days Completed'}</span>
          <strong>
            {completedDays.length} / {challenges.length} ({pct}%)
          </strong>
        </div>
        <div className="d2-progress-track" aria-hidden="true">
          <div className="d2-progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </section>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', opacity: paused ? 0.65 : 1 }}>
        {WEEKS.map((w) => {
          const weekItems = challenges.filter((item) => item.week === w.week);
          return (
            <section key={w.week} className="d2-panel">
              <h3 className="d2-section-title" style={{ fontSize: '1.15rem', marginBottom: '14px' }}>
                {isTe ? w.te : w.en}
              </h3>

              <div className="mm-examples-grid">
                {weekItems.map((item) => {
                  const c = isTe ? item.te : item.en;
                  const done = completedDays.includes(item.day);

                  return (
                    <article
                      key={item.day}
                      className="d2-lesson-card"
                      style={{ borderColor: done ? 'var(--accent-teal)' : undefined }}
                    >
                      <div className="d2-lesson-top">
                        <span className="mm-tag mm-tag--saved">
                          {isTe ? `రోజు ${item.day}` : `Day ${item.day}`}
                        </span>
                        <span className="d2-lesson-duration">
                          <Clock size={12} aria-hidden="true" />
                          <span>
                            {item.durationMin} {isTe ? 'నిమి.' : 'min'}
                          </span>
                        </span>
                      </div>

                      <h4 style={{ margin: '0 0 8px', fontSize: '1.02rem', color: 'var(--text-primary)' }}>
                        {c.title}
                      </h4>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                        {c.explanation}
                      </p>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
                        <strong>{isTe ? 'నేటి అడుగు: ' : 'Activity: '}</strong>
                        {c.activity}
                      </p>
                      <p style={{ fontSize: '0.84rem', color: 'var(--brand-accent)', marginBottom: '12px' }}>
                        <strong>{isTe ? 'ఆలోచన: ' : 'Reflection: '}</strong>
                        {c.reflection}
                      </p>

                      <button
                        type="button"
                        className={`btn ${done ? 'btn-primary' : 'btn-secondary'}`}
                        disabled={paused}
                        onClick={() => onToggleDay(item.day)}
                      >
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>
                          {done
                            ? isTe
                              ? 'పూర్తయింది'
                              : 'Completed'
                            : isTe
                              ? 'పూర్తయినట్లు మార్క్ చేయండి'
                              : 'Mark Day Complete'}
                        </span>
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
