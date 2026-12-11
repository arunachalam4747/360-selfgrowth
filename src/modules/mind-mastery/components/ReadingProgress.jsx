import { useLanguage } from '../../../context/LanguageContext';

export default function ReadingProgress({ percent, isCompleted }) {
  const { language } = useLanguage();
  const displayPct = isCompleted ? 100 : percent;

  return (
    <div className="d2-panel" style={{ padding: '16px' }}>
      <div className="d2-module-progress-meta" style={{ marginBottom: '8px' }}>
        <span>{language === 'te' ? 'చదివిన ప్రగతి' : 'Reading Progress'}</span>
        <strong>{displayPct}%</strong>
      </div>
      <div className="d2-progress-track" aria-hidden="true">
        <div className="d2-progress-fill" style={{ width: `${displayPct}%` }} />
      </div>
    </div>
  );
}
