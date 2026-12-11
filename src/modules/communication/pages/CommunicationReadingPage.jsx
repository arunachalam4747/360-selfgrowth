import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Bookmark, CheckCircle2, Clock, List } from 'lucide-react';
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
import { BASE } from '../data/catalog';
import { readingLessons, readingLessonsById } from '../data/readingLessons';
import { useCommunicationProgress } from '../hooks/CommunicationProgress';
import { useCommunicationLanguage } from '../components/i18n';
import Playback from '../components/Playback';
import VoiceRecorder from '../components/VoiceRecorder';

const contents = [
  ['sec-intro', '1–3. Introduction and explanation', '1–3. పరిచయం, వివరణ'],
  ['sec-process', '4–7. How communication works', '4–7. సంభాషణ తీరు'],
  ['sec-examples', '8. Everyday examples', '8. రోజువారీ ఉదాహరణలు'],
  ['sec-stories', '9–10. Stories and visual example', '9–10. కథలు, దృశ్య ఉదాహరణ'],
  ['sec-diagram', '11. Concept diagram', '11. భావన పటం'],
  ['sec-strategies', '12–13. Mistakes and better responses', '12–13. పొరపాట్లు, మెరుగైన స్పందనలు'],
  ['sec-exercises', '14. Practical exercises', '14. ఆచరణాత్మక అభ్యాసాలు'],
  ['sec-application', '15–17. Daily steps and reflection', '15–17. రోజువారీ ఆచరణ, స్వీయ ఆలోచన'],
  ['sec-quiz', '18. Quiz', '18. అవగాహన పరీక్ష'],
  ['sec-summary', '19–20. Affirmations and summary', '19–20. ప్రోత్సాహ వాక్యాలు, సారాంశం'],
];

function Items({ values, ordered = false }) {
  const { local } = useCommunicationLanguage();
  const Tag = ordered ? 'ol' : 'ul';
  return <Tag className="cm-list">{values.map(value => <li key={value.en}>{local(value)}</li>)}</Tag>;
}

function ScenarioPractice({ scenario }) {
  const { tr, local } = useCommunicationLanguage();
  const [choice, setChoice] = useState(null);
  const feedback = scenario.responses[choice];
  return (
    <div className="cm-mini cm-scenario">
      <h3>{tr('Choose a response', 'ఒక స్పందనను ఎంచుకోండి')}</h3>
      <p>{local(scenario.situation)}</p>
      <div className="cm-stack">
        {scenario.responses.map((item, index) => (
          <button type="button" className={choice === index ? 'mm-quiz-option is-selected' : 'mm-quiz-option'} key={item.label.en} aria-pressed={choice === index} onClick={() => setChoice(index)}>{local(item.label)}</button>
        ))}
      </div>
      <div aria-live="polite">
        {feedback && (
          <dl className="mm-callout mm-callout--teal cm-feedback">
            <dt>{tr('How it can help', 'ఎలా ఉపయోగపడుతుంది?')}</dt><dd>{local(feedback.benefit)}</dd>
            <dt>{tr('Where it may fall short', 'ఎక్కడ ఇబ్బంది రావచ్చు?')}</dt><dd>{local(feedback.risk)}</dd>
            <dt>{tr('What you could change', 'ఏం మార్చవచ్చు?')}</dt><dd>{local(feedback.adjustment)}</dd>
            <dt>{tr('The other person’s perspective', 'ఎదుటివారి దృష్టికోణం')}</dt><dd>{local(feedback.perspective)}</dd>
          </dl>
        )}
      </div>
    </div>
  );
}

function VoiceExercises({ activities }) {
  const { tr, local } = useCommunicationLanguage();
  const [selection, setSelection] = useState(0);
  return (
    <details className="cm-mini cm-voice-activities">
      <summary>{tr('Optional voice practice', 'ఐచ్ఛికంగా మాట్లాడే సాధన')}</summary>
      <label>
        {tr('Choose an activity', 'ఒక అభ్యాసాన్ని ఎంచుకోండి')}
        <select className="d2-select" value={selection} onChange={event => setSelection(Number(event.target.value))}>
          {activities.map(([title], index) => <option key={title.en} value={index}>{local(title)}</option>)}
        </select>
      </label>
      <p>{local(activities[selection][1])}</p>
      <VoiceRecorder />
      <label>
        {tr('Optional written practice', 'ఐచ్ఛికంగా రాత సాధన')}
        <textarea className="d2-textarea" rows={3} />
      </label>
    </details>
  );
}

