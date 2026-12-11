import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, List } from 'lucide-react';
import LearningImage from '../../../components/common/LearningImage';
import AudioReader from '../../mind-mastery/components/AudioReader';
import BookmarkButton from '../../mind-mastery/components/BookmarkButton';
import ChapterSidebar from '../../mind-mastery/components/ChapterSidebar';
import ConceptDiagram from '../../mind-mastery/components/ConceptDiagram';
import ExerciseCard from '../../mind-mastery/components/ExerciseCard';
import InteractiveQuiz from '../../mind-mastery/components/InteractiveQuiz';
import PersonalNotes from '../../mind-mastery/components/PersonalNotes';
import ReadingProgress from '../../mind-mastery/components/ReadingProgress';
import TableOfContents from '../../mind-mastery/components/TableOfContents';
import usePersonalityLanguage from '../components/usePersonalityLanguage';
import { BASE, learningLevels } from '../data/catalog';
import { lessons } from '../data/lessons';

const toc = [
  ['sec-intro', '2–5. Understanding the skill', '2–5. నైపుణ్యాన్ని అర్థం చేసుకోవడం'],
  ['sec-psychology', '6–8. Psychology and daily life', '6–8. మనస్తత్వశాస్త్రం, రోజువారీ జీవితం'],
  ['sec-method', '9. Step-by-step method', '9. దశల వారీ పద్ధతి'],
  ['sec-examples', '10–11. Everyday examples', '10–11. రోజువారీ ఉదాహరణలు'],
  ['sec-stories', '12. Original stories', '12. స్వరచిత కథలు'],
  ['sec-diagram', '14. Concept diagram', '14. భావన పటం'],
  ['sec-mistakes', '15. Common mistakes', '15. సాధారణ పొరపాట్లు'],
  ['sec-exercises', '16. Practical exercises', '16. ఆచరణాత్మక అభ్యాసాలు'],
  ['sec-decision', '17. Decision practice', '17. నిర్ణయ సాధన'],
  ['sec-application', '18. Daily application', '18. రోజువారీ ఆచరణ'],
  ['sec-reflection', '19. Self-reflection', '19. స్వీయ ఆలోచన'],
  ['sec-quiz', '20. Quiz', '20. అవగాహన పరీక్ష'],
  ['sec-summary', '21–23. Affirmations and summary', '21–23. ప్రోత్సాహ వాక్యాలు, సారాంశం'],
];

function Paragraphs({ items }) {
  const { copy } = usePersonalityLanguage();
  return items.map(item => <p key={item.en}>{copy(item)}</p>);
}

function TextList({ items, ordered = false }) {
  const { copy } = usePersonalityLanguage();
  const Tag = ordered ? 'ol' : 'ul';
  return <Tag className="pd-list">{items.map(item => <li key={item.en}>{copy(item)}</li>)}</Tag>;
}

