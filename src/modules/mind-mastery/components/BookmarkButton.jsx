import { Bookmark } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export default function BookmarkButton({ isBookmarked, onToggle }) {
  const { language } = useLanguage();

  return (
    <button
      type="button"
      className={`btn ${isBookmarked ? 'btn-fav-active' : 'btn-secondary'}`}
      style={{ width: '100%' }}
      aria-pressed={isBookmarked}
      onClick={onToggle}
    >
      <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
      <span>
        {isBookmarked
          ? language === 'te'
            ? 'బుక్‌మార్క్ చేయబడింది'
            : 'Bookmarked'
          : language === 'te'
            ? 'అధ్యాయాన్ని సేవ్ చేయండి'
            : 'Bookmark Chapter'}
      </span>
    </button>
  );
}
