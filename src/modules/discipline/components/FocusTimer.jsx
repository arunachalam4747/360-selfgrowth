import { useCallback, useEffect, useState } from 'react';
import { Bell, BellOff, CheckCircle2, Coffee, Pause, Play, RotateCcw, Square } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { useGrowth } from '../../../context/GrowthContext';

function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(528, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.25);
  } catch {
    // Web Audio not available or blocked; ignore calmly
  }
}

export default function FocusTimer({ onSessionRecorded }) {
  const { language, t } = useLanguage();
  const { metrics, logFocusMinutes } = useGrowth();
  const isTe = language === 'te';

  const [mode, setMode] = useState('focus'); // 'focus' | 'break'
  const [presetMinutes, setPresetMinutes] = useState(25);
  const [customMinutes, setCustomMinutes] = useState('20');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessionDone, setSessionDone] = useState(false);
  const [chimeEnabled, setChimeEnabled] = useState(true);
  const [sessionsToday, setSessionsToday] = useState(0);

  const completeSession = useCallback(
    (mins, currentMode) => {
      if (chimeEnabled) {
        playGentleChime();
      }
      setSessionDone(true);
      if (currentMode === 'focus' && mins > 0) {
        logFocusMinutes(mins);
        setSessionsToday((n) => n + 1);
        if (onSessionRecorded) {
          onSessionRecorded(mins);
        }
      }
    },
    [chimeEnabled, logFocusMinutes, onSessionRecorded]
  );

  useEffect(() => {
    if (!running) return undefined;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          completeSession(presetMinutes, mode);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, presetMinutes, mode, completeSession]);

  const selectFocusPreset = (mins) => {
    setMode('focus');
    setRunning(false);
    setSessionDone(false);
    setPresetMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const applyCustomMinutes = (e) => {
    e.preventDefault();
    const num = Math.min(120, Math.max(1, parseInt(customMinutes, 10) || 15));
    selectFocusPreset(num);
  };

  const startShortBreak = () => {
    setMode('break');
    setRunning(false);
    setSessionDone(false);
    setPresetMinutes(5);
    setSecondsLeft(5 * 60);
  };

  const handleReset = () => {
    setRunning(false);
    setSessionDone(false);
    setSecondsLeft(presetMinutes * 60);
  };

  const handleStopAndLog = () => {
    const elapsedSeconds = presetMinutes * 60 - secondsLeft;
    const elapsedMinutes = Math.max(1, Math.round(elapsedSeconds / 60));
    setRunning(false);
    completeSession(elapsedMinutes, mode);
    setSecondsLeft(presetMinutes * 60);
  };

  const minsDisplay = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secsDisplay = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section className="d2-panel d2-timer-box" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', width: '100%' }}>
        <span className="mm-tag mm-tag--saved">
          {mode === 'break'
            ? isTe
              ? '5-నిమిషాల ప్రశాంత విరామం'
              : '5-Min Short Break Mode'
            : isTe
              ? 'ఏకాగ్రత సమయం'
              : 'Focus Session Mode'}
        </span>

        <button
          type="button"
          className="btn btn-ghost"
          aria-pressed={chimeEnabled}
          onClick={() => setChimeEnabled((c) => !c)}
        >
          {chimeEnabled ? <Bell size={15} aria-hidden="true" /> : <BellOff size={15} aria-hidden="true" />}
          <span>
            {chimeEnabled
              ? isTe
                ? 'మృదువైన గంట: ఆన్'
                : 'Gentle Chime: On'
              : isTe
                ? 'మృదువైన గంట: ఆఫ్'
                : 'Gentle Chime: Off'}
          </span>
        </button>
      </div>

      <div className="d2-timer-presets">
        {[15, 25, 45].map((mins) => (
          <button
            key={mins}
            type="button"
            className={`btn ${
              mode === 'focus' && presetMinutes === mins ? 'btn-primary' : 'btn-secondary'
            }`}
            onClick={() => selectFocusPreset(mins)}
          >
            {mins} {isTe ? 'నిమిషాలు' : 'min'}
          </button>
        ))}
        <button
          type="button"
          className={`btn ${mode === 'break' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={startShortBreak}
        >
          <Coffee size={15} aria-hidden="true" />
          <span>{isTe ? '5 ని. విరామం' : '5 min Break'}</span>
        </button>
      </div>

      <form onSubmit={applyCustomMinutes} style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
        <label htmlFor="custom-focus-mins" style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          {isTe ? 'కస్టమ్ నిమిషాలు:' : 'Custom (min):'}
        </label>
        <input
          id="custom-focus-mins"
          type="number"
          min="1"
          max="120"
          className="d2-input"
          style={{ width: '90px', textAlign: 'center' }}
          value={customMinutes}
          onChange={(e) => setCustomMinutes(e.target.value)}
        />
        <button type="submit" className="btn btn-secondary">
          {isTe ? 'సెట్ చేయండి' : 'Set'}
        </button>
      </form>

      <div className="d2-timer-clock" aria-live="polite">
        {minsDisplay}:{secsDisplay}
      </div>

      <div className="d2-timer-controls">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setSessionDone(false);
            if (secondsLeft === 0) setSecondsLeft(presetMinutes * 60);
            setRunning((prev) => !prev);
          }}
        >
          {running ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          <span>
            {running
              ? t.d2.focusPage.pauseBtn
              : secondsLeft < presetMinutes * 60 && secondsLeft > 0
                ? isTe
                  ? 'కొనసాగించండి'
                  : 'Resume'
                : t.d2.focusPage.startBtn}
          </span>
        </button>

        {secondsLeft < presetMinutes * 60 && secondsLeft > 0 && (
          <button type="button" className="btn btn-secondary" onClick={handleStopAndLog}>
            <Square size={16} aria-hidden="true" />
            <span>
              {mode === 'focus'
                ? t.d2.focusPage.logNowBtn
                : isTe
                  ? 'విరామం ముగించండి'
                  : 'End Break'}
            </span>
          </button>
        )}

        <button type="button" className="btn btn-ghost" onClick={handleReset}>
          <RotateCcw size={17} aria-hidden="true" />
          <span>{t.d2.focusPage.resetBtn}</span>
        </button>
      </div>

      {sessionDone && (
        <p className="d2-saved-pill" style={{ margin: 0 }}>
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>
            {mode === 'break'
              ? isTe
                ? 'విరామం పూర్తయింది — మళ్ళీ ప్రశాంతంగా ప్రారంభించండి!'
                : 'Break complete — ready for another calm round!'
              : t.d2.focusPage.sessionDoneMsg}
          </span>
        </p>
      )}

      <p className="d2-muted-note" style={{ margin: 0 }}>
        {t.d2.focusPage.totalLoggedLabel}{' '}
        <strong>
          {metrics.learningMinutes} {t.d2.focusPage.minutesUnit}
        </strong>
        {' · '}
        {isTe ? `ఈ సెషన్‌లో పూర్తయినవి: ${sessionsToday}` : `Sessions this visit: ${sessionsToday}`}
      </p>
    </section>
  );
}
