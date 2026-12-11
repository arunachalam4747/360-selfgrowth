import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CalendarRange,
  CheckCircle2,
  Heart,
  History,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { CHAPTERS_LIST, CHAPTERS_BY_ID } from '../data/chapters';
import { CHAPTER_CATEGORIES, CHAPTERS_META } from '../data/chaptersMeta';
import { useMindMasteryProgress } from '../hooks/useMindMasteryProgress';
import LearningImage from '../../../components/common/LearningImage';
import { collectionImages } from '../../../data/learningImages';
import ChapterCard from '../components/ChapterCard';
import '../styles/mindMastery.css';

export default function MindMasteryHome() {
  const { language } = useLanguage();
  const {
    progress,
    totalChapters,
    completedCount,
    overallPercent,
    recommendedChapterId,
    deleteNote,
  } = useMindMasteryProgress();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewFilter, setViewFilter] = useState('all'); // all | saved | completed

  useEffect(() => {
    document.title =
      language === 'te'
        ? 'మైండ్ మాస్టరీ — Self Growth 360'
        : 'Mind Mastery — Self Growth 360';
    window.scrollTo(0, 0);
  }, [language]);

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHAPTERS_LIST.filter((ch) => {
      if (selectedCategory !== 'all' && ch.category !== selectedCategory) return false;
      if (viewFilter === 'saved' && !progress.bookmarkedChapters.includes(ch.id))
        return false;
      if (viewFilter === 'completed' && !progress.completedChapters.includes(ch.id))
        return false;
      if (!q) return true;
      const copy = language === 'te' ? ch.te : ch.en;
      return (
        copy.title.toLowerCase().includes(q) ||
        copy.shortDesc.toLowerCase().includes(q) ||
        ch.number.includes(q)
      );
    });
  }, [query, selectedCategory, viewFilter, progress, language]);

  const resumeChapterId =
    progress.lastOpenedChapterId || recommendedChapterId || 'ch-01';
  const recommendedChapter = CHAPTERS_BY_ID[recommendedChapterId] || CHAPTERS_LIST[0];
  const recommendedTitle =
    language === 'te' ? recommendedChapter.te.title : recommendedChapter.en.title;

  const objectives =
    language === 'te'
      ? [
          'మానవ మనసు, ఆలోచనలు మరియు భావోద్వేగాలు పనిచేసే విధానాన్ని అర్థం చేసుకోవడం',
          'అనవసరపు ఆలోచనలు, భయం, కోపం మరియు ఒత్తిడిని ఆరోగ్యకరమైన రీతిలో నిర్వహించడం',
          'ఏకాగ్రత, ఆత్మవిశ్వాసం, మైండ్‌ఫుల్‌నెస్ మరియు స్థిరమైన మనస్తత్వాన్ని పెంపొందించుకోవడం',
          'కథలు, దృశ్య చిత్రాలు, 100 ప్రాక్టికల్ అభ్యాసాలు మరియు 200 క్విజ్ ప్రశ్నలతో ఆచరించడం',
        ]
      : [
          'Understand how the human mind, thoughts, attention, and emotions work together',
          'Respond calmly and constructively to overthinking, fear, anger, and everyday stress',
          'Strengthen focus, realistic self-confidence, mindfulness, and mental resilience',
          'Practice through relatable stories, visual diagrams, 100 practical exercises, and 200 quiz questions',
        ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>
            {language === 'te' ? 'డ్యాష్‌బోర్డ్‌కు తిరిగి వెళ్ళండి' : 'Back to Dashboard'}
          </span>
        </Link>
      </div>

      {/* Hero Banner */}
      <section className="mm-hero" aria-labelledby="mm-hero-title">
        <div>
          <span className="section-badge">
            <Sparkles size={14} aria-hidden="true" />
            <span>
              {language === 'te'
                ? 'దశ 3 · మైండ్ మాస్టరీ (20 అధ్యాయాలు)'
                : 'Phase 3 · Mind Mastery (20 Chapters)'}
            </span>
          </span>

          <h1 id="mm-hero-title" className="d2-welcome-title" style={{ marginTop: '10px' }}>
            {language === 'te'
              ? 'మీ మనసును అర్థం చేసుకోండి. ప్రశాంతంగా మరియు నమ్మకంగా ఎదగండి.'
              : 'Understand Your Mind. Respond Calmly and Grow With Confidence.'}
          </h1>

          <p className="d2-welcome-subtitle">
            {language === 'te'
              ? 'ప్రతి ఆలోచనను పూర్తిగా నియంత్రించడం కంటే, మనసు స్వభావాన్ని అర్థం చేసుకుని సరైన రీతిలో స్పందించడం ఎలాగో 20 సమగ్ర అధ్యాయాలలో సులభంగా నేర్చుకోండి.'
              : 'Explore 20 structured chapters covering thoughts, emotions, focus, stress, resilience, and healthy habits—written clearly without hype or jargon.'}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <Link
              to={`/dashboard/modules/mindMastery/chapter/${resumeChapterId}`}
              className="btn btn-primary"
            >
              <span>
                {progress.lastOpenedChapterId
                  ? language === 'te'
                    ? 'చదవడం కొనసాగించండి'
                    : 'Continue Learning'
                  : language === 'te'
                    ? 'మొదటి అధ్యాయం ప్రారంభించండి'
                    : 'Start Chapter 01'}
              </span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

            <Link
              to="/dashboard/modules/mindMastery/challenge"
              className="btn btn-secondary"
            >
              <CalendarRange size={17} aria-hidden="true" />
              <span>
                {language === 'te'
                  ? '30 రోజుల మైండ్ ఛాలెంజ్'
                  : '30-Day Mind Challenge'}
              </span>
            </Link>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <LearningImage image={collectionImages.mindMastery} placement="cover" priority />
        </div>
      </section>

      {/* Progress & Real Stats */}
      <section className="mm-stats-strip" aria-label={language === 'te' ? 'అభ్యాస పురోగతి' : 'Learning progress'}>
        <div className="mm-mini-stat">
          <span>{language === 'te' ? 'మొత్తం పురోగతి' : 'Overall Progress'}</span>
          <strong>{overallPercent}%</strong>
        </div>
        <div className="mm-mini-stat">
          <span>{language === 'te' ? 'పూర్తయిన అధ్యాయాలు' : 'Chapters Completed'}</span>
          <strong>
            {completedCount} / {totalChapters}
          </strong>
        </div>
        <div className="mm-mini-stat">
          <span>{language === 'te' ? 'సేవ్ చేసిన అధ్యాయాలు' : 'Saved Chapters'}</span>
          <strong>{progress.bookmarkedChapters.length}</strong>
        </div>
        <div className="mm-mini-stat">
          <span>{language === 'te' ? 'పూర్తయిన అభ్యాసాలు' : 'Exercises Done'}</span>
          <strong>{progress.completedExercises.length} / 100</strong>
        </div>
      </section>

      {/* Learning Objectives & Recommended Next */}
      <div className="d2-split-row">
        <section className="d2-panel">
          <h2 className="d2-subcard-title">
            {language === 'te' ? 'నేర్చుకునే ముఖ్య లక్ష్యాలు' : 'Module Learning Objectives'}
          </h2>
          <ul className="d2-objectives-list">
            {objectives.map((obj) => (
              <li key={obj}>
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="d2-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div>
            <span className="status-pill status-pill--teal" style={{ marginBottom: '10px' }}>
              {language === 'te' ? 'సూచించిన తదుపరి పాఠం' : 'Recommended Next Lesson'}
            </span>
            <h2 className="d2-subcard-title" style={{ marginBottom: '6px' }}>
              {language === 'te'
                ? `అధ్యాయం ${recommendedChapter.number}: ${recommendedTitle}`
                : `Chapter ${recommendedChapter.number}: ${recommendedTitle}`}
            </h2>
            <p className="d2-section-subtitle">
              {language === 'te'
                ? recommendedChapter.te.shortDesc
                : recommendedChapter.en.shortDesc}
            </p>
          </div>

          <Link
            to={`/dashboard/modules/mindMastery/chapter/${recommendedChapter.id}`}
            className="btn btn-primary"
            style={{ alignSelf: 'flex-start' }}
          >
            <span>{language === 'te' ? 'ఈ అధ్యాయం చదవండి' : 'Open Recommended Chapter'}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>

      {/* Reading History & Saved */}
      {progress.readingHistory.length > 0 && (
        <section className="d2-panel">
          <h2 className="d2-subcard-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <History size={18} aria-hidden="true" />
            <span>{language === 'te' ? 'ఇటీవల చదివిన అధ్యాయాలు' : 'Recent Reading History'}</span>
          </h2>
          <div className="mm-filter-pills">
            {progress.readingHistory.slice(0, 5).map((item) => {
              const ch = CHAPTERS_BY_ID[item.chapterId];
              if (!ch) return null;
              return (
                <Link
                  key={item.chapterId}
                  to={`/dashboard/modules/mindMastery/chapter/${ch.id}`}
                  className="mm-filter-pill"
                >
                  {ch.number}. {language === 'te' ? ch.te.title : ch.en.title}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {(progress.notes.length > 0 ||
        progress.favoriteStories.length > 0 ||
        progress.savedAffirmations.length > 0) && (
        <section className="d2-panel">
          <h2 className="d2-subcard-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Heart size={18} style={{ color: 'var(--accent-purple)' }} aria-hidden="true" />
            <span>
              {language === 'te'
                ? 'మీరు సేవ్ చేసిన నోట్స్, కథలు & ఆలోచనలు'
                : 'Your Saved Notes, Stories & Affirmations'}
            </span>
          </h2>

          <div className="mm-filter-pills" style={{ marginBottom: progress.notes.length > 0 ? '14px' : 0 }}>
            <span className="mm-tag mm-tag--saved">
              {language === 'te'
                ? `సేవ్ చేసిన కథలు: ${progress.favoriteStories.length}`
                : `Saved Stories: ${progress.favoriteStories.length}`}
            </span>
            <span className="mm-tag mm-tag--done">
              {language === 'te'
                ? `సేవ్ చేసిన ఆలోచనలు: ${progress.savedAffirmations.length}`
                : `Saved Affirmations: ${progress.savedAffirmations.length}`}
            </span>
            <span className="mm-tag">
              {language === 'te'
                ? `వ్యక్తిగత నోట్స్: ${progress.notes.length}`
                : `Personal Notes: ${progress.notes.length}`}
            </span>
          </div>

          {progress.notes.length > 0 && (
            <ul className="d2-items-list" style={{ gap: '8px' }}>
              {progress.notes.slice(0, 4).map((note) => {
                const ch = CHAPTERS_BY_ID[note.chapterId];
                const chTitle = ch
                  ? language === 'te'
                    ? ch.te.title
                    : ch.en.title
                  : note.chapterId;
                return (
                  <li key={note.id} className="d2-list-card">
                    <div style={{ flex: 1 }}>
                      <strong style={{ display: 'block', fontSize: '0.8rem', color: 'var(--accent-indigo)' }}>
                        {chTitle}
                      </strong>
                      <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                        {note.text}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="d2-act-remove-btn"
                      aria-label={language === 'te' ? 'నోట్ తొలగించండి' : 'Delete note'}
                      onClick={() => deleteNote(note.id)}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}

      {/* Search & Filters */}
      <section className="d2-panel mm-filter-bar" aria-label={language === 'te' ? 'అధ్యాయాల ఫిల్టర్లు' : 'Chapter filters'}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: '420px' }}>
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
              aria-hidden="true"
            />
            <input
              type="search"
              className="d2-input"
              style={{ width: '100%', paddingLeft: '36px' }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === 'te'
                  ? 'అధ్యాయాలను పేరుతో వెతకండి...'
                  : 'Search chapters by title or topic...'
              }
              aria-label={language === 'te' ? 'అధ్యాయాలను వెతకండి' : 'Search chapters'}
            />
          </div>

          <div className="mm-filter-pills">
            <button
              type="button"
              className={`mm-filter-pill ${viewFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setViewFilter('all')}
            >
              {language === 'te' ? `అన్నీ (${CHAPTERS_META.length})` : `All (${CHAPTERS_META.length})`}
            </button>
            <button
              type="button"
              className={`mm-filter-pill ${viewFilter === 'saved' ? 'is-active' : ''}`}
              onClick={() => setViewFilter('saved')}
            >
              <Bookmark size={13} style={{ display: 'inline', marginRight: '4px' }} aria-hidden="true" />
              {language === 'te'
                ? `సేవ్ చేసినవి (${progress.bookmarkedChapters.length})`
                : `Saved (${progress.bookmarkedChapters.length})`}
            </button>
            <button
              type="button"
              className={`mm-filter-pill ${viewFilter === 'completed' ? 'is-active' : ''}`}
              onClick={() => setViewFilter('completed')}
            >
              <CheckCircle2 size={13} style={{ display: 'inline', marginRight: '4px' }} aria-hidden="true" />
              {language === 'te'
                ? `పూర్తయినవి (${progress.completedChapters.length})`
                : `Completed (${progress.completedChapters.length})`}
            </button>
          </div>
        </div>

        <div className="mm-filter-pills">
          {CHAPTER_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`mm-filter-pill ${selectedCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {language === 'te' ? cat.labelTe : cat.labelEn}
            </button>
          ))}
        </div>
      </section>

      {/* 20 Chapter Cards */}
      {filteredChapters.length === 0 ? (
        <div className="d2-panel">
          <p className="d2-muted-note">
            {language === 'te'
              ? 'మీ ఎంపికకు సరిపోయే అధ్యాయాలు కనబడలేదు.'
              : 'No chapters matched your search or filter.'}
          </p>
        </div>
      ) : (
        <div className="mm-chapters-grid">
          {filteredChapters.map((ch) => (
            <ChapterCard
              key={ch.id}
              meta={ch}
              chapter={ch}
              isCompleted={progress.completedChapters.includes(ch.id)}
              isBookmarked={progress.bookmarkedChapters.includes(ch.id)}
              readingPercent={progress.readingPositions[ch.id] || 0}
              quizScore={progress.quizResults[ch.id]}
            />
          ))}
        </div>
      )}

      {/* Educational Safety Disclaimer */}
      <aside className="mm-disclaimer" aria-label={language === 'te' ? 'విద్యా గమనిక' : 'Educational Disclaimer'}>
        {language === 'te'
          ? 'విద్యా గమనిక: Self Growth 360 అనేది స్వీయ-అభివృద్ధి మరియు విద్యా సమాచార వేదిక మాత్రమే; ఇది వైద్యపరమైన లేదా మానసిక ఆరోగ్య చికిత్సా సేవ కాదు. తీవ్రమైన ఆందోళన, నిరాశ లేదా రోజువారీ జీవితాన్ని ప్రభావితం చేసే సమస్యలు కొనసాగితే, దయచేసి నమ్మకమైన కుటుంబ సభ్యులు లేదా అర్హత కలిగిన ఆరోగ్య నిపుణుల సహాయం తీసుకోండి.'
          : 'Educational Disclaimer: Self Growth 360 is an educational self-improvement platform, not a medical or mental health service. It does not diagnose or treat conditions. If emotional distress persists or interferes with daily life, please reach out to trusted people and qualified professionals.'}
      </aside>
    </div>
  );
}
