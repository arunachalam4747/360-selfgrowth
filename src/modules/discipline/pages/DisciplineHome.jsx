import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CalendarClock,
  CheckCircle2,
  Compass,
  Flame,
  ListChecks,
  Search,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { DISCIPLINE_CATEGORIES, DISCIPLINE_CHAPTERS_META } from '../data/chaptersMeta';
import { DISCIPLINE_CHAPTERS, DISCIPLINE_CHAPTERS_BY_ID } from '../data/chapters';
import { DISCIPLINE_CHALLENGE_30 } from '../data/challenge30Data';
import { useDisciplineProgress } from '../hooks/useDisciplineProgress';
import LearningImage from '../../../components/common/LearningImage';
import { collectionImages } from '../../../data/learningImages';
import DisciplineProgress from '../components/DisciplineProgress';
import ChapterCard from '../../mind-mastery/components/ChapterCard';
import '../../mind-mastery/styles/mindMastery.css';
import '../styles/discipline.css';

const DAILY_DISCIPLINE_TIPS = [
  {
    te: 'పెద్ద లక్ష్యం కష్టంగా అనిపిస్తే, కేవలం 5 నిమిషాల “గజిబిజి మొదటి అడుగు” మాత్రమే వేయడానికి అంగీకరించండి.',
    en: 'Whenever a goal feels heavy today, permit yourself strictly a 5-minute rough first step.',
  },
  {
    te: 'మంచి అలవాటు వస్తువును కంటి ఎదురుగా (బల్ల మధ్యలో) ఉంచండి; డిస్ట్రాక్షన్ యాప్‌ను లోపలి ఫోల్డర్‌లోకి మార్చండి.',
    en: 'Place helpful habit tools plainly in sight; tuck distracting apps into deep folders.',
  },
  {
    te: 'ఒక రోజు అలవాటు తప్పినంత మాత్రాన ప్రయాణం ముగియదు — వరుసగా రెండు రోజులు తప్పకుండా సాధారణ 5 నిమిషాలతో తిరిగి రండి.',
    en: 'Missing once never erases your foundation — return gently with five calm minutes next day.',
  },
  {
    te: 'అత్యవసరం (Urgent) వేరు, ముఖ్యం (Important) వేరు! ఈ రోజు కనీసం 30 నిమిషాలు గడి 2 వృద్ధి పనికి ఇవ్వండి.',
    en: 'Loud urgency differs from real importance — give 30 calm minutes to Quadrant 2 growth today.',
  },
  {
    te: 'ఉత్సాహం (Motivation) అలలా తగ్గిన రోజున, మీ “10-నిమిషాల మెయింటెనెన్స్ మోడ్” ద్వారా నిలకడను కాపాడుకోండి.',
    en: 'On flat low-mood afternoons, protect steady momentum through a relaxed 10-minute maintenance mode.',
  },
  {
    te: 'రాత్రి నిద్ర మరియు విశ్రాంతిని త్యాగం చేస్తే ఏ క్రమశిక్షణా నిలువదు — శ్రమతో పాటు విశ్రాంతినీ గౌరవించండి.',
    en: 'Sleep and guilt-free rest fuel consistency — never squeeze rest out of your routine.',
  },
];

