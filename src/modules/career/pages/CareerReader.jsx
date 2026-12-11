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

export default function CareerReader({ chapter, learning }) {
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

  const publishedSet = useMemo(() => new Set(chapters.map((c) => c.id)), []);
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
      { id: 'csd-sec-intro', label: say('1–4. Intro & Deep Explanation', '1–4. పరిచయం & లోతైన వివరణ') },
      { id: 'csd-sec-daily', label: say('5–7. Importance & Career Use', '5–7. ప్రాముఖ్యత & కెరీర్ వినియోగం') },
      { id: 'csd-sec-examples', label: say('8. Ten Real-Life Examples', '8. పది రోజువారీ ఉదాహరణలు') },
      { id: 'csd-sec-stories', label: say('9. Original Stories & Lessons', '9. విద్యా కథలు & పాఠాలు') },
      { id: 'csd-sec-solutions', label: say('10–11. Mistakes & Solutions', '10–11. పొరపాట్లు & పరిష్కారాలు') },
      { id: 'csd-sec-exercises', label: say('12. Skill Development Exercises', '12. నైపుణ్య అభివృద్ధి అభ్యాసాలు') },
      { id: 'csd-sec-summary', label: say('13–17. Application, Summary & Refs', '13–17. ఆచరణ, సారాంశం & మూలాలు') },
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
        ...chapter.importance.map(copy),
        ...chapter.summary.map(copy),
      ].join('. '),
    [title, chapter, language]
  );

  const diagramProps = useMemo(
    () => ({
      title: copy(chapter.diagram.title),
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
    <div className="csd-stack csd-book">
      {/* Mobile Sidebar Toggles */}
      <div className="mm-reader-mobile-toggles">
        <button
          type="button"
          className="btn btn-secondary"
          aria-expanded={mobilePanel === 'chapters'}
          aria-controls="csd-sidebar"
          onClick={() => setMobilePanel((p) => (p === 'chapters' ? null : 'chapters'))}
        >
          <BookOpen size={15} aria-hidden="true" />
          <span>{say('Chapters (3)', 'అధ్యాయాలు (3)')}</span>
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          aria-expanded={mobilePanel === 'tools'}
          aria-controls="csd-tools"
          onClick={() => setMobilePanel((p) => (p === 'tools' ? null : 'tools'))}
        >
          <List size={15} aria-hidden="true" />
          <span>{say('Contents & Notes', 'విషయ సూచిక & నోట్స్')}</span>
        </button>
      </div>

      <div className="mm-reader-layout">
        {/* LEFT SIDEBAR: Chapter List & Navigation */}
        <aside
          id="csd-sidebar"
          className={`mm-reader-aside ${mobilePanel === 'chapters' ? 'is-open' : ''}`}
        >
          <div className="d2-panel" style={{ padding: '16px' }}>
            <h2 className="d2-subcard-title" style={{ marginBottom: '12px', fontSize: '0.96rem' }}>
              {say('Career & Skill Chapters', 'కెరీర్ & నైపుణ్య అధ్యాయాలు')}
            </h2>

            <ul className="mm-sidebar-list">
              {publishedChapters.map((ch) => {
                const chTitle = ch[language]?.title || ch.en.title;
                const active = ch.id === chapter.id;
                const done = progress.completed.includes(ch.id);
                const ready = publishedSet.has(ch.id);
                return (
                  <li key={ch.id}>
                    {ready ? (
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
                    ) : (
                      <span className="mm-sidebar-link" style={{ opacity: 0.55 }}>
                        <span>{ch.number}</span>
                        <span style={{ flex: 1, minWidth: 0 }}>{chTitle}</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>

            <Link
              className="btn btn-secondary"
              to={BASE}
              style={{ width: '100%', marginTop: '14px' }}
            >
              {say('Return to Module Overview', 'మాడ్యూల్ పేజీకి వెళ్ళండి')}
            </Link>
          </div>
        </aside>

        {/* CENTER READING AREA */}
        <article ref={readingRef} className="mm-reader-main">
          <header className="mm-section-block csd-stack">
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
          <section className="mm-section-block mm-prose" id="csd-sec-intro">
            <h2 className="mm-section-heading">
              {say('1. Detailed Introduction', '1. వివరమైన పరిచయం')}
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

            <div className="mm-callout mm-callout--indigo">
              <h3 style={{ margin: '0 0 6px', fontSize: '1.02rem' }}>
                {say('3. Simple Definition', '3. సులభమైన నిర్వచనం')}
              </h3>
              <p>{copy(chapter.definition)}</p>
            </div>

            <h3 className="mm-section-heading">
              {say('4. Deep Conceptual Explanation', '4. లోతైన విద్యా వివరణ')}
            </h3>
            {chapter.explanation.map((para) => (
              <p key={para.en}>{copy(para)}</p>
            ))}
          </section>

          {/* Sections 5–7 */}
          <section className="mm-section-block mm-prose" id="csd-sec-daily">
            <h2 className="mm-section-heading">
              {say('5. Why This Matters for Career & Life', '5. ఈ నైపుణ్యం ఎందుకు ముఖ్యం?')}
            </h2>
            {chapter.importance.map((para) => (
              <p key={para.en}>{copy(para)}</p>
            ))}

            <h3 className="mm-section-heading">
              {say('6. How It Works in Everyday Life', '6. రోజువారీ జీవితంలో ఇది ఎలా పనిచేస్తుంది?')}
            </h3>
            {chapter.dailyMechanism.map((para) => (
              <p key={para.en}>{copy(para)}</p>
            ))}

            <ConceptDiagram diagram={diagramProps} />

            <h3 className="mm-section-heading" style={{ marginTop: '18px' }}>
              {say('7. Practical Career Applications', '7. ఆచరణాత్మక కెరీర్ ఉపయోగాలు')}
            </h3>
            <div className="csd-stack" style={{ gap: '12px' }}>
              {chapter.careerApplications.map(([areaLabel, guidance]) => (
                <div key={areaLabel.en} className="mm-callout">
                  <p style={{ fontWeight: 750, marginBottom: '6px', color: 'var(--text-primary)' }}>
                    {copy(areaLabel)}
                  </p>
                  <p style={{ marginBottom: 0 }}>{copy(guidance)}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 8: Real-Life Examples */}
          <section className="mm-section-block mm-prose csd-stack" id="csd-sec-examples">
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {say('8. Ten Real-Life Career & Learning Examples', '8. పది వాస్తవిక కెరీర్ మరియు అభ్యాస ఉదాహరణలు')}
            </h2>
            {chapter.examples.map((item, idx) => (
              <details key={item.title.en} className="csd-case" open={idx === 0 || undefined}>
                <summary>
                  {idx + 1}. {copy(item.title)}
                </summary>
                <div className="csd-case-body">
                  <p>
                    {copy(item.scene)} {copy(item.difficulty)}
                  </p>
                  <dl className="csd-compare">
                    <div>
                      <dt>{say('Less Helpful Approach', 'తక్కువ ఉపయోగపడే పద్ధతి')}</dt>
                      <dd>{copy(item.before)}</dd>
                    </div>
                    <div>
                      <dt>{say('Practical Professional Way', 'మెరుగైన వృత్తిపరమైన విధానం')}</dt>
                      <dd>{copy(item.after)}</dd>
                    </div>
                  </dl>
                  <p>
                    <strong>{say('Safer Action: ', 'ఆచరణ మార్గం: ')}</strong>
                    {copy(item.alternative)}
                  </p>
                  <p>{copy(item.reason)}</p>
                  <ol className="csd-list">
                    {item.steps.map((step) => (
                      <li key={step.en}>{copy(step)}</li>
                    ))}
                  </ol>
                  <p>
                    <strong>{say('Key Lesson: ', 'నేర్చుకునే పాఠం: ')}</strong>
                    {copy(item.lesson)}
                  </p>
                  <p style={{ fontWeight: 650 }}>{copy(item.reflection)}</p>
                </div>
              </details>
            ))}
          </section>

          {/* Section 9: Original Stories */}
          <section className="mm-section-block mm-prose csd-stack" id="csd-sec-stories">
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {say('9. Original Educational Stories & Lessons', '9. స్వరచిత విద్యా కథలు & పాఠాలు')}
            </h2>
            {chapter.stories.map((story) => (
              <article key={story.title.en} className="csd-story">
                <span className="status-pill status-pill--teal">
                  {say('Fictional Career Story', 'కల్పిత విద్యా కథ')}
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

          {/* Sections 10–11: Common Mistakes & Practical Solutions */}
          <section className="mm-section-block mm-prose csd-stack" id="csd-sec-solutions">
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {say('10. Common Mistakes & Misconceptions', '10. సాధారణ పొరపాట్లు & అపోహలు')}
            </h2>
            {chapter.mistakes.map(([mistake, reality]) => (
              <div key={mistake.en} className="mm-callout mm-callout--purple">
                <p style={{ fontWeight: 750, marginBottom: '6px', color: 'var(--text-primary)' }}>
                  {copy(mistake)}
                </p>
                <p style={{ marginBottom: 0 }}>{copy(reality)}</p>
              </div>
            ))}

            <h3 className="mm-section-heading" style={{ marginTop: '14px', marginBottom: 0 }}>
              {say('11. Step-by-Step Practical Solutions', '11. దశల వారీ ఆచరణాత్మక పరిష్కారాలు')}
            </h3>
            <ol className="csd-list csd-method">
              {chapter.solutions.map(([label, desc]) => (
                <li key={label.en}>
                  <strong>{copy(label)}</strong>
                  <p style={{ marginBottom: 0 }}>{copy(desc)}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Section 12: Skill Development Exercises */}
          <section className="mm-section-block csd-stack" id="csd-sec-exercises">
            <h2 className="mm-section-heading" style={{ marginBottom: 0 }}>
              {say('12. Skill Development Exercises', '12. నైపుణ్య అభివృద్ధి అభ్యాసాలు')}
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
                    durationMin: 15,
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

          {/* Sections 13–17: Daily Applications, Affirmations, Takeaways, Summary & References */}
          <section className="mm-section-block mm-prose" id="csd-sec-summary">
            <h2 className="mm-section-heading">
              {say('13. Everyday Life Applications', '13. రోజువారీ జీవితంలో ఆచరణ')}
            </h2>
            <ol className="csd-list">
              {chapter.application.map((step) => (
                <li key={step.en}>{copy(step)}</li>
              ))}
            </ol>

            <h3 className="mm-section-heading">
              {say('14. Positive Affirmations', '14. సానుకూల ఆలోచనలు')}
            </h3>
            <ul className="csd-list">
              {chapter.affirmations.map((aff) => (
                <li key={aff.en}>{copy(aff)}</li>
              ))}
            </ul>

            <h3 className="mm-section-heading">
              {say('15. Key Takeaways', '15. గుర్తుంచుకోవాల్సిన ముఖ్య అంశాలు')}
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
              {say('16. Detailed Chapter Summary', '16. వివరమైన అధ్యాయ సారాంశం')}
            </h3>
            {chapter.summary.map((para) => (
              <p key={para.en}>{copy(para)}</p>
            ))}

            <h3 className="mm-section-heading">
              {say('17. Reliable Educational References', '17. నమ్మదగిన విద్యా మూలాలు')}
            </h3>
            <ul className="csd-ref-list">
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

          {/* Bottom Navigation */}
          <nav className="mm-section-block csd-actions" aria-label={say('Chapter navigation', 'అధ్యాయం మార్గాలు')}>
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

        {/* RIGHT SIDEBAR */}
        <aside
          id="csd-tools"
          className={`mm-reader-aside mm-reader-aside--right ${mobilePanel === 'tools' ? 'is-open' : ''}`}
        >
          <div className="csd-stack">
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
