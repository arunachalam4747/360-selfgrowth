import { useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { BASE } from '../data/catalog';
import { CHAPTERS_BY_ID } from '../data/chapters';
import { useBadHabitsProgress } from '../hooks/useBadHabitsProgress';
import BadHabitsHome from './BadHabitsHome';
import BadHabitsReader from './BadHabitsReader';
import '../../mind-mastery/styles/mindMastery.css';
import '../styles/badHabits.css';

function BadHabitsChapterRoute({ learning }) {
  const { chapterId } = useParams();
  const chapter = CHAPTERS_BY_ID[chapterId];
  return chapter ? <BadHabitsReader chapter={chapter} learning={learning} /> : <Navigate replace to={BASE} />;
}

export default function BadHabitsModule() {
  const { language } = useLanguage();
  const { pathname } = useLocation();
  const isHome = pathname.replace(/\/$/, '') === BASE;
  const learning = useBadHabitsProgress();

  useEffect(() => {
    if (!pathname.includes('/chapter/')) window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="bh-stack">
      <Link className="d2-back-link" to={isHome ? '/dashboard' : BASE}>
        <ArrowLeft size={16} aria-hidden="true" />
        <span>
          {isHome
            ? language === 'te'
              ? 'అభ్యాస వేదిక'
              : 'Back to Dashboard'
            : language === 'te'
            ? 'చెడు అలవాట్ల నుండి విముక్తి'
            : 'Bad Habits Recovery'}
        </span>
      </Link>

      <Routes>
        <Route index element={<BadHabitsHome learning={learning} />} />
        <Route path="chapter/:chapterId" element={<BadHabitsChapterRoute learning={learning} />} />
        <Route path="*" element={<Navigate replace to={BASE} />} />
      </Routes>
    </div>
  );
}
