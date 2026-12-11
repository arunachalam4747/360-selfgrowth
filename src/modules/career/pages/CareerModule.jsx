import { useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { BASE } from '../data/catalog';
import { CHAPTERS_BY_ID } from '../data/chapters';
import { useCareerProgress } from '../hooks/useCareerProgress';
import CareerHome from './CareerHome';
import CareerReader from './CareerReader';
import '../../mind-mastery/styles/mindMastery.css';
import '../styles/career.css';

function CareerChapterRoute({ learning }) {
  const { chapterId } = useParams();
  const chapter = CHAPTERS_BY_ID[chapterId];
  return chapter ? <CareerReader chapter={chapter} learning={learning} /> : <Navigate replace to={BASE} />;
}

export default function CareerModule() {
  const { language } = useLanguage();
  const { pathname } = useLocation();
  const isHome = pathname.replace(/\/$/, '') === BASE;
  const learning = useCareerProgress();

  useEffect(() => {
    if (!pathname.includes('/chapter/')) window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="csd-stack">
      <Link className="d2-back-link" to={isHome ? '/dashboard' : BASE}>
        <ArrowLeft size={16} aria-hidden="true" />
        <span>
          {isHome
            ? language === 'te'
              ? 'అభ్యాస వేదిక'
              : 'Back to Dashboard'
            : language === 'te'
            ? 'కెరీర్ & నైపుణ్యాభివృద్ధి'
            : 'Career and Skill Development'}
        </span>
      </Link>

      <Routes>
        <Route index element={<CareerHome learning={learning} />} />
        <Route path="chapter/:chapterId" element={<CareerChapterRoute learning={learning} />} />
        <Route path="*" element={<Navigate replace to={BASE} />} />
      </Routes>
    </div>
  );
}
