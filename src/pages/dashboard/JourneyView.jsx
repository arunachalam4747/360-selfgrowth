import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useGrowth } from '../../context/GrowthContext';
import OverviewCards from '../../components/dashboard/OverviewCards';
import GrowthJourneySection from '../../components/dashboard/GrowthJourneySection';
import './DashboardPages.css';

export default function JourneyView() {
  const { language, t } = useLanguage();
  const { metrics } = useGrowth();
  const communication = metrics.getModuleProgress('communicationSkills');
  const personality = metrics.getModuleProgress('personalityDevelopment');

  useEffect(() => {
    document.title = t.d2.meta.journey;
    window.scrollTo(0, 0);
  }, [t.d2.meta.journey]);

  return (
    <>
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.d2.moduleDetail.backDashboard}</span>
        </Link>
      </div>
      <GrowthJourneySection />
      <section className="d2-panel">
        <h2 className="d2-section-title">{t.d2.sidebar.items.communicationSkills}</h2>
        <p>{communication.completed} / {communication.total} {language === 'te' ? 'అధ్యాయాలు పూర్తయ్యాయి' : 'chapters completed'}</p>
        <Link className="btn btn-secondary" to="/dashboard/modules/communicationSkills">
          {language === 'te' ? 'సంభాషణ అభ్యాస ప్రగతి చూడండి' : 'View communication progress'}
        </Link>
      </section>
      <section className="d2-panel">
        <h2 className="d2-section-title">{t.d2.sidebar.items.personalityDevelopment}</h2>
        <p>{personality.completed} / {personality.total} {language === 'te' ? 'అధ్యాయాలు పూర్తయ్యాయి' : 'chapters completed'}</p>
        <Link className="btn btn-secondary" to="/dashboard/modules/personalityDevelopment">
          {language === 'te' ? 'వ్యక్తిత్వ వికాస ప్రగతి చూడండి' : 'View personality development progress'}
        </Link>
      </section>
      <OverviewCards />
    </>
  );
}
