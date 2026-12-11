import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { useDisciplineProgress } from '../hooks/useDisciplineProgress';
import RoutinePlanner from '../components/RoutinePlanner';
import FocusTimer from '../components/FocusTimer';
import '../../mind-mastery/styles/mindMastery.css';
import '../styles/discipline.css';

export default function DisciplineRoutinePage() {
  const { language } = useLanguage();
  const isTe = language === 'te';

  const {
    progress,
    setRoutineMode,
    saveRoutineItems,
    recordFocusSession,
  } = useDisciplineProgress();

  useEffect(() => {
    document.title = isTe
      ? 'రోజువారీ దినచర్య ప్లానర్ | Self Growth 360'
      : 'Daily Routine Planner | Self Growth 360';
    window.scrollTo(0, 0);
  }, [isTe]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <Link to="/dashboard/modules/disciplineHabits" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>
            {isTe
              ? 'క్రమశిక్షణ & అలవాట్ల హోమ్‌కు తిరిగి వెళ్ళండి'
              : 'Back to Discipline & Habits'}
          </span>
        </Link>
        <h1 className="d2-section-title" style={{ marginTop: '8px' }}>
          {isTe ? 'సమతుల్య రోజువారీ దినచర్య ప్లానర్' : 'Daily Routine Planner'}
        </h1>
        <p className="d2-section-subtitle">
          {isTe
            ? 'పని దినాలు మరియు వారాంతాలకు వేర్వేరు ప్రశాంత దినచర్యలు నిర్మించుకుని, సమయ ఓవర్‌లాప్‌లు మరియు విశ్రాంతిని తనిఖీ చేసుకోండి.'
            : 'Build realistic weekday and weekend timelines with automatic scheduled time totals, overlap warnings, and rest reminders.'}
        </p>
      </div>

      <RoutinePlanner
        routineMode={progress.routineMode}
        routines={progress.routines}
        onChangeMode={setRoutineMode}
        onSaveItems={saveRoutineItems}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h2 className="d2-section-title" style={{ margin: 0 }}>
          {isTe ? 'ప్రస్తుత బ్లాక్‌కు ఫోకస్ టైమర్' : 'Focus Timer for Active Block'}
        </h2>
        <FocusTimer onSessionRecorded={recordFocusSession} />
      </div>
    </div>
  );
}
