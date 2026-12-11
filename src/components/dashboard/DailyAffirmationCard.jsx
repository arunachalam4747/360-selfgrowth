import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Heart, Quote, RefreshCw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useGrowth } from '../../context/GrowthContext';
import { AFFIRMATIONS_DATA } from '../../data/affirmationsData';
import './DailyAffirmationCard.css';

export default function DailyAffirmationCard() {
  const { language, t } = useLanguage();
  const { state, toggleFavoriteAffirmation } = useGrowth();

  // Pick a calm default index based on today's day of month
  const [index, setIndex] = useState(
    () => new Date().getDate() % AFFIRMATIONS_DATA.length
  );
  const [copied, setCopied] = useState(false);

  const current = AFFIRMATIONS_DATA[index] || AFFIRMATIONS_DATA[0];
  const text = language === 'te' ? current.te : current.en;
  const isFavorited = state.favoriteAffirmations.includes(current.id);

  const handleNext = () => {
    setCopied(false);
    setIndex((prev) => (prev + 1) % AFFIRMATIONS_DATA.length);
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy unavailable
    }
  };

  return (
    <section className="d2-panel d2-affirmation-panel" aria-labelledby="d2-aff-heading">
      <div className="d2-aff-header">
        <div className="d2-aff-title-wrap">
          <span className="affirmation-quote-icon" aria-hidden="true">
            <Quote size={20} />
          </span>
          <div>
            <h2 id="d2-aff-heading" className="d2-aff-title">
              {t.d2.affirmations.title}
            </h2>
            <span className="d2-aff-counter">
              {index + 1} / {AFFIRMATIONS_DATA.length}
            </span>
          </div>
        </div>

        <Link to="/dashboard/affirmations" className="d2-aff-all-link">
          {t.d2.affirmations.viewAllBtn}
        </Link>
      </div>

      <blockquote className="d2-aff-quote">“{text}”</blockquote>

      <div className="d2-aff-actions">
        <button type="button" className="btn btn-primary" onClick={handleNext}>
          <RefreshCw size={16} aria-hidden="true" />
          <span>{t.d2.affirmations.anotherBtn}</span>
        </button>

        <button type="button" className="btn btn-secondary" onClick={handleCopy}>
          {copied ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <Copy size={16} aria-hidden="true" />
          )}
          <span>
            {copied ? t.d2.affirmations.copiedBtn : t.d2.affirmations.copyBtn}
          </span>
        </button>

        <button
          type="button"
          className={`btn ${isFavorited ? 'btn-fav-active' : 'btn-secondary'}`}
          onClick={() => toggleFavoriteAffirmation(current.id)}
          aria-pressed={isFavorited}
        >
          <Heart
            size={16}
            fill={isFavorited ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
          <span>
            {isFavorited
              ? t.d2.affirmations.savedFavBtn
              : t.d2.affirmations.saveFavBtn}
          </span>
        </button>
      </div>
    </section>
  );
}
