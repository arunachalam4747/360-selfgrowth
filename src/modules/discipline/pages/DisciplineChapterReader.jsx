import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  List,
} from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import {
  DISCIPLINE_CHAPTERS_BY_ID,
  DISCIPLINE_CHAPTERS_LIST,
} from '../data/chapters';
import { useDisciplineProgress } from '../hooks/useDisciplineProgress';
import LearningImage from '../../../components/common/LearningImage';
import { getChapterImage } from '../../../data/learningImages';
import ChapterScene from '../../../components/common/ChapterScene';
import ChapterSidebar from '../../mind-mastery/components/ChapterSidebar';
import TableOfContents from '../../mind-mastery/components/TableOfContents';
import StoryCard from '../../mind-mastery/components/StoryCard';
import ConceptDiagram from '../../mind-mastery/components/ConceptDiagram';
import ExerciseCard from '../../mind-mastery/components/ExerciseCard';
import InteractiveQuiz from '../../mind-mastery/components/InteractiveQuiz';
import AudioReader from '../../mind-mastery/components/AudioReader';
import ReadingProgress from '../../mind-mastery/components/ReadingProgress';
import BookmarkButton from '../../mind-mastery/components/BookmarkButton';
import PersonalNotes from '../../mind-mastery/components/PersonalNotes';
import ChapterSummary from '../../mind-mastery/components/ChapterSummary';
import NotFoundPage from '../../../pages/NotFoundPage';
import '../../mind-mastery/styles/mindMastery.css';
import '../styles/discipline.css';

