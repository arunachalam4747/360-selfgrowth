import { useMemo, useState } from 'react';
import { AlertTriangle, HeartHandshake, Plus, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import RoutineTimeline from './RoutineTimeline';

export const ROUTINE_CATEGORIES = [
  { id: 'morning', te: 'ఉదయపు దినచర్య', en: 'Morning Routine' },
  { id: 'study', te: 'చదువు / అభ్యాసం', en: 'Study' },
  { id: 'work', te: 'పని / ఉద్యోగం', en: 'Work' },
  { id: 'exercise', te: 'వ్యాయామం / నడక', en: 'Exercise' },
  { id: 'reading', te: 'పుస్తక పఠనం', en: 'Reading' },
  { id: 'meals', te: 'భోజనం & నీరు', en: 'Meals' },
  { id: 'rest', te: 'విశ్రాంతి విరామం', en: 'Rest' },
  { id: 'sleep', te: 'నిద్ర సమయం', en: 'Sleep' },
  { id: 'personal', te: 'వ్యక్తిగత సంరక్షణ', en: 'Personal Care' },
  { id: 'family', te: 'కుటుంబ సమయం', en: 'Family Time' },
  { id: 'winddown', te: 'రాత్రి ప్రశాంత ముగింపు', en: 'Evening Wind-Down' },
];

function toMinutes(timeStr) {
  if (!timeStr || !timeStr.includes(':')) return null;
  const [h, m] = timeStr.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

export default function RoutinePlanner({
  routineMode,
  routines,
  onChangeMode,
  onSaveItems,
}) {
  const { language } = useLanguage();
  const isTe = language === 'te';

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('morning');
  const [startTime, setStartTime] = useState('07:00');
  const [endTime, setEndTime] = useState('07:30');
  const [formError, setFormError] = useState('');

  const items = useMemo(() => routines[routineMode] || [], [routines, routineMode]);

  const { totalScheduledMinutes, overlapIds, hasRestOrSleep, hasMeal } = useMemo(() => {
    let total = 0;
    const overlaps = new Set();
    let restFlag = false;
    let mealFlag = false;

    const parsed = items.map((item) => {
      const s = toMinutes(item.startTime);
      let e = toMinutes(item.endTime);
      if (s !== null && e !== null) {
        if (e <= s) e += 24 * 60; // overnight sleep handling
        total += e - s;
      }
      if (['rest', 'sleep', 'winddown'].includes(item.category)) {
        restFlag = true;
      }
      if (item.category === 'meals') {
        mealFlag = true;
      }
      return { id: item.id, s, e };
    });

    for (let i = 0; i < parsed.length; i += 1) {
      for (let j = i + 1; j < parsed.length; j += 1) {
        const a = parsed[i];
        const b = parsed[j];
        if (a.s !== null && a.e !== null && b.s !== null && b.e !== null) {
          if (a.s < b.e && b.s < a.e) {
            overlaps.add(a.id);
            overlaps.add(b.id);
          }
        }
      }
    }

    return {
      totalScheduledMinutes: total,
      overlapIds: overlaps,
      hasRestOrSleep: restFlag,
      hasMeal: mealFlag,
    };
  }, [items]);

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setFormError(isTe ? 'దయచేసి బ్లాక్ పేరు రాయండి.' : 'Please enter a block name.');
      return;
    }
    const next = [
      ...items,
      {
        id: `rt-${Date.now()}`,
        title: trimmed,
        category,
        startTime,
        endTime,
        completed: false,
      },
    ].sort((a, b) => (toMinutes(a.startTime) || 0) - (toMinutes(b.startTime) || 0));

    onSaveItems(routineMode, next);
    setTitle('');
    setFormError('');
  };

  const handleToggle = (id) => {
    onSaveItems(
      routineMode,
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleMove = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    onSaveItems(routineMode, copy);
  };

  const handleDelete = (id) => {
    onSaveItems(
      routineMode,
      items.filter((item) => item.id !== id)
    );
  };

  const handleResetMode = () => {
    onSaveItems(routineMode, []);
  };

  const hoursLabel = `${Math.floor(totalScheduledMinutes / 60)} ${
    isTe ? 'గం.' : 'hr'
  } ${totalScheduledMinutes % 60} ${isTe ? 'ని.' : 'min'}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <section className="d2-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`d2-filter-chip ${routineMode === 'weekday' ? 'is-active' : ''}`}
              onClick={() => onChangeMode('weekday')}
            >
              {isTe ? 'పని దినాల ప్రణాళిక (Weekday)' : 'Weekday Routine'}
            </button>
            <button
              type="button"
              className={`d2-filter-chip ${routineMode === 'weekend' ? 'is-active' : ''}`}
              onClick={() => onChangeMode('weekend')}
            >
              {isTe ? 'వారాంతపు ప్రణాళిక (Weekend)' : 'Weekend Routine'}
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span className="d2-stat-pill" style={{ padding: '6px 12px' }}>
              {isTe ? 'మొత్తం షెడ్యూల్ సమయం: ' : 'Total Scheduled: '}
              <strong>{hoursLabel}</strong>
            </span>
            {items.length > 0 && (
              <button type="button" className="btn btn-ghost" onClick={handleResetMode}>
                <RotateCcw size={15} aria-hidden="true" />
                <span>{isTe ? 'రీసెట్ చేయండి' : 'Clear Mode'}</span>
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', alignItems: 'end' }}>
          <div style={{ gridColumn: 'span 2' }}>
            <label htmlFor="rt-title" style={{ display: 'block', fontSize: '0.84rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
              {isTe ? 'బ్లాక్ పేరు' : 'Routine Activity'}
            </label>
            <input
              id="rt-title"
              type="text"
              className="d2-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={isTe ? 'ఉదా: ఉదయపు నడక & నీళ్ళు' : 'e.g., Morning walk & water'}
            />
          </div>

          <div>
            <label htmlFor="rt-cat" style={{ display: 'block', fontSize: '0.84rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
              {isTe ? 'వర్గం' : 'Category'}
            </label>
            <select
              id="rt-cat"
              className="d2-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {ROUTINE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {isTe ? c.te : c.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rt-start" style={{ display: 'block', fontSize: '0.84rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
              {isTe ? 'ప్రారంభం' : 'Start Time'}
            </label>
            <input
              id="rt-start"
              type="time"
              className="d2-input"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="rt-end" style={{ display: 'block', fontSize: '0.84rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
              {isTe ? 'ముగింపు' : 'End Time'}
            </label>
            <input
              id="rt-end"
              type="time"
              className="d2-input"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            <Plus size={16} aria-hidden="true" />
            <span>{isTe ? 'జోడించండి' : 'Add Block'}</span>
          </button>
        </form>

        {formError && (
          <p style={{ margin: 0, color: '#dc2626', fontSize: '0.88rem' }}>{formError}</p>
        )}

        {overlapIds.size > 0 && (
          <div className="d2-notice-banner" style={{ borderLeft: '4px solid #f59e0b' }}>
            <AlertTriangle size={18} style={{ color: '#d97706', flexShrink: 0 }} aria-hidden="true" />
            <p style={{ margin: 0 }}>
              {isTe
                ? 'గమనిక: కొన్ని సమయ బ్లాక్‌లు ఒకదానితో ఒకటి తాకుతున్నాయి (Overlap). ప్రశాంత బఫర్ కోసం వేళలను సర్దుబాటు చేయండి.'
                : 'Gentle notice: Some time blocks overlap. Adjust timings so you keep breathing room.'}
            </p>
          </div>
        )}

        {items.length >= 2 && (!hasRestOrSleep || !hasMeal) && (
          <div className="d2-notice-banner">
            <HeartHandshake size={18} style={{ color: 'var(--accent-teal)', flexShrink: 0 }} aria-hidden="true" />
            <p style={{ margin: 0 }}>
              {isTe
                ? 'సమతుల్యత గుర్తు: మీ దినచర్యలో తగినంత భోజన సమయం, విరామ విశ్రాంతి మరియు నిద్రను కూడా గౌరవంగా చేర్చడం మర్చిపోకండి!'
                : 'Balance reminder: Be sure your daily plan protects unhurried Meals, short Rest breaks, and adequate Sleep!'}
            </p>
          </div>
        )}
      </section>

      <section className="d2-panel">
        <h2 className="d2-section-title" style={{ marginBottom: '12px' }}>
          {routineMode === 'weekday'
            ? isTe
              ? 'పని దినాల సమయ రేఖ (Weekday Timeline)'
              : 'Weekday Timeline'
            : isTe
              ? 'వారాంతపు సమయ రేఖ (Weekend Timeline)'
              : 'Weekend Timeline'}
        </h2>
        <RoutineTimeline
          items={items}
          categories={ROUTINE_CATEGORIES}
          overlapIds={overlapIds}
          onToggleComplete={handleToggle}
          onMove={handleMove}
          onDelete={handleDelete}
        />
      </section>
    </div>
  );
}
