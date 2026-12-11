import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { CHALLENGE_30_DAYS } from '../data/challenge30Data';
import { useMindMasteryProgress } from '../hooks/useMindMasteryProgress';
import DailyMindChallenge from '../components/DailyMindChallenge';
import '../styles/mindMastery.css';

export default function MindChallengePage() {
  const { language } = useLanguage();
  const { progress, toggleChallengeDay, restartChallenge } =
    useMindMasteryProgress();

  useEffect(() => {
    document.title =
      language === 'te'
        ? '30 రోజుల మైండ్ ఛాలెంజ్ — Self Growth 360'
        : '30-Day Mind Challenge — Self Growth 360';
    window.scrollTo(0, 0);
  }, [language]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div>
        <Link to="/dashboard/modules/mindMastery" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>
            {language === 'te' ? 'మైండ్ మాస్టరీ హోమ్‌కు వెళ్ళండి' : 'Back to Mind Mastery'}
          </span>
        </Link>
      </div>

      <DailyMindChallenge
        challenges={CHALLENGE_30_DAYS}
        completedDays={progress.challengeDaysDone}
        onToggleDay={toggleChallengeDay}
        onRestart={restartChallenge}
      />
    </div>
  );
}
