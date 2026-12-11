import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookHeart,
  Bookmark,
  CalendarCheck,
  CheckCircle2,
  Compass,
  MessageSquareHeart,
  Mic,
  PauseCircle,
  Search,
} from 'lucide-react';
import LearningImage from '../../../components/common/LearningImage';
import { BASE } from '../data/catalog';
import { communicationCover } from '../data/images';
import { readingCatalog, readingLevels } from '../data/readingCatalog';
import { readingLessons, readingLessonsById } from '../data/readingLessons';
import { useCommunicationLanguage } from '../components/i18n';
import { useCommunicationProgress } from '../hooks/CommunicationProgress';

export default function CommunicationReadingHome() {
  const { te, tr, local } = useCommunicationLanguage();
  const { state } = useCommunicationProgress();
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState(0);

  const lang = te ? 'te' : 'en';
  const term = query.trim().toLocaleLowerCase();

  const next = readingLessons.find(chapter => !state.completedChapters.includes(chapter.id)) ?? readingLessons[0];
  const resume = state.recent.map(id => readingLessonsById[id]).find(chapter => chapter && !state.completedChapters.includes(chapter.id)) ?? next;
  const completed = readingLessons.filter(chapter => state.completedChapters.includes(chapter.id)).length;

  const quizValues = Object.values(state.quizResults ?? {});
  const quizAvg = quizValues.length
    ? Math.round(quizValues.reduce((sum, item) => sum + ((item.total ? item.score / item.total : 0) * 100), 0) / quizValues.length)
    : 0;

  const simCount = Object.keys(state.simulatorDone ?? {}).length;
  const draftCount = (state.thinkDrafts ?? []).length;
  const respCount = (state.respondDone ?? []).length;
  const speakCount = (state.speakingPracticed ?? []).length;
  const planDaysCount = (state.plan90?.completedDays ?? []).length;
  const journalCount = (state.journalEntries ?? []).length;

  const studioTools = [
    {
      to: `${BASE}/simulator`,
      icon: Compass,
      title: tr('Communication Simulator', 'సంభాషణ సిమ్యులేటర్'),
      desc: tr('Explore 60 real-life choices, natural outcomes, and guiding principles.', '60 నిజ జీవిత సందర్భాల్లో వివిధ ఎంపికల ఫలితాలను పరిశీలించండి.'),
      stat: `${simCount} / 60`,
    },
    {
      to: `${BASE}/think-before-speaking`,
      icon: PauseCircle,
      title: tr('Think Before Speaking', 'మాట్లాడే ముందు ఆలోచన'),
      desc: tr('Answer 7 calm prompts to organize respectful words before talking.', 'మాట్లాడే ముందు 7 ప్రశ్నలతో ప్రశాంతమైన, స్పష్టమైన మాటలు సిద్ధం చేసుకోండి.'),
      stat: tr(`${draftCount} drafts`, `${draftCount} ముసాయిదాలు`),
    },
    {
      to: `${BASE}/respond-lab`,
      icon: MessageSquareHeart,
      title: tr('How to Respond Lab', 'సమాధాన సాధన ప్రయోగశాల'),
      desc: tr('Practise replies across 10 real situations with self-reflection checks.', '10 రకాల సంభాషణ సందర్భాల్లో సమాధానాలను సాధన చేయండి.'),
      stat: `${respCount} / 20`,
    },
    {
      to: `${BASE}/speaking`,
      icon: Mic,
      title: tr('Speaking Practice', 'మాట్లాడే సాధన'),
      desc: tr('Optional 1-minute pace timer and private browser voice recorder.', 'ఐచ్ఛిక ఒక నిమిషం గడియారం మరియు వ్యక్తిగత స్వర రికార్డర్.'),
      stat: `${speakCount} / 12`,
    },
    {
      to: `${BASE}/plan-90`,
      icon: CalendarCheck,
      title: tr('90-Day Growth Plan', '90 రోజుల వృద్ధి ప్రణాళిక'),
      desc: tr('Optional 6-phase gentle habit roadmap with flexible rest days.', 'విరామాలు, విశ్రాంతి రోజుల స్వేచ్ఛతో 6 దశల ప్రణాళిక.'),
      stat: `${planDaysCount} / 90`,
    },
    {
      to: `${BASE}/journal`,
      icon: BookHeart,
      title: tr('Growth Journal', 'సంభాషణ వృద్ధి డైరీ'),
      desc: tr('Private date-based reflections on what you noticed and practiced.', 'రోజువారీ సంభాషణ అనుభవాలను మీ పరికరంలో భద్రపరుచుకోండి.'),
      stat: tr(`${journalCount} entries`, `${journalCount} పుటలు`),
    },
  ];

  const levelProgress = useMemo(() => (
    readingLevels.map((level, index) => {
      const start = readingLevels[index - 1]?.end ?? 0;
      const slice = readingLessons.slice(start, level.end);
      const done = slice.filter(ch => state.completedChapters.includes(ch.id)).length;
      return {
        num: index + 1,
        start,
        end: level.end,
        title: local(level),
        done,
        total: slice.length,
        pct: slice.length ? Math.round((done / slice.length) * 100) : 0,
      };
    })
  ), [local, state.completedChapters]);

  const visibleLessons = useMemo(() => (
    readingLessons.filter(chapter => {
      const chapterIndex = Number(chapter.number);
      if (levelFilter > 0) {
        const start = readingLevels[levelFilter - 2]?.end ?? 0;
        const end = readingLevels[levelFilter - 1]?.end ?? 40;
        if (chapterIndex <= start || chapterIndex > end) return false;
      }
      if (!term) return true;
      return (
        chapter[lang].title.toLocaleLowerCase().includes(term)
        || chapter.number.includes(term)
        || (local(chapter.definition) ?? '').toLocaleLowerCase().includes(term)
      );
    })
  ), [levelFilter, term, lang, local]);

  return (
    <div className="cm-stack">
      <header className="d2-panel cm-hero">
        <div className="cm-stack">
          <h1 className="d2-welcome-title">{tr('Communication Skills', 'సంభాషణ నైపుణ్యాలు')}</h1>
          <p>{tr('Learn to listen with care, explain ideas clearly, and handle everyday conversations with respect. Practise in the language you use in daily life.', 'శ్రద్ధగా వినడం, ఆలోచనలను స్పష్టంగా చెప్పడం, రోజువారీ సంభాషణల్లో గౌరవంగా మెలగడం నేర్చుకోండి. మీరు నిత్యం మాట్లాడే భాషలోనే సాధన చేయండి.')}</p>
          <div className="cm-btn-row">
            <Link className="btn btn-primary" to={BASE + '/chapter/' + resume.id}>
              {state.startedChapters.includes(resume.id) ? tr('Continue reading', 'చదవడం కొనసాగించండి') : tr('Start reading', 'చదవడం మొదలుపెట్టండి')} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="cm-secondary-btn" to={BASE + '/simulator'}>
              {tr('Open Simulator (60)', 'సిమ్యులేటర్ తెరవండి (60)')}
            </Link>
          </div>
        </div>
        <LearningImage image={communicationCover} placement="cover" priority />
      </header>

      <section className="mm-stats-strip" aria-label={tr('Learning Progress Summary', 'అభ్యాస పురోగతి వివరాలు')}>
        <div className="mm-mini-stat">
          <span>{tr('Total Published Chapters', 'ప్రచురిత అధ్యాయాలు')}</span>
          <strong>{readingLessons.length} / {readingCatalog.length}</strong>
        </div>
        <div className="mm-mini-stat">
          <span>{tr('Completed by You', 'మీరు పూర్తి చేసినవి')}</span>
          <strong>{completed} / {readingLessons.length}</strong>
        </div>
        <div className="mm-mini-stat">
          <span>{tr('Quizzes & Avg Score', 'క్విజ్‌లు & సగటు')}</span>
          <strong>{quizValues.length} ({quizAvg}%)</strong>
        </div>
        <div className="mm-mini-stat">
          <span>{tr('Exercises & Bookmarks', 'అభ్యాసాలు & గుర్తులు')}</span>
          <strong>{state.completedExercises.length} · {state.bookmarks.length}</strong>
        </div>
      </section>

      <section className="mm-section-block" aria-labelledby="cm-studio-heading">
        <div className="cm-toolbar">
          <h2 id="cm-studio-heading" className="mm-section-heading">{tr('Interactive Practice Studio', 'సజీవ సాధన వేదిక')}</h2>
          <p>{tr('6 practical communication tools', '6 ఆచరణాత్మక సంభాషణ సాధనాలు')}</p>
        </div>
        <div className="cm-studio-grid">
          {studioTools.map(tool => {
            const Icon = tool.icon;
            return (
              <Link className="cm-studio-card" key={tool.to} to={tool.to}>
                <div className="cm-studio-head">
                  <Icon size={20} aria-hidden="true" />
                  <span className="cm-level-chip">{tool.stat}</span>
                </div>
                <h3>{tool.title}</h3>
                <p>{tool.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mm-section-block" aria-labelledby="cm-levels-heading">
        <div className="cm-toolbar">
          <h2 id="cm-levels-heading" className="mm-section-heading">{tr('Level-Wise Progress & Filter', 'స్థాయి వారీ పురోగతి & వడపోత')}</h2>
          <button
            type="button"
            className="cm-chip-choice"
            onClick={() => setLevelFilter(0)}
          >
            {tr('Show All Levels (40)', 'అన్ని స్థాయిలు చూపండి (40)')}
          </button>
        </div>
        <div className="cm-level-progress-grid">
          {levelProgress.map(lvl => (
            <button
              type="button"
              key={lvl.num}
              className={`cm-level-progress-card ${levelFilter === lvl.num ? 'active' : ''}`}
              onClick={() => setLevelFilter(prev => prev === lvl.num ? 0 : lvl.num)}
            >
              <div className="cm-tool-top">
                <span className="cm-level-chip">{tr(`Level ${lvl.num}`, `స్థాయి ${lvl.num}`)}</span>
                <strong style={{ fontSize: '0.88rem' }}>{lvl.done} / {lvl.total}</strong>
              </div>
              <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>{lvl.title}</strong>
              <div className="cm-bar-track">
                <div className="cm-bar-fill" style={{ width: `${lvl.pct}%` }} />
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mm-section-block">
        <div className="cm-toolbar">
          <h2 className="mm-section-heading">
            {levelFilter > 0
              ? tr(`Level ${levelFilter} Chapters (${visibleLessons.length})`, `స్థాయి ${levelFilter} అధ్యాయాలు (${visibleLessons.length})`)
              : tr(`All Chapters (${visibleLessons.length})`, `అన్ని అధ్యాయాలు (${visibleLessons.length})`)}
          </h2>
          <label className="d2-search-wrap">
            <Search size={17} aria-hidden="true" />
            <input type="search" className="d2-search-input" value={query} onChange={event => setQuery(event.target.value)} placeholder={tr('Search chapters', 'అధ్యాయాలను వెతకండి')} aria-label={tr('Search chapters', 'అధ్యాయాలను వెతకండి')} />
          </label>
        </div>
        {!visibleLessons.length ? (
          <p role="status">{tr('No chapters match your filter.', 'వడపోతకు సరిపోయే అధ్యాయాలు కనిపించలేదు.')}</p>
        ) : (
          <div className="mm-chapters-grid cm-chapter-grid">
            {visibleLessons.map(chapter => (
              <article className="mm-chapter-card" key={chapter.id}>
                <LearningImage image={chapter.photos?.hero} />
                <div className="mm-card-meta">
                  <span>{tr('Chapter', 'అధ్యాయం')} {chapter.number}</span>
                  {state.bookmarks.includes(chapter.id) && <Bookmark size={16} aria-label={tr('Bookmarked', 'గుర్తు పెట్టిన అధ్యాయం')} />}
                  {state.completedChapters.includes(chapter.id) && <CheckCircle2 size={16} aria-label={tr('Completed', 'పూర్తయింది')} />}
                </div>
                <h3>{chapter[lang].title}</h3>
                <p>{local(chapter.definition)}</p>
                <Link to={BASE + '/chapter/' + chapter.id} className="btn btn-primary">{tr('Open chapter', 'అధ్యాయం తెరవండి')} <ArrowRight size={16} aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="mm-section-block cm-curriculum">
        <div className="cm-toolbar">
          <h2 className="mm-section-heading">{tr('Complete 40-Chapter Course Outline', 'పూర్తి 40 అధ్యాయాల అభ్యాస ప్రణాళిక')}</h2>
        </div>
        {readingLevels.map((level, index) => {
          const chapters = readingCatalog.slice(readingLevels[index - 1]?.end ?? 0, level.end)
            .filter(chapter => chapter[lang].title.toLocaleLowerCase().includes(term) || chapter.number.includes(term));
          return chapters.length > 0 && (
            <section className="cm-curriculum-level" key={level.end}>
              <h3>{local(level)}</h3>
              <ol className="cm-list">
                {chapters.map(chapter => (
                  <li key={chapter.id}>
                    <span aria-hidden="true">{chapter.number}. </span>
                    {readingLessonsById[chapter.id] ? <Link to={BASE + '/chapter/' + chapter.id}>{chapter[lang].title}</Link> : <span>{chapter[lang].title}</span>}
                    {!readingLessonsById[chapter.id] && <small className="cm-muted"> {tr('Planned', 'రానుంది')}</small>}
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
        {!readingCatalog.some(chapter => chapter[lang].title.toLocaleLowerCase().includes(term) || chapter.number.includes(term)) && <p role="status">{tr('No chapters found.', 'అధ్యాయాలు కనిపించలేదు.')}</p>}
      </section>
    </div>
  );
}
