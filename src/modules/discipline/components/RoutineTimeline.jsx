import { ArrowDown, ArrowUp, CheckCircle2, Circle, Clock, Trash2, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export default function RoutineTimeline({
  items,
  categories,
  overlapIds,
  onToggleComplete,
  onMove,
  onDelete,
}) {
  const { language } = useLanguage();
  const isTe = language === 'te';

  if (items.length === 0) {
    return (
      <p className="d2-muted-note">
        {isTe
          ? 'ఈ రోజువారీ రీతిలో ఇంకా సమయ బ్లాక్‌లు లేవు. పైన ఉన్న ఫారమ్ ద్వారా ప్రారంభించండి.'
          : 'No routine blocks scheduled in this mode yet. Add your first block above.'}
      </p>
    );
  }

  return (
    <div className="dh-timeline-list">
      {items.map((item, idx) => {
        const cat = categories.find((c) => c.id === item.category);
        const catLabel = cat ? (isTe ? cat.te : cat.en) : item.category;
        const isOverlap = overlapIds.has(item.id);

        return (
          <div
            key={item.id}
            className={`dh-timeline-item ${isOverlap ? 'is-overlap' : ''} ${
              item.completed ? 'is-done' : ''
            }`}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', fontWeight: 700, fontSize: '0.92rem' }}>
              <Clock size={15} style={{ color: 'var(--brand-accent)', flexShrink: 0 }} aria-hidden="true" />
              <span>
                {item.startTime} – {item.endTime}
              </span>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                <strong
                  style={{
                    color: 'var(--text-primary)',
                    textDecoration: item.completed ? 'line-through' : 'none',
                  }}
                >
                  {item.title}
                </strong>
                <span className="mm-tag mm-tag--saved">{catLabel}</span>
                {isOverlap && (
                  <span
                    className="mm-tag"
                    style={{
                      backgroundColor: 'rgba(245, 158, 11, 0.16)',
                      color: '#b45309',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <AlertTriangle size={12} aria-hidden="true" />
                    <span>{isTe ? 'సమయం తాకుతోంది' : 'Overlap'}</span>
                  </span>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn ${item.completed ? 'btn-fav-active' : 'btn-secondary'}`}
                style={{ padding: '6px 10px' }}
                onClick={() => onToggleComplete(item.id)}
                aria-pressed={item.completed}
              >
                {item.completed ? (
                  <CheckCircle2 size={15} aria-hidden="true" />
                ) : (
                  <Circle size={15} aria-hidden="true" />
                )}
                <span>
                  {item.completed
                    ? isTe
                      ? 'పూర్తి'
                      : 'Done'
                    : isTe
                      ? 'పూర్తి చేయి'
                      : 'Mark'}
                </span>
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                style={{ padding: '6px' }}
                disabled={idx === 0}
                onClick={() => onMove(idx, -1)}
                aria-label={isTe ? 'పైకి జరపండి' : 'Move up'}
              >
                <ArrowUp size={15} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                style={{ padding: '6px' }}
                disabled={idx === items.length - 1}
                onClick={() => onMove(idx, 1)}
                aria-label={isTe ? 'కిందికి జరపండి' : 'Move down'}
              >
                <ArrowDown size={15} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                style={{ padding: '6px' }}
                onClick={() => onDelete(item.id)}
                aria-label={isTe ? 'తొలగించండి' : 'Remove item'}
              >
                <Trash2 size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
