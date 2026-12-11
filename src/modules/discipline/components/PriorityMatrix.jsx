import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

const QUADRANTS = [
  {
    id: 'q1',
    className: 'dh-quadrant-card--q1',
    titleTe: 'Q1: ముఖ్యం & అత్యవసరం (వెంటనే చేయండి)',
    titleEn: 'Q1: Important & Urgent (Do Now)',
    descTe: 'ఈ రోజు గడువు ఉన్న బిల్లులు, పరీక్ష, అత్యవసర సమస్యలు.',
    descEn: 'True deadlines today, health needs, pressing obligations.',
  },
  {
    id: 'q2',
    className: 'dh-quadrant-card--q2',
    titleTe: 'Q2: ముఖ్యం & అత్యవసరం కాదు (షెడ్యూల్ చేయండి)',
    titleEn: 'Q2: Important & Not Urgent (Protect & Plan)',
    descTe: 'ఆరోగ్యం, నైపుణ్య అభ్యాసం, ముందుచూపు, కుటుంబ సమయం — నిజమైన ఎదుగుదల!',
    descEn: 'Health, deep learning, planning, loved ones — true long-term growth!',
  },
  {
    id: 'q3',
    className: 'dh-quadrant-card--q3',
    titleTe: 'Q3: అత్యవసరం & తక్కువ ముఖ్యం (పరిమితం చేయండి)',
    titleEn: 'Q3: Urgent & Low Importance (Batch / Limit)',
    descTe: 'సాధారణ మెసేజ్‌లు, అత్యవసరం కాని ఫోన్లు మరియు ఆటంకాలు.',
    descEn: 'Routine pings, minor favors, noisy non-critical chats.',
  },
  {
    id: 'q4',
    className: 'dh-quadrant-card--q4',
    titleTe: 'Q4: రెండూ కానివి (తగ్గించండి)',
    titleEn: 'Q4: Neither (Trim Gently)',
    descTe: 'అలసట పెంచే స్క్రోలింగ్ మరియు విలువలేని కాలక్షేపం.',
    descEn: 'Draining mindless feeds and low-value busywork.',
  },
];

export default function PriorityMatrix({ tasks, onUpdateTasks }) {
  const { language } = useLanguage();
  const isTe = language === 'te';

  const [text, setText] = useState('');
  const [quadrant, setQuadrant] = useState('q2');

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onUpdateTasks((prev) => [
      { id: `mtx-${Date.now()}`, text: trimmed, quadrant },
      ...prev,
    ]);
    setText('');
  };

  const handleRemove = (id) => {
    onUpdateTasks((prev) => prev.filter((item) => item.id !== id));
  };

  const handleMove = (id, nextQuad) => {
    onUpdateTasks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quadrant: nextQuad } : item))
    );
  };

  return (
    <section className="d2-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <h2 className="d2-section-title" style={{ marginBottom: '4px' }}>
          {isTe ? 'ఐసెన్‌హోవర్ ప్రాధాన్యతా మాత్రిక (Priority Matrix)' : 'Time Management Priority Matrix'}
        </h2>
        <p className="d2-section-subtitle">
          {isTe
            ? 'మీ పనులను 4 గడుల్లోకి అమర్చి, Q2 ముఖ్య పనులకు సమయాన్ని రక్షించుకోండి.'
            : 'Sort your commitments cleanly across four quadrants and protect Quadrant 2 growth.'}
        </p>
      </div>

      <form onSubmit={handleAdd} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <input
          type="text"
          className="d2-input"
          style={{ flex: '1 1 220px' }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={isTe ? 'ఒక పని రాయండి (ఉదా: 30 ని. కోర్సు అభ్యాసం)...' : 'Add a task (e.g., 30-min skill study)...'}
          aria-label={isTe ? 'కొత్త పని' : 'New matrix task'}
        />
        <select
          className="d2-input"
          style={{ width: 'auto', minWidth: '190px' }}
          value={quadrant}
          onChange={(e) => setQuadrant(e.target.value)}
          aria-label={isTe ? 'గడిని ఎంచుకోండి' : 'Select quadrant'}
        >
          {QUADRANTS.map((q) => (
            <option key={q.id} value={q.id}>
              {isTe ? q.titleTe : q.titleEn}
            </option>
          ))}
        </select>
        <button type="submit" className="btn btn-primary">
          <Plus size={16} aria-hidden="true" />
          <span>{isTe ? 'జోడించండి' : 'Add Task'}</span>
        </button>
      </form>

      <div className="dh-matrix-grid">
        {QUADRANTS.map((q) => {
          const items = tasks.filter((item) => item.quadrant === q.id);
          return (
            <div key={q.id} className={`dh-quadrant-card ${q.className}`}>
              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: '0.98rem', color: 'var(--text-primary)' }}>
                  {isTe ? q.titleTe : q.titleEn}
                </h3>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  {isTe ? q.descTe : q.descEn}
                </p>
              </div>

              {items.length === 0 ? (
                <p className="d2-muted-note" style={{ margin: '6px 0' }}>
                  {isTe ? 'ఈ గడిలో ఇంకా పనులు లేవు.' : 'No tasks placed here yet.'}
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="d2-list-card"
                      style={{ padding: '10px 12px', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}
                    >
                      <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', flex: 1 }}>
                        {item.text}
                      </span>
                      <select
                        className="d2-input"
                        style={{ width: 'auto', padding: '4px 8px', fontSize: '0.78rem' }}
                        value={item.quadrant}
                        onChange={(e) => handleMove(item.id, e.target.value)}
                        aria-label={isTe ? 'గడి మార్చండి' : 'Move quadrant'}
                      >
                        <option value="q1">Q1</option>
                        <option value="q2">Q2</option>
                        <option value="q3">Q3</option>
                        <option value="q4">Q4</option>
                      </select>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        style={{ padding: '6px' }}
                        onClick={() => handleRemove(item.id)}
                        aria-label={isTe ? 'తొలగించండి' : 'Delete task'}
                      >
                        <Trash2 size={14} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
