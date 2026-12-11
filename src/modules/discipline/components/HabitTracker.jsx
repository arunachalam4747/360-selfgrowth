import { useState } from 'react';
import {
  Archive,
  Bell,
  CheckCircle2,
  Circle,
  Edit3,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import HabitCalendar from './HabitCalendar';

const HABIT_CATEGORIES = [
  { id: 'health', te: 'ఆరోగ్యం', en: 'Health' },
  { id: 'learning', te: 'అభ్యాసం / చదువు', en: 'Learning' },
  { id: 'mindfulness', te: 'మానసిక శాంతి', en: 'Mindfulness' },
  { id: 'routine', te: 'దినచర్య', en: 'Routine' },
];

const SUGGESTED_HABITS = [
  { te: 'నిద్రలేవగానే 1 గ్లాసు మంచినీళ్ళు తాగడం', en: 'Drink 1 glass of water right after waking', category: 'health' },
  { te: 'ఉదయం 15 నిమిషాలు ఫోన్ చూడకుండా ఉండడం', en: '15-minute phone-free morning start', category: 'mindfulness' },
  { te: 'రోజూ కనీసం 15–20 నిమిషాల నడక', en: '15–20 minutes gentle daily walk', category: 'health' },
  { te: 'పని ప్రదేశాన్ని రాత్రి 2 నిమిషాలు రీసెట్ చేయడం', en: '2-minute nightly desk reset', category: 'routine' },
  { te: '20 నిమిషాలు అంతరాయం లేని పుస్తక పఠనం / చదువు', en: '20 minutes uninterrupted study or reading', category: 'learning' },
  { te: '5 నిమిషాలు ప్రశాంత శ్వాస / మైండ్‌ఫుల్‌నెస్', en: '5 minutes calm breathing / mindfulness', category: 'mindfulness' },
  { te: 'భోజన సమయాల్లో నో-ఫోన్ నియమం పాటించడం', en: 'Keep meals calm and phone-free', category: 'health' },
  { te: 'రోజూ 1 ఆరోగ్యకరమైన పండు లేదా కాయగూరలు తినడం', en: 'Eat 1 fresh fruit serving daily', category: 'health' },
  { te: 'పడుకునే ముందు రేపటి 3 ముఖ్య పనులు రాయడం', en: 'Write tomorrow’s Top 3 before bedtime', category: 'routine' },
  { te: 'నిద్రకు 20 నిమిషాల ముందు స్క్రీన్ ఆపడం', en: 'Screen-free 20 minutes before sleep', category: 'mindfulness' },
];

function countRecentDays(habit, spanDays) {
  const now = new Date();
  let count = 0;
  for (let i = 0; i < spanDays; i += 1) {
    const dt = new Date(now);
    dt.setDate(now.getDate() - i);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${d}`;
    if (habit.completions && habit.completions[key]) {
      count += 1;
    }
  }
  return count;
}

export default function HabitTracker({
  habits,
  todayKey,
  onAddHabit,
  onUpdateHabit,
  onDeleteHabit,
  onToggleCompletion,
}) {
  const { language } = useLanguage();
  const isTe = language === 'te';

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('health');
  const [frequency, setFrequency] = useState('daily');
  const [reminderTime, setReminderTime] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [showArchived, setShowArchived] = useState(false);

  const activeAndPaused = habits.filter((h) => h.status !== 'archived');
  const archived = habits.filter((h) => h.status === 'archived');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddHabit({
      title: title.trim(),
      category,
      frequency,
      reminderTime,
    });
    setTitle('');
    setReminderTime('');
  };

  const handleSaveEdit = (habitId) => {
    if (!editTitle.trim()) return;
    onUpdateHabit(habitId, { title: editTitle.trim() });
    setEditingId(null);
    setEditTitle('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <section className="d2-panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div>
          <h2 className="d2-section-title" style={{ marginBottom: '4px' }}>
            {isTe ? 'కొత్త అలవాటును జోడించండి' : 'Create a Healthy Habit'}
          </h2>
          <p className="d2-section-subtitle">
            {isTe
              ? 'ఒత్తిడి లేకుండా ఉండడానికి ఒకేసారి 2–4 ముఖ్య అలవాట్లపై దృష్టి పెట్టండి.'
              : 'Keep focus comfortable with 2 to 4 gentle active habits at one time.'}
          </p>
        </div>

        <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', alignItems: 'end' }}>
          <div style={{ gridColumn: 'span 2' }}>
            <label htmlFor="ht-title" style={{ display: 'block', fontSize: '0.84rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
              {isTe ? 'అలవాటు పేరు' : 'Habit Title'}
            </label>
            <input
              id="ht-title"
              type="text"
              className="d2-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={isTe ? 'ఉదా: ఉదయం 15 నిమిషాలు నడక...' : 'e.g., 15-minute morning walk...'}
            />
          </div>

          <div>
            <label htmlFor="ht-cat" style={{ display: 'block', fontSize: '0.84rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
              {isTe ? 'వర్గం' : 'Category'}
            </label>
            <select
              id="ht-cat"
              className="d2-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {HABIT_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {isTe ? c.te : c.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ht-freq" style={{ display: 'block', fontSize: '0.84rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
              {isTe ? 'క్రమం' : 'Frequency'}
            </label>
            <select
              id="ht-freq"
              className="d2-input"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
            >
              <option value="daily">{isTe ? 'ప్రతి రోజు (Daily)' : 'Daily'}</option>
              <option value="weekdays">{isTe ? 'పని దినాలు (Weekdays)' : 'Weekdays'}</option>
              <option value="5days">{isTe ? 'వారానికి 5 రోజులు' : '5 Days / Week'}</option>
            </select>
          </div>

          <div>
            <label htmlFor="ht-rem" style={{ display: 'block', fontSize: '0.84rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
              {isTe ? 'ఐచ్ఛిక రిమైండర్ వేళ' : 'Gentle Reminder Time'}
            </label>
            <input
              id="ht-rem"
              type="time"
              className="d2-input"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            <Plus size={16} aria-hidden="true" />
            <span>{isTe ? 'అలవాటు చేర్చు' : 'Add Habit'}</span>
          </button>
        </form>
      </section>

      <section className="d2-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
          <h2 className="d2-section-title" style={{ margin: 0 }}>
            {isTe ? 'మీ ప్రస్తుత అలవాట్లు' : 'Your Active & Paused Habits'}
          </h2>
          {archived.length > 0 && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setShowArchived((s) => !s)}
            >
              <Archive size={15} aria-hidden="true" />
              <span>
                {showArchived
                  ? isTe
                    ? 'పూర్తయినవి దాచు'
                    : 'Hide Archived'
                  : isTe
                    ? `ఆర్కైవ్ (${archived.length})`
                    : `Show Archived (${archived.length})`}
              </span>
            </button>
          )}
        </div>

        {activeAndPaused.length === 0 ? (
          <p className="d2-muted-note">
            {isTe
              ? 'ఇంకా అలవాట్లు జోడించలేదు. పైన ఒక అలవాటు సృష్టించండి లేదా కింద సూచించిన వాటి నుండి ఎంచుకోండి.'
              : 'No habits added yet. Create one above or add a helpful suggestion below.'}
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {activeAndPaused.map((habit) => {
              const doneToday = Boolean(habit.completions && habit.completions[todayKey]);
              const weekDone = countRecentDays(habit, 7);
              const catObj = HABIT_CATEGORIES.find((c) => c.id === habit.category);
              const isPaused = habit.status === 'paused';

              return (
                <article
                  key={habit.id}
                  className="d2-list-card"
                  style={{
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    gap: '14px',
                    opacity: isPaused ? 0.72 : 1,
                    borderLeft: `4px solid ${
                      doneToday ? 'var(--accent-teal)' : 'var(--accent-indigo)'
                    }`,
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                    <div style={{ flex: '1 1 240px' }}>
                      {editingId === habit.id ? (
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <input
                            type="text"
                            className="d2-input"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                          />
                          <button type="button" className="btn btn-primary" onClick={() => handleSaveEdit(habit.id)}>
                            {isTe ? 'సేవ్' : 'Save'}
                          </button>
                        </div>
                      ) : (
                        <>
                          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '4px' }}>
                            <strong style={{ fontSize: '1.04rem', color: 'var(--text-primary)' }}>
                              {habit.title}
                            </strong>
                            <span className="mm-tag mm-tag--saved">
                              {catObj ? (isTe ? catObj.te : catObj.en) : habit.category}
                            </span>
                            {isPaused && (
                              <span className="mm-tag" style={{ background: 'rgba(245,158,11,0.16)', color: '#b45309' }}>
                                {isTe ? 'విరామంలో ఉంది' : 'Paused'}
                              </span>
                            )}
                          </div>
                          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                            <span>
                              {isTe ? `ఈ వారం: ${weekDone}/7 రోజులు` : `This week: ${weekDone}/7 days`}
                            </span>
                            {habit.reminderTime && (
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                <Bell size={13} aria-hidden="true" />
                                <span>{habit.reminderTime}</span>
                              </span>
                            )}
                          </div>
                        </>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <button
                        type="button"
                        className={`btn ${doneToday ? 'btn-primary' : 'btn-secondary'}`}
                        disabled={isPaused}
                        onClick={() => onToggleCompletion(habit.id, todayKey)}
                      >
                        {doneToday ? <CheckCircle2 size={16} aria-hidden="true" /> : <Circle size={16} aria-hidden="true" />}
                        <span>
                          {doneToday
                            ? isTe
                              ? 'ఈ రోజు పూర్తయింది'
                              : 'Done Today'
                            : isTe
                              ? 'ఈ రోజు పూర్తి చేయి'
                              : 'Mark Today'}
                        </span>
                      </button>

                      <button
                        type="button"
                        className="btn btn-ghost"
                        style={{ padding: '6px' }}
                        onClick={() => {
                          setEditingId(habit.id);
                          setEditTitle(habit.title);
                        }}
                        aria-label={isTe ? 'సవరించు' : 'Edit habit'}
                      >
                        <Edit3 size={15} aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        className="btn btn-ghost"
                        style={{ padding: '6px' }}
                        onClick={() =>
                          onUpdateHabit(habit.id, {
                            status: isPaused ? 'active' : 'paused',
                          })
                        }
                        aria-label={isPaused ? (isTe ? 'కొనసాగించు' : 'Resume') : isTe ? 'విరామం ఇవ్వు' : 'Pause'}
                        title={isPaused ? (isTe ? 'కొనసాగించు' : 'Resume') : isTe ? 'తాత్కాలిక విరామం' : 'Pause gently'}
                      >
                        {isPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                      </button>

                      <button
                        type="button"
                        className="btn btn-ghost"
                        style={{ padding: '6px' }}
                        onClick={() => onUpdateHabit(habit.id, { status: 'archived' })}
                        aria-label={isTe ? 'ఆర్కైవ్ చేయి' : 'Archive'}
                        title={isTe ? 'ఆర్కైవ్' : 'Archive'}
                      >
                        <Archive size={15} aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        className="btn btn-ghost"
                        style={{ padding: '6px' }}
                        onClick={() => onDeleteHabit(habit.id)}
                        aria-label={isTe ? 'తొలగించు' : 'Delete habit'}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <HabitCalendar
                    habit={habit}
                    todayKey={todayKey}
                    onToggleDay={onToggleCompletion}
                  />
                </article>
              );
            })}
          </div>
        )}

        {showArchived && archived.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
            <h3 style={{ margin: 0, fontSize: '0.96rem', color: 'var(--text-secondary)' }}>
              {isTe ? 'ఆర్కైవ్ చేసిన అలవాట్లు' : 'Archived / Graduated Habits'}
            </h3>
            {archived.map((h) => (
              <div key={h.id} className="d2-list-card" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{h.title}</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onUpdateHabit(h.id, { status: 'active' })}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>{isTe ? 'మళ్ళీ ప్రారంభించు' : 'Restart'}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => onDeleteHabit(h.id)}
                    aria-label={isTe ? 'తొలగించు' : 'Delete'}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="d2-panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <Sparkles size={18} style={{ color: 'var(--accent-teal)' }} aria-hidden="true" />
          <h2 className="d2-section-title" style={{ margin: 0 }}>
            {isTe ? 'ప్రారంభకులకు 10 ఆరోగ్యకర సూచిక అలవాట్లు' : '10 Gentle Suggested Habits'}
          </h2>
        </div>
        <p className="d2-section-subtitle" style={{ marginBottom: '14px' }}>
          {isTe
            ? 'సులభమైన 1 లేదా 2 అలవాట్లను ఒక క్లిక్‌తో మీ ట్రాకర్‌లో చేర్చుకోండి.'
            : 'Pick 1 or 2 gentle starters to add smoothly into your tracker.'}
        </p>

        <div className="mm-examples-grid">
          {SUGGESTED_HABITS.map((item) => {
            const label = isTe ? item.te : item.en;
            const alreadyAdded = habits.some((h) => h.title === label);
            return (
              <div key={item.en} className="d2-list-card" style={{ justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{label}</span>
                <button
                  type="button"
                  className={`btn ${alreadyAdded ? 'btn-ghost' : 'btn-secondary'}`}
                  disabled={alreadyAdded}
                  onClick={() =>
                    onAddHabit({
                      title: label,
                      category: item.category,
                      frequency: 'daily',
                    })
                  }
                >
                  <Plus size={14} aria-hidden="true" />
                  <span>
                    {alreadyAdded
                      ? isTe
                        ? 'చేర్చబడింది'
                        : 'Added'
                      : isTe
                        ? 'చేర్చు'
                        : 'Add'}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
