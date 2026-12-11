import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Search } from 'lucide-react';
import LearningImage from '../../../components/common/LearningImage';
import { BASE, learningLevels } from '../data/catalog';
import { cover, lessons } from '../data/lessons';
import usePersonalityLanguage from '../components/usePersonalityLanguage';

export default function PersonalityHome({ progress }) {
  const { language, say, copy } = usePersonalityLanguage();
  const { hash } = useLocation();
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const incomplete = lessons.filter(chapter => !progress.completed.includes(chapter.id));
  const next = incomplete.find(chapter => progress.started.includes(chapter.id)) ?? incomplete[0] ?? lessons[0];
  const completed = lessons.length - incomplete.length;
  const matches = learningLevels.map(level => ({
    ...level,
    chapters: level.chapters.filter(chapter => chapter[language].title.toLowerCase().includes(term) || chapter.number.includes(term)),
  })).filter(level => level.chapters.length);

  const title = say('Practical Personality Development', 'ఆచరణాత్మక వ్యక్తిత్వ వికాసం');
  const headline = [
    say('Discover Yourself.', 'మిమ్మల్ని మీరు అర్థం చేసుకోండి.'),
    say('Develop Your Strengths.', 'మీ సామర్థ్యాలను అభివృద్ధి చేసుకోండి.'),
    say('Grow with Purpose.', 'లక్ష్యంతో ముందుకు సాగండి.'),
  ];
  const process = [
    say('Understand', 'అర్థం చేసుకోండి'), say('Observe', 'గమనించండి'), say('Reflect', 'ఆలోచించండి'),
    say('Practise', 'సాధన చేయండి'), say('Apply', 'ఆచరణలో పెట్టండి'), say('Improve', 'మెరుగుపడండి'),
  ];
  useEffect(() => { document.title = title; }, [title]);
  useEffect(() => {
    if (hash === '#pd-curriculum') document.getElementById('pd-curriculum')?.scrollIntoView();
  }, [hash]);

  return (
    <div className="pd-stack">
      <header className="pd-hero">
        <div>
          <p className="pd-kicker">{title}</p>
          <h1>{headline.map(line => <span key={line}>{line}</span>)}</h1>
          <p>{say('Notice how you think, feel and act. Try one practical change, then see what it does for you at home, in class or in a group.', 'మీ ఆలోచనలు, భావాలు, ప్రవర్తనను గమనించండి. ఒక ఆచరణాత్మక మార్పు ప్రయత్నించి ఇంట్లో, తరగతిలో లేదా బృందంలో అది ఎలా ఉపయోగపడిందో చూడండి.')}</p>
          <Link className="btn btn-primary" to={BASE + '/chapter/' + next.id}>
            {incomplete.length === 0 ? say('Review a chapter', 'ఒక అధ్యాయాన్ని మళ్లీ చూడండి') : progress.started.includes(next.id) ? say('Continue learning', 'అభ్యాసం కొనసాగించండి') : say('Start learning', 'అభ్యాసం మొదలుపెట్టండి')}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <LearningImage image={cover} placement="cover" priority />
      </header>
      <ol className="pd-process" aria-label={say('Learning method', 'అభ్యాస పద్ధతి')}>
        {process.map(step => <li key={step}>{step}</li>)}
      </ol>

      <section className="mm-section-block pd-stack">
        <h2 className="mm-section-heading">{say('Your learning progress', 'మీ అభ్యాస ప్రగతి')}</h2>
        <dl className="pd-stats">
          <div><dt>{say('Available chapters completed', 'అందుబాటులో ఉన్న అధ్యాయాల్లో పూర్తయినవి')}</dt><dd>{completed} / {lessons.length}</dd></div>
          <div><dt>{say('Exercises completed', 'పూర్తి చేసిన అభ్యాసాలు')}</dt><dd>{progress.exercises.length}</dd></div>
          <div><dt>{say('Situations explored', 'పరిశీలించిన పరిస్థితులు')}</dt><dd>{progress.situations.length}</dd></div>
        </dl>
        <div className="pd-actions">
          <Link className="btn btn-secondary" to={BASE + '/chapter/pd-01#sec-decision'}>{say('Try a decision', 'ఒక నిర్ణయం సాధన చేయండి')}</Link>
          <Link className="btn btn-secondary" to={BASE + '/chapter/pd-02#sec-reflection'}>{say('Practise self-reflection', 'స్వీయ ఆలోచన సాధన చేయండి')}</Link>
          <Link className="btn btn-secondary" to={BASE + '/introductory-lessons'}>{say('Earlier introductory lessons', 'మునుపటి పరిచయ పాఠాలు')}</Link>
        </div>
      </section>

      <section className="pd-stack" id="pd-curriculum">
        <div className="pd-toolbar">
          <h2>{say('Course outline', 'అభ్యాస ప్రణాళిక')}</h2>
          <label className="d2-search-wrap">
            <Search size={17} aria-hidden="true" />
            <input type="search" className="d2-search-input" value={query} onChange={event => setQuery(event.target.value)} aria-label={say('Search chapters', 'అధ్యాయాలను వెతకండి')} placeholder={say('Search chapters', 'అధ్యాయాలను వెతకండి')} />
          </label>
        </div>
        {matches.length === 0 && <p role="status">{say('No chapters match that search.', 'ఈ పదానికి సరిపోయే అధ్యాయం కనిపించలేదు.')}</p>}
        {matches.map(level => (
          <section className="mm-section-block pd-stack" key={level.id}>
            <h3>{say('Level', 'స్థాయి')} {level.id} · {copy(level.title)}</h3>
            <div className="pd-chapters">
              {level.chapters.map(chapter => {
                const lesson = lessons.find(item => item.id === chapter.id);
                const complete = progress.completed.includes(chapter.id);
                return (
                  <article className={lesson ? 'mm-chapter-card pd-chapter' : 'pd-chapter pd-planned'} key={chapter.id}>
                    {lesson && <LearningImage image={lesson.image} />}
                    <p className="pd-kicker">{say('Chapter', 'అధ్యాయం')} {chapter.number}</p>
                    <h4>{chapter[language].title}</h4>
                    {lesson ? (
                      <Link className="btn btn-secondary" to={BASE + '/chapter/' + chapter.id}>
                        {complete && <CheckCircle2 size={16} aria-hidden="true" />}
                        {complete ? say('Review chapter', 'పూర్తయిన అధ్యాయం చదవండి') : say('Read chapter', 'అధ్యాయం చదవండి')}
                      </Link>
                    ) : <p>{say('Planned', 'రానుంది')}</p>}
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </section>
    </div>
  );
}