export default function DisciplineHome() {
  const { language } = useLanguage();
  const isTe = language === 'te';

  const {
    progress,
    todayKey,
    totalChapters,
    completedCount,
    overallPercent,
    recommendedChapterId,
    activeHabitsCount,
    todayHabitsCompleted,
    toggleHabitCompletion,
  } = useDisciplineProgress();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    document.title = isTe
      ? 'క్రమశిక్షణ మరియు అలవాట్ల నిర్మాణం | Self Growth 360'
      : 'Discipline and Habit Building | Self Growth 360';
    window.scrollTo(0, 0);
  }, [isTe]);

  const tipOfDay = DAILY_DISCIPLINE_TIPS[new Date().getDate() % DAILY_DISCIPLINE_TIPS.length];

  const continueChapterId =
    progress.lastOpenedChapterId &&
    DISCIPLINE_CHAPTERS_BY_ID[progress.lastOpenedChapterId]
      ? progress.lastOpenedChapterId
      : recommendedChapterId;

  const continueChapter =
    DISCIPLINE_CHAPTERS_BY_ID[continueChapterId] || DISCIPLINE_CHAPTERS[0];
  const recommendedChapter =
    DISCIPLINE_CHAPTERS_BY_ID[recommendedChapterId] || DISCIPLINE_CHAPTERS[0];

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DISCIPLINE_CHAPTERS_META.filter((meta) => {
      const ch = DISCIPLINE_CHAPTERS_BY_ID[meta.id];
      if (!ch) return false;
      if (selectedCategory === 'bookmarked' && !progress.bookmarkedChapters.includes(meta.id)) {
        return false;
      }
      if (selectedCategory === 'completed' && !progress.completedChapters.includes(meta.id)) {
        return false;
      }
      if (
        selectedCategory !== 'all' &&
        selectedCategory !== 'bookmarked' &&
        selectedCategory !== 'completed' &&
        meta.category !== selectedCategory
      ) {
        return false;
      }
      if (!q) return true;
      const content = isTe ? ch.te : ch.en;
      return (
        content.title.toLowerCase().includes(q) ||
        content.shortDesc.toLowerCase().includes(q) ||
        meta.number.includes(q)
      );
    });
  }, [
    searchQuery,
    selectedCategory,
    progress.bookmarkedChapters,
    progress.completedChapters,
    isTe,
  ]);

  const activeHabits = progress.habits.filter((h) => h.status === 'active').slice(0, 3);
  const activeRoutineItems = (progress.routines[progress.routineMode] || []).slice(0, 3);
  const nextChallengeDay =
    DISCIPLINE_CHALLENGE_30.find(
      (d) => !progress.challengeDaysDone.includes(d.day)
    ) || DISCIPLINE_CHALLENGE_30[0];

  const recentChapters = progress.readingHistory
    .map((h) => DISCIPLINE_CHAPTERS_BY_ID[h.chapterId])
    .filter(Boolean)
    .slice(0, 3);

  const bookmarkedChaptersList = progress.bookmarkedChapters
    .map((id) => DISCIPLINE_CHAPTERS_BY_ID[id])
    .filter(Boolean);

  const completedChaptersList = progress.completedChapters
    .map((id) => DISCIPLINE_CHAPTERS_BY_ID[id])
    .filter(Boolean);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{isTe ? 'డాష్‌బోర్డ్‌కు తిరిగి వెళ్ళండి' : 'Back to Dashboard'}</span>
        </Link>
      </div>

      {/* Hero Banner */}
      <section className="d2-welcome-banner" style={{ alignItems: 'center' }}>
        <div className="d2-welcome-content">
          <span className="mm-tag mm-tag--saved" style={{ marginBottom: '10px', display: 'inline-flex' }}>
            {isTe ? 'మాడ్యూల్ 02 · క్రమశిక్షణ & అలవాట్ల నిర్మాణం' : 'Module 02 · Discipline & Habit Building'}
          </span>
          <h1 className="d2-welcome-title" style={{ marginBottom: '10px' }}>
            {isTe
              ? 'చిన్న చిన్న మంచి పనులను నిరంతరం చేయడం ద్వారా జీవితంలో అర్థవంతమైన అభివృద్ధిని సాధించవచ్చు.'
              : 'Small actions, repeated consistently, create meaningful progress.'}
          </h1>
          <p className="d2-welcome-text" style={{ marginBottom: '16px' }}>
            {isTe
              ? 'కఠిన నియమాలతో కాకుండా — స్పష్టమైన సమయ నిర్వహణ, ప్రశాంత దినచర్యలు, అలవాటు చక్రాలు మరియు ఓర్పుతో జీవితకాల క్రమశిక్షణను నిర్మించుకోండి.'
              : 'Build calm, sustainable discipline through clear routines, habit science, balanced rest, and steady everyday actions — free of guilt or burnout.'}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <Link
              to={`/dashboard/modules/disciplineHabits/chapter/${continueChapter.id}`}
              className="btn btn-primary"
            >
              <span>
                {progress.startedChapters.length > 0
                  ? isTe
                    ? `కొనసాగించండి: అధ్యాయం ${continueChapter.number}`
                    : `Continue Learning: Chapter ${continueChapter.number}`
                  : isTe
                    ? 'అధ్యాయం 01 ప్రారంభించండి'
                    : 'Start Chapter 01'}
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <Link to="/dashboard/modules/disciplineHabits/habits" className="btn btn-secondary">
              <ListChecks size={16} aria-hidden="true" />
              <span>{isTe ? 'హ్యాబిట్ ట్రాకర్' : 'Habit Tracker'}</span>
            </Link>

            <Link to="/dashboard/modules/disciplineHabits/routine" className="btn btn-secondary">
              <CalendarClock size={16} aria-hidden="true" />
              <span>{isTe ? 'రొటీన్ ప్లానర్' : 'Routine Planner'}</span>
            </Link>
          </div>
        </div>

        <div style={{ maxWidth: '280px', width: '100%' }}>
          <LearningImage image={collectionImages.disciplineHabits} placement="cover" priority />
        </div>
      </section>

      {/* Overall Progress */}
      <DisciplineProgress
        completedCount={completedCount}
        totalChapters={totalChapters}
        overallPercent={overallPercent}
        startedCount={progress.startedChapters.length}
        bookmarkedCount={progress.bookmarkedChapters.length}
        todayHabitsCompleted={todayHabitsCompleted}
        activeHabitsCount={activeHabitsCount}
        challengeDaysCount={progress.challengeDaysDone.length}
      />

      {/* Module Learning Objectives + Daily Discipline Tip */}
      <div className="dh-tools-grid">
        <section className="d2-panel" style={{ padding: '20px' }}>
          <h2 className="d2-section-title" style={{ fontSize: '1.12rem', marginBottom: '10px' }}>
            {isTe ? 'ఈ మాడ్యూల్ ద్వారా మీరు నేర్చుకునేవి' : 'What You Will Master'}
          </h2>
          <ul className="d2-objectives-list">
            {(isTe
              ? [
                  'మెదడులో అలవాట్లు (Cue–Craving–Response–Reward) ఎలా ఏర్పడతాయో స్పష్టంగా తెలుసుకోవడం.',
                  'వాయిదా వేయడాన్ని అధిగమించి ప్రాధాన్యతల ప్రకారం రోజువారీ సమయాన్ని అమర్చుకోవడం.',
                  'అంతరాయాలను తగ్గించి, ఫోన్-బ్యాలెన్స్ మరియు లోతైన పని (Deep Work) అలవర్చుకోవడం.',
                  'ఆగిన రోజుల తర్వాత గిల్ట్ లేకుండా తిరిగి వచ్చి, అలసట లేని సుస్థిర జీవనశైలి నిర్మించుకోవడం.',
                ]
              : [
                  'Understand how Cue–Craving–Response–Reward habit loops form and reshape calmly.',
                  'Overcome procrastination with micro-starts and sort priorities with clarity.',
                  'Protect Deep Work focus blocks alongside balanced digital screen boundaries.',
                  'Recover guilt-free after interruptions and build an unhurried lifelong lifestyle.',
                ]
            ).map((obj) => (
              <li key={obj}>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="d2-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Sparkles size={18} style={{ color: 'var(--accent-teal)' }} aria-hidden="true" />
              <h2 className="d2-section-title" style={{ fontSize: '1.12rem', margin: 0 }}>
                {isTe ? 'నేటి క్రమశిక్షణ సూచన (Daily Tip)' : 'Daily Discipline Tip'}
              </h2>
            </div>
            <p style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: 1.7, margin: 0 }}>
              “{isTe ? tipOfDay.te : tipOfDay.en}”
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <Link to="/dashboard/modules/disciplineHabits/tools" className="btn btn-secondary">
              <Wrench size={15} aria-hidden="true" />
              <span>{isTe ? 'ఇంటరాక్టివ్ టూల్స్ తెరవండి' : 'Open Interactive Tools'}</span>
            </Link>
            <Link to="/dashboard/modules/disciplineHabits/challenge" className="btn btn-secondary">
              <Flame size={15} aria-hidden="true" />
              <span>{isTe ? '30-రోజుల సవాలు' : '30-Day Challenge'}</span>
            </Link>
          </div>
        </section>
      </div>

      {/* Live Interactive Previews: Habit Tracker, Routine Planner, Optional 30-Day Challenge */}
      <div className="d2-overview-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        <section className="d2-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', color: 'var(--text-primary)' }}>
              {isTe ? 'హ్యాబిట్ ట్రాకర్ ప్రివ్యూ' : 'Habit Tracker Preview'}
            </h3>
            <span className="mm-tag mm-tag--done">
              {todayHabitsCompleted}/{activeHabitsCount}
            </span>
          </div>

          {activeHabits.length === 0 ? (
            <p className="d2-muted-note" style={{ margin: 0 }}>
              {isTe
                ? 'మీ మొదటి 1–3 అలవాట్లను ప్రారంభించడానికి ట్రాకర్‌ను తెరవండి.'
                : 'Open the tracker to add 1–3 gentle starter habits.'}
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {activeHabits.map((h) => {
                const done = Boolean(h.completions && h.completions[todayKey]);
                return (
                  <button
                    key={h.id}
                    type="button"
                    className="btn btn-ghost"
                    style={{
                      justifyContent: 'flex-start',
                      padding: '6px 10px',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '8px',
                    }}
                    onClick={() => toggleHabitCompletion(h.id, todayKey)}
                  >
                    <CheckCircle2
                      size={15}
                      style={{ color: done ? 'var(--accent-teal)' : 'var(--text-muted)', flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <span style={{ fontSize: '0.88rem', textAlign: 'left' }}>{h.title}</span>
                  </button>
                );
              })}
            </div>
          )}

          <Link to="/dashboard/modules/disciplineHabits/habits" className="btn btn-secondary" style={{ marginTop: 'auto' }}>
            <span>{isTe ? 'ట్రాకర్‌కు వెళ్ళండి' : 'Manage Habits'}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </section>

        <section className="d2-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', color: 'var(--text-primary)' }}>
              {isTe ? 'దినచర్య ప్లానర్ ప్రివ్యూ' : 'Routine Planner Preview'}
            </h3>
            <span className="mm-tag mm-tag--saved">
              {progress.routineMode === 'weekday'
                ? isTe
                  ? 'పని దినం'
                  : 'Weekday'
                : isTe
                  ? 'వారాంతం'
                  : 'Weekend'}
            </span>
          </div>

          {activeRoutineItems.length === 0 ? (
            <p className="d2-muted-note" style={{ margin: 0 }}>
              {isTe
                ? 'ఉదయం నుండి రాత్రి వరకు బఫర్‌తో మీ దినచర్యను అమర్చుకోండి.'
                : 'Build calm weekday and weekend time blocks with buffers.'}
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {activeRoutineItems.map((rt) => (
                <div
                  key={rt.id}
                  style={{
                    fontSize: '0.86rem',
                    padding: '6px 10px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--bg-surface-alt)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <strong>{rt.startTime}</strong> · {rt.title}
                </div>
              ))}
            </div>
          )}

          <Link to="/dashboard/modules/disciplineHabits/routine" className="btn btn-secondary" style={{ marginTop: 'auto' }}>
            <span>{isTe ? 'దినచర్య తెరవండి' : 'Open Routine Planner'}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </section>

        <section className="d2-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', color: 'var(--text-primary)' }}>
              {isTe ? '30-రోజుల సవాలు (ఐచ్ఛికం)' : 'Optional 30-Day Challenge'}
            </h3>
            <span className="mm-tag mm-tag--saved">{progress.challengeDaysDone.length}/30</span>
          </div>

          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <strong>
              {isTe ? `రోజు ${nextChallengeDay.day}: ` : `Day ${nextChallengeDay.day}: `}
            </strong>
            {isTe ? nextChallengeDay.te.title : nextChallengeDay.en.title}
          </p>
          <p className="d2-muted-note" style={{ margin: 0 }}>
            {isTe ? nextChallengeDay.te.explanation : nextChallengeDay.en.explanation}
          </p>

          <Link to="/dashboard/modules/disciplineHabits/challenge" className="btn btn-secondary" style={{ marginTop: 'auto' }}>
            <span>{isTe ? 'సవాలు చూడండి' : 'Explore Challenge'}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </section>
      </div>

      {/* Recommended Next, Recently Opened, Bookmarked & Completed Highlights */}
      <section className="d2-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="dh-tools-grid">
          <div className="d2-list-card" style={{ flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Compass size={17} style={{ color: 'var(--brand-accent)' }} aria-hidden="true" />
              <strong style={{ color: 'var(--text-primary)' }}>
                {isTe ? 'మీకు సూచించిన తదుపరి అధ్యాయం' : 'Recommended Next Chapter'}
              </strong>
            </div>
            <p style={{ margin: 0, fontWeight: 600, color: 'var(--text-primary)' }}>
              {isTe
                ? `${recommendedChapter.number}. ${recommendedChapter.te.title}`
                : `${recommendedChapter.number}. ${recommendedChapter.en.title}`}
            </p>
            <p className="d2-muted-note" style={{ margin: 0 }}>
              {isTe ? recommendedChapter.te.shortDesc : recommendedChapter.en.shortDesc}
            </p>
            <Link
              to={`/dashboard/modules/disciplineHabits/chapter/${recommendedChapter.id}`}
              className="btn btn-primary"
              style={{ alignSelf: 'flex-start', marginTop: '4px' }}
            >
              <span>{isTe ? 'చదవడం ప్రారంభించండి' : 'Start Reading'}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="d2-list-card" style={{ flexDirection: 'column', gap: '10px' }}>
            <strong style={{ color: 'var(--text-primary)' }}>
              {isTe ? 'ఇటీవల తెరిచిన & సేవ్ చేసినవి' : 'Recent History & Quick Stats'}
            </strong>
            {recentChapters.length === 0 ? (
              <p className="d2-muted-note" style={{ margin: 0 }}>
                {isTe
                  ? 'మీరు అధ్యాయాలు చదవడం ప్రారంభించాక, ఇటీవల తెరిచినవి ఇక్కడ కనిపిస్తాయి.'
                  : 'Your recently opened chapters will appear here once you begin.'}
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {recentChapters.map((rc) => (
                  <Link
                    key={rc.id}
                    to={`/dashboard/modules/disciplineHabits/chapter/${rc.id}`}
                    className="d2-related-link"
                    style={{ padding: '6px 10px' }}
                  >
                    <span>
                      {rc.number}. {isTe ? rc.te.title : rc.en.title}
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: 'auto' }}>
              <span className="mm-tag mm-tag--saved">
                <Bookmark size={12} aria-hidden="true" />{' '}
                {isTe
                  ? `సేవ్ చేసినవి: ${bookmarkedChaptersList.length}`
                  : `Bookmarked: ${bookmarkedChaptersList.length}`}
              </span>
              <span className="mm-tag mm-tag--done">
                <CheckCircle2 size={12} aria-hidden="true" />{' '}
                {isTe
                  ? `పూర్తయినవి: ${completedChaptersList.length}`
                  : `Completed: ${completedChaptersList.length}`}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter Search & Category Filters */}
      <section className="d2-panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <h2 className="d2-section-title" style={{ margin: 0 }}>
            {isTe ? 'అన్ని 25 అధ్యాయాలు' : 'Explore All 25 Chapters'}
          </h2>

          <div className="d2-search-wrap" style={{ maxWidth: '340px', width: '100%' }}>
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              className="d2-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isTe ? 'అధ్యాయం పేరు లేదా అంశం వెతకండి...' : 'Search chapters or topics...'
              }
              aria-label={isTe ? 'అధ్యాయాల శోధన' : 'Search chapters'}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {DISCIPLINE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`d2-filter-chip ${selectedCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {isTe ? cat.labelTe : cat.labelEn}
            </button>
          ))}
          <button
            type="button"
            className={`d2-filter-chip ${selectedCategory === 'bookmarked' ? 'is-active' : ''}`}
            onClick={() => setSelectedCategory('bookmarked')}
          >
            {isTe ? `సేవ్ చేసినవి (${bookmarkedChaptersList.length})` : `Bookmarked (${bookmarkedChaptersList.length})`}
          </button>
          <button
            type="button"
            className={`d2-filter-chip ${selectedCategory === 'completed' ? 'is-active' : ''}`}
            onClick={() => setSelectedCategory('completed')}
          >
            {isTe ? `పూర్తయినవి (${completedChaptersList.length})` : `Completed (${completedChaptersList.length})`}
          </button>
        </div>
      </section>

      {/* Chapter Grid */}
      {filteredChapters.length === 0 ? (
        <section className="d2-panel">
          <p className="d2-muted-note" style={{ margin: 0 }}>
            {isTe
              ? 'మీ శోధనకు సరిపోయే అధ్యాయాలు కనుగొనబడలేదు. దయచేసి వేరే ఫిల్టర్ ఎంచుకోండి.'
              : 'No chapters matched your search or filter. Try clearing the search box.'}
          </p>
        </section>
      ) : (
        <div className="mm-chapters-grid">
          {filteredChapters.map((meta) => {
            const chapter = DISCIPLINE_CHAPTERS_BY_ID[meta.id];
            return (
              <ChapterCard
                key={meta.id}
                meta={meta}
                chapter={chapter}
                isCompleted={progress.completedChapters.includes(meta.id)}
                isBookmarked={progress.bookmarkedChapters.includes(meta.id)}
                readingPercent={progress.readingPositions[meta.id] || 0}
                quizScore={progress.quizResults[meta.id] || null}
                basePath="/dashboard/modules/disciplineHabits/chapter"
                showObjectives
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
