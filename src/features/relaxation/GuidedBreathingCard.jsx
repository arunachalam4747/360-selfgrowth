import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Pause, Play, RotateCcw, Square, Wind } from 'lucide-react';

const INHALE_SEC = 4;
const EXHALE_SEC = 4;
const CYCLE_SEC = INHALE_SEC + EXHALE_SEC;

function formatSeconds(totalSec) {
  const safe = Math.max(0, Math.ceil(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function GuidedBreathingCard({ copy }) {
  const [durationMin, setDurationMin] = useState(2);
  const [paceMode, setPaceMode] = useState('guided'); // 'guided' | 'free'
  const [status, setStatus] = useState('ready'); // 'ready' | 'running' | 'paused' | 'complete'
  const [remainingMs, setRemainingMs] = useState(2 * 60 * 1000);
  const [elapsedMs, setElapsedMs] = useState(0);

  const lastTickRef = useRef(null);
  const timerRef = useRef(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    lastTickRef.current = null;
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  useEffect(() => {
    if (status !== 'running') {
      clearTimer();
      return undefined;
    }

    lastTickRef.current = Date.now();
    timerRef.current = window.setInterval(() => {
      const now = Date.now();
      const delta = Math.min(250, Math.max(0, now - (lastTickRef.current ?? now)));
      lastTickRef.current = now;

      setElapsedMs((prev) => prev + delta);
      setRemainingMs((prev) => {
        const next = prev - delta;
        if (next <= 0) {
          clearTimer();
          setStatus('complete');
          return 0;
        }
        return next;
      });
    }, 100);

    return () => clearTimer();
  }, [status]);

  const handleSelectDuration = (mins) => {
    clearTimer();
    setDurationMin(mins);
    setRemainingMs(mins * 60 * 1000);
    setElapsedMs(0);
    setStatus('ready');
  };

  const handleSelectPaceMode = (mode) => {
    setPaceMode(mode);
  };

  const handleStart = () => {
    setRemainingMs(durationMin * 60 * 1000);
    setElapsedMs(0);
    setStatus('running');
  };

  const handlePause = () => {
    if (status === 'running') {
      setStatus('paused');
    }
  };

  const handleResume = () => {
    if (status === 'paused' && remainingMs > 0) {
      setStatus('running');
    }
  };

  const handleStop = () => {
    clearTimer();
    setStatus('ready');
    setRemainingMs(durationMin * 60 * 1000);
    setElapsedMs(0);
  };

  const handleReset = () => {
    clearTimer();
    setStatus('ready');
    setRemainingMs(durationMin * 60 * 1000);
    setElapsedMs(0);
  };

  const cyclePosSec = (elapsedMs / 1000) % CYCLE_SEC;
  const isInhale = cyclePosSec < INHALE_SEC;
  const phaseRemainingSec = isInhale
    ? Math.ceil(INHALE_SEC - cyclePosSec)
    : Math.ceil(CYCLE_SEC - cyclePosSec);
  const completedCycles = Math.floor(elapsedMs / (CYCLE_SEC * 1000));

  let phaseKey = 'ready';
  if (status === 'complete') phaseKey = 'complete';
  else if (status === 'paused') phaseKey = 'paused';
  else if (status === 'running') {
    phaseKey = paceMode === 'free' ? 'free' : isInhale ? 'inhale' : 'exhale';
  }

  let orbScale = 0.84;
  if (status === 'running') {
    if (paceMode === 'free') {
      orbScale = 0.96;
    } else if (isInhale) {
      const progress = cyclePosSec / INHALE_SEC;
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * progress);
      orbScale = 0.76 + 0.4 * eased;
    } else {
      const progress = (cyclePosSec - INHALE_SEC) / EXHALE_SEC;
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * progress);
      orbScale = 1.16 - 0.4 * eased;
    }
  } else if (status === 'complete') {
    orbScale = 0.92;
  }

  return (
    <section id="breathing" className="d2-panel rc-section" aria-labelledby="rc-breathing-heading">
      <div className="rc-section-head">
        <div>
          <span className="rc-pill-tag">
            <Wind size={15} aria-hidden="true" />
            <span>{copy.patternNote}</span>
          </span>
          <h2 id="rc-breathing-heading" className="d2-section-title">
            {copy.title}
          </h2>
          <p className="d2-section-subtitle">{copy.subtitle}</p>
        </div>
      </div>

      <div className="rc-breathing-grid">
        <div className="rc-orb-stage" aria-live="polite">
          <div className="rc-orb-ring" aria-hidden="true" />
          <div
            className={`rc-orb ${phaseKey === 'inhale' ? 'is-inhale' : ''} ${
              phaseKey === 'exhale' ? 'is-exhale' : ''
            } ${status === 'running' ? 'is-active' : ''}`}
            style={{ '--orb-scale': orbScale.toFixed(3) }}
          >
            <div className="rc-orb-core">
              <span className="rc-orb-phase">{copy.phases[phaseKey]}</span>
              {status === 'running' && paceMode === 'guided' && (
                <span className="rc-orb-sec">{phaseRemainingSec}s</span>
              )}
            </div>
          </div>
          <p className="rc-phase-hint">{copy.phaseHints[phaseKey]}</p>
        </div>

        <div className="rc-breathing-controls">
          <div className="rc-timer-readout">
            <div>
              <span className="rc-meta-label">{copy.timeLeftLabel}</span>
              <strong className="rc-countdown-value">{formatSeconds(remainingMs / 1000)}</strong>
            </div>
            <div>
              <span className="rc-meta-label">{copy.cycleCounterLabel}</span>
              <strong className="rc-cycle-value">{completedCycles}</strong>
            </div>
          </div>

          <div className="rc-control-block">
            <span className="rc-control-label">{copy.modeLabel}</span>
            <div className="rc-segmented-row" role="group" aria-label={copy.modeLabel}>
              <button
                type="button"
                className={`rc-seg-btn ${paceMode === 'guided' ? 'is-selected' : ''}`}
                onClick={() => handleSelectPaceMode('guided')}
              >
                {copy.guidedMode}
              </button>
              <button
                type="button"
                className={`rc-seg-btn ${paceMode === 'free' ? 'is-selected' : ''}`}
                onClick={() => handleSelectPaceMode('free')}
              >
                {copy.freeMode}
              </button>
            </div>
          </div>

          <div className="rc-control-block">
            <span className="rc-control-label">{copy.durationLabel}</span>
            <div className="rc-segmented-row" role="group" aria-label={copy.durationLabel}>
              {copy.durations.map((d) => (
                <button
                  key={d.minutes}
                  type="button"
                  className={`rc-seg-btn ${durationMin === d.minutes ? 'is-selected' : ''}`}
                  onClick={() => handleSelectDuration(d.minutes)}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rc-action-row">
            {status === 'ready' || status === 'complete' ? (
              <button type="button" className="rc-btn rc-btn--primary" onClick={handleStart}>
                <Play size={17} aria-hidden="true" />
                <span>{copy.buttons.start}</span>
              </button>
            ) : null}

            {status === 'running' ? (
              <button type="button" className="rc-btn rc-btn--primary" onClick={handlePause}>
                <Pause size={17} aria-hidden="true" />
                <span>{copy.buttons.pause}</span>
              </button>
            ) : null}

            {status === 'paused' ? (
              <button type="button" className="rc-btn rc-btn--primary" onClick={handleResume}>
                <Play size={17} aria-hidden="true" />
                <span>{copy.buttons.resume}</span>
              </button>
            ) : null}

            <button
              type="button"
              className="rc-btn rc-btn--secondary"
              onClick={handleStop}
              disabled={status === 'ready'}
            >
              <Square size={15} aria-hidden="true" />
              <span>{copy.buttons.stop}</span>
            </button>

            <button type="button" className="rc-btn rc-btn--ghost" onClick={handleReset}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>{copy.buttons.reset}</span>
            </button>
          </div>

          <div className="rc-inline-safety" role="note">
            <AlertCircle size={18} aria-hidden="true" />
            <span>{copy.safetyReminder}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
