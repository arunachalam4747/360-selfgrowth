import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { GrowthProvider } from './context/GrowthContext';
import ErrorBoundary from './components/common/ErrorBoundary';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import DashboardLayout from './components/dashboard/DashboardLayout';
import DashboardHomeView from './pages/dashboard/DashboardHomeView';
import ModuleDetailView from './pages/dashboard/ModuleDetailView';
import JourneyView from './pages/dashboard/JourneyView';
import AffirmationsView from './pages/dashboard/AffirmationsView';
import HabitsView from './pages/dashboard/HabitsView';
import GoalsView from './pages/dashboard/GoalsView';
import JournalView from './pages/dashboard/JournalView';
import FocusTimerView from './pages/dashboard/FocusTimerView';
import ChallengeView from './pages/dashboard/ChallengeView';
import ComingSoonView from './pages/dashboard/ComingSoonView';
import ProfileView from './pages/dashboard/ProfileView';
import SettingsView from './pages/dashboard/SettingsView';

const MindMasteryHome = lazy(
  () => import('./modules/mind-mastery/pages/MindMasteryHome')
);
const ChapterReader = lazy(
  () => import('./modules/mind-mastery/pages/ChapterReader')
);
const MindChallengePage = lazy(
  () => import('./modules/mind-mastery/pages/MindChallengePage')
);
const DisciplineHome = lazy(
  () => import('./modules/discipline/pages/DisciplineHome')
);
const DisciplineChapterReader = lazy(
  () => import('./modules/discipline/pages/DisciplineChapterReader')
);
const DisciplineToolsPage = lazy(
  () => import('./modules/discipline/pages/DisciplineToolsPage')
);
const DisciplineRoutinePage = lazy(
  () => import('./modules/discipline/pages/DisciplineRoutinePage')
);
const DisciplineHabitsPage = lazy(
  () => import('./modules/discipline/pages/DisciplineHabitsPage')
);
const DisciplineChallengePage = lazy(
  () => import('./modules/discipline/pages/DisciplineChallengePage')
);
const CommunicationModule = lazy(
  () => import('./modules/communication/pages/CommunicationModule')
);
const PersonalityModule = lazy(
  () => import('./modules/personality/pages/PersonalityModule')
);
const HealthModule = lazy(
  () => import('./modules/health/pages/HealthModule')
);
const BadHabitsModule = lazy(
  () => import('./modules/bad-habits/pages/BadHabitsModule')
);
const CareerModule = lazy(
  () => import('./modules/career/pages/CareerModule')
);
const RelaxationCenterView = lazy(
  () => import('./pages/dashboard/RelaxationCenterView')
);

function RouteLoadingFallback() {
  const { language } = useLanguage();
  return (
    <div className="d2-panel" style={{ textAlign: 'center', padding: '48px 20px' }}>
      <p style={{ margin: 0, fontWeight: 600, color: 'var(--text-secondary)' }}>
        {language === 'te' ? 'లోడ్ అవుతోంది...' : 'Loading...'}
      </p>
    </div>
  );
}

function PublicLayout({ children }) {
  return (
    <div
      className="app-wrapper"
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
    >
      <Navbar />
      <main id="main-content" style={{ flex: 1 }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

function AppRoutes() {
  const { t } = useLanguage();

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.a11y.skipToContent}
      </a>
      <Routes>
        <Route
          path="/"
          element={
            <PublicLayout>
              <HomePage />
            </PublicLayout>
          }
        />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHomeView />} />
          <Route path="journey" element={<JourneyView />} />
          <Route
            path="modules/mindMastery"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <MindMasteryHome />
              </Suspense>
            }
          />
          <Route
            path="modules/mindMastery/chapter/:chapterId"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <ChapterReader />
              </Suspense>
            }
          />
          <Route
            path="modules/mindMastery/challenge"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <MindChallengePage />
              </Suspense>
            }
          />
          <Route
            path="modules/disciplineHabits"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <DisciplineHome />
              </Suspense>
            }
          />
          <Route
            path="modules/disciplineHabits/chapter/:chapterId"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <DisciplineChapterReader />
              </Suspense>
            }
          />
          <Route
            path="modules/disciplineHabits/tools"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <DisciplineToolsPage />
              </Suspense>
            }
          />
          <Route
            path="modules/disciplineHabits/routine"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <DisciplineRoutinePage />
              </Suspense>
            }
          />
          <Route
            path="modules/disciplineHabits/habits"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <DisciplineHabitsPage />
              </Suspense>
            }
          />
          <Route
            path="modules/disciplineHabits/challenge"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <DisciplineChallengePage />
              </Suspense>
            }
          />
          <Route
            path="modules/communicationSkills/*"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <CommunicationModule />
              </Suspense>
            }
          />
          <Route path="modules/communicationSkills/introductory-lessons" element={<Navigate replace to="/dashboard/modules/communicationSkills" />} />
          <Route path="modules/personalityDevelopment/*" element={
            <Suspense fallback={<RouteLoadingFallback />}><PersonalityModule /></Suspense>
          } />
          <Route path="modules/healthWellness/introductory-lessons" element={<ModuleDetailView introductory />} />
          <Route path="modules/healthWellness/*" element={
            <Suspense fallback={<RouteLoadingFallback />}><HealthModule /></Suspense>
          } />
          <Route path="modules/badHabitsRecovery/*" element={
            <Suspense fallback={<RouteLoadingFallback />}><BadHabitsModule /></Suspense>
          } />
          <Route path="modules/careerSkillDev/*" element={
            <Suspense fallback={<RouteLoadingFallback />}><CareerModule /></Suspense>
          } />
          <Route path="modules/:moduleId/introductory-lessons" element={<ModuleDetailView introductory />} />
          <Route path="modules/:moduleId" element={<ModuleDetailView />} />
          <Route path="affirmations" element={<AffirmationsView />} />
          <Route path="habits" element={<HabitsView />} />
          <Route path="goals" element={<GoalsView />} />
          <Route path="journal" element={<JournalView />} />
          <Route path="challenge" element={<ChallengeView />} />
          <Route path="focus" element={<FocusTimerView />} />
          <Route
            path="relaxation"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <RelaxationCenterView />
              </Suspense>
            }
          />
          <Route path="coming-soon/:resourceId" element={<ComingSoonView />} />
          <Route path="profile" element={<ProfileView />} />
          <Route path="settings" element={<SettingsView />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="/relaxation" element={<Navigate replace to="/dashboard/relaxation" />} />

        <Route
          path="*"
          element={
            <PublicLayout>
              <NotFoundPage />
            </PublicLayout>
          }
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LanguageProvider>
          <GrowthProvider>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </GrowthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
