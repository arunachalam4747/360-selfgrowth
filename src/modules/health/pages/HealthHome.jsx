import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  HeartPulse,
  Search,
  Trash2,
} from 'lucide-react';
import { BASE, learningLevels, publishedChapters } from '../data/catalog';
import { lessons } from '../data/lessons';
import useHealthLanguage from '../hooks/useHealthLanguage';

export default function HealthHome({ learning }) {
  const { language, say, copy } = useHealthLanguage();
  const { progress, completedCount, overallPercent, deleteNote } = learning;

  const [query, setQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [viewFilter, setViewFilter] = useState('all'); // all | saved | completed

  const publishedLessonMap = useMemo(() => {
    const map = new Map();
    lessons.forEach((lesson) => map.set(lesson.id, lesson));
    return map;
  }, []);

  const title = say(
    'Health and Wellness — Self Growth 360',
    'ఆరోగ్యం మరియు సంక్షేమం — Self Growth 360'
  );

  useEffect(() => {
    document.title = title;
  }, [title]);

  const availableLessons = lessons;
  const completedSet = new Set(progress.completed);
  const bookmarkedSet = new Set(progress.bookmarks);

  const recommendedChapter =
    availableLessons.find((ch) => !completedSet.has(ch.id)) || availableLessons[0];
  const resumeChapterId =
    (progress.lastOpenedChapterId && publishedLessonMap.has(progress.lastOpenedChapterId)
      ? progress.lastOpenedChapterId
      : null) ||
    recommendedChapter?.id ||
    'hw-01';

  const objectives =
    language === 'te'
      ? [
          'నిద్ర, శరీర గడియారం మరియు మెదడు విశ్రాంతికి సంబంధించిన విజ్ఞానాన్ని సులభంగా అర్థం చేసుకోవడం',
          'నడక, శక్తివంతమైన రోజువారీ కదలికలు, వశ్యత మరియు కీళ్ళ భద్రతను సమతుల్యంగా అలవరచుకోవడం',
          'సమతుల్య భారతీయ ఆహారం, తగిన హైడ్రేషన్, శారీరక-మానసిక విశ్రాంతితో ఆరోగ్యకర జీవనశైలిని నిర్మించుకోవడం',
          'కథలు, వాస్తవిక ఉదాహరణలు, విద్యా పటాలు మరియు సురక్షిత ఆచరణలతో ప్రతి అంశాన్ని రోజువారీ జీవితంలో అమలు చేయడం',
        ]
      : [
          'Understand sleep cycles, circadian rhythm, and how restorative rest supports daily concentration and brain health',
          'Build joyful, joint-safe physical movement habits including walking, gentle strength, flexibility, and proper recovery',
          'Apply balanced nutrition, practical hydration habits, and restorative physical and mental rest without extreme dieting',
          'Connect scientific health knowledge smoothly into everyday routines for students, adults, and families',
        ];

  const filteredLevels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return learningLevels
      .filter((lvl) => selectedLevel === 'all' || String(lvl.id) === selectedLevel)
      .map((lvl) => ({
        ...lvl,
        chapters: lvl.chapters.filter((ch) => {
          if (viewFilter === 'saved' && !bookmarkedSet.has(ch.id)) return false;
          if (viewFilter === 'completed' && !completedSet.has(ch.id)) return false;
          if (!q) return true;
          const chapterTitle = (ch[language]?.title || ch.en.title).toLowerCase();
          const lesson = publishedLessonMap.get(ch.id);
          const defText = lesson ? copy(lesson.definition).toLowerCase() : '';
          return (
            chapterTitle.includes(q) ||
            ch.number.includes(q) ||
            defText.includes(q)
          );
        }),
      }))
      .filter((lvl) => lvl.chapters.length > 0);
  }, [query, selectedLevel, viewFilter, language, publishedLessonMap, copy, bookmarkedSet, completedSet]);

  const savedChaptersList = useMemo(
    () =>
      publishedChapters.filter(
        (ch) => bookmarkedSet.has(ch.id) && publishedLessonMap.has(ch.id)
      ),
    [bookmarkedSet, publishedLessonMap]
  );

  return (
    <div className="hw-stack">
      {/* Hero Banner */}
      <section className="hw-hero" aria-labelledby="hw-hero-title">
        <div>
          <span className="section-badge">
            <HeartPulse size={14} aria-hidden="true" />
            <span>
              {say(
                'Phase 7 · Health and Wellness (30-Chapter Educational Book)',
                'దశ 7 · ఆరోగ్యం మరియు సంక్షేమం (30 అధ్యాయాల విద్యా పుస్తకం)'
              )}
            </span>
          </span>

          <h1 id="hw-hero-title" className="d2-welcome-title">
            {say(
              'Nourish Your Sleep, Body, and Everyday Energy Gently.',
              'మీ నిద్ర, శరీరం మరియు రోజువారీ శక్తిని శాస్త్రీయ విజ్ఞానంతో జాగ్రత్తగా పెంచుకోండి.'
            )}
          </h1>

          <p className="hw-hero-lead">
            {say(
              'Explore structured, evidence-informed health education across three practical levels: Sleep and Brain Health, Exercise and Physical Health, and Nutrition, Water and Rest. Written cleanly without extreme rules, crash diets, or medical hype.',
              'నిద్ర మరియు మెదడు ఆరోగ్యం, వ్యాయామం మరియు శారీరక ఆరోగ్యం, పోషకాహారం-నీరు-విశ్రాంతి అనే మూడు స్థాయులలో ఆధార-ఆధారిత ఆరోగ్య విజ్ఞానాన్ని సులభమైన పుస్తక శైలిలో నేర్చుకోండి.'
            )}
          </p>

          <div className="hw-actions">
            <Link to={`${BASE}/chapter/${resumeChapterId}`} className="btn btn-primary">
              <span>
                {progress.lastOpenedChapterId && publishedLessonMap.has(progress.lastOpenedChapterId)
                  ? say('Continue Reading', 'చదవడం కొనసాగించండి')
                  : say('Start Chapter 01', 'మొదటి అధ్యాయం చదవండి')}
              </span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

            <Link to={`${BASE}/introductory-lessons`} className="btn btn-secondary">
              <BookOpen size={17} aria-hidden="true" />
              <span>
                {say('Earlier Introductory Lessons', 'మునుపటి పరిచయ పాఠాలు')}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Progress & Summary Stats */}
      <section className="mm-stats-strip" aria-label={say('Reading progress overview', 'పఠన ప్రగతి వివరాలు')}>
        <div className="mm-mini-stat">
          <span>{say('Total Chapters', 'మొత్తం అధ్యాయాలు')}</span>
          <strong>{publishedChapters.length}</strong>
        </div>
        <div className="mm-mini-stat">
          <span>{say('Available Chapters', 'అందుబాటులోని అధ్యాయాలు')}</span>
          <strong>
            {availableLessons.length} / {publishedChapters.length}
          </strong>
        </div>
        <div className="mm-mini-stat">
          <span>{say('Chapters Completed', 'పూర్తయిన అధ్యాయాలు')}</span>
          <strong>
            {completedCount} / {publishedChapters.length}
          </strong>
        </div>
        <div className="mm-mini-stat">
          <span>{say('Reading Progress', 'పఠన పురోగతి')}</span>
          <strong>{overallPercent}%</strong>
        </div>
      </section>

      {/* Objectives & Recommended Chapter */}
      <div className="d2-split-row">
        <section className="d2-panel">
          <h2 className="d2-subcard-title">
            {say('Module Learning Objectives', 'ఈ విభాగం నేర్చుకునే ముఖ్య లక్ష్యాలు')}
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

        <section
          className="d2-panel"
          style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}
        >
          <div>
            <span className="status-pill status-pill--teal" style={{ marginBottom: '10px' }}>
              {say('Recommended Next Chapter', 'తదుపరి సూచించిన అధ్యాయం')}
            </span>
            <h2 className="d2-subcard-title" style={{ marginBottom: '6px' }}>
              {recommendedChapter
                ? `${recommendedChapter.number}. ${copy(
                    publishedChapters.find((c) => c.id === recommendedChapter.id)?.[language]?.title ||
                      recommendedChapter.id
                  )}`
                : say('Chapter 01', 'అధ్యాయం 01')}
            </h2>
            {recommendedChapter && (
              <p className="hw-card-desc">
                {copy(recommendedChapter.definition)}
              </p>
            )}
          </div>
          <Link to={`${BASE}/chapter/${recommendedChapter?.id || 'hw-01'}`} className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
            <span>{say('Open Chapter', 'అధ్యాయం తెరవండి')}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>

      {/* Saved Bookmarks Quick Preview (if user saved any) */}
      {savedChaptersList.length > 0 && (
        <section className="d2-panel" aria-label={say('Saved chapters', 'సేవ్ చేసిన అధ్యాయాలు')}>
          <h2 className="d2-subcard-title" style={{ marginBottom: '10px' }}>
            {say('Saved Chapters', 'మీరు బుక్‌మార్క్ చేసిన అధ్యాయాలు')}
          </h2>
          <div className="mm-filter-pills">
            {savedChaptersList.map((ch) => (
              <Link
                key={ch.id}
                to={`${BASE}/chapter/${ch.id}`}
                className="mm-filter-pill"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
              >
                <Bookmark size={14} aria-hidden="true" />
                <span>
                  {ch.number}. {ch[language].title}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Curriculum Toolbar & Search */}
      <section className="hw-stack" id="hw-curriculum">
        <div className="hw-toolbar">
          <h2 className="d2-section-title" style={{ margin: 0 }}>
            {say('Complete 30-Chapter Curriculum', 'సంపూర్ణ 30 అధ్యాయాల పాఠ్యప్రణాళిక')}
          </h2>
          <label className="d2-search-wrap">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              className="d2-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={say('Search chapters...', 'అధ్యాయాలను వెతకండి...')}
              aria-label={say('Search chapters', 'అధ్యాయాలను వెతకండి')}
            />
          </label>
        </div>

        <div className="mm-filter-bar">
          <div className="mm-filter-pills" role="group" aria-label={say('Filter by level', 'స్థాయి ప్రకారం వడపోత')}>
            <button
              type="button"
              className={`mm-filter-pill ${selectedLevel === 'all' ? 'is-active' : ''}`}
              onClick={() => setSelectedLevel('all')}
            >
              {say('All Levels (30)', 'అన్ని స్థాయులు (30)')}
            </button>
            {learningLevels.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                className={`mm-filter-pill ${selectedLevel === String(lvl.id) ? 'is-active' : ''}`}
                onClick={() => setSelectedLevel(String(lvl.id))}
              >
                {say(`Level ${lvl.id}: ${lvl.title.en}`, `స్థాయి ${lvl.id}: ${lvl.title.te}`)}
              </button>
            ))}
          </div>

          <div className="mm-filter-pills" role="group" aria-label={say('Filter by status', 'స్థితి ప్రకారం వడపోత')}>
            <button
              type="button"
              className={`mm-filter-pill ${viewFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setViewFilter('all')}
            >
              {say('All Chapters', 'అన్నీ')}
            </button>
            <button
              type="button"
              className={`mm-filter-pill ${viewFilter === 'saved' ? 'is-active' : ''}`}
              onClick={() => setViewFilter('saved')}
            >
              {say(`Saved (${savedChaptersList.length})`, `సేవ్ చేసినవి (${savedChaptersList.length})`)}
            </button>
            <button
              type="button"
              className={`mm-filter-pill ${viewFilter === 'completed' ? 'is-active' : ''}`}
              onClick={() => setViewFilter('completed')}
            >
              {say(`Completed (${completedCount})`, `పూర్తయినవి (${completedCount})`)}
            </button>
          </div>
        </div>

        {filteredLevels.length === 0 && (
          <div className="mm-section-block">
            <p role="status" style={{ margin: 0, color: 'var(--text-secondary)' }}>
              {say('No chapters match your current filter.', 'మీరు వెతికిన అంశానికి సరిపోయే అధ్యాయం కనిపించలేదు.')}
            </p>
          </div>
        )}

        {filteredLevels.map((level) => (
          <section key={level.id} className="mm-section-block hw-stack" aria-labelledby={`hw-lvl-${level.id}`}>
            <div className="hw-toolbar">
              <h3 id={`hw-lvl-${level.id}`} className="mm-section-heading" style={{ marginBottom: 0 }}>
                {say(`Level ${level.id} · ${level.title.en}`, `స్థాయి ${level.id} · ${level.title.te}`)}
              </h3>
              <span className="status-pill status-pill--teal">
                {level.chapters.filter((ch) => completedSet.has(ch.id)).length} / {level.chapters.length}{' '}
                {say('completed', 'పూర్తయినవి')}
              </span>
            </div>

            <div className="hw-chapters-grid">
              {level.chapters.map((chapter) => {
                const lesson = publishedLessonMap.get(chapter.id);
                const isPublished = Boolean(lesson);
                const isCompleted = completedSet.has(chapter.id);
                const isBookmarked = bookmarkedSet.has(chapter.id);
                const readPct = isCompleted ? 100 : (progress.reading[chapter.id] || 0);
                const chapterTitle = chapter[language]?.title || chapter.en.title;
                const shortDesc = isPublished
                  ? copy(lesson.definition)
                  : say(
                      'Detailed bilingual chapter currently in preparation under Content First schedule.',
                      'సమగ్ర విద్యా అధ్యాయం ప్రస్తుతం తయారీలో ఉంది.'
                    );

                return (
                  <article
                    key={chapter.id}
                    className={`hw-card ${isCompleted ? 'is-complete' : ''} ${!isPublished ? 'is-upcoming' : ''}`}
                  >
                    <div>
                      <div className="hw-card-top">
                        <span className="hw-card-num">
                          {say(`Chapter ${chapter.number}`, `అధ్యాయం ${chapter.number}`)}
                        </span>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                          {isPublished && (
                            <span className="d2-lesson-duration">
                              <Clock size={13} aria-hidden="true" />
                              <span>
                                {lesson.minutes} {say('min', 'నిమి.')}
                              </span>
                            </span>
                          )}
                          {isBookmarked && (
                            <Bookmark
                              size={15}
                              fill="currentColor"
                              style={{ color: 'var(--accent-indigo)' }}
                              aria-label={say('Bookmarked', 'బుక్‌మార్క్ అయింది')}
                            />
                          )}
                        </div>
                      </div>

                      <h4 className="hw-card-title" style={{ marginTop: '8px' }}>
                        {chapterTitle}
                      </h4>
                      <p className="hw-card-desc" style={{ marginTop: '6px' }}>
                        {shortDesc}
                      </p>
                    </div>

                    <div>
                      {isPublished && (
                        <div style={{ marginBottom: '10px' }}>
                          <div className="d2-progress-track" aria-hidden="true">
                            <div className="d2-progress-fill" style={{ width: `${readPct}%` }} />
                          </div>
                        </div>
                      )}

                      <div className="hw-card-foot">
                        {isPublished ? (
                          <Link to={`${BASE}/chapter/${chapter.id}`} className="btn btn-secondary" style={{ width: '100%' }}>
                            {isCompleted && <CheckCircle2 size={15} aria-hidden="true" />}
                            <span>
                              {isCompleted
                                ? say('Review Chapter', 'మళ్లీ చదవండి')
                                : say('Open Chapter', 'అధ్యాయం చదవండి')}
                            </span>
                          </Link>
                        ) : (
                          <span className="status-pill" aria-disabled="true">
                            {say('Coming soon', 'రానుంది')}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </section>

      {/* Personal Notes Overview (if any exist) */}
      {progress.notes.length > 0 && (
        <section className="d2-panel" aria-label={say('Your saved notes', 'మీరు రాసుకున్న గమనికలు')}>
          <h2 className="d2-subcard-title" style={{ marginBottom: '12px' }}>
            {say('Recent Chapter Notes', 'ఇటీవలి అధ్యాయ నోట్స్')} ({progress.notes.length})
          </h2>
          <ul className="d2-items-list" style={{ gap: '8px' }}>
            {progress.notes.slice(-5).reverse().map((note) => (
              <li
                key={note.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg-surface-alt)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <Link
                    to={`${BASE}/chapter/${note.chapterId}`}
                    style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--accent-indigo)' }}
                  >
                    {note.chapterId.toUpperCase()}
                  </Link>
                  <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {note.text}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  aria-label={say('Delete note', 'నోట్ తొలగించండి')}
                  onClick={() => deleteNote(note.id)}
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
