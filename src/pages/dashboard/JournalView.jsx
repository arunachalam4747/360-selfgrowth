import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpenText, Trash2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useGrowth } from '../../context/GrowthContext';
import './DashboardPages.css';

export default function JournalView() {
  const { language, t } = useLanguage();
  const { state, addJournalEntry, deleteJournalEntry } = useGrowth();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [mood, setMood] = useState('calm');

  useEffect(() => {
    document.title = t.d2.meta.journal;
    window.scrollTo(0, 0);
  }, [t.d2.meta.journal]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!body.trim()) return;
    addJournalEntry(title, body, mood);
    setTitle('');
    setBody('');
  };

  const formatDate = (iso) => {
    try {
      return new Intl.DateTimeFormat(language === 'te' ? 'te-IN' : 'en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <>
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.d2.moduleDetail.backDashboard}</span>
        </Link>
        <h1 className="d2-section-title">{t.d2.journalPage.title}</h1>
        <p className="d2-section-subtitle">{t.d2.journalPage.subtitle}</p>
      </div>

      <form className="d2-panel d2-form-grid" onSubmit={handleSubmit}>
        <input
          type="text"
          className="d2-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t.d2.journalPage.titlePlaceholder}
          aria-label={t.d2.journalPage.titlePlaceholder}
          maxLength={100}
        />

        <textarea
          className="d2-textarea"
          rows={4}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={t.d2.journalPage.bodyPlaceholder}
          aria-label={t.d2.journalPage.bodyPlaceholder}
          required
        />

        <div className="d2-form-row" style={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <label htmlFor="journal-mood" className="d2-aff-counter">
              {t.d2.journalPage.moodLabel}
            </label>
            <select
              id="journal-mood"
              className="d2-select"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
            >
              {Object.entries(t.d2.journalPage.moods).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            <BookOpenText size={16} aria-hidden="true" />
            <span>{t.d2.journalPage.saveBtn}</span>
          </button>
        </div>
      </form>

      <section className="d2-panel">
        {state.journalEntries.length === 0 ? (
          <p className="d2-muted-note">{t.d2.journalPage.empty}</p>
        ) : (
          <ul className="d2-items-list">
            {state.journalEntries.map((entry) => (
              <li key={entry.id} className="d2-list-card">
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                    {entry.title && (
                      <strong style={{ color: 'var(--text-primary)' }}>{entry.title}</strong>
                    )}
                    <span className="status-pill status-pill--teal">
                      {t.d2.journalPage.moods[entry.mood] || entry.mood}
                    </span>
                    <span className="d2-aff-counter">{formatDate(entry.createdAt)}</span>
                  </div>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', whiteSpace: 'pre-wrap' }}>
                    {entry.body}
                  </p>
                </div>

                <button
                  type="button"
                  className="d2-act-remove-btn"
                  onClick={() => deleteJournalEntry(entry.id)}
                  aria-label={t.d2.journalPage.deleteAria}
                >
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
