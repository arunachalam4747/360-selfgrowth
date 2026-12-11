import { useEffect } from 'react';
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import usePersonalityLanguage from '../components/usePersonalityLanguage';
import usePersonalityProgress from '../hooks/usePersonalityProgress';
import { BASE } from '../data/catalog';
import { lessons } from '../data/lessons';
import PersonalityHome from './PersonalityHome';
import PersonalityReader from './PersonalityReader';
import '../../mind-mastery/styles/mindMastery.css';
import '../styles/personality.css';

function Chapter({ learning }) {
  const { chapterId } = useParams();
  const { say } = usePersonalityLanguage();
  const chapter = lessons.find(item => item.id === chapterId);
  return chapter ? <PersonalityReader key={chapter.id} chapter={chapter} learning={learning} /> : (
    <div className="mm-section-block"><p role="status">{say('This chapter is not available yet.', 'ఈ అధ్యాయం ఇంకా సిద్ధం కాలేదు.')}</p></div>
  );
}

export default function PersonalityModule() {
  const { say } = usePersonalityLanguage();
  const { pathname, hash } = useLocation();
  const isHome = pathname.replace(/\/$/, '') === BASE;
  const learning = usePersonalityProgress();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="personality pd-stack">
      <Link className="d2-back-link" to={isHome ? '/dashboard' : BASE}>
        <ArrowLeft size={16} aria-hidden="true" />
        {isHome ? say('Dashboard', 'అభ్యాస వేదిక') : say('Practical Personality Development', 'ఆచరణాత్మక వ్యక్తిత్వ వికాసం')}
      </Link>
      <Routes>
        <Route index element={<PersonalityHome progress={learning.progress} />} />
        <Route path="chapter/:chapterId" element={<Chapter learning={learning} />} />
        <Route path="*" element={<p role="status">{say('This page is unavailable.', 'ఈ పేజీ అందుబాటులో లేదు.')}</p>} />
      </Routes>
    </div>
  );
}
