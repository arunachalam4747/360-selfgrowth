import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { DISCIPLINE_CHALLENGE_30 } from '../data/challenge30Data';
import { useDisciplineProgress } from '../hooks/useDisciplineProgress';
import DisciplineChallenge from '../components/DisciplineChallenge';
import '../../mind-mastery/styles/mindMastery.css';
import '../styles/discipline.css';

export default function DisciplineChallengePage() {
  const { language } = useLanguage();
  const isTe = language === 'te';

  const { progress, toggleChallengeDay, restartChallenge } = useDisciplineProgress();

  useEffect(() => {
    document.title = isTe
      ? '30 రోజుల క్రమశిక్షణ సవాలు | Self Growth 360'
      : '30-Day Discipline Challenge | Self Growth 360';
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
      </div>

      <DisciplineChallenge
        challenges={DISCIPLINE_CHALLENGE_30}
        completedDays={progress.challengeDaysDone}
        onToggleDay={toggleChallengeDay}
        onRestart={restartChallenge}
      />
    </div>
  );
}
