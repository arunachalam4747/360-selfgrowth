import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import TodayActivitiesCard from '../../components/dashboard/TodayActivitiesCard';
import './DashboardPages.css';

export default function HabitsView() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t.d2.meta.habits;
    window.scrollTo(0, 0);
  }, [t.d2.meta.habits]);

  return (
    <>
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.d2.moduleDetail.backDashboard}</span>
        </Link>
      </div>
      <TodayActivitiesCard />
      <div className="d2-panel">
        <p className="d2-section-subtitle">{t.d2.activities.gentleNote}</p>
      </div>
    </>
  );
}
