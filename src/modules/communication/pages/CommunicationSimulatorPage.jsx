import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Lightbulb,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { BASE } from '../data/catalog';
import { readingLevels } from '../data/readingCatalog';
import { SIMULATOR_SCENARIOS } from '../data/simulatorData';
import { useCommunicationLanguage } from '../components/i18n';
import { useCommunicationProgress } from '../hooks/CommunicationProgress';

const QUALITY_STYLES = {
  helpful: {
    cls: 'cm-badge-good',
    en: 'Helpful & Respectful',
    te: 'నిర్మాణాత్మక & గౌరవ ఎంపిక',
  },
  mixed: {
    cls: 'cm-badge-mid',
    en: 'Good Intent — Room to Clarify',
    te: 'మంచి ఉద్దేశం — మరింత స్పష్టతకు అవకాశం',
  },
  unhelpful: {
    cls: 'cm-badge-learn',
    en: 'Learning Moment',
    te: 'సాధనతో నేర్చుకునే అవకాశం',
  },
};

export default function CommunicationSimulatorPage() {
  const { tr, local } = useCommunicationLanguage();
  const { state, markSimulator } = useCommunicationProgress();

  const [levelFilter, setLevelFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState(SIMULATOR_SCENARIOS[0]?.id ?? 'sim-01');
  const [selectedOptionId, setSelectedOptionId] = useState('');

  const doneMap = state.simulatorDone ?? {};
  const doneCount = Object.keys(doneMap).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SIMULATOR_SCENARIOS.filter(item => {
      if (levelFilter !== 'all' && item.level !== Number(levelFilter)) return false;
      if (!q) return true;
      return `${item.title.en} ${item.title.te} ${item.situation.en} ${item.situation.te}`
        .toLowerCase()
        .includes(q);
    });
  }, [levelFilter, query]);

  const activeIndex = useMemo(() => {
    const idx = filtered.findIndex(item => item.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [filtered, activeId]);

  const activeScenario = filtered[activeIndex] ?? SIMULATOR_SCENARIOS[0];
  const savedPick = activeScenario ? doneMap[activeScenario.id] : undefined;
  const shownOptionId = selectedOptionId || savedPick?.optionId || '';
  const shownOption = activeScenario?.options.find(opt => opt.id === shownOptionId);

  const levelMeta = activeScenario ? readingLevels[activeScenario.level - 1] : undefined;

  const selectScenario = id => {
    setActiveId(id);
    setSelectedOptionId('');
  };

  const handleChooseOption = opt => {
    if (!activeScenario) return;
    setSelectedOptionId(opt.id);
    markSimulator(activeScenario.id, opt.id, opt.quality === 'helpful');
  };

  const goStep = delta => {
    if (!filtered.length) return;
    const nextIdx = (activeIndex + delta + filtered.length) % filtered.length;
    selectScenario(filtered[nextIdx].id);
  };

  return (
    <div className="cm-tool-page">
      <div className="cm-tool-top">
        <Link className="mm-back-link" to={BASE}>
          <ArrowLeft size={16} />
          {tr('Communication Home', 'సంభాషణ హోమ్')}
        </Link>
        <span className="cm-progress-pill">
          <Sparkles size={15} />
          {doneCount} / {SIMULATOR_SCENARIOS.length} {tr('Scenarios Practiced', 'సందర్భాలు సాధన చేశారు')}
        </span>
      </div>

      <header className="cm-tool-hero">
        <span className="mm-kicker">
          <Compass size={14} />
          {tr('Interactive Conversation Lab', 'సజీవ సంభాషణ ప్రయోగశాల')}
        </span>
        <h1>{tr('Communication Simulator', 'సంభాషణ సిమ్యులేటర్')}</h1>
        <p>
          {tr(
            'Explore 60 real-life situations across all 5 levels. Pick a response to see natural consequences, gentle coaching feedback, and the core principle behind each choice.',
            'అన్ని 5 స్థాయిలలో 60 నిజ జీవిత సందర్భాలను అన్వేషించండి. ఒక సమాధానాన్ని ఎంచుకొని దాని సహజ ఫలితం, ప్రోత్సాహకర సూచన మరియు వెనుక ఉన్న ప్రధాన సూత్రాన్ని తెలుసుకోండి.'
          )}
        </p>
      </header>

      <div className="cm-filter-row" role="region" aria-label={tr('Filter scenarios', 'సందర్భాల వడపోత')}>
        <div className="mm-filter-pills">
          <button
            type="button"
            className={`mm-filter-pill ${levelFilter === 'all' ? 'active' : ''}`}
            onClick={() => {
              setLevelFilter('all');
              setSelectedOptionId('');
            }}
          >
            {tr('All Levels (60)', 'అన్ని స్థాయిలు (60)')}
          </button>
          {readingLevels.map((lvl, idx) => {
            const num = String(idx + 1);
            return (
              <button
                key={lvl.en}
                type="button"
                className={`mm-filter-pill ${levelFilter === num ? 'active' : ''}`}
                onClick={() => {
                  setLevelFilter(num);
                  setSelectedOptionId('');
                }}
              >
                {tr(`Level ${num}: ${lvl.en}`, `స్థాయి ${num}: ${lvl.te}`)}
              </button>
            );
          })}
        </div>

        <label className="cm-search-box">
          <Search size={16} />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={tr('Search situations by keyword…', 'సందర్భాన్ని పదంతో వెతకండి…')}
            aria-label={tr('Search scenarios', 'సందర్భాలు వెతకండి')}
          />
        </label>
      </div>

      {!filtered.length ? (
        <div className="cm-empty-card">
          <p>{tr('No matching scenarios found. Clear search to see all 60 situations.', 'సరిపోయే సందర్భాలు కనిపించలేదు. అన్ని 60 సందర్భాలు చూడడానికి వెతుకులాటను తుడవండి.')}</p>
        </div>
      ) : (
        <div className="cm-sim-layout">
          <aside className="cm-sim-list" aria-label={tr('Scenario list', 'సందర్భాల జాబితా')}>
            <div className="cm-sim-list-head">
              <strong>{tr(`${filtered.length} Scenarios`, `${filtered.length} సందర్భాలు`)}</strong>
            </div>
            <div className="cm-sim-items">
              {filtered.map((item, idx) => {
                const picked = doneMap[item.id];
                const isActive = item.id === activeScenario?.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`cm-sim-item ${isActive ? 'active' : ''} ${picked ? 'practiced' : ''}`}
                    onClick={() => selectScenario(item.id)}
                  >
                    <span className="cm-sim-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="cm-sim-meta">
                      <strong>{local(item.title)}</strong>
                      <small>{tr(`Level ${item.level}`, `స్థాయి ${item.level}`)}</small>
                    </span>
                    {picked && <CheckCircle2 size={16} className="cm-done-icon" />}
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="cm-sim-stage" aria-live="polite">
            <div className="cm-stage-head">
              <div>
                <span className="cm-level-chip">
                  {tr(`Level ${activeScenario.level}`, `స్థాయి ${activeScenario.level}`)}
                  {levelMeta ? ` · ${local(levelMeta)}` : ''}
                </span>
                <h2>{local(activeScenario.title)}</h2>
              </div>
              <div className="cm-stage-nav">
                <button
                  type="button"
                  className="cm-icon-btn"
                  onClick={() => goStep(-1)}
                  aria-label={tr('Previous scenario', 'మునుపటి సందర్భం')}
                >
                  <ArrowLeft size={16} />
                </button>
                <span className="cm-counter">
                  {activeIndex + 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  className="cm-icon-btn"
                  onClick={() => goStep(1)}
                  aria-label={tr('Next scenario', 'తర్వాతి సందర్భం')}
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="cm-situation-box">
              <h3>{tr('The Situation', 'సందర్భం')}</h3>
              <p>{local(activeScenario.situation)}</p>
            </div>

            <div className="cm-options-wrap">
              <h3>{tr('How would you respond? Pick an option to explore:', 'మీరు ఎలా స్పందిస్తారు? పరిశీలించడానికి ఒక ఎంపికను ఎంచుకోండి:')}</h3>
              <div className="cm-options-grid">
                {activeScenario.options.map((opt, idx) => {
                  const chosen = shownOption?.id === opt.id;
                  const letter = ['A', 'B', 'C'][idx] ?? String(idx + 1);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`cm-option-card ${chosen ? 'selected' : ''}`}
                      onClick={() => handleChooseOption(opt)}
                    >
                      <span className="cm-option-key">{chosen ? <CheckCircle2 size={16} /> : letter}</span>
                      <span className="cm-option-text">{local(opt.label)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {shownOption && (
              <div className="cm-outcome-box">
                <div className="cm-outcome-head">
                  <span className={`cm-quality-badge ${QUALITY_STYLES[shownOption.quality]?.cls ?? ''}`}>
                    {tr(
                      QUALITY_STYLES[shownOption.quality]?.en ?? 'Reflection',
                      QUALITY_STYLES[shownOption.quality]?.te ?? 'పరిశీలన'
                    )}
                  </span>
                  <button
                    type="button"
                    className="cm-reset-choice"
                    onClick={() => setSelectedOptionId('')}
                  >
                    <RotateCcw size={14} />
                    {tr('Try Another Option', 'మరో ఎంపిక చూడండి')}
                  </button>
                </div>

                <div className="cm-outcome-block">
                  <h4>{tr('Likely Result', 'జరిగే ఫలితం')}</h4>
                  <p>{local(shownOption.consequence)}</p>
                </div>

                <div className="cm-outcome-block">
                  <h4>{tr('Constructive Guidance', 'మార్గదర్శక సూచన')}</h4>
                  <p>{local(shownOption.feedback)}</p>
                </div>

                <div className="cm-principle-note">
                  <Lightbulb size={18} />
                  <div>
                    <strong>{tr('Core Principle', 'ప్రధాన సూత్రం')}</strong>
                    <p>{local(activeScenario.principle)}</p>
                  </div>
                </div>

                <div className="cm-outcome-actions">
                  <Link className="cm-chapter-ref" to={`${BASE}/chapter/${activeScenario.chapterId}`}>
                    <BookOpen size={16} />
                    {tr('Read Related Lesson', 'సంబంధిత పాఠం చదవండి')}
                  </Link>
                  <button type="button" className="cm-next-btn" onClick={() => goStep(1)}>
                    {tr('Next Scenario', 'తర్వాతి సందర్భం')}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
