import { useState } from 'react';
import ChapterScene from '../../../components/common/ChapterScene';
import { CheckCircle2, Clock } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export default function ExerciseCard({
  exercise,
  exerciseKey,
  index,
  chapterId,
  isCompleted,
  onToggleComplete,
}) {
  const { language } = useLanguage();
  const [userNote, setUserNote] = useState('');
  const [skipped, setSkipped] = useState(false);

  return (
    <article
      className="d2-lesson-card"
      style={{
        borderColor: isCompleted ? 'var(--accent-teal)' : undefined,
        opacity: skipped && !isCompleted ? 0.72 : 1,
      }}
    >
      <div className="d2-lesson-top">
        <h4 className="d2-lesson-title" style={{ fontSize: '1.04rem' }}>
          {index + 1}. {exercise.title}
        </h4>
        <span className="d2-lesson-duration">
          <Clock size={13} aria-hidden="true" />
          <span>
            {exercise.durationMin} {language === 'te' ? 'నిమి.' : 'min'}
          </span>
        </span>
      </div>

      {index === 0 && <ChapterScene chapterId={chapterId} scene="exercise" />}

      <p style={{ fontSize: '0.9rem', color: 'var(--accent-indigo)', fontWeight: 600, marginBottom: '8px' }}>
        {language === 'te' ? 'ఉద్దేశ్యం: ' : 'Purpose: '}
        {exercise.purpose}
      </p>

      <p className="d2-lesson-summary">{exercise.instructions}</p>

      <div className="d2-lesson-action-box">
        <strong>{language === 'te' ? 'ఉదాహరణ: ' : 'Example: '}</strong>
        {exercise.example}
      </div>

      <label
        htmlFor={`ex-input-${exerciseKey}`}
        style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-primary)' }}
      >
        {language === 'te' ? 'మీ ఆలోచన (ఐచ్ఛికం):' : 'Your practice note (optional):'}
      </label>
      <textarea
        id={`ex-input-${exerciseKey}`}
        className="d2-textarea"
        rows={2}
        value={userNote}
        onChange={(e) => setUserNote(e.target.value)}
        placeholder={
          language === 'te'
            ? 'ఇక్కడ మీ సమాధానాన్ని రాసుకోవచ్చు (లేదా వదిలేయవచ్చు)...'
            : 'Write your thoughts here if helpful (optional)...'
        }
      />

      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
        <strong>{language === 'te' ? 'స్వీయ ఆలోచన ప్రశ్న: ' : 'Reflection Question: '}</strong>
        {exercise.reflection}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <button
          type="button"
          className={`btn ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
          aria-pressed={isCompleted}
          onClick={() => {
            setSkipped(false);
            onToggleComplete(exerciseKey);
          }}
        >
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>
            {isCompleted
              ? language === 'te'
                ? 'పూర్తయినట్లు గుర్తించబడింది'
                : 'Completed'
              : language === 'te'
                ? 'అభ్యాసం పూర్తయింది'
                : 'Mark Exercise Done'}
          </span>
        </button>

        {!isCompleted && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setSkipped((prev) => !prev)}
          >
            {skipped
              ? language === 'te'
                ? 'మళ్ళీ చూడండి'
                : 'Resume'
              : language === 'te'
                ? 'ఇప్పుడు దాటవేయండి'
                : 'Skip for Now'}
          </button>
        )}
      </div>
    </article>
  );
}
