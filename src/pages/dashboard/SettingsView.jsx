import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Languages, Moon, RotateCcw, Sun } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useGrowth } from '../../context/GrowthContext';
import './DashboardPages.css';

export default function SettingsView() {
  const { t, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { resetAllProgress } = useGrowth();
  const [confirming, setConfirming] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  useEffect(() => {
    document.title = t.d2.meta.settings;
    window.scrollTo(0, 0);
  }, [t.d2.meta.settings]);

  const handleConfirmReset = () => {
    resetAllProgress();
    setConfirming(false);
    setResetDone(true);
    window.setTimeout(() => setResetDone(false), 3000);
  };

  return (
    <>
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.d2.moduleDetail.backDashboard}</span>
        </Link>
        <h1 className="d2-section-title">{t.d2.settingsPage.title}</h1>
        <p className="d2-section-subtitle">{t.d2.settingsPage.subtitle}</p>
      </div>

      <section className="d2-panel d2-form-grid" style={{ maxWidth: '720px' }}>
        <div className="pref-row">
          <div>
            <span className="pref-label">{t.d2.settingsPage.languageTitle}</span>
            <strong className="pref-value">{t.dashboard.languageValue}</strong>
          </div>
          <button type="button" className="btn btn-secondary" onClick={toggleLanguage}>
            <Languages size={16} aria-hidden="true" />
            <span>{t.dashboard.toggleLangBtn}</span>
          </button>
        </div>

        <div className="pref-row">
          <div>
            <span className="pref-label">{t.d2.settingsPage.themeTitle}</span>
            <strong className="pref-value">
              {theme === 'light'
                ? t.dashboard.themeLightValue
                : t.dashboard.themeDarkValue}
            </strong>
          </div>
          <button type="button" className="btn btn-secondary" onClick={toggleTheme}>
            {theme === 'light' ? (
              <Moon size={16} aria-hidden="true" />
            ) : (
              <Sun size={16} aria-hidden="true" />
            )}
            <span>{t.dashboard.toggleThemeBtn}</span>
          </button>
        </div>
      </section>

      <section className="d2-panel" style={{ maxWidth: '720px' }}>
        <h2 className="d2-subcard-title">{t.d2.settingsPage.resetTitle}</h2>
        <p className="d2-section-subtitle" style={{ marginBottom: '18px' }}>
          {t.d2.settingsPage.resetDesc}
        </p>

        {!confirming ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setConfirming(true)}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>{t.d2.settingsPage.resetBtn}</span>
          </button>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <strong style={{ color: 'var(--text-primary)' }}>
              {t.d2.settingsPage.confirmPrompt}
            </strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleConfirmReset}
              >
                {t.d2.settingsPage.confirmYes}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirming(false)}
              >
                {t.d2.settingsPage.confirmCancel}
              </button>
            </div>
          </div>
        )}

        {resetDone && (
          <p className="d2-saved-pill" style={{ marginTop: '14px', marginBottom: 0 }}>
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>{t.d2.settingsPage.resetDone}</span>
          </p>
        )}
      </section>
    </>
  );
}
