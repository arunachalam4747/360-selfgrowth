import { useState } from 'react';
import { CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export default function SmallStepsGoalBuilder({ goals, onUpdateGoals }) {
  const { language } = useLanguage();
  const isTe = language === 'te';

  const [goalTitle, setGoalTitle] = useState('');
  const [stepInputs, setStepInputs] = useState({});

  const addGoal = (e) => {
    e.preventDefault();
    const trimmed = goalTitle.trim();
    if (!trimmed) return;
    onUpdateGoals((prev) => [
      {
        id: `goal-${Date.now()}`,
        goalTitle: trimmed,
        steps: [],
      },
      ...prev,
    ]);
    setGoalTitle('');
  };

  const addStep = (goalId) => {
    const text = (stepInputs[goalId] || '').trim();
    if (!text) return;
    onUpdateGoals((prev) =>
      prev.map((g) =>
        g.id === goalId
          ? {
              ...g,
              steps: [...g.steps, { id: `st-${Date.now()}`, text, done: false }],
            }
          : g
      )
    );
    setStepInputs((prev) => ({ ...prev, [goalId]: '' }));
  };

  const toggleStep = (goalId, stepId) => {
    onUpdateGoals((prev) =>
      prev.map((g) =>
        g.id === goalId
          ? {
              ...g,
              steps: g.steps.map((s) =>
                s.id === stepId ? { ...s, done: !s.done } : s
              ),
            }
          : g
      )
    );
  };

  const removeGoal = (goalId) => {
    onUpdateGoals((prev) => prev.filter((g) => g.id !== goalId));
  };

  return (
    <section className="d2-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <h2 className="d2-section-title" style={{ marginBottom: '4px' }}>
          {isTe ? 'చిన్న అడుగుల లక్ష్య నిర్మాత (Small Steps Goal Builder)' : 'Small Steps Goal Builder'}
        </h2>
        <p className="d2-section-subtitle">
          {isTe
            ? 'పెద్ద లక్ష్యాలను చూసి కంగారు పడకుండా, నేడే చేయగలిగే చిన్న 10-నిమిషాల మెట్లుగా విడగొట్టండి.'
            : 'Break intimidating big goals into calm, approachable 10-minute rungs.'}
        </p>
      </div>

      <form onSubmit={addGoal} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <input
          type="text"
          className="d2-input"
          style={{ flex: '1 1 240px' }}
          value={goalTitle}
          onChange={(e) => setGoalTitle(e.target.value)}
          placeholder={isTe ? 'పెద్ద లక్ష్యం రాయండి (ఉదా: ఆంగ్లం మాట్లాడటం)...' : 'Enter a big goal (e.g., Build portfolio website)...'}
          aria-label={isTe ? 'పెద్ద లక్ష్యం' : 'Big goal title'}
        />
        <button type="submit" className="btn btn-primary">
          <Plus size={16} aria-hidden="true" />
          <span>{isTe ? 'లక్ష్యం జోడించండి' : 'Add Goal'}</span>
        </button>
      </form>

      {goals.length === 0 ? (
        <p className="d2-muted-note">
          {isTe
            ? 'ఇంకా లక్ష్యాలు లేవు. పై బాక్స్‌లో మీ ఒక లక్ష్యం రాసి చిన్న అడుగులు చేర్చండి.'
            : 'No goals added yet. Add one meaningful goal above and break it down.'}
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {goals.map((g) => {
            const doneSteps = g.steps.filter((s) => s.done).length;
            const pct = g.steps.length ? Math.round((doneSteps / g.steps.length) * 100) : 0;

            return (
              <div
                key={g.id}
                className="d2-list-card"
                style={{ flexDirection: 'column', gap: '12px', alignItems: 'stretch' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <div>
                    <h3 style={{ margin: '0 0 4px', color: 'var(--text-primary)', fontSize: '1rem' }}>
                      {g.goalTitle}
                    </h3>
                    <span className="d2-muted-note">
                      {isTe
                        ? `${doneSteps}/${g.steps.length} చిన్న అడుగులు (${pct}%)`
                        : `${doneSteps}/${g.steps.length} small steps (${pct}%)`}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => removeGoal(g.id)}
                    aria-label={isTe ? 'లక్ష్యం తొలగించండి' : 'Delete goal'}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>

                {g.steps.length > 0 && (
                  <div className="d2-progress-track" aria-hidden="true">
                    <div className="d2-progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {g.steps.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className="btn btn-ghost"
                      style={{
                        justifyContent: 'flex-start',
                        padding: '8px 10px',
                        textAlign: 'left',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-md)',
                        textDecoration: s.done ? 'line-through' : 'none',
                        opacity: s.done ? 0.72 : 1,
                      }}
                      onClick={() => toggleStep(g.id, s.id)}
                    >
                      {s.done ? (
                        <CheckCircle2 size={16} style={{ color: 'var(--accent-teal)', flexShrink: 0 }} aria-hidden="true" />
                      ) : (
                        <Circle size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
                      )}
                      <span>{s.text}</span>
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    className="d2-input"
                    style={{ flex: '1 1 200px' }}
                    value={stepInputs[g.id] || ''}
                    onChange={(e) =>
                      setStepInputs((prev) => ({ ...prev, [g.id]: e.target.value }))
                    }
                    placeholder={
                      isTe
                        ? '10-నిమిషాల చిన్న అడుగు జోడించండి...'
                        : 'Add a 10-minute physical step...'
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addStep(g.id);
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => addStep(g.id)}
                  >
                    <Plus size={15} aria-hidden="true" />
                    <span>{isTe ? 'అడుగు చేర్చండి' : 'Add Step'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