function ReadingChapter({ chapter }) {
  const { te, tr, local } = useCommunicationLanguage();
  const { state, toggle, visit, rememberReading, saveQuiz, addNote, updateNote, deleteNote } = useCommunicationProgress();
  const { hash } = useLocation();
  const [panel, setPanel] = useState(null);
  const main = useRef(null);
  const title = chapter[te ? 'te' : 'en'].title;
  const id = chapter.id;
  const index = readingLessons.indexOf(chapter);
  const previous = readingLessons[index - 1];
  const next = readingLessons[index + 1];
  const complete = state.completedChapters.includes(id);
  const quiz = chapter.quiz.map(item => ({
    question: local(item.question),
    options: item.options.map(local),
    correctIndex: item.correctIndex,
    explanation: local(item.explanation),
  }));
  const summary = Array.isArray(chapter.summary) ? chapter.summary : [chapter.summary];
  const headings = contents.map(([id, en, telugu]) => ({
    id,
    label: chapter.conversations && id === 'sec-stories'
      ? tr('9–10. Stories and sample conversations', '9–10. కథలు, నమూనా సంభాషణలు')
      : tr(en, telugu),
  }));
  const aloud = [title + '.', ...chapter.introduction.map(local), local(chapter.definition), ...chapter.explanation.map(local), ...summary.map(local)].join(' ');

  useEffect(() => {
    visit(id);
    const update = () => {
      const bounds = main.current?.getBoundingClientRect();
      if (bounds?.height && window.scrollY > 0) {
        const scrolled = window.innerHeight - bounds.top;
        rememberReading(id, Math.max(0, Math.min(100, Math.round(scrolled / bounds.height * 100))));
      }
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [id]);

  useEffect(() => {
    document.title = `${chapter.number}. ${title}`;
  }, [chapter.number, title]);

  useEffect(() => {
    const target = document.getElementById(hash.slice(1));
    target?.scrollIntoView();
  }, [hash]);

  return (
    <div className="cm-stack cm-book">
      <div className="mm-reader-mobile-toggles">
        <button className="btn btn-secondary" type="button" aria-expanded={panel === 'chapters'} aria-controls="cm-book-chapters" onClick={() => setPanel(panel === 'chapters' ? null : 'chapters')}><BookOpen size={16} aria-hidden="true" /> {tr('Chapters', 'అధ్యాయాలు')}</button>
        <button className="btn btn-secondary" type="button" aria-expanded={panel === 'tools'} aria-controls="cm-book-tools" onClick={() => setPanel(panel === 'tools' ? null : 'tools')}><List size={16} aria-hidden="true" /> {tr('Contents and notes', 'విషయ సూచిక, వ్యక్తిగత గమనికలు')}</button>
      </div>
      <div className="mm-reader-layout">
        <aside id="cm-book-chapters" className={`mm-reader-aside ${panel === 'chapters' ? 'is-open' : ''}`}>
          <ChapterSidebar chapters={readingLessons} currentChapterId={id} completedChapters={state.completedChapters} onSelect={() => setPanel(null)} basePath={BASE + '/chapter'} />
        </aside>
        <article ref={main} className="mm-reader-main">
          <header className="mm-section-block">
            <div className="cm-toolbar cm-book-meta">
              <span className="section-badge">{tr('Chapter', 'అధ్యాయం')} {chapter.number}</span>
              <span className="d2-lesson-duration"><Clock size={14} aria-hidden="true" /> {chapter.readingTimeMin} {tr('min read', 'నిమిషాల చదువు')}</span>
            </div>
            <h1 className="d2-welcome-title">{title}</h1>
            <LearningImage image={chapter.photos?.hero} placement="hero" priority />
            <h2 className="d2-subcard-title">{tr('Learning objectives', 'అభ్యాస లక్ష్యాలు')}</h2>
            <ul className="d2-objectives-list">{chapter.objectives.map(item => <li key={item.en}><CheckCircle2 size={15} aria-hidden="true" /> <span>{local(item)}</span></li>)}</ul>
          </header>
          <AudioReader textToRead={aloud} localizeVoiceLabels />

          <section className="mm-section-block mm-prose" id="sec-intro">
            <h2 className="mm-section-heading">{tr('1. Introduction', '1. పరిచయం')}</h2>
            {chapter.introduction.map(item => <p key={item.en}>{local(item)}</p>)}
            <div className="mm-callout mm-callout--teal">
              <h3>{tr('2. Simple definition', '2. సులభమైన నిర్వచనం')}</h3>
              <p>{local(chapter.definition)}</p>
            </div>
            <h3 className="mm-section-heading">{tr('3. Detailed explanation', '3. వివరమైన అవగాహన')}</h3>
            {chapter.explanation.map(item => <p key={item.en}>{local(item)}</p>)}
          </section>
          <section className="mm-section-block mm-prose" id="sec-process">
            <h2 className="mm-section-heading">{tr('4. How it works', '4. ఇది ఎలా పనిచేస్తుంది?')}</h2>
            <p>{local(chapter.how)}</p>
            <h3 className="mm-section-heading">{tr('5. Why it matters', '5. ఇది ఎందుకు ముఖ్యం?')}</h3>
            <p>{local(chapter.importance)}</p>
            <h3 className="mm-section-heading">{tr('6. Attention and interpretation', '6. శ్రద్ధ, అర్థం చేసుకునే తీరు')}</h3>
            <p>{local(chapter.psychology)}</p>
            {chapter.source && <p><a href={chapter.source.href} target="_blank" rel="noreferrer">{local(chapter.source)}</a></p>}
            <h3 className="mm-section-heading">{tr('7. Common difficulties', '7. సాధారణ ఇబ్బందులు')}</h3>
            <Items values={chapter.difficulties} />
          </section>
          <section className="mm-section-block mm-prose" id="sec-examples">
            <h2 className="mm-section-heading">{chapter.examples.length === 10
              ? tr('8. Ten everyday situations', '8. పది రోజువారీ పరిస్థితులు')
              : tr('8. Five everyday examples', '8. ఐదు రోజువారీ ఉదాహరణలు')}</h2>
            {chapter.examples.map((item, number) => (
              <article className="cm-book-example" key={item.title.en}>
                <h3>{number + 1}. {local(item.title)}</h3>
                <p>{local(item.situation)} {local(item.problem)}</p>
                <div className="mm-callout mm-callout--purple">
                  <p><strong>{tr('Less effective response', 'తక్కువ ఉపయోగపడే స్పందన')}</strong> {local(item.lessEffective)}</p>
                  <p><strong>{tr('Better response', 'మెరుగైన స్పందన')}</strong> {local(item.better)}</p>
                </div>
                <p>{local(item.explanation)}</p>
                <p><strong>{tr('Practical lesson', 'ఆచరణలో గుర్తుంచుకోవాల్సింది')}</strong> {local(item.lesson)}</p>
              </article>
            ))}
          </section>
          <section className="mm-section-block mm-prose cm-stack" id="sec-stories">
            <h2 className="mm-section-heading">{tr('9. Two original fictional stories', '9. రెండు స్వరచిత కల్పిత కథలు')}</h2>
            {chapter.stories.map((story, i) => {
              const storyId = `${id}-story-${i + 1}`;
              const saved = state.favoriteStories.includes(storyId);
              const photo = chapter.photos?.stories?.[i];
              return (
                <article className="mm-story-card cm-book-story" key={story.title.en}>
                  <h3>{local(story.title)}</h3>
                  {photo && <LearningImage image={{ ...photo, caption: { en: 'Illustrative photograph for a fictional story.', te: 'కల్పిత కథకు ఉదాహరణగా వాడిన చిత్రం.' } }} placement="story" />}
                  {story.paragraphs.map(item => <p key={item.en}>{local(item)}</p>)}
                  <div className="mm-callout mm-callout--teal"><p>{local(story.lesson)}</p></div>
                  <p>{local(story.reflection)}</p>
                  <div className="cm-actions">
                    <Playback text={story.paragraphs.map(local).join(' ')} locale={te ? 'te-IN' : 'en-IN'} label={tr('Listen to story', 'కథ వినండి')} />
                    <button type="button" className="btn btn-secondary" aria-pressed={saved} onClick={() => toggle('favoriteStories', storyId)}><Bookmark size={15} aria-hidden="true" /> {saved ? tr('Story saved', 'కథను దాచుకున్నారు') : tr('Save story', 'కథను దాచుకోండి')}</button>
                  </div>
                </article>
              );
            })}
            {chapter.conversations ? (
              <section id="sec-conversations" className="cm-stack">
                <h3 className="mm-section-heading">{tr('10. Five sample conversations', '10. ఐదు నమూనా సంభాషణలు')}</h3>
                {chapter.conversations.map(item => (
                  <article className="cm-book-example" key={item.title.en}>
                    <h4>{local(item.title)}</h4>
                    <p>{local(item.context)}</p>
                    {item.turns.map(([speaker, message], index) => (
                      <p key={index}><strong>{local(speaker)}</strong> {local(message)}</p>
                    ))}
                    <p>{local(item.debrief)}</p>
                  </article>
                ))}
              </section>
            ) : chapter.photos?.concept && (
              <>
                <h3 className="mm-section-heading">{tr('10. Communication in action', '10. ఆచరణలో సంభాషణ')}</h3>
                <LearningImage image={chapter.photos.concept} placement="exercise" />
              </>
            )}
          </section>
          <ConceptDiagram diagram={{
            title: tr('11. Concept diagram', '11. భావన పటం'),
            intro: local(chapter.diagram.intro),
            nodes: chapter.diagram.nodes.map((node, index) => ({ label: local(node), explanation: local(chapter.diagram.descriptions[index]) })),
          }} />
          <section className="mm-section-block mm-prose cm-stack" id="sec-strategies">
            <h2 className="mm-section-heading">{tr('12. Common mistakes and misconceptions', '12. సాధారణ పొరపాట్లు, అపోహలు')}</h2>
            {chapter.misconceptions.map(([myth, reality]) => (
              <div className="mm-callout mm-callout--purple" key={myth.en}><p><strong>{tr('Misconception', 'అపోహ')}</strong> {local(myth)}</p><p>{local(reality)}</p></div>
            ))}
            <h3 className="mm-section-heading">{tr('13. Practical improvement strategies', '13. మెరుగుపరుచుకునే మార్గాలు')}</h3>
            <Items values={chapter.strategies} />
            {chapter.principles?.length > 0 && (
              <>
                <h3 className="mm-section-heading">{tr('Key principles to remember', 'గుర్తుంచుకోవలసిన ముఖ్య సూత్రాలు')}</h3>
                <Items values={chapter.principles} />
              </>
            )}
            {chapter.stepByStep?.length > 0 && (
              <>
                <h3 className="mm-section-heading">{tr('Step-by-step practice method', 'దశలవారీ ఆచరణ పద్ధతి')}</h3>
                <Items values={chapter.stepByStep} ordered />
              </>
            )}
            <ScenarioPractice scenario={chapter.scenario} />
          </section>
          <section className="mm-section-block cm-stack" id="sec-exercises">
            <h2 className="mm-section-heading">{chapter.exercises.length === 10
              ? tr('14. Ten practical exercises', '14. పది ఆచరణాత్మక అభ్యాసాలు')
              : tr('14. Five practical exercises', '14. ఐదు ఆచరణాత్మక అభ్యాసాలు')}</h2>
            <p>{tr('Try these in your own language, at a time that works for you.', 'మీకు అనుకూలమైన సమయంలో మీ భాషలోనే ఈ అభ్యాసాలు ప్రయత్నించండి.')}</p>
            <LearningImage image={chapter.photos?.practice} placement="exercise" />
            {chapter.exercises.map((item, index) => {
              const exerciseId = `${id}-exercise-${index + 1}`;
              return <ExerciseCard key={exerciseId} exerciseKey={exerciseId} index={index} exercise={{
                title: local(item.title),
                durationMin: item.durationMin,
                purpose: local(item.purpose),
                instructions: item.steps.map((step, i) => `${i + 1}. ${local(step)}`).join('\n'),
                example: local(item.example),
                reflection: local(item.reflection),
              }} isCompleted={state.completedExercises.includes(exerciseId)} onToggleComplete={key => toggle('completedExercises', key)} />;
            })}
            <VoiceExercises activities={chapter.voice} />
          </section>
          <section className="mm-section-block mm-prose" id="sec-application">
            <h2 className="mm-section-heading">{tr('15. Put it into practice', '15. రోజువారీ ఆచరణ')}</h2>
            <Items values={chapter.dailySteps} ordered />
            <h3 className="mm-section-heading">{tr('16. Reflect on your experience', '16. మీ అనుభవం గురించి ఆలోచించండి')}</h3>
            <Items values={chapter.reflection} />
            <div className="mm-callout mm-callout--teal">
              <h3>{tr('17. Optional daily challenge', '17. ఐచ్ఛిక రోజువారీ సవాలు')}</h3>
              <p>{local(chapter.challenge)}</p>
              <button type="button" className="btn btn-secondary" aria-pressed={state.completedReadingChallenges.includes(id)} onClick={() => toggle('completedReadingChallenges', id)}>
                {state.completedReadingChallenges.includes(id) ? tr('Challenge completed', 'సవాలు పూర్తయింది') : tr('Mark challenge complete', 'సవాలు పూర్తయినట్లు గుర్తించండి')}
              </button>
            </div>
          </section>
          <InteractiveQuiz chapterId={id} heading={tr('18. Ten quiz questions', '18. అవగాహన కోసం పది ప్రశ్నలు')} questions={quiz} savedResult={state.quizResults[id]} onSaveResult={saveQuiz} />
          <section className="mm-section-block mm-prose" id="sec-summary">
            <h2 className="mm-section-heading">{tr('19. Affirmations', '19. ప్రోత్సాహ వాక్యాలు')}</h2>
            <Items values={chapter.affirmations} />
            <h3 className="mm-section-heading">{tr('20. Summary and key takeaways', '20. సారాంశం, ముఖ్యాంశాలు')}</h3>
            {summary.map(item => <p key={item.en}>{local(item)}</p>)}
            <Items values={chapter.takeaways} />
          </section>
          <nav className="cm-actions" aria-label={tr('Chapter links', 'అధ్యాయాలకు దారులు')}>
            {previous && <Link className="btn btn-secondary" to={BASE + '/chapter/' + previous.id}><ArrowLeft size={16} aria-hidden="true" /> {tr('Previous chapter', 'ముందరి అధ్యాయం')}</Link>}
            <button type="button" className="btn btn-primary" aria-pressed={complete} onClick={() => toggle('completedChapters', id)}><CheckCircle2 size={16} aria-hidden="true" /> {complete ? tr('Chapter completed', 'అధ్యాయం పూర్తయింది') : tr('Mark chapter complete', 'అధ్యాయం పూర్తయినట్లు గుర్తించండి')}</button>
            {next && <Link className="btn btn-secondary" to={BASE + '/chapter/' + next.id}>{tr('Next chapter', 'తర్వాతి అధ్యాయం')} <ArrowRight size={16} aria-hidden="true" /></Link>}
          </nav>
        </article>
        <aside id="cm-book-tools" className={`mm-reader-aside mm-reader-aside--right ${panel === 'tools' ? 'is-open' : ''}`}>
          <div className="cm-stack">
            <ReadingProgress percent={state.reading[id] ?? 0} isCompleted={complete} />
            <BookmarkButton isBookmarked={state.bookmarks.includes(id)} onToggle={() => toggle('bookmarks', id)} />
            <TableOfContents sections={headings} />
            <PersonalNotes chapterId={id} notes={state.notes} onAdd={addNote} onUpdate={updateNote} onDelete={deleteNote} />
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function CommunicationReadingPage() {
  const { chapterId } = useParams();
  const { tr } = useCommunicationLanguage();
  const chapter = readingLessonsById[chapterId];
  return chapter ? <ReadingChapter key={chapter.id} chapter={chapter} /> : <p role="status">{tr('This chapter is unavailable.', 'ఈ అధ్యాయం అందుబాటులో లేదు.')}</p>;
}
