import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Search,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { BASE, publishedChapters } from '../data/catalog';
import { chapters } from '../data/chapters';

export default function CareerHome({ learning }) {
  const { language } = useLanguage();
  const te = language === 'te';
  const say = (en, teText) => (te ? teText : en);
  const copy = (item) => (!item ? '' : typeof item === 'string' ? item : item[language] || item.en || '');

  const [query, setQuery] = useState('');
  const { progress, completedCount, totalCount, overallPercent, deleteNote } = learning;

  const chapterMap = useMemo(() => {
    const map = new Map();
    chapters.forEach((ch) => map.set(ch.id, ch));
    return map;
  }, []);

  const title = say(
    'Career and Skill Development — Self Growth 360',
    'కెరీర్ & నైపుణ్యాభివృద్ధి — Self Growth 360'
  );

  useEffect(() => {
    document.title = title;
  }, [title]);

  const completedSet = new Set(progress.completed);
  const bookmarkedSet = new Set(progress.bookmarks);

  const recommendedChapter =
    chapters.find((ch) => !completedSet.has(ch.id)) || chapters[0];
  const resumeChapterId =
    (progress.lastOpenedChapterId && chapterMap.has(progress.lastOpenedChapterId)
      ? progress.lastOpenedChapterId
      : null) ||
    recommendedChapter?.id ||
    'csd-1';

  const objectives = te
    ? [
        'వ్యక్తిగత ఆసక్తులు మరియు బలాలను గుర్తించి, వాస్తవిక కెరీర్ లక్ష్యాలతో క్రమపద్ధతిలో కొత్త నైపుణ్యాలను నేర్చుకోవడం',
        'సమయపాలన, డిజిటల్ అక్షరాస్యత, స్పష్టమైన కమ్యూనికేషన్ మరియు బాధ్యతాయుతమైన కృత్రిమ మేధస్సు (ఏఐ) వినియోగాన్ని సాధన చేయడం',
        'పనిలో విశ్వసనీయత, సమస్య పరిష్కారం, మార్పులకు అనుకూలత మరియు వృత్తిపరమైన ప్రవర్తనను పెంపొందించడం',
        'చిన్న ఆచరణాత్మక ప్రాజెక్టులు తయారుచేసి ఇంటర్వ్యూలలో వాటిని స్పష్టంగా వివరించడం ద్వారా స్థిరమైన నైపుణ్య వృద్ధి సాధించడం',
      ]
    : [
        'Explore career possibilities around personal interests and strengths, breaking skills into steady daily learning steps',
        'Strengthen core digital literacy, time management, workplace communication, and ethical, verified use of AI tools',
        'Build trustworthy reliability, calm adaptability, collaborative problem-solving, and healthy personal boundaries at work',
        'Move past passive tutorials by creating practical mini-projects and explaining them clearly in interviews',
      ];

  const visibleChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return publishedChapters;
    return publishedChapters.filter((meta) => {
      const chTitle = (meta[language]?.title || meta.en.title).toLowerCase();
      const chDesc = (meta[language]?.shortDesc || meta.en.shortDesc).toLowerCase();
      return chTitle.includes(q) || chDesc.includes(q) || meta.number.includes(q);
    });
  }, [query, language]);

  const savedChapters = useMemo(
    () =>
      publishedChapters.filter(
        (ch) => bookmarkedSet.has(ch.id) && chapterMap.has(ch.id)
      ),
    [bookmarkedSet, chapterMap]
  );

  return (
    <div className="csd-stack">
      {/* Hero Banner */}
      <section className="csd-hero" aria-labelledby="csd-hero-title">
        <div>
          <span className="section-badge">
            <Briefcase size={14} aria-hidden="true" />
            <span>
              {say(
                'Career and Skill Development · 3 Core Chapters',
                'కెరీర్ & నైపుణ్యాభివృద్ధి · 3 ముఖ్య అధ్యాయాలు'
              )}
            </span>
          </span>

          <h1 id="csd-hero-title" className="d2-welcome-title">
            {say(
              'Learn With Structure, Work With Ownership, and Build Practical Projects.',
              'క్రమపద్ధతితో నేర్చుకోండి, బాధ్యతతో పనిచేయండి, చిన్న ప్రాజెక్టులతో మీ నైపుణ్యాన్ని నిరూపించుకోండి.'
            )}
          </h1>

          <p className="csd-hero-lead">
            {say(
              'Build genuine career readiness through three foundational book-style chapters covering structured skill planning, workplace reliability and professional conduct, and hands-on mini-project building. Realistic career guidance without exaggerated job or income guarantees.',
              'కొత్త నైపుణ్యాల ప్రణాళిక, పనిలో విశ్వసనీయత మరియు వృత్తిపరమైన ప్రవర్తన, మరియు చిన్న ప్రాజెక్టుల నిర్మాణం అనే మూడు ముఖ్య అధ్యాయాల ద్వారా వాస్తవిక కెరీర్ సంసిద్ధతను పెంచుకోండి.'
            )}
          </p>

          <div className="csd-actions">
            {chapterMap.has(resumeChapterId) && (
              <Link to={`${BASE}/chapter/${resumeChapterId}`} className="btn btn-primary">
                <span>
                  {progress.lastOpenedChapterId && chapterMap.has(progress.lastOpenedChapterId)
                    ? say('Continue Reading', 'చదవడం కొనసాగించండి')
                    : say('Start Chapter 01', 'మొదటి అధ్యాయం చదవండి')}
                </span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Progress & Summary Stats */}
      <section className="mm-stats-strip" aria-label={say('Reading progress overview', 'పఠన ప్రగతి వివరాలు')}>
        <div className="mm-stat-card">
          <div className="mm-stat-card-value">{completedCount} / {totalCount}</div>
          <div className="mm-stat-card-label">{say('Chapters Completed', 'పూర్తయిన అధ్యాయాలు')}</div>
        </div>
        <div className="mm-stat-card">
          <div className="mm-stat-card-value">{overallPercent}%</div>
          <div className="mm-stat-card-label">{say('Module Progress', 'మాడ్యూల్ ప్రగతి')}</div>
        </div>
        <div className="mm-stat-card">
          <div className="mm-stat-card-value">{progress.bookmarks.length}</div>
          <div className="mm-stat-card-label">{say('Bookmarked Chapters', 'సేవ్ చేసిన అధ్యాయాలు')}</div>
        </div>
        <div className="mm-stat-card">
          <div className="mm-stat-card-value">{progress.notes.length}</div>
          <div className="mm-stat-card-label">{say('Personal Notes', 'వ్యక్తిగత నోట్స్')}</div>
        </div>
      </section>

      {/* Learning Objectives */}
      <section className="d2-panel" aria-labelledby="csd-objectives-heading">
        <h2 id="csd-objectives-heading" className="d2-subcard-title">
          {say('Module Learning Objectives', 'మాడ్యూల్ అభ్యాస లక్ష్యాలు')}
        </h2>
        <ul className="d2-objectives-list">
          {objectives.map((item) => (
            <li key={item}>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Saved Bookmarks & Notes */}
      {(savedChapters.length > 0 || progress.notes.length > 0) && (
        <section className="d2-panel">
          <h2 className="d2-subcard-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bookmark size={18} style={{ color: 'var(--accent-indigo)' }} aria-hidden="true" />
            <span>{say('Your Saved Bookmarks & Notes', 'మీరు సేవ్ చేసిన అధ్యాయాలు & నోట్స్')}</span>
          </h2>

          {savedChapters.length > 0 && (
            <div className="mm-filter-pills" style={{ marginBottom: progress.notes.length > 0 ? '14px' : 0 }}>
              {savedChapters.map((ch) => (
                <Link key={ch.id} to={`${BASE}/chapter/${ch.id}`} className="mm-filter-pill">
                  {ch.number}. {copy(ch[language]?.title || ch.en.title)}
                </Link>
              ))}
            </div>
          )}

          {progress.notes.length > 0 && (
            <ul className="d2-items-list" style={{ gap: '8px' }}>
              {progress.notes.slice(0, 5).map((note) => {
                const ch = publishedChapters.find((c) => c.id === note.chapterId);
                return (
                  <li key={note.id} className="d2-list-card">
                    <div style={{ flex: 1 }}>
                      <strong style={{ display: 'block', fontSize: '0.82rem', color: 'var(--accent-indigo)' }}>
                        {ch ? `${ch.number}. ${copy(ch[language]?.title || ch.en.title)}` : note.chapterId}
                      </strong>
                      <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                        {note.text}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="d2-act-remove-btn"
                      aria-label={say('Delete note', 'నోట్ తొలగించండి')}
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

      {/* Search & Chapter Cards */}
      <section className="csd-stack" aria-labelledby="csd-chapters-heading">
        <div className="d2-panel mm-filter-bar" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 id="csd-chapters-heading" className="mm-section-heading" style={{ margin: 0 }}>
            {say('Core Chapters (3)', 'ముఖ్య అధ్యాయాలు (3)')}
          </h2>

          <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: '380px' }}>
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
              placeholder={say('Search chapters...', 'అధ్యాయాలను వెతకండి...')}
              aria-label={say('Search chapters', 'అధ్యాయాలను వెతకండి')}
            />
          </div>
        </div>

        <div className="csd-chapters-grid">
          {visibleChapters.map((meta) => {
            const ch = chapterMap.get(meta.id);
            const chTitle = meta[language]?.title || meta.en.title;
            const chDesc = meta[language]?.shortDesc || meta.en.shortDesc;
            const isCompleted = completedSet.has(meta.id);
            const isBookmarked = bookmarkedSet.has(meta.id);
            const readPct = isCompleted ? 100 : progress.reading[meta.id] || 0;

            return (
              <article
                key={meta.id}
                className={`csd-chapter-card ${isCompleted ? 'is-completed' : ''}`}
              >
                <div className="csd-card-top">
                  <span className="csd-card-num">
                    {say(`Chapter ${meta.number}`, `అధ్యాయం ${meta.number}`)}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {isBookmarked && (
                      <Bookmark
                        size={16}
                        style={{ color: 'var(--accent-indigo)' }}
                        aria-label={say('Bookmarked', 'సేవ్ చేయబడింది')}
                      />
                    )}
                    {isCompleted && (
                      <CheckCircle2
                        size={18}
                        style={{ color: 'var(--accent-teal)' }}
                        aria-label={say('Completed', 'పూర్తయింది')}
                      />
                    )}
                  </div>
                </div>

                <h3 className="csd-card-title">{chTitle}</h3>
                <p className="csd-card-desc">{chDesc}</p>

                <div className="d2-module-progress-block">
                  <div className="d2-module-progress-meta">
                    <span>
                      {!ch
                        ? say('Preparing content', 'సిద్ధమవుతోంది')
                        : isCompleted
                        ? say('Completed', 'పూర్తయింది')
                        : readPct > 0
                        ? say(`Reading ${readPct}%`, `పఠనం ${readPct}%`)
                        : say('Not started', 'ప్రారంభించలేదు')}
                    </span>
                    {ch && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={13} aria-hidden="true" />
                        <span>{ch.minutes} {say('min read', 'నిమి.')}</span>
                      </span>
                    )}
                  </div>
                  <div className="d2-progress-track" aria-hidden="true">
                    <div className="d2-progress-fill" style={{ width: `${readPct}%` }} />
                  </div>
                </div>

                <div className="csd-card-meta">
                  {ch ? (
                    <Link
                      to={`${BASE}/chapter/${meta.id}`}
                      className="btn btn-primary"
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      <BookOpen size={16} aria-hidden="true" />
                      <span>
                        {isCompleted
                          ? say('Read Again', 'మళ్లీ చదవండి')
                          : say('Open Chapter', 'అధ్యాయం తెరవండి')}
                      </span>
                    </Link>
                  ) : (
                    <span className="status-pill" style={{ width: '100%', justifyContent: 'center' }}>
                      {say('Coming Soon', 'త్వరలో అందుబాటులోకి వస్తుంది')}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {visibleChapters.length === 0 && (
          <div className="d2-panel" style={{ textAlign: 'center', padding: '28px' }}>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              {say('No matching chapter found for your search.', 'మీ శోధనకు సరిపోయే అధ్యాయం కనిపించలేదు.')}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
