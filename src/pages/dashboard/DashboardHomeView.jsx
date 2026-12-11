import { useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import WelcomeBanner from '../../components/dashboard/WelcomeBanner';
import OverviewCards from '../../components/dashboard/OverviewCards';
import QuickActionsGrid from '../../components/dashboard/QuickActionsGrid';
import DailyAffirmationCard from '../../components/dashboard/DailyAffirmationCard';
import TodayActivitiesCard from '../../components/dashboard/TodayActivitiesCard';
import DashboardModulesGrid from '../../components/dashboard/DashboardModulesGrid';
import GrowthJourneySection from '../../components/dashboard/GrowthJourneySection';
import './DashboardPages.css';

export default function DashboardHomeView() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t.d2.meta.dashboard;
    window.scrollTo(0, 0);
  }, [t.d2.meta.dashboard]);

  const scrollToModules = () => {
    const el = document.getElementById('dashboard-modules');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <WelcomeBanner onExploreLearning={scrollToModules} />
      <OverviewCards />
      <QuickActionsGrid />
      <div className="d2-split-row">
        <DailyAffirmationCard />
        <TodayActivitiesCard />
      </div>
      <DashboardModulesGrid />
      <GrowthJourneySection />
    </>
  );
}
