import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useDisciplineProgress } from '../../modules/discipline/hooks/useDisciplineProgress';
import FocusTimer from '../../modules/discipline/components/FocusTimer';
import './DashboardPages.css';

export default function FocusTimerView() {
  const { t } = useLanguage();
  const { recordFocusSession } = useDisciplineProgress();

  useEffect(() => {
    document.title = t.d2.meta.focus;
    window.scrollTo(0, 0);
  }, [t.d2.meta.focus]);

  return (
    <>
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.d2.moduleDetail.backDashboard}</span>
        </Link>
        <h1 className="d2-section-title">{t.d2.focusPage.title}</h1>
        <p className="d2-section-subtitle">{t.d2.focusPage.subtitle}</p>
      </div>

      <FocusTimer onSessionRecorded={recordFocusSession} />
    </>
  );
}
