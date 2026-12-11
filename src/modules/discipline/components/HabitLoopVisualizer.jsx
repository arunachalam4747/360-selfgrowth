import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

const PRESET_LOOPS = [
  {
    id: 'study',
    te: {
      name: 'చదువు / నైపుణ్య అలవాటు (మంచిది)',
      cue: 'సాయంత్రం 6:30 కి టేబుల్ ల్యాంప్ వేయడం',
      craving: 'రోజువారీ ప్రగతి మరియు మనశ్శాంతి పొందాలనే కోరిక',
      response: 'ఫోన్ దూరంగా ఉంచి 20 నిమిషాలు ఒకే అంశం చదవడం',
      reward: 'పూర్తయ్యాక ఇష్టమైన వెచ్చని పానీయం మరియు టిక్ మార్క్',
    },
    en: {
      name: 'Study / Skill Routine (Helpful)',
      cue: 'Switching on desk lamp at 6:30 p.m.',
      craving: 'Desire for quiet daily progress and evening peace',
      response: 'Parking phone outside and studying one topic 20 minutes',
      reward: 'Enjoying warm tea + crisp calendar checkmark afterward',
    },
  },
  {
    id: 'scrolling',
    te: {
      name: 'రాత్రి స్క్రోలింగ్ మార్పు (ప్రత్యామ్నాయం)',
      cue: 'రాత్రి 10 గంటలకు ఇంట్లో నిశ్శబ్దం & అలసట',
      craving: 'రోజు అలసట నుండి విశ్రాంతి మరియు ఉపశమనం కావాలి',
      response: 'వీడియోలు కాకుండా ఫోన్ బయట పెట్టి 2 పేజీల పుస్తకం చదవడం',
      reward: 'కళ్ళకు విశ్రాంతి మరియు త్వరగా గాఢ నిద్ర పట్టడం',
    },
    en: {
      name: 'Night Scrolling Swap (Replacement)',
      cue: 'Quiet bedroom + evening tiredness at 10:00 p.m.',
      craving: 'Need to unwind mentally after a long day',
      response: 'Parking phone on hallway tray & reading two light paper pages',
      reward: 'Rested eyes and noticeably calmer sleep onset',
    },
  },
];

export default function HabitLoopVisualizer() {
  const { language } = useLanguage();
  const isTe = language === 'te';

  const [presetIdx, setPresetIdx] = useState(0);
  const current = PRESET_LOOPS[presetIdx];
  const initial = isTe ? current.te : current.en;

  const [cue, setCue] = useState(initial.cue);
  const [craving, setCraving] = useState(initial.craving);
  const [response, setResponse] = useState(initial.response);
  const [reward, setReward] = useState(initial.reward);
  const [activeStage, setActiveStage] = useState(0);

  const loadPreset = (idx) => {
    setPresetIdx(idx);
    const data = isTe ? PRESET_LOOPS[idx].te : PRESET_LOOPS[idx].en;
    setCue(data.cue);
    setCraving(data.craving);
    setResponse(data.response);
    setReward(data.reward);
  };

  const stages = [
    {
      key: 'cue',
      titleTe: '1. సూచన (Cue)',
      titleEn: '1. Cue',
      val: cue,
      setter: setCue,
      tipTe: 'మంచి అలవాట్లకు సూచనను కంటి ఎదురుగా ఉంచండి; వృథా అలవాట్లకు దాచండి.',
      tipEn: 'Make helpful cues obvious in sight; tuck distracting cues out of reach.',
    },
    {
      key: 'craving',
      titleTe: '2. కోరిక (Craving)',
      titleEn: '2. Craving',
      val: craving,
      setter: setCraving,
      tipTe: 'మీరు కోరుకుంటున్న అసలు భావం (విశ్రాంతి, తాజాదనం, అనుసంధానం) గమనించండి.',
      tipEn: 'Look underneath the urge to spot the real relief or state you desire.',
    },
    {
      key: 'response',
      titleTe: '3. ప్రతిస్పందన (Response)',
      titleEn: '3. Response',
      val: response,
      setter: setResponse,
      tipTe: 'మంచి పనిని 2–5 నిమిషాలకు సులభంగా ఉంచి, చెడు పనికి 20 సెకన్ల ఘర్షణ పెట్టండి.',
      tipEn: 'Shrink good responses to an easy 2–5 min entry; add 20s friction to leaks.',
    },
    {
      key: 'reward',
      titleTe: '4. ఫలితం (Reward)',
      titleEn: '4. Reward',
      val: reward,
      setter: setReward,
      tipTe: 'పూర్తయిన వెంటనే చిన్న ఆరోగ్యకరమైన సంతృప్తిని ఇస్తే మెదడు రేపు మళ్ళీ గుర్తుపెట్టుకుంటుంది.',
      tipEn: 'Pair long-term habits with an immediate healthy satisfaction spark.',
    },
  ];

  const active = stages[activeStage];

  return (
    <section className="d2-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
        <div>
          <h2 className="d2-section-title" style={{ marginBottom: '4px' }}>
            {isTe ? 'అలవాటు చక్ర విజువలైజర్ (Habit Loop)' : 'Habit Loop Visualizer'}
          </h2>
          <p className="d2-section-subtitle">
            {isTe
              ? 'ప్రతి దశపై క్లిక్ చేసి, మీ స్వంత అలవాటు చక్రాన్ని ఇక్కడ సవరించి గమనించండి.'
              : 'Click any stage below and customize the text to map your own habit loop.'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {PRESET_LOOPS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              className={`btn ${presetIdx === idx ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => loadPreset(idx)}
            >
              <RefreshCw size={14} aria-hidden="true" />
              <span>{isTe ? p.te.name : p.en.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="dh-diagram-grid">
        {stages.map((st, idx) => (
          <button
            key={st.key}
            type="button"
            className={`dh-diagram-node ${activeStage === idx ? 'is-active' : ''}`}
            onClick={() => setActiveStage(idx)}
          >
            <strong style={{ fontSize: '0.96rem' }}>{isTe ? st.titleTe : st.titleEn}</strong>
            <p
              style={{
                margin: 0,
                fontSize: '0.86rem',
                color: activeStage === idx ? '#ffffff' : 'var(--text-secondary)',
              }}
            >
              {st.val}
            </p>
          </button>
        ))}
      </div>

      <div className="mm-diagram-detail" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <label style={{ fontWeight: 700, color: 'var(--text-primary)' }} htmlFor={`hlv-${active.key}`}>
          {isTe ? active.titleTe : active.titleEn} — {isTe ? 'మీ అలవాటుకు తగినట్లు సవరించండి:' : 'Edit for your habit:'}
        </label>
        <input
          id={`hlv-${active.key}`}
          type="text"
          className="d2-input"
          value={active.val}
          onChange={(e) => active.setter(e.target.value)}
        />
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--brand-accent)' }}>
          {isTe ? active.tipTe : active.tipEn}
        </p>
      </div>
    </section>
  );
}
