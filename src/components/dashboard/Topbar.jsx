import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, Languages, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { MODULES_DATA } from '../../data/modulesData';
import './Topbar.css';

export default function Topbar({ onOpenMobile }) {
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();

  const searchableItems = useMemo(() => {
    const moduleItems = MODULES_DATA.map((mod) => ({
      id: `mod-${mod.id}`,
      label: t.modules.items[mod.id].title,
      sub: t.modules.items[mod.id].shortDesc,
      to: `/dashboard/modules/${mod.id}`,
    }));

    const toolItems = [
      { id: 'tool-journey', label: t.d2.sidebar.items.journey, sub: t.d2.journey.subtitle, to: '/dashboard/journey' },
      { id: 'tool-aff', label: t.d2.sidebar.items.affirmations, sub: t.d2.affirmations.subtitle, to: '/dashboard/affirmations' },
      { id: 'tool-habits', label: t.d2.sidebar.items.habits, sub: t.d2.activities.subtitle, to: '/dashboard/habits' },
      { id: 'tool-goals', label: t.d2.sidebar.items.goals, sub: t.d2.goalsPage.subtitle, to: '/dashboard/goals' },
      { id: 'tool-journal', label: t.d2.sidebar.items.journal, sub: t.d2.journalPage.subtitle, to: '/dashboard/journal' },
      { id: 'tool-focus', label: t.d2.sidebar.items.focus, sub: t.d2.focusPage.subtitle, to: '/dashboard/focus' },
      { id: 'tool-relaxation', label: t.d2.sidebar.items.relaxation, sub: t.d2.relaxationNav.subtitle, to: '/dashboard/relaxation' },
      { id: 'tool-challenge', label: t.d2.sidebar.items.challenge, sub: t.d2.challengePage.subtitle, to: '/dashboard/challenge' },
      { id: 'tool-profile', label: t.d2.sidebar.items.profile, sub: t.d2.profilePage.subtitle, to: '/dashboard/profile' },
      { id: 'tool-settings', label: t.d2.sidebar.items.settings, sub: t.d2.settingsPage.subtitle, to: '/dashboard/settings' },
    ];

    return [...moduleItems, ...toolItems];
  }, [t]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return searchableItems
      .filter(
        (item) =>
          item.label.toLowerCase().includes(trimmed) ||
          item.sub.toLowerCase().includes(trimmed)
      )
      .slice(0, 6);
  }, [query, searchableItems]);

  const handleSelect = (to) => {
    setQuery('');
    setFocused(false);
    navigate(to);
  };

  const langAria = language === 'te' ? t.a11y.switchToEnglish : t.a11y.switchToTelugu;
  const themeAria = theme === 'light' ? t.a11y.switchToDark : t.a11y.switchToLight;

  return (
    <header className="dash-topbar">
      <div className="dash-topbar-left">
        <button
          type="button"
          className="dash-topbar-menu-btn"
          onClick={onOpenMobile}
          aria-label={t.d2.a11y.openMobileSidebar}
        >
          <Menu size={20} aria-hidden="true" />
        </button>

        <div className="dash-search-wrap">
          <Search size={17} className="dash-search-icon" aria-hidden="true" />
          <input
            type="search"
            className="dash-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => window.setTimeout(() => setFocused(false), 180)}
            placeholder={t.d2.a11y.searchPlaceholder}
            aria-label={t.d2.a11y.searchLabel}
          />
          {query && (
            <button
              type="button"
              className="dash-search-clear"
              onClick={() => setQuery('')}
              aria-label={t.d2.a11y.clearSearch}
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}

          {focused && query.trim() && (
            <div className="dash-search-dropdown" role="listbox">
              {results.length > 0 ? (
                results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="dash-search-result"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSelect(item.to);
                    }}
                  >
                    <strong>{item.label}</strong>
                    <span>{item.sub}</span>
                  </button>
                ))
              ) : (
                <div className="dash-search-empty">{t.d2.topbar.searchNoResults}</div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="dash-topbar-actions">
        <button
          type="button"
          className="icon-pill-btn"
          onClick={toggleLanguage}
          aria-label={langAria}
          title={langAria}
        >
          <Languages size={16} aria-hidden="true" />
          <span>{t.nav.langLabel}</span>
        </button>

        <button
          type="button"
          className="icon-square-btn"
          onClick={toggleTheme}
          aria-label={themeAria}
          title={themeAria}
        >
          {theme === 'light' ? (
            <Moon size={17} aria-hidden="true" />
          ) : (
            <Sun size={17} aria-hidden="true" />
          )}
        </button>

        <Link to="/" className="dash-home-link">
          <Home size={16} aria-hidden="true" />
          <span>{t.d2.topbar.backToSite}</span>
        </Link>
      </div>
    </header>
  );
}
