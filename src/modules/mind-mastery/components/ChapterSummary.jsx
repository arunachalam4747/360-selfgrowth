import { CheckCircle2, Heart } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export default function ChapterSummary({
  summary,
  takeaways,
  affirmations,
  savedAffirmations,
  onToggleSaveAffirmation,
  chapterId,
}) {
  const { language } = useLanguage();

  return (
    <section className="mm-section-block" id="sec-summary">
      <h3 className="mm-section-heading">
        {language === 'te' ? 'అధ్యాయ సారాంశం & ముఖ్యాంశాలు' : 'Chapter Summary & Key Takeaways'}
      </h3>

      <div className="mm-prose" style={{ marginBottom: '16px' }}>
        <p>{summary}</p>
      </div>

      <ul className="d2-objectives-list" style={{ marginBottom: '22px' }}>
        {takeaways.map((point) => (
          <li key={point}>
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <h4 id="sec-affirmations" style={{ marginBottom: '12px', color: 'var(--text-primary)' }}>
        {language === 'te' ? '5 అసలైన సానుకూల ఆలోచనలు' : 'Five Original Affirmations'}
      </h4>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {affirmations.map((aff, idx) => {
          const affId = `${chapterId}-aff-${idx + 1}`;
          const isSaved = savedAffirmations.some((a) => a.id === affId);

          return (
            <div key={affId} className="d2-list-card" style={{ alignItems: 'center' }}>
              <p style={{ margin: 0, fontWeight: 600, color: 'var(--text-primary)', flex: 1 }}>
                “{aff.text}”
              </p>
              <button
                type="button"
                className={`btn ${isSaved ? 'btn-fav-active' : 'btn-secondary'}`}
                aria-pressed={isSaved}
                onClick={() =>
                  onToggleSaveAffirmation({
                    id: affId,
                    textTe: aff.altOtherLangTe || aff.text,
                    textEn: aff.altOtherLangEn || aff.text,
                  })
                }
              >
                <Heart size={15} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
                <span>
                  {isSaved
                    ? language === 'te'
                      ? 'సేవ్ అయింది'
                      : 'Saved'
                    : language === 'te'
                      ? 'సేవ్ చేయండి'
                      : 'Save'}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
