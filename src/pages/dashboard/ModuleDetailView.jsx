import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useGrowth } from '../../context/GrowthContext';
import { MODULES_DATA } from '../../data/modulesData';
import { LESSONS_BY_MODULE } from '../../data/lessonsData';
import { ModuleIllustration } from '../../components/illustrations/DashboardIllustrations';
import NotFoundPage from '../NotFoundPage';
import './DashboardPages.css';

export default function ModuleDetailView({ introductory = false }) {
  const { moduleId } = useParams();
  const { language, t } = useLanguage();
  const { state, metrics, toggleLessonComplete } = useGrowth();

  const modIndex = MODULES_DATA.findIndex((m) => m.id === moduleId);
  const mod = MODULES_DATA[modIndex];

  useEffect(() => {
    if (mod) {
      document.title = `${t.modules.items[mod.id].title} — ${t.brand.name}`;
      window.scrollTo(0, 0);
    }
  }, [mod, t]);

  if (!mod) {
    return <NotFoundPage />;
  }

  const copy = t.modules.items[mod.id];
  const lessonGroup = LESSONS_BY_MODULE[mod.id] || { lessons: [] };
  const introductoryDone = lessonGroup.lessons.filter(lesson => state.completedLessons.includes(lesson.id)).length;
  const progress = introductory && lessonGroup.lessons.length
    ? { completed: introductoryDone, total: lessonGroup.lessons.length, percent: Math.round(introductoryDone * 100 / lessonGroup.lessons.length) }
    : metrics.getModuleProgress(mod.id);
  const nextMod = MODULES_DATA[(modIndex + 1) % MODULES_DATA.length];

  return (
    <>
      <div>
        <Link to={introductory ? '/dashboard/modules/' + mod.id : '/dashboard'} className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{introductory ? copy.title : t.d2.moduleDetail.backDashboard}</span>
        </Link>

        <section className="d2-panel d2-mod-hero">
          <div>
            <span className="section-badge">
              {mod.number} · {progress.completed} / {progress.total}{' '}
              {t.d2.modulesGrid.lessonsCountLabel}
            </span>
            <h1 className="d2-welcome-title" style={{ marginTop: '10px' }}>
              {copy.title}
            </h1>
            <p className="d2-section-subtitle" style={{ marginBottom: '16px' }}>
              {copy.shortDesc}
            </p>

            <div className="d2-module-progress-block" style={{ maxWidth: '380px' }}>
              <div className="d2-module-progress-meta">
                <span>{t.d2.modulesGrid.progressLabel}</span>
                <strong>{progress.percent}%</strong>
              </div>
              <div className="d2-progress-track" aria-hidden="true">
                <div
                  className="d2-progress-fill"
                  style={{ width: `${progress.percent}%` }}
                />
              </div>
            </div>
          </div>

          <div>
            <ModuleIllustration moduleId={mod.id} title={copy.title} />
          </div>
        </section>
      </div>

      <section className="d2-panel" aria-labelledby="mod-objectives-heading">
        <h2 id="mod-objectives-heading" className="d2-subcard-title">
          {t.d2.moduleDetail.objectivesTitle}
        </h2>
        <ul className="d2-objectives-list">
          {copy.topics.map((topic) => (
            <li key={topic}>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{topic}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="mod-lessons-heading">
        <h2 id="mod-lessons-heading" className="d2-section-title" style={{ marginBottom: '14px' }}>
          {t.d2.moduleDetail.lessonsTitle}
        </h2>

        <div className="d2-lessons-stack">
          {lessonGroup.lessons.map((lesson, idx) => {
            const done = state.completedLessons.includes(lesson.id);
            const title = language === 'te' ? lesson.titleTe : lesson.titleEn;
            const summary = language === 'te' ? lesson.summaryTe : lesson.summaryEn;
            const action = language === 'te' ? lesson.actionTe : lesson.actionEn;

            return (
              <article
                key={lesson.id}
                className={`d2-lesson-card ${done ? 'is-done' : ''}`}
              >
                <div className="d2-lesson-top">
                  <h3 className="d2-lesson-title">
                    {idx + 1}. {title}
                  </h3>
                  <span className="d2-lesson-duration">
                    <Clock size={14} aria-hidden="true" />
                    <span>
                      {lesson.durationMin} {t.d2.moduleDetail.durationSuffix}
                    </span>
                  </span>
                </div>

                <p className="d2-lesson-summary">{summary}</p>

                <div className="d2-lesson-action-box">
                  <strong>{t.d2.moduleDetail.actionLabel}</strong> {action}
                </div>

                <button
                  type="button"
                  className={`btn ${done ? 'btn-secondary' : 'btn-primary'}`}
                  aria-pressed={done}
                  onClick={() =>
                    toggleLessonComplete(lesson.id, lesson.durationMin, copy.title)
                  }
                >
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>
                    {done
                      ? t.d2.moduleDetail.completedLabel
                      : t.d2.moduleDetail.markComplete}
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Link to={`/dashboard/modules/${nextMod.id}`} className="btn btn-secondary">
          <span>
            {t.d2.moduleDetail.nextModule}: {t.modules.items[nextMod.id].title}
          </span>
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
