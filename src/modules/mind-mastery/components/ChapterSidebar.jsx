import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Search } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export default function ChapterSidebar({
  chapters,
  currentChapterId,
  completedChapters,
  onSelect,
  basePath = '/dashboard/modules/mindMastery/chapter',
  headingTe,
  headingEn,
}) {
  const { language } = useLanguage();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return chapters;
    return chapters.filter((ch) => {
      const c = language === 'te' ? ch.te : ch.en;
      return c.title.toLowerCase().includes(q) || ch.number.includes(q);
    });
  }, [chapters, query, language]);

  const title =
    language === 'te'
      ? headingTe || `అధ్యాయాల జాబితా (${chapters.length})`
      : headingEn || `Chapters (${chapters.length})`;

  return (
    <div className="d2-panel" style={{ padding: '16px' }}>
      <h2 className="d2-subcard-title" style={{ marginBottom: '10px', fontSize: '0.96rem' }}>
        {title}
      </h2>

      <div style={{ position: 'relative', marginBottom: '12px' }}>
        <Search
          size={15}
          style={{
            position: 'absolute',
            left: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
          }}
          aria-hidden="true"
        />
        <input
          type="search"
          className="d2-input"
          style={{ width: '100%', height: '36px', paddingLeft: '32px', fontSize: '0.84rem' }}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={language === 'te' ? 'అధ్యాయం వెతకండి...' : 'Search chapters...'}
          aria-label={language === 'te' ? 'అధ్యాయం వెతకండి' : 'Search chapters'}
        />
      </div>

      <ul className="mm-sidebar-list">
        {filtered.map((ch) => {
          const chTitle = language === 'te' ? ch.te.title : ch.en.title;
          const isActive = ch.id === currentChapterId;
          const isDone = completedChapters.includes(ch.id);

          return (
            <li key={ch.id}>
              <Link
                to={`${basePath}/${ch.id}`}
                className={`mm-sidebar-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={onSelect}
              >
                <span style={{ opacity: 0.75 }}>{ch.number}</span>
                <span style={{ flex: 1, minWidth: 0 }}>{chTitle}</span>
                {isDone && (
                  <CheckCircle2
                    size={15}
                    aria-label={language === 'te' ? 'పూర్తయింది' : 'Completed'}
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
