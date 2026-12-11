import { useEffect } from 'react';
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BASE } from '../data/catalog';
import { lessons } from '../data/lessons';
import useHealthLanguage from '../hooks/useHealthLanguage';
import useHealthProgress from '../hooks/useHealthProgress';
import HealthHome from './HealthHome';
import HealthReader from './HealthReader';
import '../../mind-mastery/styles/mindMastery.css';
import '../styles/health.css';

function ChapterRoute({ learning }) {
  const { chapterId } = useParams();
  const { say } = useHealthLanguage();
  const chapter = lessons.find((item) => item.id === chapterId);

  if (!chapter) {
    return (
      <div className="mm-section-block">
        <p role="status" style={{ margin: 0 }}>
          {say(
            'This chapter is not published yet. Please return to the Health and Wellness index.',
            'ఈ అధ్యాయం ఇంకా అందుబాటులో లేదు. దయచేసి ఆరోగ్యం మరియు సంక్షేమం సూచికకు వెళ్ళండి.'
          )}
        </p>
        <Link to={BASE} className="btn btn-secondary" style={{ marginTop: '12px' }}>
          {say('Return to Health and Wellness', 'ఆరోగ్యం మరియు సంక్షేమానికి వెళ్ళండి')}
        </Link>
      </div>
    );
  }

  return <HealthReader key={chapter.id} chapter={chapter} learning={learning} />;
}

export default function HealthModule() {
  const { say } = useHealthLanguage();
  const { pathname, hash } = useLocation();
  const isHome = pathname.replace(/\/$/, '') === BASE;
  const learning = useHealthProgress();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="health-module hw-stack">
      <Link className="d2-back-link" to={isHome ? '/dashboard' : BASE}>
        <ArrowLeft size={16} aria-hidden="true" />
        <span>
          {isHome
            ? say('Back to Dashboard', 'డ్యాష్‌బోర్డ్‌కు తిరిగి వెళ్ళండి')
            : say('Back to Health and Wellness', 'ఆరోగ్యం మరియు సంక్షేమానికి వెళ్ళండి')}
        </span>
      </Link>

      <Routes>
        <Route index element={<HealthHome learning={learning} />} />
        <Route path="chapter/:chapterId" element={<ChapterRoute learning={learning} />} />
        <Route
          path="*"
          element={
            <div className="mm-section-block">
              <p role="status" style={{ margin: 0 }}>
                {say('This page is unavailable.', 'ఈ పేజీ అందుబాటులో లేదు.')}
              </p>
            </div>
          }
        />
      </Routes>
    </div>
  );
}
