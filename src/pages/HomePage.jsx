import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import HeroSection from '../components/home/HeroSection';
import ModulesSection from '../components/home/ModulesSection';
import FeaturesSection from '../components/home/FeaturesSection';
import AffirmationSection from '../components/home/AffirmationSection';
import JourneySection from '../components/home/JourneySection';
import DashboardPreviewSection from '../components/home/DashboardPreviewSection';
import ChallengePreviewSection from '../components/home/ChallengePreviewSection';
import AboutSection from '../components/home/AboutSection';

export default function HomePage() {
  const { t } = useLanguage();
  const { hash } = useLocation();

  useEffect(() => {
    document.title = t.meta.titleHome;
  }, [t.meta.titleHome]);

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView();
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <>
      <HeroSection />
      <ModulesSection />
      <FeaturesSection />
      <AffirmationSection />
      <JourneySection />
      <DashboardPreviewSection />
      <ChallengePreviewSection />
      <AboutSection />
    </>
  );
}
