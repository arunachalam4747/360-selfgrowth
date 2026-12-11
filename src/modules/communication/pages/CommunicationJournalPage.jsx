import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookHeart,
  Edit3,
  PlusCircle,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { BASE } from '../data/catalog';
import { useCommunicationLanguage } from '../components/i18n';
import { useCommunicationProgress } from '../hooks/CommunicationProgress';

const MOODS = [
  { id: 'calm', en: 'Calm', te: 'ప్రశాంతంగా' },
  { id: 'encouraged', en: 'Encouraged', te: 'ఉత్సాహంగా' },
  { id: 'challenged', en: 'Challenged', te: 'సవాలుగా' },
  { id: 'grateful', en: 'Grateful', te: 'కృతజ్ఞతగా' },
  { id: 'reflective', en: 'Reflective', te: 'ఆలోచనాత్మకంగా' },
];

const TAGS = [
  { id: 'listening', en: 'Listening', te: 'శ్రద్ధగా వినడం' },
  { id: 'speaking', en: 'Clear Speaking', te: 'స్పష్టమైన మాట' },
  { id: 'boundaries', en: 'Boundaries', te: 'హద్దులు' },
  { id: 'empathy', en: 'Empathy', te: 'సహానుభూతి' },
  { id: 'professional', en: 'Professional', te: 'వృత్తి నైపుణ్యం' },
  { id: 'pause', en: 'Pause & Prepare', te: 'ఆగి ఆలోచించడం' },
];