export default function DisciplineChapterReader() {
  const { chapterId } = useParams();
  const { language } = useLanguage();
  const {
    progress,
    markChapterVisited,
    toggleChapterComplete,
    updateReadingPosition,
    toggleBookmarkChapter,
    toggleFavoriteStory,
    toggleSavedAffirmation,
    toggleExerciseComplete,
    saveQuizResult,
    addNote,
    updateNote,
    deleteNote,
  } = useDisciplineProgress();

  const [mobileChaptersOpen, setMobileChaptersOpen] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const chapterIndex = DISCIPLINE_CHAPTERS_LIST.findIndex(
    (c) => c.id === chapterId
  );
  const chapter = DISCIPLINE_CHAPTERS_BY_ID[chapterId];

  useEffect(() => {
    if (!chapter) return;
    const copy = language === 'te' ? chapter.te : chapter.en;
    document.title = `${chapter.number}. ${copy.title} — Self Growth 360`;
    window.scrollTo(0, 0);
    markChapterVisited(chapter.id);
    setMobileChaptersOpen(false);
    setMobileTocOpen(false);
  }, [chapter, language, markChapterVisited]);

  useEffect(() => {
    if (!chapter) return undefined;
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.min(100, Math.round((window.scrollY / docHeight) * 100));
      if (pct > 5) {
        updateReadingPosition(chapter.id, pct);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [chapter, updateReadingPosition]);

  if (!chapter) {
    return <NotFoundPage />;
  }

  const c = language === 'te' ? chapter.te : chapter.en;
  const otherLang = language === 'te' ? chapter.en : chapter.te;
  const isCompleted = progress.completedChapters.includes(chapter.id);
  const isBookmarked = progress.bookmarkedChapters.includes(chapter.id);
  const readingPercent = progress.readingPositions[chapter.id] || 0;

  const prevChapter =
    chapterIndex > 0 ? DISCIPLINE_CHAPTERS_LIST[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex < DISCIPLINE_CHAPTERS_LIST.length - 1
      ? DISCIPLINE_CHAPTERS_LIST[chapterIndex + 1]
      : null;

  const tocSections = [
    { id: 'sec-intro', label: language === 'te' ? '1–3. పరిచయం & వివరణ' : '1–3. Intro & Explanation' },
    { id: 'sec-science', label: language === 'te' ? '4–7. శాస్త్రీయత & అడ్డంకులు' : '4–7. Science & Obstacles' },
    { id: 'sec-examples', label: language === 'te' ? '8. 5 రోజువారీ ఉదాహరణలు' : '8. 5 Everyday Examples' },
    { id: 'sec-stories', label: language === 'te' ? '9. 2 విద్యా కథలు' : '9. 2 Original Stories' },
    { id: 'sec-diagram', label: language === 'te' ? '11. దృశ్య చిత్రం' : '11. Concept Diagram' },
    { id: 'sec-strategies', label: language === 'te' ? '12–13. అపోహలు & వ్యూహాలు' : '12–13. Myths & Strategies' },
    { id: 'sec-exercises', label: language === 'te' ? '14. 5 అభ్యాసాలు' : '14. 5 Practical Exercises' },
    { id: 'sec-application', label: language === 'te' ? '15–17. ఆచరణ & స్వీయ ప్రశ్నలు' : '15–17. Daily Steps & Reflection' },
    { id: 'sec-quiz', label: language === 'te' ? '18. 10 క్విజ్ ప్రశ్నలు' : '18. 10 Quiz Questions' },
    { id: 'sec-summary', label: language === 'te' ? '19–22. సారాంశం & అనుబంధాలు' : '19–22. Summary & Related' },
  ];

  const readAloudText = [
    c.title,
    c.introduction,
    c.definition,
    ...c.detailedExplanation,
    c.scientificExplanation,
    c.summary,
  ].join('. ');

  const enrichedAffirmations = c.affirmations.map((text, idx) => ({
    text,
    altOtherLangTe: language === 'te' ? text : otherLang.affirmations[idx],
    altOtherLangEn: language === 'en' ? text : otherLang.affirmations[idx],
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
        <Link to="/dashboard/modules/disciplineHabits" className="d2-back-link" style={{ margin: 0 }}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>
            {language === 'te'
              ? 'క్రమశిక్షణ & అలవాట్ల హోమ్‌కు వెళ్ళండి'
              : 'Back to Discipline & Habits'}
          </span>
        </Link>

        <div className="mm-reader-mobile-toggles">
          <button
            type="button"
            className="btn btn-secondary"
            aria-expanded={mobileChaptersOpen}
            onClick={() => setMobileChaptersOpen((p) => !p)}
          >
            <BookOpen size={15} aria-hidden="true" />
            <span>{language === 'te' ? '25 అధ్యాయాలు' : '25 Chapters'}</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            aria-expanded={mobileTocOpen}
            onClick={() => setMobileTocOpen((p) => !p)}
          >
            <List size={15} aria-hidden="true" />
            <span>{language === 'te' ? 'విషయ సూచిక & నోట్స్' : 'Contents & Notes'}</span>
          </button>
        </div>
      </div>

      <div className="mm-reader-layout">
        {/* LEFT SIDEBAR */}
        <aside className={`mm-reader-aside ${mobileChaptersOpen ? 'is-open' : ''}`}>
          <ChapterSidebar
            chapters={DISCIPLINE_CHAPTERS_LIST}
            currentChapterId={chapter.id}
            completedChapters={progress.completedChapters}
            onSelect={() => setMobileChaptersOpen(false)}
            basePath="/dashboard/modules/disciplineHabits/chapter"
            headingTe="అధ్యాయాల జాబితా (25)"
            headingEn="Chapters (25)"
          />
        </aside>

        {/* MAIN READING AREA */}
        <div className="mm-reader-main">
          <article className="mm-section-block">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '12px' }}>
              <span className="section-badge">
                {language === 'te' ? `అధ్యాయం ${chapter.number}` : `Chapter ${chapter.number}`}
              </span>
              <span className="d2-lesson-duration">
                <Clock size={14} aria-hidden="true" />
                <span>
                  {chapter.readingTimeMin} {language === 'te' ? 'నిమి. చదివే సమయం' : 'min read'}
                </span>
              </span>
            </div>

            <h1 className="d2-welcome-title" style={{ marginBottom: '16px' }}>
              {c.title}
            </h1>

            <LearningImage image={getChapterImage(chapter.id)} placement="hero" priority />

            <div style={{ marginTop: '16px' }}>
              <h2 className="d2-subcard-title" style={{ marginBottom: '8px' }}>
                {language === 'te' ? 'నేర్చుకునే లక్ష్యాలు' : 'Learning Objectives'}
              </h2>
              <ul className="d2-objectives-list">
                {c.objectives.map((obj) => (
                  <li key={obj}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <AudioReader textToRead={readAloudText} />

          {/* Sections 1, 2, 3 */}
          <section className="mm-section-block mm-prose" id="sec-intro">
            <h2 className="mm-section-heading">
              {language === 'te' ? '1. పరిచయం' : '1. Introduction'}
            </h2>
            <p>{c.introduction}</p>

            <div className="mm-callout">
              <h3 style={{ margin: '0 0 6px', fontSize: '1.02rem' }}>
                {language === 'te' ? '2. సులభమైన నిర్వచనం' : '2. Simple Definition'}
              </h3>
              <p style={{ margin: 0 }}>{c.definition}</p>
            </div>

            <h3 className="mm-section-heading" style={{ marginTop: '20px' }}>
              {language === 'te' ? '3. వివరమైన అవగాహన' : '3. Detailed Beginner-Friendly Explanation'}
            </h3>
            {c.detailedExplanation.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </section>

          {/* Sections 4, 5, 6, 7 */}
          <section className="mm-section-block mm-prose" id="sec-science">
            <h2 className="mm-section-heading">
              {language === 'te' ? '4. ఆధార-ఆధారిత శాస్త్రీయ వివరణ' : '4. Evidence-Informed Scientific Explanation'}
            </h2>
            <p>{c.scientificExplanation}</p>

            <h3 className="mm-section-heading" style={{ marginTop: '18px' }}>
              {language === 'te' ? '5. ఈ అంశం ఎందుకు ముఖ్యం?' : '5. Why This Topic Matters'}
            </h3>
            <p>{c.whyItMatters}</p>

            <h3 className="mm-section-heading" style={{ marginTop: '18px' }}>
              {language === 'te' ? '6. రోజువారీ జీవితంలో ఇది ఎలా పనిచేస్తుంది?' : '6. How It Works in Everyday Life'}
            </h3>
            <p>{c.dailyLifeMechanism}</p>

            <h3 className="mm-section-heading" style={{ marginTop: '18px' }}>
              {language === 'te' ? '7. సాధారణ అడ్డంకులు మరియు ప్రభావాలు' : '7. Common Obstacles and Influences'}
            </h3>
            <ul className="d2-objectives-list">
              {c.causes.map((cause) => (
                <li key={cause}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 8: 5 Everyday Examples */}
          <section className="mm-section-block" id="sec-examples">
            <h2 className="mm-section-heading">
              {language === 'te' ? '8. ఐదు వాస్తవిక రోజువారీ ఉదాహరణలు' : '8. Five Realistic Everyday Examples'}
            </h2>
            <div className="mm-examples-grid">
              {c.examples.map((ex, idx) => (
                <article key={ex.title} className="mm-example-item">
                  <h4>
                    {idx + 1}. {ex.title}
                  </h4>
                  {idx === 0 && (
                    <ChapterScene
                      chapterId={chapter.id}
                      scene="example"
                    />
                  )}
                  <p>{ex.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Section 9 & 10: 2 Original Stories */}
          <section className="mm-section-block" id="sec-stories" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {language === 'te' ? '9. రెండు అసలైన విద్యా కథలు' : '9. Two Original Meaningful Stories'}
            </h2>
            {c.stories.map((story, idx) => {
              const storyKey = `${chapter.id}-s${idx + 1}`;
              return (
                <StoryCard
                  key={storyKey}
                  story={story}
                  storyKey={storyKey}
                  chapterId={chapter.id}
                  storyIndex={idx}
                  imageAlt={{
                    en: chapter.en.stories[idx].illustrationAlt.replace(/^Illustration of /, ''),
                    te: chapter.te.stories[idx].illustrationAlt,
                  }}
                  isFavorited={progress.favoriteStories.includes(storyKey)}
                  onToggleFavorite={toggleFavoriteStory}
                />
              );
            })}
          </section>

          {/* Section 11: Interactive Concept Diagram */}
          <ConceptDiagram diagram={c.diagram} />

          {/* Sections 12 & 13 */}
          <section className="mm-section-block" id="sec-strategies">
            <h2 className="mm-section-heading">
              {language === 'te' ? '12. సాధారణ తప్పులు & అపోహలు' : '12. Common Mistakes & Misconceptions'}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '22px' }}>
              {c.misconceptions.map((m) => (
                <div key={m.myth} className="mm-callout mm-callout--purple" style={{ marginTop: 0 }}>
                  <p style={{ margin: '0 0 4px', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {language === 'te' ? 'అపోహ: ' : 'Myth: '}
                    {m.myth}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    <strong>{language === 'te' ? 'వాస్తవం: ' : 'Reality: '}</strong>
                    {m.reality}
                  </p>
                </div>
              ))}
            </div>

            <h2 className="mm-section-heading">
              {language === 'te' ? '13. ఆరోగ్యకరమైన వ్యూహాలు & పరిష్కారాలు' : '13. Healthy Strategies and Solutions'}
            </h2>
            <ul className="d2-objectives-list">
              {c.strategies.map((s) => (
                <li key={s}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 14: 5 Practical Exercises */}
          <section className="mm-section-block" id="sec-exercises" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px' }}>
              <div>
                <h2 className="mm-section-heading" style={{ marginBottom: '4px' }}>
                  {language === 'te' ? '14. ఐదు ఆచరణాత్మక అభ్యాసాలు' : '14. Five Practical Exercises'}
                </h2>
                <p className="d2-section-subtitle">
                  {language === 'te'
                    ? 'ఇవి పూర్తిగా ఐచ్ఛికం. మీకు సౌకర్యంగా ఉన్నప్పుడు ప్రయత్నించండి.'
                    : 'All exercises are optional and flexible. Adjust or pause anytime.'}
                </p>
              </div>
            </div>

            {c.exercises.map((ex, idx) => {
              const exKey = `${chapter.id}-ex${idx + 1}`;
              return (
                <ExerciseCard
                  key={exKey}
                  exercise={ex}
                  exerciseKey={exKey}
                  index={idx}
                  chapterId={chapter.id}
                  isCompleted={progress.completedExercises.includes(exKey)}
                  onToggleComplete={toggleExerciseComplete}
                />
              );
            })}
          </section>

          {/* Sections 15, 16, 17 */}
          <section className="mm-section-block" id="sec-application">
            <h2 className="mm-section-heading">
              {language === 'te' ? '15. దశలవారీ ఆచరణ మార్గదర్శి' : '15. Step-by-Step Implementation Guide'}
            </h2>
            <ol style={{ margin: '0 0 20px', paddingLeft: '20px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {c.dailySteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <div className="mm-callout mm-callout--teal" style={{ marginBottom: '20px' }}>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.02rem' }}>
                {language === 'te' ? '16. ఈ రోజు ఐచ్ఛిక ఛాలెంజ్' : '16. Optional Daily Challenge'}
              </h3>
              <p style={{ margin: 0 }}>{c.dailyChallenge}</p>
              <ChapterScene
                chapterId={chapter.id}
                scene="challenge"
              />
            </div>

            <h2 className="mm-section-heading">
              {language === 'te' ? '17. మూడు స్వీయ-పరిశీలన ప్రశ్నలు' : '17. Three Self-Reflection Questions'}
            </h2>
            <ul className="d2-objectives-list">
              {c.reflectionQuestions.map((rq) => (
                <li key={rq}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{rq}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 18: 10 Quiz Questions */}
          <InteractiveQuiz
            chapterId={chapter.id}
            questions={c.quiz}
            savedResult={progress.quizResults[chapter.id]}
            onSaveResult={saveQuizResult}
          />

          {/* Section 19 & 20: Affirmations & Summary */}
          <ChapterSummary
            summary={c.summary}
            takeaways={c.takeaways}
            affirmations={enrichedAffirmations}
            savedAffirmations={progress.savedAffirmations}
            onToggleSaveAffirmation={toggleSavedAffirmation}
            chapterId={chapter.id}
          />

          {/* Section 21: Recommended Related Chapters */}
          {Array.isArray(c.relatedChapters) && c.relatedChapters.length > 0 && (
            <section className="mm-section-block" id="sec-related">
              <h2 className="mm-section-heading" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Compass size={19} style={{ color: 'var(--accent-indigo)' }} aria-hidden="true" />
                <span>
                  {language === 'te'
                    ? '21. సంబంధిత అధ్యాయాలు (Related Chapters)'
                    : '21. Recommended Related Chapters'}
                </span>
              </h2>
              <div className="dh-related-grid">
                {c.relatedChapters.map((rel) => (
                  <Link key={rel.to} to={rel.to} className="d2-quick-card">
                    <div className="d2-quick-copy">
                      <h3>{rel.title}</h3>
                      <p>{rel.reason}</p>
                    </div>
                    <ArrowRight size={16} className="d2-quick-arrow" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Section 22: Educational References & Safety Note */}
          <aside className="mm-disclaimer">
            <p style={{ margin: '0 0 8px' }}>
              <strong>{language === 'te' ? '22. విద్యా ఆధారాలు: ' : '22. Educational References: '}</strong>
              {c.references}
            </p>
            <p style={{ margin: 0 }}>
              {language === 'te'
                ? 'గమనిక: క్రమశిక్షణ అంటే స్వీయ-శిక్ష కాదు; తగినంత నిద్ర, విశ్రాంతి మరియు సహజ అవసరాలను గౌరవిస్తూ క్రమంగా అభివృద్ధి చెందడమే లక్ష్యం.'
                : 'Note: Sustainable discipline respects sleep, rest, and personal needs—never extreme pressure or self-punishment.'}
            </p>
          </aside>

          {/* BOTTOM NAVIGATION */}
          <nav className="mm-bottom-nav" aria-label={language === 'te' ? 'అధ్యాయ నావిగేషన్' : 'Chapter navigation'}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {prevChapter && (
                <Link
                  to={`/dashboard/modules/disciplineHabits/chapter/${prevChapter.id}`}
                  className="btn btn-secondary"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>{language === 'te' ? 'మునుపటి అధ్యాయం' : 'Previous Chapter'}</span>
                </Link>
              )}

              <Link to="/dashboard/modules/disciplineHabits" className="btn btn-ghost">
                {language === 'te' ? 'మాడ్యూల్‌కు తిరిగి వెళ్ళండి' : 'Return to Module'}
              </Link>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <button
                type="button"
                className={`btn ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
                aria-pressed={isCompleted}
                onClick={() => toggleChapterComplete(chapter.id)}
              >
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>
                  {isCompleted
                    ? language === 'te'
                      ? 'పూర్తయినట్లు గుర్తించబడింది'
                      : 'Completed'
                    : language === 'te'
                      ? 'పూర్తయినట్లు గుర్తించండి'
                      : 'Mark as Completed'}
                </span>
              </button>

              {nextChapter && (
                <Link
                  to={`/dashboard/modules/disciplineHabits/chapter/${nextChapter.id}`}
                  className="btn btn-primary"
                >
                  <span>{language === 'te' ? 'తదుపరి అధ్యాయం' : 'Next Chapter'}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
          </nav>
        </div>

        {/* RIGHT SIDEBAR */}
        <aside
          className={`mm-reader-aside mm-reader-aside--right ${mobileTocOpen ? 'is-open' : ''}`}
          style={{
            display: mobileTocOpen ? 'flex' : undefined,
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <ReadingProgress percent={readingPercent} isCompleted={isCompleted} />
            <BookmarkButton
              isBookmarked={isBookmarked}
              onToggle={() => toggleBookmarkChapter(chapter.id)}
            />
            <TableOfContents sections={tocSections} />
            <PersonalNotes
              chapterId={chapter.id}
              notes={progress.notes}
              onAdd={addNote}
              onUpdate={updateNote}
              onDelete={deleteNote}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
