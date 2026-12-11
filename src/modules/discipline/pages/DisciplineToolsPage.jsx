import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { useDisciplineProgress } from '../hooks/useDisciplineProgress';
import HabitLoopVisualizer from '../components/HabitLoopVisualizer';
import PriorityMatrix from '../components/PriorityMatrix';
import SmallStepsGoalBuilder from '../components/SmallStepsGoalBuilder';
import DistractionIdentifier from '../components/DistractionIdentifier';
import MotivationVsDiscipline from '../components/MotivationVsDiscipline';
import FocusTimer from '../components/FocusTimer';
import '../../mind-mastery/styles/mindMastery.css';
import '../styles/discipline.css';

export default function DisciplineToolsPage() {
  const { language } = useLanguage();
  const isTe = language === 'te';

  const {
    progress,
    setMatrixTasks,
    setSmallStepGoals,
    recordFocusSession,
  } = useDisciplineProgress();

  useEffect(() => {
    document.title = isTe
      ? 'క్రమశిక్షణ & అలవాట్ల ఇంటరాక్టివ్ టూల్స్ | Self Growth 360'
      : 'Discipline Interactive Tools | Self Growth 360';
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
          {isTe ? 'క్రమశిక్షణ & అలవాట్ల ఇంటరాక్టివ్ సాధనాలు' : 'Discipline & Habit Interactive Tools'}
        </h1>
        <p className="d2-section-subtitle">
          {isTe
            ? 'అలవాటు చక్రం, ప్రాధాన్యతా మాత్రిక, చిన్న అడుగుల లక్ష్య నిర్మాత, అంతరాయ గుర్తింపు మరియు ఫోకస్ టైమర్ అన్నీ ఒకే చోట.'
            : 'Practical interactive workspaces for shaping habit loops, priorities, small steps, distractions, and calm focus sessions.'}
        </p>
      </div>

      <HabitLoopVisualizer />
      <PriorityMatrix tasks={progress.matrixTasks} onUpdateTasks={setMatrixTasks} />
      <SmallStepsGoalBuilder goals={progress.smallStepGoals} onUpdateGoals={setSmallStepGoals} />
      <DistractionIdentifier />
      <MotivationVsDiscipline />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h2 className="d2-section-title" style={{ margin: 0 }}>
          {isTe ? 'ఫోకస్ & విశ్రాంతి టైమర్' : 'Calm Focus & Break Timer'}
        </h2>
        <FocusTimer onSessionRecorded={recordFocusSession} />
      </div>
    </div>
  );
}