export default function CommunicationJournalPage() {
  const { tr } = useCommunicationLanguage();
  const { state, addJournalEntry, updateJournalEntry, deleteJournalEntry } = useCommunicationProgress();

  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [title, setTitle] = useState('');
  const [mood, setMood] = useState(tr(MOODS[0].en, MOODS[0].te));
  const [tag, setTag] = useState(tr(TAGS[0].en, TAGS[0].te));
  const [learned, setLearned] = useState('');
  const [practiced, setPracticed] = useState('');
  const [improvement, setImprovement] = useState('');

  const [editingId, setEditingId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [tagFilter, setTagFilter] = useState('all');

  const entries = state.journalEntries ?? [];

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter(item => {
      if (tagFilter !== 'all' && item.tag !== tagFilter) return false;
      if (!q) return true;
      return `${item.title} ${item.learned} ${item.practiced} ${item.improvement} ${item.tag}`
        .toLowerCase()
        .includes(q);
    });
  }, [entries, searchQuery, tagFilter]);

  const resetForm = () => {
    setDate(today);
    setTitle('');
    setMood(tr(MOODS[0].en, MOODS[0].te));
    setTag(tr(TAGS[0].en, TAGS[0].te));
    setLearned('');
    setPracticed('');
    setImprovement('');
    setEditingId('');
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!title.trim() && !learned.trim() && !practiced.trim()) return;
    const payload = {
      date: date || today,
      title: title.trim() || tr('Daily Reflection', 'రోజువారీ ఆత్మపరిశీలన'),
      mood,
      tag,
      learned: learned.trim(),
      practiced: practiced.trim(),
      improvement: improvement.trim(),
    };
    if (editingId) {
      updateJournalEntry(editingId, payload);
    } else {
      addJournalEntry(payload);
    }
    resetForm();
  };

  const handleEdit = item => {
    setEditingId(item.id);
    setDate(item.date || today);
    setTitle(item.title || '');
    setMood(item.mood || tr(MOODS[0].en, MOODS[0].te));
    setTag(item.tag || tr(TAGS[0].en, TAGS[0].te));
    setLearned(item.learned || '');
    setPracticed(item.practiced || '');
    setImprovement(item.improvement || '');
  };

  const uniqueTags = useMemo(() => [...new Set(entries.map(e => e.tag).filter(Boolean))], [entries]);

  return (
    <div className="cm-tool-page">
      <div className="cm-tool-top">
        <Link className="mm-back-link" to={BASE}>
          <ArrowLeft size={16} />
          {tr('Communication Home', 'సంభాషణ హోమ్')}
        </Link>
        <span className="cm-progress-pill">
          <BookHeart size={15} />
          {entries.length} {tr('Private Journal Entries', 'వ్యక్తిగత డైరీ నమోదులు')}
        </span>
      </div>

      <header className="cm-tool-hero">
        <span className="mm-kicker">
          <Sparkles size={14} />
          {tr('Private Reflection Log', 'వ్యక్తిగత ఆత్మపరిశీలన డైరీ')}
        </span>
        <h1>{tr('Communication Growth Journal', 'సంభాషణ వృద్ధి డైరీ')}</h1>
        <p>
          {tr(
            'Record real conversations gently on your own device: what you noticed, what worked calmly, and one small adjustment for tomorrow.',
            'రోజువారీ సంభాషణల్లో మీరు గమనించిన విషయాలు, ప్రశాంతంగా చేసిన ప్రయత్నాలు మరియు రేపటి కోసం ఒక చిన్న మెరుగుదలను మీ పరికరంలోనే సురక్షితంగా రాసుకోండి.'
          )}
        </p>
      </header>

      <div className="cm-two-col">
        <form className="cm-panel" onSubmit={handleSubmit}>
          <h2>{editingId ? tr('Edit Reflection Entry', 'నమోదును మార్చండి') : tr('New Reflection Entry', 'కొత్త డైరీ నమోదు')}</h2>

          <div className="cm-two-col" style={{ gap: 12 }}>
            <div className="cm-field">
              <label htmlFor="cj-date">{tr('Date', 'తేదీ')}</label>
              <input id="cj-date" type="date" value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div className="cm-field">
              <label htmlFor="cj-tag">{tr('Skill Area', 'నైపుణ్య విభాగం')}</label>
              <select id="cj-tag" value={tag} onChange={e => setTag(e.target.value)}>
                {TAGS.map(item => (
                  <option key={item.id} value={tr(item.en, item.te)}>
                    {tr(item.en, item.te)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="cm-field">
            <label htmlFor="cj-title">{tr('Conversation Moment / Title', 'సంభాషణ సందర్భం / శీర్షిక')}</label>
            <input
              id="cj-title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder={tr('Example: Talked calmly with teammate before lunch', 'ఉదాహరణ: మధ్యాహ్నం సహచరుడితో ప్రశాంతంగా మాట్లాడాను')}
            />
          </div>

          <div className="cm-field">
            <span className="cm-label">{tr('Emotional State', 'మానసిక స్థితి')}</span>
            <div className="cm-chip-row">
              {MOODS.map(m => {
                const label = tr(m.en, m.te);
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`cm-chip-choice ${mood === label ? 'active' : ''}`}
                    onClick={() => setMood(label)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="cm-field">
            <label htmlFor="cj-learned">{tr('1. What I Noticed or Learned Today', '1. ఈరోజు నేను గమనించిన లేదా నేర్చుకున్న విషయం')}</label>
            <textarea
              id="cj-learned"
              rows={2}
              value={learned}
              onChange={e => setLearned(e.target.value)}
              placeholder={tr('Notice any trigger, tone shift, or listening cue…', 'స్వరం, భంగిమ లేదా వినే తీరులో గమనించిన విషయం…')}
            />
          </div>

          <div className="cm-field">
            <label htmlFor="cj-practiced">{tr('2. What I Practiced Calmly', '2. నేను ప్రశాంతంగా సాధన చేసినది')}</label>
            <textarea
              id="cj-practiced"
              rows={2}
              value={practiced}
              onChange={e => setPracticed(e.target.value)}
              placeholder={tr('Example: Paused three seconds before answering…', 'ఉదాహరణ: బదులిచ్చే ముందు మూడు సెకన్లు ఆగాను…')}
            />
          </div>

          <div className="cm-field">
            <label htmlFor="cj-improve">{tr('3. One Small Adjustment Tomorrow', '3. రేపటి కోసం ఒక చిన్న మెరుగుదల')}</label>
            <input
              id="cj-improve"
              value={improvement}
              onChange={e => setImprovement(e.target.value)}
              placeholder={tr('One gentle habit to keep in mind next time…', 'వచ్చేసారి గుర్తుపెట్టుకోవాల్సిన ఒక చిన్న అలవాటు…')}
            />
          </div>

          <div className="cm-btn-row">
            <button type="submit" className="cm-primary-btn">
              <PlusCircle size={16} />
              {editingId ? tr('Update Entry', 'మార్పును భద్రపరచండి') : tr('Save Entry', 'డైరీలో భద్రపరచండి')}
            </button>
            {editingId && (
              <button type="button" className="cm-secondary-btn" onClick={resetForm}>
                {tr('Cancel Edit', 'రద్దు చేయండి')}
              </button>
            )}
          </div>
        </form>

        <section className="cm-panel">
          <div className="cm-tool-top">
            <h2>{tr('Saved Entries', 'భద్రపరిచిన డైరీ పుటలు')}</h2>
            <label className="cm-search-box" style={{ minWidth: 200 }}>
              <Search size={15} />
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={tr('Search journal…', 'డైరీలో వెతకండి…')}
              />
            </label>
          </div>

          {!!uniqueTags.length && (
            <div className="cm-chip-row">
              <button
                type="button"
                className={`cm-chip-choice ${tagFilter === 'all' ? 'active' : ''}`}
                onClick={() => setTagFilter('all')}
              >
                {tr('All', 'అన్నీ')}
              </button>
              {uniqueTags.map(t => (
                <button
                  key={t}
                  type="button"
                  className={`cm-chip-choice ${tagFilter === t ? 'active' : ''}`}
                  onClick={() => setTagFilter(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          )}

          {!filtered.length ? (
            <div className="cm-empty-card">
              <p>
                {tr(
                  'No journal reflections saved here yet. Add a short honest reflection on the left whenever ready.',
                  'ఇంకా డైరీ నమోదులు లేవు. మీకు సిద్ధంగా ఉన్నప్పుడు ఎడమవైపు ఒక చిన్న నిజాయతీ ఆలోచన రాయండి.'
                )}
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 12 }}>
              {filtered.map(entry => (
                <article key={entry.id} className="cm-day-card">
                  <div className="cm-tool-top">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                      <span className="cm-level-chip">{entry.date}</span>
                      {entry.tag && <span className="cm-quality-badge cm-badge-mid">{entry.tag}</span>}
                      {entry.mood && <small style={{ color: 'var(--text-muted)' }}>{entry.mood}</small>}
                    </div>
                    <div className="cm-btn-row">
                      <button
                        type="button"
                        className="cm-icon-btn"
                        onClick={() => handleEdit(entry)}
                        aria-label={tr('Edit entry', 'మార్చండి')}
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        type="button"
                        className="cm-icon-btn"
                        onClick={() => deleteJournalEntry(entry.id)}
                        aria-label={tr('Delete entry', 'తొలగించండి')}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <h3 style={{ margin: '4px 0', fontSize: '1.05rem' }}>{entry.title}</h3>
                  {entry.learned && (
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      <strong>{tr('Learned:', 'నేర్చుకున్నది:')}</strong> {entry.learned}
                    </p>
                  )}
                  {entry.practiced && (
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      <strong>{tr('Practiced:', 'సాధన చేసినది:')}</strong> {entry.practiced}
                    </p>
                  )}
                  {entry.improvement && (
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--accent-teal)' }}>
                      <strong>{tr('Next Step:', 'తదుపరి అడుగు:')}</strong> {entry.improvement}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
