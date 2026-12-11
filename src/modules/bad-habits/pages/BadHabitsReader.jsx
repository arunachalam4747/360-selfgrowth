import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  List,
} from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import AudioReader from '../../mind-mastery/components/AudioReader';
import BookmarkButton from '../../mind-mastery/components/BookmarkButton';
import ConceptDiagram from '../../mind-mastery/components/ConceptDiagram';
import ExerciseCard from '../../mind-mastery/components/ExerciseCard';
import PersonalNotes from '../../mind-mastery/components/PersonalNotes';
import ReadingProgress from '../../mind-mastery/components/ReadingProgress';
import TableOfContents from '../../mind-mastery/components/TableOfContents';
import { BASE, publishedChapters } from '../data/catalog';
import { chapters } from '../data/chapters';

export default function BadHabitsReader({ chapter, learning }) {
  const { language } = useLanguage();
  const te = language === 'te';
  const say = (en, teText) => (te ? teText : en);
  const copy = (item) => (!item ? '' : typeof item === 'string' ? item : item[language] || item.en || '');

  const { progress, markStarted, toggle, updateReading, addNote, updateNote, deleteNote } = learning;
  const [mobilePanel, setMobilePanel] = useState(null); // 'chapters' | 'tools' | null
  const readingRef = useRef(null);

  const chapterMeta = publishedChapters.find((c) => c.id === chapter.id);
  const title = chapterMeta ? chapterMeta[language]?.title || chapterMeta.en.title : chapter.id;
  const chapterNumber = chapterMeta?.number || chapter.number;

  const currentIdx = chapters.findIndex((item) => item.id === chapter.id);
  const prevChapter = currentIdx > 0 ? chapters[currentIdx - 1] : null;
  const nextChapter = currentIdx >= 0 && currentIdx < chapters.length - 1 ? chapters[currentIdx + 1] : null;

  const isCompleted = progress.completed.includes(chapter.id);
  const isBookmarked = progress.bookmarks.includes(chapter.id);
  const readingPercent = isCompleted ? 100 : progress.reading[chapter.id] || 0;

  useEffect(() => {
    document.title = `${chapterNumber}. ${title} — Self Growth 360`;
    markStarted(chapter.id);
    setMobilePanel(null);
    window.scrollTo(0, 0);
  }, [chapter.id, chapterNumber, title, markStarted]);

  useEffect(() => {
    const handleScroll = () => {
      const bounds = readingRef.current?.getBoundingClientRect();
      if (bounds?.height && window.scrollY > 0) {
        const visible = (window.innerHeight - bounds.top) / bounds.height;
        const pct = Math.min(100, Math.round(Math.max(0, visible) * 100));
        if (pct > 5) updateReading(chapter.id, pct);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [chapter.id, updateReading]);

  const tocSections = useMemo(
    () => [
      { id: 'bh-sec-intro', label: say('1–4. Intro & Explanation', '1–4. పరిచయం & వివరణ') },
      { id: 'bh-sec-science', label: say('5–7. Science, Causes & Effects', '5–7. శాస్త్రీయత & ప్రభావాలు') },
      { id: 'bh-sec-diagram', label: say('8. Concept Diagram', '8. భావన చిత్రం') },
      { id: 'bh-sec-examples', label: say('9. Ten Real-Life Examples', '9. పది రోజువారీ ఉదాహరణలు') },
      { id: 'bh-sec-stories', label: say('10. Two Original Stories', '10. రెండు విద్యా కథలు') },
      { id: 'bh-sec-mistakes', label: say('11–13. Myths, Mistakes & Solutions', '11–13. అపోహలు & పరిష్కారాలు') },
      { id: 'bh-sec-exercises', label: say('14. Five Practical Exercises', '14. ఐదు సురక్షిత ఆచరణలు') },
      { id: 'bh-sec-application', label: say('15–16. Daily Steps & Support', '15–16. రోజువారీ ఆచరణ & సహాయం') },
      { id: 'bh-sec-summary', label: say('17–19. Affirmations, Summary & Refs', '17–19. సారాంశం & మూలాలు') },
    ],
    [te]
  );

  const readAloudText = useMemo(
    () =>
      [
        title,
        ...chapter.introduction.map(copy),
        copy(chapter.definition),
        ...chapter.explanation.map(copy),
        ...chapter.scientific.map(copy),
        ...chapter.summary.map(copy),
      ].join('. '),
    [title, chapter, language]
  );

  const diagramProps = useMemo(
    () => ({
      title: `8. ${copy(chapter.diagram.title)}`,
      intro: copy(chapter.diagram.intro),
      note: copy(chapter.diagram.note),
      nodes: chapter.diagram.nodes.map((node) => ({
        label: copy(node.label),
        explanation: copy(node.explanation),
      })),
    }),
    [chapter.diagram, language]
  );

  return (
    <div className="bh-stack bh-book">
      {/* Mobile Sidebar Toggles */}
      <div className="mm-reader-mobile-toggles">
        <button
          type="button"
          className="btn btn-secondary"
          aria-expanded={mobilePanel === 'chapters'}
          aria-controls="bh-sidebar"
          onClick={() => setMobilePanel((p) => (p === 'chapters' ? null : 'chapters'))}
        >
          <BookOpen size={15} aria-hidden="true" />
          <span>{say('Chapters (3)', 'అధ్యాయాలు (3)')}</span>
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          aria-expanded={mobilePanel === 'tools'}
          aria-controls="bh-tools"
          onClick={() => setMobilePanel((p) => (p === 'tools' ? null : 'tools'))}
        >
          <List size={15} aria-hidden="true" />
          <span>{say('Contents & Notes', 'విషయ సూచిక & నోట్స్')}</span>
        </button>
      </div>

      <div className="mm-reader-layout">
        {/* LEFT SIDEBAR: 3-Chapter Navigation */}
        <aside
          id="bh-sidebar"
          className={`mm-reader-aside ${mobilePanel === 'chapters' ? 'is-open' : ''}`}
        >
          <div className="d2-panel" style={{ padding: '16px' }}>
            <h2 className="d2-subcard-title" style={{ marginBottom: '12px', fontSize: '0.96rem' }}>
              {say('Bad Habits Recovery (3)', 'చెడు అలవాట్ల విముక్తి (3)')}
            </h2>

            <ul className="mm-sidebar-list">
              {publishedChapters.map((ch) => {
                const chTitle = ch[language]?.title || ch.en.title;
                const active = ch.id === chapter.id;
                const done = progress.completed.includes(ch.id);
                return (
                  <li key={ch.id}>
                    <Link
                      to={`${BASE}/chapter/${ch.id}`}
                      className={`mm-sidebar-link ${active ? 'is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMobilePanel(null)}
                    >
                      <span style={{ opacity: 0.75 }}>{ch.number}</span>
                      <span style={{ flex: 1, minWidth: 0 }}>{chTitle}</span>
                      {done && (
                        <CheckCircle2
                          size={15}
                          aria-label={say('Completed', 'పూర్తయింది')}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              className="btn btn-secondary"
              to={BASE}
              style={{ width: '100%', marginTop: '14px' }}
            >
              {say('All 3 Chapters Overview', 'అన్ని 3 అధ్యాయాలు చూడండి')}
            </Link>
          </div>
        </aside>

        {/* CENTER BOOK-STYLE READING AREA */}
        <article ref={readingRef} className="mm-reader-main">
          <header className="mm-section-block bh-stack">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
              <span className="section-badge">
                {say(`Chapter ${chapterNumber}`, `అధ్యాయం ${chapterNumber}`)}
              </span>
              <span className="d2-lesson-duration">
                <Clock size={14} aria-hidden="true" />
                <span>
                  {chapter.minutes} {say('min read', 'నిమి. చదివే సమయం')}
                </span>
              </span>
            </div>

            <h1 className="d2-welcome-title" style={{ marginBottom: 0 }}>
              {title}
            </h1>
          </header>

          <AudioReader localizeVoiceLabels textToRead={readAloudText} />

          {/* Sections 1–4 */}
          <section className="mm-section-block mm-prose" id="bh-sec-intro">
            <h2 className="mm-section-heading">
              {say('1. Introduction', '1. పరిచయం')}
            </h2>
            {chapter.introduction.map((para) => (
              <p key={para.en}>{copy(para)}</p>
            ))}

            <h3 className="mm-section-heading">
              {say('2. Learning Objectives', '2. నేర్చుకునే లక్ష్యాలు')}
            </h3>
            <ul className="d2-objectives-list">
              {chapter.objectives.map((obj) => (
                <li key={obj.en}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{copy(obj)}</span>
                </li>
              ))}
            </ul>

            <div className="mm-callout mm-callout--purple">
              <h3 style={{ margin: '0 0 6px', fontSize: '1.02rem' }}>
                {say('3. Simple Definition', '3. సులభమైన నిర్వచనం')}
              </h3>
              <p>{copy(chapter.definition)}</p>
            </div>

            <h3 className="mm-section-heading">
              {say('4. Detailed Explanation', '4. వివరమైన అవగాహన')}
            </h3>
            {chapter.explanation.map((para) => (
              <p key={para.en}>{copy(para)}</p>
            ))}
          </section>

          {/* Sections 5–7 */}
          <section className="mm-section-block mm-prose" id="bh-sec-science">
            <h2 className="mm-section-heading">
              {say('5. Evidence-Informed Scientific Explanation', '5. శాస్త్రీయ వివరణ')}
            </h2>
            {chapter.scientific.map((para) => (
              <p key={para.en}>{copy(para)}</p>
            ))}

            <h3 className="mm-section-heading">
              {say('6. Why This Matters in Everyday Life', '6. రోజువారీ జీవితంలో ఎందుకు ముఖ్యం?')}
            </h3>
            {chapter.importance.map((para) => (
              <p key={para.en}>{copy(para)}</p>
            ))}

            <h3 className="mm-section-heading">
              {say('7. Common Causes and Real Effects', '7. ముఖ్య కారణాలు మరియు ప్రభావాలు')}
            </h3>
            <div className="bh-stack" style={{ gap: '12px' }}>
              {chapter.causesAndEffects.map(([causeLabel, effectDesc]) => (
                <div key={causeLabel.en} className="mm-callout">
                  <p style={{ fontWeight: 750, marginBottom: '6px', color: 'var(--text-primary)' }}>
                    {copy(causeLabel)}
                  </p>
                  <p style={{ marginBottom: 0 }}>{copy(effectDesc)}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 8: Interactive Diagram */}
          <div id="bh-sec-diagram">
            <ConceptDiagram diagram={diagramProps} />
          </div>

          {/* Section 9: 10 Real-Life Examples */}
          <section className="mm-section-block mm-prose bh-stack" id="bh-sec-examples">
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {say('9. Ten Real-Life Everyday Examples', '9. పది వాస్తవిక రోజువారీ ఉదాహరణలు')}
            </h2>
            {chapter.examples.map((item, idx) => (
              <details key={item.title.en} className="bh-case" open={idx === 0 || undefined}>
                <summary>
                  {idx + 1}. {copy(item.title)}
                </summary>
                <div className="bh-case-body">
                  <p>
                    {copy(item.scene)} {copy(item.difficulty)}
                  </p>
                  <dl className="bh-compare">
                    <div>
                      <dt>{say('Less Helpful Habit', 'తక్కువ ఉపయోగపడే స్పందన')}</dt>
                      <dd>{copy(item.before)}</dd>
                    </div>
                    <div>
                      <dt>{say('More Helpful Approach', 'ఎక్కువ ఉపయోగపడే ఆరోగ్యకర మార్గం')}</dt>
                      <dd>{copy(item.after)}</dd>
                    </div>
                  </dl>
                  <p>
                    <strong>{say('Safer Solution: ', 'సురక్షిత పరిష్కారం: ')}</strong>
                    {copy(item.alternative)}
                  </p>
                  <p>{copy(item.reason)}</p>
                  <ol className="bh-list">
                    {item.steps.map((step) => (
                      <li key={step.en}>{copy(step)}</li>
                    ))}
                  </ol>
                  <p>
                    <strong>{say('Practical Lesson: ', 'ఆచరణ పాఠం: ')}</strong>
                    {copy(item.lesson)}
                  </p>
                  <p style={{ fontWeight: 650 }}>{copy(item.reflection)}</p>
                </div>
              </details>
            ))}
          </section>

          {/* Section 10: Two Original Stories */}
          <section className="mm-section-block mm-prose bh-stack" id="bh-sec-stories">
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {say('10. Two Original Educational Stories & Lessons', '10. రెండు స్వరచిత విద్యా కథలు & పాఠాలు')}
            </h2>
            {chapter.stories.map((story) => (
              <article key={story.title.en} className="bh-story">
                <span className="status-pill status-pill--teal">
                  {say('Fictional Educational Story', 'కల్పిత విద్యా కథ')}
                </span>
                <h3>{copy(story.title)}</h3>
                {story.body.map((para) => (
                  <p key={para.en}>{copy(para)}</p>
                ))}
                <div className="mm-callout mm-callout--teal">
                  <p style={{ marginBottom: '6px' }}>
                    <strong>{say('Lesson Learned: ', 'నేర్చుకున్న పాఠం: ')}</strong>
                    {copy(story.lesson)}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>{say('Reflection: ', 'ఆలోచన ప్రశ్న: ')}</strong>
                    {copy(story.reflection)}
                  </p>
                </div>
              </article>
            ))}
          </section>

          {/* Sections 11–13: Misconceptions, Mistakes & Practical Solutions */}
          <section className="mm-section-block mm-prose bh-stack" id="bh-sec-mistakes">
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {say('11. Common Misconceptions & Realities', '11. సాధారణ అపోహలు & వాస్తవాలు')}
            </h2>
            {chapter.misconceptions.map(([myth, fact]) => (
              <div key={myth.en} className="mm-callout mm-callout--purple">
                <p style={{ fontWeight: 750, marginBottom: '6px', color: 'var(--text-primary)' }}>
                  {copy(myth)}
                </p>
                <p style={{ marginBottom: 0 }}>{copy(fact)}</p>
              </div>
            ))}

            <h3 className="mm-section-heading" style={{ marginTop: '14px', marginBottom: 0 }}>
              {say('12. Common Mistakes & Practical Solutions', '12. సాధారణ పొరపాట్లు & ఆచరణాత్మక పరిష్కారాలు')}
            </h3>
            {chapter.mistakes.map(([mistake, solution]) => (
              <div key={mistake.en} className="mm-callout">
                <p style={{ fontWeight: 750, marginBottom: '6px', color: 'var(--text-primary)' }}>
                  {copy(mistake)}
                </p>
                <p style={{ marginBottom: 0 }}>{copy(solution)}</p>
              </div>
            ))}

            <h3 className="mm-section-heading" style={{ marginTop: '14px', marginBottom: 0 }}>
              {say('13. Step-by-Step Practical Solutions', '13. దశల వారీ సురక్షిత పరిష్కారాలు')}
            </h3>
            <ol className="bh-list bh-method">
              {chapter.practices.map(([label, desc]) => (
                <li key={label.en}>
                  <strong>{copy(label)}</strong>
                  <p style={{ marginBottom: 0 }}>{copy(desc)}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Section 14: Five Safe Practical Exercises */}
          <section className="mm-section-block bh-stack" id="bh-sec-exercises">
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {say('14. Five Safe Practical Exercises', '14. ఐదు సురక్షిత ఆచరణాత్మక అభ్యాసాలు')}
            </h2>
            {chapter.exercises.map((item, idx) => {
              const exKey = `${chapter.id}-ex-${idx + 1}`;
              return (
                <ExerciseCard
                  key={exKey}
                  exerciseKey={exKey}
                  index={idx}
                  chapterId={chapter.id}
                  exercise={{
                    title: copy(item.title),
                    durationMin: 10,
                    purpose: copy(item.purpose),
                    instructions: [
                      copy(item.application),
                      ...item.steps.map((step, stepIdx) => `${stepIdx + 1}. ${copy(step)}`),
                    ].join('\n'),
                    example: copy(item.example),
                    reflection: copy(item.reflection),
                  }}
                  isCompleted={progress.exercises.includes(exKey)}
                  onToggleComplete={() => toggle('exercises', exKey)}
                />
              );
            })}
          </section>

          {/* Sections 15–16: Daily Life Applications, Reflection & Support */}
          <section className="mm-section-block mm-prose" id="bh-sec-application">
            <h2 className="mm-section-heading">
              {say('15. Daily-Life Applications', '15. రోజువారీ జీవితంలో ఆచరణ')}
            </h2>
            <ol className="bh-list">
              {chapter.application.map((step) => (
                <li key={step.en}>{copy(step)}</li>
              ))}
            </ol>

            <h3 className="mm-section-heading">
              {say('Self-Reflection Questions', 'స్వీయ పరిశీలన ప్రశ్నలు')}
            </h3>
            <ol className="bh-list">
              {chapter.reflectionQuestions.map((q) => (
                <li key={q.en}>{copy(q)}</li>
              ))}
            </ol>

            <div className="mm-callout mm-callout--purple">
              <h3 style={{ margin: '0 0 8px', fontSize: '1.02rem' }}>
                {say('16. When to Seek Professional Support', '16. నిపుణుల సహాయం ఎప్పుడు తీసుకోవాలి?')}
              </h3>
              {chapter.support.map((para) => (
                <p key={para.en} style={{ marginBottom: '6px' }}>
                  {copy(para)}
                </p>
              ))}
            </div>
          </section>

          {/* Sections 17–19: Affirmations, Takeaways, Summary & References */}
          <section className="mm-section-block mm-prose" id="bh-sec-summary">
            <h2 className="mm-section-heading">
              {say('17. Positive Affirmations', '17. సానుకూల ఆలోచనలు')}
            </h2>
            <ul className="bh-list">
              {chapter.affirmations.map((aff) => (
                <li key={aff.en}>{copy(aff)}</li>
              ))}
            </ul>

            <h3 className="mm-section-heading">
              {say('18. Key Takeaways', '18. గుర్తుంచుకోవాల్సిన ముఖ్య అంశాలు')}
            </h3>
            <ul className="d2-objectives-list">
              {chapter.takeaways.map((point) => (
                <li key={point.en}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{copy(point)}</span>
                </li>
              ))}
            </ul>

            <h3 className="mm-section-heading" style={{ marginTop: '20px' }}>
              {say('Detailed Chapter Summary', 'వివరమైన అధ్యాయ సారాంశం')}
            </h3>
            {chapter.summary.map((para) => (
              <p key={para.en}>{copy(para)}</p>
            ))}

            <h3 className="mm-section-heading">
              {say('19. Reliable Educational References', '19. నమ్మదగిన విద్యా మూలాలు')}
            </h3>
            <ul className="bh-ref-list">
              {chapter.references.map((ref) => (
                <li key={ref.href}>
                  <a href={ref.href} target="_blank" rel="noreferrer">
                    {copy(ref.label ?? ref)}{' '}
                    <ExternalLink size={13} style={{ verticalAlign: 'middle' }} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Bottom Chapter Navigation */}
          <nav className="mm-section-block bh-actions" aria-label={say('Chapter navigation', 'అధ్యాయం మార్గాలు')}>
            {prevChapter && (
              <Link className="btn btn-secondary" to={`${BASE}/chapter/${prevChapter.id}`}>
                <ArrowLeft size={16} aria-hidden="true" />
                <span>{say('Previous Chapter', 'ముందరి అధ్యాయం')}</span>
              </Link>
            )}

            <button
              type="button"
              className={`btn ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
              aria-pressed={isCompleted}
              onClick={() => toggle('completed', chapter.id)}
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>
                {isCompleted
                  ? say('Chapter Completed', 'అధ్యాయం పూర్తయింది')
                  : say('Mark Chapter Completed', 'అధ్యాయం పూర్తయినట్లు గుర్తించండి')}
              </span>
            </button>

            {nextChapter && (
              <Link className="btn btn-secondary" to={`${BASE}/chapter/${nextChapter.id}`}>
                <span>{say('Next Chapter', 'తర్వాతి అధ్యాయం')}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}

            <Link className="btn btn-secondary" to={BASE}>
              <span>{say('Return to Module', 'విభాగానికి తిరిగి వెళ్ళండి')}</span>
            </Link>
          </nav>
        </article>

        {/* RIGHT SIDEBAR: Reading Progress, Bookmark, Table of Contents, Personal Notes */}
        <aside
          id="bh-tools"
          className={`mm-reader-aside mm-reader-aside--right ${mobilePanel === 'tools' ? 'is-open' : ''}`}
        >
          <div className="bh-stack">
            <ReadingProgress isCompleted={isCompleted} percent={readingPercent} />
            <BookmarkButton
              isBookmarked={isBookmarked}
              onToggle={() => toggle('bookmarks', chapter.id)}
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
