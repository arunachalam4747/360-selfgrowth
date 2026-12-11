import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Copy, Heart } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useGrowth } from '../../context/GrowthContext';
import { AFFIRMATIONS_DATA } from '../../data/affirmationsData';
import './DashboardPages.css';

export default function AffirmationsView() {
  const { language, t } = useLanguage();
  const { state, toggleFavoriteAffirmation } = useGrowth();
  const [tab, setTab] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    document.title = t.d2.meta.affirmations;
    window.scrollTo(0, 0);
  }, [t.d2.meta.affirmations]);

  const list =
    tab === 'favorites'
      ? AFFIRMATIONS_DATA.filter((a) => state.favoriteAffirmations.includes(a.id))
      : AFFIRMATIONS_DATA;

  const handleCopy = async (id, text) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore
    }
  };

  return (
    <>
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.d2.moduleDetail.backDashboard}</span>
        </Link>
        <h1 className="d2-section-title">{t.d2.affirmations.title}</h1>
        <p className="d2-section-subtitle">{t.d2.affirmations.subtitle}</p>
      </div>

      <div className="d2-tabs-row">
        <button
          type="button"
          className={`btn ${tab === 'all' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setTab('all')}
        >
          {t.d2.affirmations.allTab} ({AFFIRMATIONS_DATA.length})
        </button>
        <button
          type="button"
          className={`btn ${tab === 'favorites' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setTab('favorites')}
        >
          {t.d2.affirmations.favoritesTab} ({state.favoriteAffirmations.length})
        </button>
      </div>

      {list.length === 0 ? (
        <div className="d2-panel">
          <p className="d2-muted-note">{t.d2.affirmations.noFavorites}</p>
        </div>
      ) : (
        <div className="d2-aff-grid">
          {list.map((item, idx) => {
            const text = language === 'te' ? item.te : item.en;
            const isFav = state.favoriteAffirmations.includes(item.id);
            const isCopied = copiedId === item.id;

            return (
              <article key={item.id} className="d2-aff-item-card">
                <p>“{text}”</p>
                <div className="d2-aff-item-footer">
                  <span className="d2-aff-counter">#{idx + 1}</span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => handleCopy(item.id, text)}
                    >
                      {isCopied ? (
                        <Check size={15} aria-hidden="true" />
                      ) : (
                        <Copy size={15} aria-hidden="true" />
                      )}
                      <span>
                        {isCopied ? t.d2.affirmations.copiedBtn : t.d2.affirmations.copyBtn}
                      </span>
                    </button>

                    <button
                      type="button"
                      className={`btn ${isFav ? 'btn-fav-active' : 'btn-secondary'}`}
                      aria-pressed={isFav}
                      onClick={() => toggleFavoriteAffirmation(item.id)}
                      aria-label={
                        isFav ? t.d2.affirmations.savedFavBtn : t.d2.affirmations.saveFavBtn
                      }
                    >
                      <Heart
                        size={15}
                        fill={isFav ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
