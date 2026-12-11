import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { BASE, publishedChapters } from '../data/catalog';
import { chapters } from '../data/chapters';

export default function BadHabitsHome({ learning }) {
  const { language } = useLanguage();
  const te = language === 'te';
  const say = (en, teText) => (te ? teText : en);
  const copy = (item) => (!item ? '' : typeof item === 'string' ? item : item[language] || item.en || '');

  const { progress, completedCount, totalCount, overallPercent, deleteNote } = learning;

  const chapterMap = useMemo(() => {
    const map = new Map();
    chapters.forEach((ch) => map.set(ch.id, ch));
    return map;
  }, []);

  const title = say(
    'Bad Habits Recovery — Self Growth 360',
    'చెడు అలవాట్ల నుండి విముక్తి — Self Growth 360'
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
    'bh-1';

  const objectives = te
    ? [
        'అసహాయక అలవాట్లను ప్రేరేపించే అంతర్గత భావాలు, అలసట మరియు పరిసర ట్రిగ్గర్లను స్వీయ నింద లేకుండా గుర్తించడం',
        'కేవలం మనోబలంతో ఆపుకోవడానికి బదులు అవసరానికి సరిపోయే ఆరోగ్యకర ప్రత్యామ్నాయ అలవాట్లను నిర్మించుకోవడం',
        'ఒకరోజు పొరపాటు జరిగినా అపరాధ భావం లేకుండా తక్షణమే చిన్న మంచి అడుగుతో తిరిగి ప్రారంభించడం',
      ]
    : [
        'Identify internal feelings, fatigue signals, and environmental triggers behind unhelpful habits without self-blame',
        'Replace empty willpower battles with realistic, need-matched healthy alternatives and calm room adjustments',
        'Restart gently after unexpected setbacks without toxic guilt, while knowing when to invite professional care',
      ];

  const savedChapters = useMemo(
    () => publishedChapters.filter((ch) => bookmarkedSet.has(ch.id)),
    [bookmarkedSet]
  );

  return (
    <div className="bh-stack">
      {/* Hero Banner */}
      <section className="bh-hero" aria-labelledby="bh-hero-title">
        <div>
          <span className="section-badge">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>
              {say(
                'Bad Habits Recovery · 3 Core Chapters',
                'చెడు అలవాట్ల నుండి విముక్తి · 3 ముఖ్య అధ్యాయాలు'
              )}
            </span>
          </span>

          <h1 id="bh-hero-title" className="d2-welcome-title">
            {say(
              'Notice Triggers, Swap Habits Gently, and Restart Without Guilt.',
              'ట్రిగ్గర్లను గుర్తించండి, మంచి ప్రత్యామ్నాయాన్ని ఎంచుకోండి, అపరాధ భావం లేకుండా ముందుకు సాగండి.'
            )}
          </h1>

          <p className="bh-hero-lead">
            {say(
              'Explore three practical, evidence-informed book-style chapters designed to help you understand why unhelpful habits repeat, replace them kindly without exhausting willpower, and recover smoothly after imperfect days. Educational guidance only — not medical diagnosis or treatment.',
              'చెడు అలవాట్లు ఎందుకు పునరావృతమవుతాయో అర్థం చేసుకొని, వాటి స్థానంలో మంచి పనులను ఎలా అమర్చుకోవాలో, మరియు ఒకరోజు తప్పినా నిరాశ లేకుండా తిరిగి ఎలా ప్రారంభించాలో వివరించే మూడు లోతైన పుస్తక శైలి అధ్యాయాలను చదవండి.'
            )}
          </p>

          <div className="bh-actions">
            <Link to={`${BASE}/chapter/${resumeChapterId}`} className="btn btn-primary">
              <span>
                {progress.lastOpenedChapterId && chapterMap.has(progress.lastOpenedChapterId)
                  ? say('Continue Reading', 'చదవడం కొనసాగించండి')
                  : say('Start Chapter 01', 'మొదటి అధ్యాయం చదవండి')}
              </span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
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
      <section className="d2-panel" aria-labelledby="bh-objectives-heading">
        <h2 id="bh-objectives-heading" className="d2-subcard-title">
          {say('What You Will Learn Across These 3 Chapters', 'ఈ 3 అధ్యాయాలలో మీరు నేర్చుకునే అంశాలు')}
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

      {/* Saved Bookmarks & Notes if present */}
      {(savedChapters.length > 0 || progress.notes.length > 0) && (
        <section className="d2-panel">
          <h2 className="d2-subcard-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bookmark size={18} style={{ color: 'var(--accent-purple)' }} aria-hidden="true" />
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
                      <strong style={{ display: 'block', fontSize: '0.82rem', color: 'var(--accent-purple)' }}>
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

      {/* Three Chapter Cards */}
      <section className="bh-stack" aria-labelledby="bh-chapters-heading">
        <h2 id="bh-chapters-heading" className="mm-section-heading" style={{ marginBottom: 0 }}>
          {say('Three Core Chapters', 'మూడు ముఖ్య అధ్యాయాలు')}
        </h2>

        <div className="bh-chapters-grid">
          {publishedChapters.map((meta) => {
            const ch = chapterMap.get(meta.id);
            const chTitle = meta[language]?.title || meta.en.title;
            const chDesc = meta[language]?.shortDesc || meta.en.shortDesc;
            const isCompleted = completedSet.has(meta.id);
            const isBookmarked = bookmarkedSet.has(meta.id);
            const readPct = isCompleted ? 100 : progress.reading[meta.id] || 0;

            return (
              <article
                key={meta.id}
                className={`bh-chapter-card ${isCompleted ? 'is-completed' : ''}`}
              >
                <div className="bh-card-top">
                  <span className="bh-card-num">
                    {say(`Chapter ${meta.number}`, `అధ్యాయం ${meta.number}`)}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {isBookmarked && (
                      <Bookmark
                        size={16}
                        style={{ color: 'var(--accent-purple)' }}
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

                <h3 className="bh-card-title">{chTitle}</h3>
                <p className="bh-card-desc">{chDesc}</p>

                <div className="d2-module-progress-block">
                  <div className="d2-module-progress-meta">
                    <span>
                      {isCompleted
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

                <div className="bh-card-meta">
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
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
