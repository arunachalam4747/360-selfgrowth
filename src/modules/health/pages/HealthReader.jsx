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
  Search,
} from 'lucide-react';
import AudioReader from '../../mind-mastery/components/AudioReader';
import BookmarkButton from '../../mind-mastery/components/BookmarkButton';
import ConceptDiagram from '../../mind-mastery/components/ConceptDiagram';
import ExerciseCard from '../../mind-mastery/components/ExerciseCard';
import PersonalNotes from '../../mind-mastery/components/PersonalNotes';
import ReadingProgress from '../../mind-mastery/components/ReadingProgress';
import TableOfContents from '../../mind-mastery/components/TableOfContents';
import { BASE, learningLevels, publishedChapters } from '../data/catalog';
import { lessons } from '../data/lessons';
import useHealthLanguage from '../hooks/useHealthLanguage';

export default function HealthReader({ chapter, learning }) {
  const { language, say, copy } = useHealthLanguage();
  const { progress, markStarted, toggle, updateReading, addNote, updateNote, deleteNote } = learning;

  const [mobilePanel, setMobilePanel] = useState(null); // 'chapters' | 'tools' | null
  const [sidebarQuery, setSidebarQuery] = useState('');
  const readingRef = useRef(null);

  const chapterMeta = publishedChapters.find((c) => c.id === chapter.id);
  const title = chapterMeta ? (chapterMeta[language]?.title || chapterMeta.en.title) : chapter.id;
  const chapterNumber = chapterMeta?.number || chapter.id.replace('hw-', '');

  const currentIdx = lessons.findIndex((item) => item.id === chapter.id);
  const prevChapter = currentIdx > 0 ? lessons[currentIdx - 1] : null;
  const nextChapter = currentIdx >= 0 && currentIdx < lessons.length - 1 ? lessons[currentIdx + 1] : null;

  const isCompleted = progress.completed.includes(chapter.id);
  const isBookmarked = progress.bookmarks.includes(chapter.id);
  const readingPercent = progress.reading[chapter.id] || 0;

  const publishedIds = useMemo(() => new Set(lessons.map((l) => l.id)), []);

  useEffect(() => {
    document.title = `${chapterNumber}. ${title} — Self Growth 360`;
    markStarted(chapter.id);
    setMobilePanel(null);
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
      { id: 'sec-intro', label: say('1–4. Intro & Definition', '1–4. పరిచయం & నిర్వచనం') },
      { id: 'sec-science', label: say('5–8. Science & Benefits', '5–8. శాస్త్రీయత & ప్రయోజనాలు') },
      { id: 'sec-examples', label: say('9. Ten Real-Life Examples', '9. పది రోజువారీ ఉదాహరణలు') },
      { id: 'sec-stories', label: say('10–11. Original Stories & Lessons', '10–11. కథలు & పాఠాలు') },
      { id: 'sec-diagram', label: say('12. Concept Overview', '12. భావన దృశ్యం') },
      { id: 'sec-mistakes', label: say('13–14. Myths & Safer Habits', '13–14. అపోహలు & సురక్షిత అలవాట్లు') },
      { id: 'sec-exercises', label: say('15. Practical Activities', '15. సురక్షిత ఆచరణలు') },
      { id: 'sec-application', label: say('16–17. Daily Application & Support', '16–17. రోజువారీ ఆచరణ & సహాయం') },
      { id: 'sec-summary', label: say('18–20. Affirmations, Summary & Refs', '18–20. సారాంశం & మూలాలు') },
    ],
    [say]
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
    [title, chapter, copy]
  );

  const diagramProps = useMemo(
    () => ({
      title: `12. ${copy(chapter.diagram.title)}`,
      intro: copy(chapter.diagram.intro),
      note: copy(chapter.diagram.note),
      nodes: chapter.diagram.nodes.map((node) => ({
        label: copy(node.label),
        explanation: copy(node.explanation),
      })),
    }),
    [chapter.diagram, copy]
  );

  const filteredSidebarLevels = useMemo(() => {
    const q = sidebarQuery.trim().toLowerCase();
    return learningLevels
      .map((lvl) => ({
        ...lvl,
        chapters: lvl.chapters.filter((ch) => {
          if (!publishedIds.has(ch.id)) return false;
          if (!q) return true;
          const chTitle = (ch[language]?.title || ch.en.title).toLowerCase();
          return chTitle.includes(q) || ch.number.includes(q);
        }),
      }))
      .filter((lvl) => lvl.chapters.length > 0);
  }, [sidebarQuery, language, publishedIds]);

  return (
    <div className="hw-stack hw-book">
      {/* Mobile Sidebar Toggles */}
      <div className="mm-reader-mobile-toggles">
        <button
          type="button"
          className="btn btn-secondary"
          aria-expanded={mobilePanel === 'chapters'}
          aria-controls="hw-sidebar"
          onClick={() => setMobilePanel((p) => (p === 'chapters' ? null : 'chapters'))}
        >
          <BookOpen size={15} aria-hidden="true" />
          <span>{say('Chapters', 'అధ్యాయాలు')}</span>
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          aria-expanded={mobilePanel === 'tools'}
          aria-controls="hw-tools"
          onClick={() => setMobilePanel((p) => (p === 'tools' ? null : 'tools'))}
        >
          <List size={15} aria-hidden="true" />
          <span>{say('Contents & Notes', 'విషయ సూచిక & నోట్స్')}</span>
        </button>
      </div>

      <div className="mm-reader-layout">
        {/* LEFT SIDEBAR: Learning Levels & Chapter Navigation */}
        <aside
          id="hw-sidebar"
          className={`mm-reader-aside ${mobilePanel === 'chapters' ? 'is-open' : ''}`}
        >
          <div className="d2-panel" style={{ padding: '16px' }}>
            <h2 className="d2-subcard-title" style={{ marginBottom: '10px', fontSize: '0.96rem' }}>
              {say(`Chapters (${lessons.length})`, `అధ్యాయాలు (${lessons.length})`)}
            </h2>

            <div style={{ position: 'relative', marginBottom: '12px' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
                aria-hidden="true"
              />
              <input
                type="search"
                className="d2-input"
                style={{ width: '100%', height: '36px', paddingLeft: '32px', fontSize: '0.84rem' }}
                value={sidebarQuery}
                onChange={(e) => setSidebarQuery(e.target.value)}
                placeholder={say('Search chapter...', 'అధ్యాయం వెతకండి...')}
                aria-label={say('Search chapters', 'అధ్యాయాలను వెతకండి')}
              />
            </div>

            {filteredSidebarLevels.map((lvl) => (
              <div key={lvl.id}>
                <p className="hw-sidebar-level-title">
                  {say(`Level ${lvl.id} · ${lvl.title.en}`, `స్థాయి ${lvl.id} · ${lvl.title.te}`)}
                </p>
                <ul className="mm-sidebar-list">
                  {lvl.chapters.map((ch) => {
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
              </div>
            ))}

            <Link
              className="btn btn-secondary"
              to={`${BASE}#hw-curriculum`}
              style={{ width: '100%', marginTop: '14px' }}
            >
              {say('View All 30 Chapters', 'మొత్తం 30 అధ్యాయాలు చూడండి')}
            </Link>
          </div>
        </aside>

        {/* CENTER READING AREA */}
        <article ref={readingRef} className="mm-reader-main">
          {/* Chapter Title & Metadata Header */}
          <header className="mm-section-block hw-stack">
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

          {/* Sections 1–4: Intro, Objectives, Definition, Explanation */}
          <section className="mm-section-block mm-prose" id="sec-intro">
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

            <div className="mm-callout mm-callout--teal">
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

          {/* Sections 5–8: Scientific Explanation, Importance, Benefits & Principles */}
          <section className="mm-section-block mm-prose" id="sec-science">
            <h2 className="mm-section-heading">
              {say('5. Evidence-Informed Scientific Explanation', '5. శాస్త్రీయ వివరణ')}
            </h2>
            {chapter.scientific.map((para) => (
              <p key={para.en}>{copy(para)}</p>
            ))}

            <h3 className="mm-section-heading">
              {say('6. Why This Topic Matters in Everyday Life', '6. రోజువారీ జీవితంలో ఎందుకు ముఖ్యం?')}
            </h3>
            {chapter.importance.map((para) => (
              <p key={para.en}>{copy(para)}</p>
            ))}

            <h3 className="mm-section-heading">
              {say('7. Health Benefits and Limitations', '7. ఆరోగ్య ప్రయోజనాలు మరియు పరిమితులు')}
            </h3>
            <ul className="hw-list">
              {chapter.benefits.map((item) => (
                <li key={item.en}>{copy(item)}</li>
              ))}
            </ul>

            <h3 className="mm-section-heading">
              {say('8. Key Guiding Principles', '8. ముఖ్యమైన మార్గదర్శక సూత్రాలు')}
            </h3>
            <ol className="hw-list hw-method">
              {chapter.principles.map((item) => (
                <li key={item.en}>{copy(item)}</li>
              ))}
            </ol>
          </section>

          {/* Section 9: 10 Realistic Everyday Examples */}
          <section className="mm-section-block mm-prose hw-stack" id="sec-examples">
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {say('9. Ten Real-Life Everyday Examples', '9. పది వాస్తవిక రోజువారీ ఉదాహరణలు')}
            </h2>
            {chapter.examples.map((item, idx) => (
              <details key={item.title.en} className="hw-case" open={idx === 0 || undefined}>
                <summary>
                  {idx + 1}. {copy(item.title)}
                </summary>
                <div className="hw-case-body">
                  <p>
                    {copy(item.scene)} {copy(item.difficulty)}
                  </p>
                  <dl className="hw-compare">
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
                    <strong>{say('Safer Alternative: ', 'మరో సురక్షిత మార్గం: ')}</strong>
                    {copy(item.alternative)}
                  </p>
                  <p>{copy(item.reason)}</p>
                  <ol className="hw-list">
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

          {/* Sections 10–11: Two Original Stories & Lessons */}
          <section className="mm-section-block mm-prose hw-stack" id="sec-stories">
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {say('10–11. Two Original Educational Stories & Lessons', '10–11. రెండు స్వరచిత విద్యా కథలు & పాఠాలు')}
            </h2>
            {chapter.stories.map((story) => (
              <article key={story.title.en} className="hw-story">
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

          {/* Section 12: Interactive Visual Concept Diagram */}
          <ConceptDiagram diagram={diagramProps} />

          {/* Sections 13–14: Misconceptions & Safer Alternatives */}
          <section className="mm-section-block mm-prose hw-stack" id="sec-mistakes">
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {say('13. Common Misconceptions & Facts', '13. సాధారణ అపోహలు & వాస్తవాలు')}
            </h2>
            {chapter.misconceptions.map(([myth, fact]) => (
              <div key={myth.en} className="mm-callout mm-callout--purple">
                <p style={{ fontWeight: 750, marginBottom: '6px', color: 'var(--text-primary)' }}>
                  {copy(myth)}
                </p>
                <p>{copy(fact)}</p>
              </div>
            ))}

            <h3 className="mm-section-heading" style={{ marginTop: '14px', marginBottom: 0 }}>
              {say('14. Common Mistakes & Safer Alternatives', '14. సాధారణ పొరపాట్లు & సురక్షిత మార్గాలు')}
            </h3>
            {chapter.mistakes.map(([mistake, safeWay]) => (
              <div key={mistake.en} className="mm-callout">
                <p style={{ fontWeight: 750, marginBottom: '6px', color: 'var(--text-primary)' }}>
                  {copy(mistake)}
                </p>
                <p>{copy(safeWay)}</p>
              </div>
            ))}

            <h3 className="mm-section-heading" style={{ marginTop: '14px', marginBottom: 0 }}>
              {say('Step-by-Step Healthy Practices', 'దశల వారీ ఆరోగ్యకర అభ్యాసాలు')}
            </h3>
            <ol className="hw-list hw-method">
              {chapter.practices.map(([label, desc]) => (
                <li key={label.en}>
                  <strong>{copy(label)}</strong>
                  <p>{copy(desc)}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Section 15: Safe Practical Learning Activities */}
          <section className="mm-section-block hw-stack" id="sec-exercises">
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {say('15. Safe Practical Learning Activities', '15. సురక్షిత ఆచరణాత్మక అభ్యాసాలు')}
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

          {/* Sections 16–17: Daily Life Application, Self-Reflection & Professional Support */}
          <section className="mm-section-block mm-prose" id="sec-application">
            <h2 className="mm-section-heading">
              {say('16. Everyday Life Application', '16. రోజువారీ జీవితంలో ఆచరణ')}
            </h2>
            <ol className="hw-list">
              {chapter.application.map((step) => (
                <li key={step.en}>{copy(step)}</li>
              ))}
            </ol>

            {chapter.reflection?.length > 0 && (
              <>
                <h3 className="mm-section-heading">
                  {say('Self-Reflection Questions', 'స్వీయ పరిశీలన ప్రశ్నలు')}
                </h3>
                <ol className="hw-list">
                  {chapter.reflection.map((q) => (
                    <li key={q.en}>{copy(q)}</li>
                  ))}
                </ol>
              </>
            )}

            <div className="mm-callout mm-callout--purple">
              <h3 style={{ margin: '0 0 8px', fontSize: '1.02rem' }}>
                {say('17. When to Seek Professional Medical Support', '17. నిపుణులైన వైద్య సహాయం ఎప్పుడు తీసుకోవాలి?')}
              </h3>
              {chapter.seekSupport.map((para) => (
                <p key={para.en} style={{ marginBottom: '6px' }}>
                  {copy(para)}
                </p>
              ))}
            </div>
          </section>

          {/* Sections 18–20: Affirmations, Takeaways, Summary & References */}
          <section className="mm-section-block mm-prose" id="sec-summary">
            <h2 className="mm-section-heading">
              {say('18. Five Realistic Positive Affirmations', '18. ఐదు వాస్తవిక సానుకూల ఆలోచనలు')}
            </h2>
            <ul className="hw-list">
              {chapter.affirmations.map((aff) => (
                <li key={aff.en}>{copy(aff)}</li>
              ))}
            </ul>

            <h3 className="mm-section-heading">
              {say('19. Key Takeaways', '19. గుర్తుంచుకోవాల్సిన ముఖ్య అంశాలు')}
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
              {say('20. Reliable Educational References', '20. నమ్మదగిన విద్యా మూలాలు')}
            </h3>
            <ul className="hw-ref-list">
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
          <nav className="mm-section-block hw-actions" aria-label={say('Chapter navigation', 'అధ్యాయం మార్గాలు')}>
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

        {/* RIGHT SIDEBAR: Reading Progress, Bookmark, Table of Contents, Notes */}
        <aside
          id="hw-tools"
          className={`mm-reader-aside mm-reader-aside--right ${mobilePanel === 'tools' ? 'is-open' : ''}`}
        >
          <div className="hw-stack">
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
