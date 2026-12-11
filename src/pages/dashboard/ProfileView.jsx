import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, User } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useGrowth } from '../../context/GrowthContext';
import './DashboardPages.css';

export default function ProfileView() {
  const { t } = useLanguage();
  const { state, updateLocalProfile } = useGrowth();
  const [displayName, setDisplayName] = useState(state.profile?.displayName || '');
  const [focusNote, setFocusNote] = useState(state.profile?.focusNote || '');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    document.title = t.d2.meta.profile;
    window.scrollTo(0, 0);
  }, [t.d2.meta.profile]);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateLocalProfile({ displayName: displayName.trim(), focusNote: focusNote.trim() });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };

  return (
    <>
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.d2.moduleDetail.backDashboard}</span>
        </Link>
        <h1 className="d2-section-title">{t.d2.profilePage.title}</h1>
        <p className="d2-section-subtitle">{t.d2.profilePage.subtitle}</p>
      </div>

      <form className="d2-panel d2-form-grid" style={{ maxWidth: '680px' }} onSubmit={handleSubmit}>
        <div>
          <label htmlFor="local-name" className="d2-subcard-title" style={{ marginBottom: '6px' }}>
            {t.d2.profilePage.nameLabel}
          </label>
          <input
            id="local-name"
            type="text"
            className="d2-input"
            style={{ width: '100%' }}
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder={t.d2.profilePage.namePlaceholder}
            maxLength={60}
          />
        </div>

        <div>
          <label htmlFor="local-focus" className="d2-subcard-title" style={{ marginBottom: '6px' }}>
            {t.d2.profilePage.focusNoteLabel}
          </label>
          <textarea
            id="local-focus"
            className="d2-textarea"
            rows={3}
            value={focusNote}
            onChange={(e) => setFocusNote(e.target.value)}
            placeholder={t.d2.profilePage.focusNotePlaceholder}
            maxLength={200}
          />
        </div>

        <div className="d2-reflection-footer">
          {saved && (
            <span className="d2-saved-pill">
              <Check size={15} aria-hidden="true" />
              <span>{t.d2.profilePage.savedMsg}</span>
            </span>
          )}
          <button type="submit" className="btn btn-primary">
            <User size={16} aria-hidden="true" />
            <span>{t.d2.profilePage.saveBtn}</span>
          </button>
        </div>
      </form>
    </>
  );
}
