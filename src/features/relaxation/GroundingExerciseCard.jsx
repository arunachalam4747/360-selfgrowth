import { useState } from 'react';
import { Check, Ear, Eye, Hand, HeartHandshake, RotateCcw, SkipForward, Sparkles, Utensils } from 'lucide-react';

const SENSE_ICONS = {
  see: Eye,
  feel: Hand,
  hear: Ear,
  smell: Sparkles,
  taste: Utensils,
};

export default function GroundingExerciseCard({ copy }) {
  const [checkedMap, setCheckedMap] = useState({});
  const [skippedSteps, setSkippedSteps] = useState({});

  const toggleItem = (stepId, idx) => {
    const key = `${stepId}-${idx}`;
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSkipStep = (stepId) => {
    setSkippedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const handleReset = () => {
    setCheckedMap({});
    setSkippedSteps({});
  };

  const completedStepsCount = copy.steps.filter((step) => {
    if (skippedSteps[step.id]) return true;
    for (let i = 0; i < step.count; i += 1) {
      if (!checkedMap[`${step.id}-${i}`]) return false;
    }
    return true;
  }).length;

  const allAddressed = completedStepsCount === copy.steps.length;

  return (
    <section id="grounding" className="d2-panel rc-section" aria-labelledby="rc-grounding-heading">
      <div className="rc-split-banner">
        <div>
          <h2 id="rc-grounding-heading" className="d2-section-title">
            {copy.title}
          </h2>
          <p className="d2-section-subtitle">{copy.subtitle}</p>

          <div className="rc-grounding-toolbar">
            <span className="rc-progress-badge">
              {copy.progressLabel}: <strong>{completedStepsCount} / {copy.steps.length}</strong>
            </span>
            <button type="button" className="rc-btn rc-btn--ghost" onClick={handleReset}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>{copy.resetBtn}</span>
            </button>
          </div>
        </div>

        <div className="rc-artwork-card">
          <img
            src="/images/relaxation/nature-calm.webp"
            alt={copy.imageAlt}
            width={1152}
            height={864}
            loading="lazy"
            decoding="async"
            className="rc-artwork-img"
          />
        </div>
      </div>

      <div className="rc-grounding-list">
        {copy.steps.map((step) => {
          const Icon = SENSE_ICONS[step.id] || Eye;
          const isSkipped = Boolean(skippedSteps[step.id]);
          const checkedCount = Array.from({ length: step.count }).filter(
            (_, idx) => Boolean(checkedMap[`${step.id}-${idx}`])
          ).length;
          const isStepDone = !isSkipped && checkedCount === step.count;

          return (
            <article
              key={step.id}
              className={`rc-grounding-step ${isStepDone ? 'is-done' : ''} ${
                isSkipped ? 'is-skipped' : ''
              }`}
            >
              <div className="rc-grounding-step-top">
                <div className="rc-grounding-step-title-wrap">
                  <span className="rc-step-badge">{step.count}</span>
                  <span className="rc-step-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3>{step.prompt}</h3>
                    <p>{step.examples}</p>
                  </div>
                </div>

                <div className="rc-grounding-step-actions">
                  {isSkipped && <span className="rc-status-chip is-muted">{copy.skippedBadge}</span>}
                  {isStepDone && <span className="rc-status-chip is-teal">{copy.completedBadge}</span>}
                  <button
                    type="button"
                    className="rc-skip-btn"
                    onClick={() => toggleSkipStep(step.id)}
                  >
                    <SkipForward size={15} aria-hidden="true" />
                    <span>{isSkipped ? copy.unskipBtn : copy.skipBtn}</span>
                  </button>
                </div>
              </div>

              {!isSkipped && (
                <div className="rc-checks-row">
                  {Array.from({ length: step.count }).map((_, idx) => {
                    const checked = Boolean(checkedMap[`${step.id}-${idx}`]);
                    return (
                      <label
                        key={`${step.id}-${idx}`}
                        className={`rc-check-chip ${checked ? 'is-checked' : ''}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleItem(step.id, idx)}
                        />
                        <span className="rc-check-box" aria-hidden="true">
                          {checked ? <Check size={14} /> : null}
                        </span>
                        <span>{`${step.itemPrefix} #${idx + 1}`}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {allAddressed && (
        <div className="rc-completion-note" role="status">
          <HeartHandshake size={20} aria-hidden="true" />
          <span>{copy.completionBanner}</span>
        </div>
      )}
    </section>
  );
}
