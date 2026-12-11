import { lazy, Suspense, useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useCommunicationLanguage } from '../components/i18n';
import { CommunicationProgressProvider } from '../hooks/CommunicationProgress';
import { BASE } from '../data/catalog';
import { publishedChapterByLegacyId } from '../data/readingCatalog';
import '../../mind-mastery/styles/mindMastery.css';
import '../styles/communication.css';

const Home = lazy(() => import('./CommunicationReadingHome'));
const Reader = lazy(() => import('./CommunicationReadingPage'));
const Simulator = lazy(() => import('./CommunicationSimulatorPage'));
const ThinkBeforeSpeaking = lazy(() => import('./ThinkBeforeSpeakingPage'));
const HowToRespond = lazy(() => import('./HowToRespondLabPage'));
const SpeakingPractice = lazy(() => import('./SpeakingPracticePage'));
const Plan90 = lazy(() => import('./CommunicationPlan90Page'));
const GrowthJournal = lazy(() => import('./CommunicationJournalPage'));
const updatedAnchors = {
  '#understand': '#sec-intro',
  '#examples': '#sec-examples',
  '#conversations': '#sec-strategies',
  '#stories': '#sec-stories',
  '#practice': '#sec-exercises',
  '#review': '#sec-summary',
};

function ChapterRoute({ retired = false }) {
  const { chapterId } = useParams();
  const { search, hash } = useLocation();
  if (!retired && !/^com-\d{2}$/.test(chapterId)) return <Reader />;
  const chapter = publishedChapterByLegacyId[chapterId];
  if (typeof chapter !== 'string') return <Navigate replace to={BASE} />;
  return <Navigate replace to={{ pathname: BASE + '/chapter/' + chapter, search, hash: updatedAnchors[hash] ?? hash }} />;
}

export default function CommunicationModule() {
  const { tr } = useCommunicationLanguage();
  const { pathname, hash } = useLocation();
  const home = pathname.replace(/\/$/, '') === BASE;
  const sectionTitle = tr('Communication Skills', 'సంభాషణ నైపుణ్యాలు');
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  useEffect(() => {
    document.title = sectionTitle;
  }, [sectionTitle, pathname]);

  return (
    <CommunicationProgressProvider>
      <div className="communication">
        <Link className="d2-back-link" to={home ? '/dashboard' : BASE}>
          <ArrowLeft size={16} aria-hidden="true" />
          {home ? tr('Dashboard', 'అభ్యాస వేదిక') : sectionTitle}
        </Link>
        <Suspense fallback={<p role="status">{tr('Loading lesson…', 'పాఠం తెరుస్తున్నాం…')}</p>}>
          <Routes>
            <Route index element={<Home />} />
            <Route path="chapter/:chapterId" element={<ChapterRoute />} />
            <Route path="simulator" element={<Simulator />} />
            <Route path="think-before-speaking" element={<ThinkBeforeSpeaking />} />
            <Route path="respond-lab" element={<HowToRespond />} />
            <Route path="speaking" element={<SpeakingPractice />} />
            <Route path="plan-90" element={<Plan90 />} />
            <Route path="journal" element={<GrowthJournal />} />
            <Route path="english/chapter/:chapterId" element={<ChapterRoute retired />} />
            <Route path="english/*" element={<Navigate replace to={BASE} />} />
            <Route path="practice/*" element={<Navigate replace to={BASE} />} />
            <Route path="challenge/*" element={<Navigate replace to={BASE} />} />
            <Route path="*" element={<p>{tr('This page is unavailable.', 'ఈ పేజీ అందుబాటులో లేదు.')}</p>} />
          </Routes>
        </Suspense>
      </div>
    </CommunicationProgressProvider>
  );
}
