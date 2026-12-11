import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Coffee,
  PauseCircle,
  PlayCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { BASE } from '../data/catalog';
import { PLAN_90_DAYS, PLAN_90_PHASES } from '../data/plan90Data';
import { useCommunicationLanguage } from '../components/i18n';
import { useCommunicationProgress } from '../hooks/CommunicationProgress';

export default function CommunicationPlan90Page() {
  const { tr, local } = useCommunicationLanguage();
  const {
    state,
    togglePlanDay,
    togglePlanRest,
    setPlanStatus,
    resetPlan90,
  } = useCommunicationProgress();

  const [phaseId, setPhaseId] = useState(1);

  const plan = state.plan90 ?? { active: false, paused: false, completedDays: [], restDays: [] };
  const completedSet = useMemo(() => new Set(plan.completedDays ?? []), [plan.completedDays]);
  const restSet = useMemo(() => new Set(plan.restDays ?? []), [plan.restDays]);

  const phaseDays = useMemo(
    () => PLAN_90_DAYS.filter(item => item.phase === phaseId),
    [phaseId]
  );

  const pct = Math.round((completedSet.size / PLAN_90_DAYS.length) * 100);

  return (
    <div className="cm-tool-page">
      <div className="cm-tool-top">
        <Link className="mm-back-link" to={BASE}>
          <ArrowLeft size={16} />
          {tr('Communication Home', 'సంభాషణ హోమ్')}
        </Link>
        <span className="cm-progress-pill">
          <CalendarCheck size={15} />
          {completedSet.size} / 90 {tr('Days Completed', 'రోజులు పూర్తయ్యాయి')} · {pct}%
        </span>
      </div>

      <header className="cm-tool-hero">
        <span className="mm-kicker">
          <Sparkles size={14} />
          {tr('Optional Guilt-Free Practice Path', 'ఒత్తిడి లేని ఐచ్ఛిక సాధన మార్గం')}
        </span>
        <h1>{tr('90-Day Communication Growth Plan', '90 రోజుల సంభాషణ వృద్ధి ప్రణాళిక')}</h1>
        <p>
          {tr(
            'A calm optional sequence of 90 tiny daily habits across six 15-day phases. Pause anytime, mark guilt-free rest days, or restart whenever you wish.',
            'ఆరు 15-రోజుల దశల్లో 90 చిన్న రోజువారీ అలవాట్ల ఐచ్ఛిక మార్గం. ఎప్పుడైనా విరామం తీసుకోండి, అపరాధ భావం లేకుండా విశ్రాంతి రోజుగా గుర్తించండి లేదా మళ్ళీ ప్రారంభించండి.'
          )}
        </p>

        <div className="cm-btn-row">
          {!plan.active ? (
            <button
              type="button"
              className="cm-primary-btn"
              onClick={() => setPlanStatus({ active: true, paused: false })}
            >
              <PlayCircle size={16} />
              {tr('Start Optional 90-Day Plan', '90 రోజుల ప్రణాళిక ప్రారంభించండి')}
            </button>
          ) : (
            <button
              type="button"
              className="cm-secondary-btn"
              onClick={() => setPlanStatus({ paused: !plan.paused })}
            >
              {plan.paused ? <PlayCircle size={15} /> : <PauseCircle size={15} />}
              {plan.paused
                ? tr('Resume Plan', 'మళ్ళీ కొనసాగించండి')
                : tr('Pause Plan Gently', 'తాత్కాలికంగా ఆపండి')}
            </button>
          )}
          <button
            type="button"
            className="cm-secondary-btn"
            onClick={resetPlan90}
          >
            <RotateCcw size={15} />
            {tr('Restart Fresh Anytime', 'ఎప్పుడైనా కొత్తగా మొదలుపెట్టండి')}
          </button>
        </div>

        <div className="cm-bar-track" aria-label={tr('Overall 90-day progress', 'మొత్తం 90 రోజుల పురోగతి')}>
          <div className="cm-bar-fill" style={{ width: `${pct}%` }} />
        </div>
      </header>

      {plan.paused && (
        <div className="cm-principle-note" role="status">
          <Coffee size={18} />
          <div>
            <strong>{tr('Plan Paused Without Penalty', 'ప్రణాళిక ప్రశాంతంగా విరామంలో ఉంది')}</strong>
            <p>
              {tr(
                'Take all the breathing space you need. Your completed days stay safely saved right here until you tap Resume.',
                'మీకు కావలసినంత విరామం తీసుకోండి. మీ పూర్తయిన రోజులు ఇక్కడ సురక్షితంగా ఉంటాయి — మీరు మళ్ళీ కొనసాగించినప్పుడు అక్కడి నుండే సాగుతాయి.'
              )}
            </p>
          </div>
        </div>
      )}

      <div className="mm-filter-pills" role="tablist" aria-label={tr('Plan phases', 'ప్రణాళిక దశలు')}>
        {PLAN_90_PHASES.map(phase => {
          const doneInPhase = PLAN_90_DAYS.filter(d => d.phase === phase.id && completedSet.has(d.day)).length;
          return (
            <button
              key={phase.id}
              type="button"
              role="tab"
              aria-selected={phaseId === phase.id}
              className={`mm-filter-pill ${phaseId === phase.id ? 'active' : ''}`}
              onClick={() => setPhaseId(phase.id)}
            >
              {local(phase.title)} ({doneInPhase}/15)
            </button>
          );
        })}
      </div>

      <section className="cm-plan-days-grid">
        {phaseDays.map(item => {
          const isDone = completedSet.has(item.day);
          const isRest = restSet.has(item.day);
          return (
            <article
              key={item.day}
              className={`cm-day-card ${isDone ? 'done' : isRest ? 'rest' : ''}`}
            >
              <div className="cm-tool-top">
                <span className="cm-level-chip">
                  {tr(`Day ${String(item.day).padStart(2, '0')}`, `రోజు ${String(item.day).padStart(2, '0')}`)}
                </span>
                {isDone && <CheckCircle2 size={17} style={{ color: 'var(--accent-teal)' }} />}
                {!isDone && isRest && <Coffee size={16} style={{ color: 'var(--accent-purple)' }} />}
              </div>

              <h3 style={{ margin: '2px 0', fontSize: '1rem' }}>{local(item.title)}</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {local(item.action)}
              </p>

              <div className="cm-btn-row" style={{ marginTop: 4 }}>
                <button
                  type="button"
                  className="cm-chip-choice"
                  onClick={() => togglePlanDay(item.day)}
                >
                  {isDone ? tr('Completed ✓', 'పూర్తయింది ✓') : tr('Mark Done', 'పూర్తయినట్టు గుర్తించండి')}
                </button>
                <button
                  type="button"
                  className="cm-chip-choice"
                  onClick={() => togglePlanRest(item.day)}
                >
                  {isRest ? tr('Rest Day ✓', 'విశ్రాంతి రోజు ✓') : tr('Rest Day', 'విశ్రాంతి రోజు')}
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
