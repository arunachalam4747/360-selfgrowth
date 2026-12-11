import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

const DISTRACTION_TYPES = [
  {
    id: 'phone',
    te: {
      label: 'ఫోన్ నోటిఫికేషన్లు & స్క్రోలింగ్',
      why: 'తరచుగా వచ్చే శబ్దాలు మరియు అంతులేని ఫీడ్స్ మెదడులో అటెన్షన్ రెసిడ్యూను పెంచుతాయి.',
      fix: 'అనవసర 5 యాప్ నోటిఫికేషన్లు ఆపి, ఫోకస్ టైమర్ సమయంలో ఫోన్‌ను 10 అడుగుల దూరంలో ఉంచండి.',
    },
    en: {
      label: 'Phone Notifications & Reflex Scrolling',
      why: 'Bright alerts and infinite feeds flood working memory with attention residue.',
      fix: 'Mute five non-human apps and park your phone slightly across the room during focus blocks.',
    },
  },
  {
    id: 'overwhelm',
    te: {
      label: 'పెద్ద పని చూసి భయం / గందరగోళం',
      why: 'ఎక్కడ మొదలుపెట్టాలో స్పష్టంగా లేనప్పుడు మనసు తేలికైన పనుల వైపు పారిపోతుంది.',
      fix: 'ఆ పనిని 5 నిమిషాల “గజిబిజి మొదటి ముసాయిదా” లేదా ఒకే చిన్న క్రియాపద అడుగుగా తగ్గించండి.',
    },
    en: {
      label: 'Task Overwhelm & Unclear First Steps',
      why: 'Vague large goals create emotional dread that nudges avoidance.',
      fix: 'Shrink to a 5-minute messy zero draft or one concrete verb action right now.',
    },
  },
  {
    id: 'fatigue',
    te: {
      label: 'అలసట & నిద్ర తగ్గడం',
      why: 'అలసిన మెదడు ఏకాగ్రతను నిలపలేక తక్షణ వినోదం వైపు మొగ్గుచూపుతుంది.',
      fix: 'నిజమైన అలసట ఉంటే 20 నిమిషాల ఆఫ్‌లైన్ విశ్రాంతి లేదా రాత్రి త్వరగా నిద్రను ప్రాధాన్యతగా ఉంచండి.',
    },
    en: {
      label: 'Sleep Debt & Physical Tiredness',
      why: 'Exhausted prefrontal circuits crave low-effort stimulation instead of depth.',
      fix: 'Honor a 10-minute water/daylight break right now and guard 7–8 hours sleep tonight.',
    },
  },
  {
    id: 'stray_thoughts',
    te: {
      label: 'మధ్యలో గుర్తొచ్చే చిన్న పనులు (Stray Thoughts)',
      why: '“బిల్లు కట్టానా?” వంటి ఆలోచనలు మర్చిపోతామనే భయంతో బ్రౌజర్ మార్చేలా చేస్తాయి.',
      fix: 'కీబోర్డ్ పక్కన “పార్కింగ్ లాట్ పేపర్” ఉంచి, 5 సెకన్లలో రాసి పనిలోనే ఉండండి.',
    },
    en: {
      label: 'Pop-Up Errands & Stray Ideas',
      why: 'Fear of forgetting random errands pulls you into unrelated tabs mid-task.',
      fix: 'Keep a plain Parking Lot scrap sheet beside you to capture reminders in 5 seconds.',
    },
  },
];

export default function DistractionIdentifier() {
  const { language } = useLanguage();
  const isTe = language === 'te';
  const [selectedIds, setSelectedIds] = useState(['phone']);

  const toggle = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <section className="d2-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <h2 className="d2-section-title" style={{ marginBottom: '4px' }}>
          {isTe ? 'అంతరాయ గుర్తింపు & పరిష్కార సాధనం (Distraction Identifier)' : 'Distraction Identifier'}
        </h2>
        <p className="d2-section-subtitle">
          {isTe
            ? 'ఈ రోజు మీ దృష్టిని ఎక్కువగా చెదరగొట్టే అంశాలను ఎంచుకుని, తక్షణ పరిష్కారాలు పొందండి.'
            : 'Select what interrupts your focus most often to receive gentle, immediate adjustments.'}
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {DISTRACTION_TYPES.map((item) => {
          const active = selectedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              className={`d2-filter-chip ${active ? 'is-active' : ''}`}
              onClick={() => toggle(item.id)}
              aria-pressed={active}
            >
              {isTe ? item.te.label : item.en.label}
            </button>
          );
        })}
      </div>

      {selectedIds.length === 0 ? (
        <p className="d2-muted-note">
          {isTe ? 'కనీసం ఒక అంతరాయాన్ని ఎంచుకోండి.' : 'Select one or more distractions above.'}
        </p>
      ) : (
        <div className="mm-examples-grid">
          {DISTRACTION_TYPES.filter((d) => selectedIds.includes(d.id)).map((d) => {
            const c = isTe ? d.te : d.en;
            return (
              <div key={d.id} className="d2-list-card" style={{ flexDirection: 'column', gap: '8px' }}>
                <strong style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck size={16} style={{ color: 'var(--accent-teal)', flexShrink: 0 }} aria-hidden="true" />
                  <span>{c.label}</span>
                </strong>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  <strong>{isTe ? 'కారణం: ' : 'Why it happens: '}</strong>
                  {c.why}
                </p>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  <strong>{isTe ? 'తక్షణ పరిష్కారం: ' : 'Practical fix: '}</strong>
                  {c.fix}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
