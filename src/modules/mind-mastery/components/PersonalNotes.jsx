import { useState } from 'react';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export default function PersonalNotes({
  chapterId,
  notes,
  onAdd,
  onUpdate,
  onDelete,
}) {
  const { language } = useLanguage();
  const [draft, setDraft] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const chapterNotes = notes.filter((n) => n.chapterId === chapterId);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onAdd(chapterId, '', draft);
    setDraft('');
  };

  const handleSaveEdit = (noteId) => {
    if (!editText.trim()) return;
    onUpdate(noteId, '', editText);
    setEditingId(null);
    setEditText('');
  };

  return (
    <div className="d2-panel" style={{ padding: '16px' }}>
      <h2 className="d2-subcard-title" style={{ marginBottom: '8px', fontSize: '0.96rem' }}>
        {language === 'te' ? 'వ్యక్తిగత నోట్స్' : 'Quick Personal Notes'}
      </h2>

      <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
        {language === 'te'
          ? 'మీ నోట్స్ ఈ డివైజ్ బ్రౌజర్‌లో మాత్రమే సేవ్ అవుతాయి; ఈ బ్రౌజర్‌ను వాడే ఇతరులకు అవి కనిపించవచ్చు.'
          : 'Notes are stored locally in this browser only and may be visible to others using the same browser.'}
      </p>

      <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '12px' }}>
        <textarea
          className="d2-textarea"
          style={{ marginBottom: 0, fontSize: '0.86rem', padding: '10px' }}
          rows={3}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={
            language === 'te'
              ? 'ఈ అధ్యాయంలోని ముఖ్యమైన ఆలోచనను రాసుకోండి...'
              : 'Write a quick note for this chapter...'
          }
          aria-label={language === 'te' ? 'కొత్త నోట్' : 'New note'}
        />
        <button type="submit" className="btn btn-secondary" style={{ width: '100%' }}>
          <Plus size={15} aria-hidden="true" />
          <span>{language === 'te' ? 'నోట్ సేవ్ చేయండి' : 'Save Note'}</span>
        </button>
      </form>

      {chapterNotes.length > 0 && (
        <ul className="d2-items-list" style={{ gap: '8px' }}>
          {chapterNotes.map((note) => (
            <li
              key={note.id}
              style={{
                padding: '10px',
                borderRadius: '10px',
                backgroundColor: 'var(--bg-surface-alt)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.84rem',
              }}
            >
              {editingId === note.id ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <textarea
                    className="d2-textarea"
                    style={{ marginBottom: 0, fontSize: '0.84rem', padding: '8px' }}
                    rows={2}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ padding: '6px 10px', fontSize: '0.8rem' }}
                      onClick={() => handleSaveEdit(note.id)}
                    >
                      {language === 'te' ? 'సేవ్' : 'Save'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ padding: '6px 10px', fontSize: '0.8rem' }}
                      onClick={() => setEditingId(null)}
                    >
                      {language === 'te' ? 'రద్దు' : 'Cancel'}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p style={{ margin: '0 0 8px', color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>
                    {note.text}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="d2-act-remove-btn"
                      aria-label={language === 'te' ? 'నోట్ సవరించండి' : 'Edit note'}
                      onClick={() => {
                        setEditingId(note.id);
                        setEditText(note.text);
                      }}
                    >
                      <Edit3 size={14} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="d2-act-remove-btn"
                      aria-label={language === 'te' ? 'నోట్ తొలగించండి' : 'Delete note'}
                      onClick={() => onDelete(note.id)}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
