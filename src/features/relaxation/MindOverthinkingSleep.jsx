import { useState } from 'react';
import {
  AlertTriangle,
  Armchair,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Coffee,
  Compass,
  Eye,
  Feather,
  HelpCircle,
  Moon,
  PenLine,
  Sparkles,
  Trash2,
} from 'lucide-react';

const MIND_ICONS = { Feather, Compass, Sparkles, Eye, Armchair };
const OVERTHINKING_ICONS = { Cloud, HelpCircle, PenLine, CheckCircle2, Coffee };
const WORRY_STORAGE_KEY = 'sg360_relax_worries_v1';

function readLocalWorries() {
  try {
    const raw = window.localStorage.getItem(WORRY_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function MindRelaxationSection({ copy }) {
  const [openId, setOpenId] = useState(copy.activities[0]?.id ?? null);

  return (
    <section id="mind" className="d2-panel rc-section" aria-labelledby="rc-mind-heading">
      <div className="rc-section-head">
        <div>
          <span className="rc-pill-tag">
            <Sparkles size={15} aria-hidden="true" />
            <span>{copy.durationTag}</span>
          </span>
          <h2 id="rc-mind-heading" className="d2-section-title">
            {copy.title}
          </h2>
          <p className="d2-section-subtitle">{copy.subtitle}</p>
        </div>
      </div>

      <div className="rc-accordion-list">
        {copy.activities.map((item) => {
          const Icon = MIND_ICONS[item.icon] || Feather;
          const isOpen = openId === item.id;
          return (
            <article key={item.id} className={`rc-accordion-card ${isOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="rc-accordion-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span className="rc-accordion-title-group">
                  <span className="module-icon module-icon--purple" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.intro}</small>
                  </span>
                </span>
                <ChevronDown size={19} className={`rc-chevron ${isOpen ? 'is-rotated' : ''}`} aria-hidden="true" />
              </button>

              {isOpen && (
                <ol className="rc-step-list">
                  {item.steps.map((stepText, idx) => (
                    <li key={idx}>{stepText}</li>
                  ))}
                </ol>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function OverthinkingReliefSection({ copy }) {
  const [worryText, setWorryText] = useState('');
  const [actionText, setActionText] = useState('');
  const [notes, setNotes] = useState(readLocalWorries);

  const persistNotes = (next) => {
    setNotes(next);
    try {
      window.localStorage.setItem(WORRY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues safely
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const trimmed = worryText.trim();
    if (!trimmed) return;
    const entry = {
      id: `${Date.now()}`,
      worry: trimmed,
      action: actionText.trim(),
    };
    persistNotes([entry, ...notes].slice(0, 12));
    setWorryText('');
    setActionText('');
  };

  const handleDelete = (id) => {
    persistNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <section id="overthinking" className="d2-panel rc-section" aria-labelledby="rc-overthink-heading">
      <div className="rc-section-head">
        <div>
          <span className="rc-pill-tag">
            <Cloud size={15} aria-hidden="true" />
            <span>{copy.honestNote}</span>
          </span>
          <h2 id="rc-overthink-heading" className="d2-section-title">
            {copy.title}
          </h2>
          <p className="d2-section-subtitle">{copy.subtitle}</p>
        </div>
      </div>

      <div className="rc-cards-grid">
        {copy.cards.map((card) => {
          const Icon = OVERTHINKING_ICONS[card.icon] || Cloud;
          return (
            <article key={card.id} className="rc-info-card">
              <span className="module-icon module-icon--indigo" aria-hidden="true">
                <Icon size={19} />
              </span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          );
        })}
      </div>

      <div className="rc-worry-pad">
        <div className="rc-worry-pad-head">
          <h3>{copy.pad.title}</h3>
          <p>{copy.pad.subtitle}</p>
        </div>

        <form className="rc-worry-form" onSubmit={handleSave}>
          <label className="rc-field">
            <span>{copy.pad.inputLabel}</span>
            <textarea
              rows={2}
              value={worryText}
              onChange={(e) => setWorryText(e.target.value)}
              placeholder={copy.pad.inputPlaceholder}
            />
          </label>
          <label className="rc-field">
            <span>{copy.pad.actionLabel}</span>
            <input
              type="text"
              value={actionText}
              onChange={(e) => setActionText(e.target.value)}
              placeholder={copy.pad.actionPlaceholder}
            />
          </label>
          <div className="rc-action-row">
            <button type="submit" className="rc-btn rc-btn--primary" disabled={!worryText.trim()}>
              <PenLine size={16} aria-hidden="true" />
              <span>{copy.pad.saveBtn}</span>
            </button>
            {notes.length > 0 && (
              <button type="button" className="rc-btn rc-btn--ghost" onClick={() => persistNotes([])}>
                <Trash2 size={16} aria-hidden="true" />
                <span>{copy.pad.clearBtn}</span>
              </button>
            )}
          </div>
        </form>

        {notes.length === 0 ? (
          <p className="rc-worry-empty">{copy.pad.savedEmpty}</p>
        ) : (
          <ul className="rc-worry-list">
            {notes.map((item) => (
              <li key={item.id} className="rc-worry-item">
                <div>
                  <p className="rc-worry-text">{item.worry}</p>
                  {item.action ? <p className="rc-worry-action">{item.action}</p> : null}
                </div>
                <button
                  type="button"
                  className="rc-icon-del"
                  onClick={() => handleDelete(item.id)}
                  aria-label={copy.pad.removeAria}
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function SleepRelaxationSection({ copy }) {
  return (
    <section id="sleep" className="d2-panel rc-section" aria-labelledby="rc-sleep-heading">
      <div className="rc-split-banner">
        <div>
          <span className="rc-pill-tag">
            <Moon size={15} aria-hidden="true" />
            <span>{copy.title}</span>
          </span>
          <h2 id="rc-sleep-heading" className="d2-section-title">
            {copy.title}
          </h2>
          <p className="d2-section-subtitle">{copy.subtitle}</p>
        </div>
        <div className="rc-artwork-card">
          <img
            src="/images/relaxation/sleep-relaxation.webp"
            alt={copy.imageAlt}
            width={1152}
            height={864}
            loading="lazy"
            decoding="async"
            className="rc-artwork-img"
          />
        </div>
      </div>

      <div className="rc-sleep-grid">
        {copy.cards.map((card) => (
          <article key={card.id} className="rc-sleep-card">
            <h3>{card.title}</h3>
            <ul>
              {card.points.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SafetyNoticeSection({ copy }) {
  return (
    <section className="rc-safety-card" aria-labelledby="rc-safety-heading">
      <div className="rc-safety-head">
        <span className="rc-safety-icon" aria-hidden="true">
          <AlertTriangle size={20} />
        </span>
        <div>
          <span className="rc-safety-badge">{copy.badge}</span>
          <h2 id="rc-safety-heading">{copy.title}</h2>
        </div>
      </div>
      <ul>
        {copy.points.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
      </ul>
    </section>
  );
}
