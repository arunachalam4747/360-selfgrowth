import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export default function ConceptDiagram({ diagram }) {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const nodes = diagram.nodes || [];
  const activeNode = nodes[activeIndex] || nodes[0];

  return (
    <div className="mm-section-block" id="sec-diagram">
      <h3 className="mm-section-heading">{diagram.title}</h3>
      <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
        {diagram.intro}
      </p>

      <p style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-indigo)', marginBottom: '8px' }}>
        {language === 'te'
          ? 'వివరణ చూడటానికి క్రింది దశలలో ఒకదానిపై క్లిక్ చేయండి:'
          : 'Click any stage below to explore its explanation:'}
      </p>

      <div className="mm-diagram-nodes" role="tablist" aria-label={diagram.title}>
        {nodes.map((node, idx) => (
          <div key={node.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              className={`mm-diagram-node-btn ${activeIndex === idx ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              {node.label}
            </button>
            {idx < nodes.length - 1 && (
              <ArrowRight size={16} style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      {activeNode && (
        <div className="mm-diagram-detail" role="tabpanel">
          <h4 style={{ margin: '0 0 6px', fontSize: '1rem', color: 'var(--text-primary)' }}>
            {activeNode.label}
          </h4>
          <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--text-secondary)' }}>
            {activeNode.explanation}
          </p>
        </div>
      )}

      <p style={{ marginTop: '12px', marginBottom: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        {diagram.note}
      </p>
    </div>
  );
}
