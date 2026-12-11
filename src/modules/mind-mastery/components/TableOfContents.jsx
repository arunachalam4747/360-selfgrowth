import { useLanguage } from '../../../context/LanguageContext';

export default function TableOfContents({ sections }) {
  const { language } = useLanguage();

  return (
    <div className="d2-panel" style={{ padding: '16px' }}>
      <h2 className="d2-subcard-title" style={{ marginBottom: '10px', fontSize: '0.96rem' }}>
        {language === 'te' ? 'విషయ సూచిక' : 'Table of Contents'}
      </h2>
      <ul className="mm-toc-list">
        {sections.map((sec) => (
          <li key={sec.id}>
            <a href={`#${sec.id}`}>{sec.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
