import { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';

const SCENARIOS = [
  {
    id: 'rainy',
    te: {
      label: 'వర్షపు లేదా అలసిపోయిన ఉదయం',
      motivation: '“ఈ రోజు ఉత్సాహంగా లేదు కాబట్టి పూర్తిగా మానేస్తాను — రేపు చూద్దాం.”',
      discipline: '“ఉత్సాహం తగ్గింది కాబట్టి భారీ వ్యాయామం బదులు ఇంట్లోనే 8 నిమిషాలు మెయింటెనెన్స్ స్ట్రెచింగ్ చేస్తాను.”',
    },
    en: {
      label: 'Rainy or Low-Energy Morning',
      motivation: '“Not feeling inspired today — skipping completely until excitement returns.”',
      discipline: '“Energy is mild today, so I swap my run cleanly for 8 calm minutes of indoor stretching.”',
    },
  },
  {
    id: 'week3',
    te: {
      label: '3వ వారంలో వచ్చే సాధారణ బోర్‌డమ్',
      motivation: '“మొదటి వారం ఉన్న ఆసక్తి పోయింది కాబట్టి ఇది నాకు సరిపోదేమో!”',
      discipline: '“కొత్తదనం తగ్గిన తర్వాత సాధారణ స్థిరత్వం వస్తుంది; కేవలం 10 నిమిషాలైనా కొనసాగుతాను.”',
    },
    en: {
      label: 'Week-3 Normal Boredom',
      motivation: '“Initial thrill faded — maybe this goal is wrong for me.”',
      discipline: '“Fading novelty simply marks real craft maturing; keeping my modest 10-minute session intact.”',
    },
  },
  {
    id: 'missed',
    te: {
      label: 'ప్రయాణం వల్ల 4 రోజులు ఆగిన తర్వాత',
      motivation: '“నా స్ట్రీక్ తెగింది కాబట్టి ఇక ఉపయోగం లేదు — వచ్చే నెల చూద్దాం.”',
      discipline: '“ప్రయాణం ముగిసింది; ఈ రోజే 50% తేలికపాటి 5-నిమిషాల స్వాగత అడుగుతో మళ్ళీ కలుస్తున్నాను.”',
    },
    en: {
      label: 'Returning After a 4-Day Trip',
      motivation: '“My streak broke — everything feels ruined; maybe next month.”',
      discipline: '“Never restarting from zero — welcoming myself back calmly today with a 5-minute step.”',
    },
  },
];

export default function MotivationVsDiscipline() {
  const { language } = useLanguage();
  const isTe = language === 'te';
  const [selected, setSelected] = useState('rainy');

  const active = SCENARIOS.find((s) => s.id === selected) || SCENARIOS[0];
  const content = isTe ? active.te : active.en;

  return (
    <section className="d2-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <h2 className="d2-section-title" style={{ marginBottom: '4px' }}>
          {isTe ? 'ఉత్సాహం vs క్రమశిక్షణ వ్యవస్థ (Comparison)' : 'Motivation vs. Discipline Systems'}
        </h2>
        <p className="d2-section-subtitle">
          {isTe
            ? 'ఒకే పరిస్థితిలో భావోద్వేగ ఉత్సాహం మరియు దయగల క్రమశిక్షణ వ్యవస్థ ఎలా భిన్నంగా స్పందిస్తాయో చూడండి.'
            : 'See how fleeting emotional motivation compares with calm discipline systems across real scenarios.'}
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            className={`d2-filter-chip ${selected === sc.id ? 'is-active' : ''}`}
            onClick={() => setSelected(sc.id)}
          >
            {isTe ? sc.te.label : sc.en.label}
          </button>
        ))}
      </div>

      <div className="dh-matrix-grid">
        <div className="d2-list-card" style={{ flexDirection: 'column', gap: '8px', borderLeft: '4px solid #f59e0b' }}>
          <strong style={{ color: 'var(--text-primary)' }}>
            {isTe ? 'కేవలం ఉత్సాహంపై ఆధారపడితే:' : 'Relying Only on Motivation:'}
          </strong>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
            {content.motivation}
          </p>
        </div>

        <div className="d2-list-card" style={{ flexDirection: 'column', gap: '8px', borderLeft: '4px solid var(--accent-teal)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>
            {isTe ? 'ఆరోగ్యకర క్రమశిక్షణ వ్యవస్థతో:' : 'With a Calm Discipline System:'}
          </strong>
          <p style={{ margin: 0, color: 'var(--text-primary)', fontSize: '0.93rem', fontWeight: 500 }}>
            {content.discipline}
          </p>
        </div>
      </div>
    </section>
  );
}
