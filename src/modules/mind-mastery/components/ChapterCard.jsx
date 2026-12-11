import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, Clock } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import LearningImage from '../../../components/common/LearningImage';
import { getChapterImage } from '../../../data/learningImages';

export default function ChapterCard({
  meta,
  chapter,
  isCompleted,
  isBookmarked,
  readingPercent,
  quizScore,
  basePath = '/dashboard/modules/mindMastery/chapter',
  showObjectives = false,
}) {
  const { language } = useLanguage();
  const content = language === 'te' ? chapter.te : chapter.en;

  const diffLabels = {
    beginner: language === 'te' ? 'ప్రాథమికం' : 'Beginner',
    intermediate: language === 'te' ? 'మధ్యస్థం' : 'Intermediate',
  };

  return (
    <article className="mm-chapter-card">
      <LearningImage image={getChapterImage(meta.id)} />

      <div className="mm-card-meta">
        <span>
          {language === 'te' ? `అధ్యాయం ${meta.number}` : `Chapter ${meta.number}`} ·{' '}
          <Clock size={12} style={{ display: 'inline', verticalAlign: '-1px' }} aria-hidden="true" />{' '}
          {meta.readingTimeMin} {language === 'te' ? 'నిమి.' : 'min'}
        </span>

        <div className="mm-card-badges">
          <span className="mm-tag">{diffLabels[meta.difficulty] || meta.difficulty}</span>
          {isCompleted && (
            <span className="mm-tag mm-tag--done">
              <CheckCircle2 size={12} aria-hidden="true" />
              <span>{language === 'te' ? 'పూర్తయింది' : 'Completed'}</span>
            </span>
          )}
          {isBookmarked && (
            <span className="mm-tag mm-tag--saved">
              <Bookmark size={12} aria-hidden="true" />
              <span>{language === 'te' ? 'సేవ్ చేయబడింది' : 'Saved'}</span>
            </span>
          )}
        </div>
      </div>

      <h3 className="d2-module-title">{content.title}</h3>
      <p className="d2-module-desc" style={{ flex: showObjectives ? 0 : 1 }}>
        {content.shortDesc}
      </p>

      {showObjectives && Array.isArray(content.objectives) && (
        <div className="d2-module-objectives" style={{ padding: '10px 12px' }}>
          <p className="d2-objectives-label" style={{ marginBottom: '6px' }}>
            {language === 'te' ? 'నేర్చుకునే లక్ష్యాలు:' : 'Learning Objectives:'}
          </p>
          <ul className="d2-objectives-list" style={{ gap: '5px' }}>
            {content.objectives.slice(0, 2).map((obj) => (
              <li key={obj} style={{ fontSize: '0.8rem' }}>
                <CheckCircle2 size={13} aria-hidden="true" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {quizScore && (
        <span className="mm-tag mm-tag--done" style={{ alignSelf: 'flex-start' }}>
          {language === 'te'
            ? `క్విజ్ స్కోర్: ${quizScore.score}/${quizScore.total}`
            : `Quiz Score: ${quizScore.score}/${quizScore.total}`}
        </span>
      )}

      <div className="d2-module-progress-block">
        <div className="d2-module-progress-meta">
          <span>{language === 'te' ? 'చదివిన ప్రగతి' : 'Reading Progress'}</span>
          <strong>{isCompleted ? 100 : readingPercent}%</strong>
        </div>
        <div className="d2-progress-track" aria-hidden="true">
          <div
            className="d2-progress-fill"
            style={{ width: `${isCompleted ? 100 : readingPercent}%` }}
          />
        </div>
      </div>

      <Link to={`${basePath}/${meta.id}`} className="btn btn-primary d2-module-btn">
        <span>
          {isCompleted
            ? language === 'te'
              ? 'మళ్ళీ చదవండి'
              : 'Review Chapter'
            : readingPercent > 0
              ? language === 'te'
                ? 'చదవడం కొనసాగించండి'
                : 'Continue Learning'
              : language === 'te'
                ? 'నేర్చుకోవడం ప్రారంభించండి'
                : 'Start Learning'}
        </span>
        <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}