function PracticeDecision({ decision, onPractice }) {
  const { say, copy } = usePersonalityLanguage();
  const [selected, setSelected] = useState(null);
  return (
    <section id="sec-decision" className="mm-section-block mm-prose pd-stack">
      <h2 className="mm-section-heading">{say('17. Decision practice', '17. నిర్ణయ సాధన')}</h2>
      <h3>{copy(decision.title)}</h3>
      <p>{copy(decision.scene)}</p>
      <div className="pd-stack">
        {decision.choices.map(([label], index) => (
          <button key={label.en} className={'mm-quiz-option' + (selected === index ? ' is-selected' : '')} type="button" aria-pressed={selected === index}
            onClick={() => { setSelected(index); onPractice(decision.id); }}>
            {copy(label)}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {selected !== null && <div className="mm-callout mm-callout--teal"><p>{copy(decision.choices[selected][1])}</p></div>}
      </div>
    </section>
  );
}

export default function PersonalityReader({ chapter, learning }) {
  const { language, say, copy } = usePersonalityLanguage();
  const { progress, mark, read, toggle, saveQuiz, addNote, updateNote, deleteNote } = learning;
  const { hash } = useLocation();
  const [panel, setPanel] = useState(null);
  const reading = useRef(null);
  const id = chapter.id;
  const title = chapter[language].title;
  const done = progress.completed.includes(id);
  const index = lessons.indexOf(chapter);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  const level = learningLevels.find(item => item.chapters.some(entry => entry.id === id));
  const levelLessons = lessons.filter(lesson => level.chapters.some(entry => entry.id === lesson.id));
  const expanded = Boolean(chapter.week);
  const sectionLabels = expanded ? {
    'sec-psychology': ['6–8. Psychology, principles and benefits', '6–8. మనస్తత్వశాస్త్రం, సూత్రాలు, ప్రయోజనాలు'],
    'sec-examples': ['10–11. Situations and dialogues', '10–11. సందర్భాలు, సంభాషణలు'],
    'sec-stories': ['12. Original story', '12. స్వరచిత కథ'],
    'sec-application': ['18. Daily action plan', '18. రోజువారీ ఆచరణ ప్రణాళిక'],
    'sec-summary': ['21–23. Affirmations, seven-day challenge and summary', '21–23. ప్రోత్సాహ వాక్యాలు, ఏడు రోజుల సవాలు, సారాంశం'],
  } : {};
  const sections = toc.map(([id, en, te]) => ({ id, label: say(...(sectionLabels[id] ?? [en, te])) }));
  const quiz = chapter.quiz.map(item => ({
    question: copy(item.question),
    options: item.options.map(copy),
    correctIndex: item.correctIndex,
    explanation: copy(item.explanation),
  }));

  useEffect(() => {
    mark('started', id);
    function trackReading() {
      const bounds = reading.current?.getBoundingClientRect();
      if (bounds?.height && window.scrollY > 0) {
        const visible = (window.innerHeight - bounds.top) / bounds.height;
        read(id, Math.round(Math.max(0, Math.min(1, visible)) * 100));
      }
    }
    window.addEventListener('scroll', trackReading, { passive: true });
    return () => window.removeEventListener('scroll', trackReading);
  }, [id]);

  useEffect(() => { document.title = chapter.number + '. ' + title; }, [chapter.number, title]);
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <div className="pd-stack pd-book">
      <div className="mm-reader-mobile-toggles">
        <button type="button" className="btn btn-secondary" aria-expanded={panel === 'chapters'} aria-controls="pd-sidebar"
          onClick={() => setPanel(panel === 'chapters' ? null : 'chapters')}><BookOpen size={16} aria-hidden="true" />{say('Chapters', 'అధ్యాయాలు')}</button>
        <button type="button" className="btn btn-secondary" aria-expanded={panel === 'tools'} aria-controls="pd-tools"
          onClick={() => setPanel(panel === 'tools' ? null : 'tools')}><List size={16} aria-hidden="true" />{say('Contents and notes', 'విషయ సూచిక, గమనికలు')}</button>
      </div>
      <div className="mm-reader-layout">
        <aside id="pd-sidebar" className={'mm-reader-aside' + (panel === 'chapters' ? ' is-open' : '')}>
          <ChapterSidebar chapters={levelLessons} currentChapterId={id} completedChapters={progress.completed} basePath={BASE + '/chapter'}
            headingEn={level.title.en} headingTe={level.title.te} onSelect={() => setPanel(null)} />
          <Link className="btn btn-secondary pd-outline-link" to={BASE + '#pd-curriculum'}>{say('View all learning levels', 'అన్ని అభ్యాస స్థాయులు చూడండి')}</Link>
        </aside>

        <article ref={reading} className="mm-reader-main">
          <header className="mm-section-block pd-stack">
            <div className="pd-toolbar">
              <span className="section-badge">{say('Chapter', 'అధ్యాయం')} {chapter.number}</span>
              <span className="d2-lesson-duration"><Clock size={14} aria-hidden="true" /> {chapter.minutes} {say('min read', 'నిమిషాల చదువు')}</span>
            </div>
            <h1 className="d2-welcome-title">{title}</h1>
            <LearningImage image={chapter.image} placement="hero" priority />
          </header>
          <AudioReader localizeVoiceLabels textToRead={[title, ...chapter.introduction.map(copy), copy(chapter.definition), ...chapter.explanation.map(copy), ...chapter.summary.map(copy)].join(' ')} />

          <section className="mm-section-block mm-prose" id="sec-intro">
            <h2 className="mm-section-heading">{say('2. Introduction', '2. పరిచయం')}</h2>
            <Paragraphs items={chapter.introduction} />
            <h3 className="mm-section-heading">{say('3. Learning objectives', '3. అభ్యాస లక్ష్యాలు')}</h3>
            <TextList items={chapter.objectives} />
            <div className="mm-callout mm-callout--teal">
              <h3>{say('4. Definition', '4. నిర్వచనం')}</h3>
              <p>{copy(chapter.definition)}</p>
            </div>
            <h3 className="mm-section-heading">{say('5. Understanding the concept', '5. భావనను అర్థం చేసుకోవడం')}</h3>
            <Paragraphs items={chapter.explanation} />
          </section>

          <section className="mm-section-block mm-prose" id="sec-psychology">
            <h2 className="mm-section-heading">{say('6. What psychology tells us', '6. మనస్తత్వశాస్త్రం చెప్పేది')}</h2>
            <Paragraphs items={chapter.psychology} />
            <p><a href={chapter.source.href} target="_blank" rel="noreferrer">{copy(chapter.source)}</a></p>
            <h3 className="mm-section-heading">{say('7. Why it matters in daily life', '7. రోజువారీ జీవితంలో ఎందుకు ముఖ్యం?')}</h3>
            <Paragraphs items={chapter.importance} />
            {expanded && (
              <>
                <h3 className="mm-section-heading">{say('Key principles', 'ముఖ్య సూత్రాలు')}</h3>
                <TextList items={chapter.principles} />
                <h3 className="mm-section-heading">{say('Benefits in daily life', 'రోజువారీ జీవితంలో ప్రయోజనాలు')}</h3>
                <TextList items={chapter.benefits} />
              </>
            )}
            <h3 className="mm-section-heading">{say('8. Common difficulties', '8. సాధారణ ఇబ్బందులు')}</h3>
            <TextList items={chapter.difficulties} />
          </section>

          <section className="mm-section-block mm-prose" id="sec-method">
            <h2 className="mm-section-heading">{say('9. A step-by-step method', '9. దశల వారీ పద్ధతి')}</h2>
            <ol className="pd-list pd-method">
              {chapter.method.map(([label, instruction]) => <li key={label.en}><strong>{copy(label)}</strong><p>{copy(instruction)}</p></li>)}
            </ol>
          </section>

          <section className="mm-section-block mm-prose pd-stack" id="sec-examples">
            <h2 className="mm-section-heading">{expanded ? say('10. Everyday situations', '10. రోజువారీ పరిస్థితులు') : say('10. Ten everyday situations', '10. పది రోజువారీ పరిస్థితులు')}</h2>
            <p>{expanded ? say('11. Compare what people say and do in each situation.', '11. ఒక్కో సందర్భంలో మాటలను, పనులను పోల్చి చూడండి.') : say('11. Compare responses and try the steps in each situation.', '11. ఒక్కో సందర్భంలో స్పందనలను పోల్చి ఆచరణ దశలను ప్రయత్నించండి.')}</p>
            <LearningImage image={chapter.illustrations?.practice} placement="example" />
            {chapter.examples.map((item, number) => (
              <details className="pd-case" key={item.title.en} open={number === 0 || undefined}>
                <summary>{number + 1}. {copy(item.title)}</summary>
                <div className="pd-case-content">
                  <p>{copy(item.scene)} {copy(item.difficulty)}</p>
                  <dl className="pd-compare">
                    <div><dt>{say('Less helpful response', 'తక్కువ ఉపయోగపడే స్పందన')}</dt><dd>{copy(item.before)}</dd></div>
                    <div><dt>{say('More helpful response', 'ఎక్కువ ఉపయోగపడే స్పందన')}</dt><dd>{copy(item.after)}</dd></div>
                  </dl>
                  <p><strong>{say('Another option', 'మరో మార్గం')}</strong> {copy(item.alternative)}</p>
                  <p>{copy(item.reason)}</p>
                  <TextList items={item.steps} ordered />
                  <p><strong>{say('Practical lesson', 'ఆచరణలో గుర్తుంచుకోవాల్సింది')}</strong> {copy(item.lesson)}</p>
                  <p className="pd-reflection">{copy(item.reflection)}</p>
                </div>
              </details>
            ))}
          </section>

          <section className="mm-section-block mm-prose pd-stack" id="sec-stories">
            <h2 className="mm-section-heading">{expanded ? say('12. An original story', '12. ఒక స్వరచిత కథ') : say('12. Two original stories', '12. రెండు స్వరచిత కథలు')}</h2>
            {chapter.stories.map((story, index) => (
              <article className="pd-story" key={story.title.en}>
                <h3>{copy(story.title)}</h3>
                <LearningImage image={chapter.illustrations?.stories?.[index]} placement="story" />
                <Paragraphs items={story.body} />
                <div className="mm-callout mm-callout--teal"><p>{copy(story.lesson)}</p></div>
                <p className="pd-reflection">{copy(story.reflection)}</p>
              </article>
            ))}
          </section>

          <ConceptDiagram diagram={{
            title: say('14. Concept diagram', '14. భావన పటం'),
            intro: say('Explore how each step informs the next one.', 'ఒక్కో దశ తర్వాతి దశకు ఎలా తోడ్పడుతుందో చూడండి.'),
            nodes: chapter.method.map(([label, explanation]) => ({ label: copy(label), explanation: copy(explanation) })),
            note: say('You can return to an earlier step when new information arrives.', 'కొత్త సమాచారం దొరికినప్పుడు ముందరి దశకు తిరిగి వెళ్లవచ్చు.'),
          }} />
          <LearningImage image={chapter.illustrations?.concept} placement="exercise" />

          <section className="mm-section-block mm-prose" id="sec-mistakes">
            <h2 className="mm-section-heading">{say('15. Common mistakes and how to improve', '15. సాధారణ పొరపాట్లు, మెరుగుపడే మార్గాలు')}</h2>
            {chapter.mistakes.map(([mistake, adjustment]) => <div className="mm-callout mm-callout--purple" key={mistake.en}><h3>{copy(mistake)}</h3><p>{copy(adjustment)}</p></div>)}
          </section>

          <section className="mm-section-block pd-stack" id="sec-exercises">
            <h2 className="mm-section-heading">{expanded ? say('16. Practical exercises', '16. ఆచరణాత్మక అభ్యాసాలు') : say('16. Ten practical exercises', '16. పది ఆచరణాత్మక అభ్యాసాలు')}</h2>
            {chapter.exercises.map((item, index) => {
              const key = id + '-exercise-' + (index + 1);
              return <ExerciseCard key={key} exerciseKey={key} index={index} chapterId={id}
                exercise={{ title: copy(item.title), durationMin: 5, purpose: copy(item.purpose),
                  instructions: [copy(item.application), ...item.steps.map((step, i) => (i + 1) + '. ' + copy(step))].join('\n'),
                  example: copy(item.example), reflection: copy(item.reflection) }}
                isCompleted={progress.exercises.includes(key)} onToggleComplete={() => toggle('exercises', key)} />;
            })}
          </section>
          <PracticeDecision decision={chapter.decision} onPractice={key => mark('situations', key)} />

          <section className="mm-section-block mm-prose" id="sec-application">
            <h2 className="mm-section-heading">{expanded ? say('18. Daily action plan', '18. రోజువారీ ఆచరణ ప్రణాళిక') : say('18. Apply it in daily life', '18. రోజువారీ జీవితంలో ఉపయోగించండి')}</h2>
            <TextList items={chapter.application} ordered />
          </section>
          <section className="mm-section-block mm-prose" id="sec-reflection">
            <h2 className="mm-section-heading">{say('19. Reflect on your experience', '19. మీ అనుభవం గురించి ఆలోచించండి')}</h2>
            <TextList items={chapter.reflection} ordered />
          </section>
          <InteractiveQuiz chapterId={id} heading={say('20. Ten scenario-based questions', '20. పరిస్థితుల ఆధారంగా పది ప్రశ్నలు')} questions={quiz} savedResult={progress.quizzes[id]} onSaveResult={saveQuiz} />
          <section className="mm-section-block mm-prose" id="sec-summary">
            <h2 className="mm-section-heading">{say('21. Affirmations', '21. ప్రోత్సాహ వాక్యాలు')}</h2>
            <TextList items={chapter.affirmations} />
            <div className="mm-callout mm-callout--teal">
              <h3>{expanded ? say('22. Seven-day practical challenge', '22. ఏడు రోజుల ఆచరణ సవాలు') : say('22. Optional daily challenge', '22. ఐచ్ఛిక రోజువారీ సవాలు')}</h3>
              <p>{copy(chapter.challenge)}</p>
              {expanded && <TextList items={chapter.week} ordered />}
              <button type="button" className="btn btn-secondary" aria-pressed={progress.challenges.includes(id)} onClick={() => toggle('challenges', id)}>
                {progress.challenges.includes(id) ? say('Challenge completed', 'సవాలు పూర్తయింది') : say('Mark challenge complete', 'సవాలు పూర్తయినట్లు గుర్తించండి')}
              </button>
            </div>
            <h3 className="mm-section-heading">{say('23. Chapter summary', '23. అధ్యాయం సారాంశం')}</h3>
            <Paragraphs items={chapter.summary} />
            {expanded && (
              <>
                <h3 className="mm-section-heading">{say('Key takeaways', 'గుర్తుంచుకోవాల్సిన విషయాలు')}</h3>
                <TextList items={chapter.takeaways} />
              </>
            )}
          </section>

          <nav className="pd-actions" aria-label={say('Chapter navigation', 'అధ్యాయం మార్గాలు')}>
            {previous && <Link className="btn btn-secondary" to={BASE + '/chapter/' + previous.id}><ArrowLeft size={16} aria-hidden="true" />{say('Previous chapter', 'ముందరి అధ్యాయం')}</Link>}
            <button className="btn btn-primary" type="button" aria-pressed={done} onClick={() => toggle('completed', id)}><CheckCircle2 size={16} aria-hidden="true" />{done ? say('Chapter completed', 'అధ్యాయం పూర్తయింది') : say('Mark chapter complete', 'అధ్యాయం పూర్తయినట్లు గుర్తించండి')}</button>
            {next && <Link className="btn btn-secondary" to={BASE + '/chapter/' + next.id}>{say('Next chapter', 'తర్వాతి అధ్యాయం')}<ArrowRight size={16} aria-hidden="true" /></Link>}
            <Link className="btn btn-secondary" to={BASE}>{say('Return to module', 'విభాగానికి తిరిగి వెళ్లండి')}</Link>
          </nav>
        </article>

        <aside id="pd-tools" className={'mm-reader-aside mm-reader-aside--right' + (panel === 'tools' ? ' is-open' : '')}>
          <div className="pd-stack">
            <ReadingProgress isCompleted={done} percent={progress.reading[id] ?? 0} />
            <BookmarkButton isBookmarked={progress.bookmarks.includes(id)} onToggle={() => toggle('bookmarks', id)} />
            <TableOfContents sections={sections} />
            <PersonalNotes chapterId={id} notes={progress.notes} onAdd={addNote} onUpdate={updateNote} onDelete={deleteNote} />
            <section className="mm-section-block pd-related">
              <h2 className="d2-subcard-title">{say('Related reading', 'సంబంధిత అధ్యయనం')}</h2>
              <ul className="pd-list">{chapter.related.map(item => <li key={item.href}><Link to={item.href}>{copy(item)}</Link></li>)}</ul>
            </section>
          </div>
        </aside>
      </div>
    </div>
  );
}
