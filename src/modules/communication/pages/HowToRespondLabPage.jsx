import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Info,
  MessageSquareHeart,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BASE } from '../data/catalog';
import { RESPOND_CATEGORIES, RESPOND_PROMPTS } from '../data/respondLabData';
import { useCommunicationLanguage } from '../components/i18n';
import { useCommunicationProgress } from '../hooks/CommunicationProgress';

const HARSH_CUES = [
  'always', 'never', 'stupid', 'shut up', 'idiot', 'useless', 'your fault', 'ridiculous',
  'ఎప్పుడూ', 'ఎన్నడూ', 'తెలివిలేని', 'నోరు మూయి', 'పనికిరాని', 'నీ వల్లే', 'బుద్ధిలేని',
];

const CALM_CUES = [
  'i ', 'we ', 'let us', 'please', 'thank', 'understand', 'appreciate', 'could', 'would', 'feel', 'sorry',
  'నాకు', 'నేను', 'మనం', 'దయచేసి', 'ధన్యవాదాలు', 'అర్థం', 'క్షమించండి', 'కలిసి', 'ప్రశాంతంగా', 'ధన్యవాదం',
];

function evaluateDraftRuleBased(text, te) {
  const clean = text.trim();
  if (!clean) return null;
  const lower = clean.toLowerCase();
  const words = clean.split(/\s+/).filter(Boolean).length;

  const hasHarsh = HARSH_CUES.some(cue => lower.includes(cue));
  const hasCalmCue = CALM_CUES.some(cue => lower.includes(cue) || clean.includes(cue));
  const hasQuestionOrNext = clean.includes('?') || /\b(can|could|shall|let|tomorrow|minutes|fix)\b/i.test(clean)
    || /(గలమా|చేద్దామా|సరిచే|మాట్లాడుకుందాం|సమయం|రేపు)/.test(clean);
  const wellSized = words >= 6 && words <= 65;

  return [
    {
      ok: !hasHarsh,
      label: !hasHarsh
        ? (te ? 'నిందలు లేదా కఠిన లేబుళ్ళు కనిపించలేదు — మంచి గౌరవ స్వరం.' : 'No harsh blame words spotted — respectful tone preserved.')
        : (te ? 'కొన్ని కఠిన లేదా నింద పదాలు ఉన్నాయి — వాటి బదులు ప్రశాంత "నాకు/మనం" పదాలు ప్రయత్నించండి.' : 'A few absolute or sharp words appeared — try replacing them with calm "I" or "we" phrasing.'),
    },
    {
      ok: hasCalmCue,
      label: hasCalmCue
        ? (te ? 'సహకారం లేదా గౌరవాన్ని చూపే మృదువైన పదాలు ఉన్నాయి.' : 'Includes welcoming, calm, or cooperative phrasing.')
        : (te ? 'మరింత మృదుత్వం కోసం "దయచేసి", "ధన్యవాదాలు", "నాకు అనిపించింది" లాంటి మాటలు కలపవచ్చు.' : 'Consider opening with a calm anchor such as gratitude, acknowledgment, or "I feel".'),
    },
    {
      ok: wellSized,
      label: wellSized
        ? (te ? 'నిడివి సమతుల్యంగా, స్పష్టంగా ఉంది.' : 'Balanced, clear length for a real conversation.')
        : words < 6
          ? (te ? 'సందేశం మరీ క్లుప్తంగా ఉంది — ఒక మర్యాద కారణం లేదా తదుపరి అడుగు జత చేయండి.' : 'Very short draft — adding one warm sentence or reason prevents cold tone.')
          : (te ? 'సందేశం కాస్త పొడవుగా ఉంది — ఒక్క ముఖ్య విషయంపై కేంద్రీకరిస్తే మరింత స్పష్టమవుతుంది.' : 'Quite long — trimming to one main point helps busy listeners stay engaged.'),
    },
    {
      ok: hasQuestionOrNext,
      label: hasQuestionOrNext
        ? (te ? 'ముందుకు సాగే స్పష్టమైన అడుగు లేదా ప్రశ్న ఉంది.' : 'Offers a constructive question or clear next step.')
        : (te ? 'చివరలో చిన్న సహకార ప్రశ్న ("మనం ఇలా చేద్దామా?") జత చేయడం ఉపయోగపడుతుంది.' : 'Adding a brief next step or open question helps move the talk forward.'),
    },
  ];
}

export default function HowToRespondLabPage() {
  const { tr, te, local } = useCommunicationLanguage();
  const { state, markRespond } = useCommunicationProgress();

  const [categoryId, setCategoryId] = useState(RESPOND_CATEGORIES[0].id);
  const categoryPrompts = useMemo(
    () => RESPOND_PROMPTS.filter(item => item.categoryId === categoryId),
    [categoryId]
  );

  const [selectedPromptId, setSelectedPromptId] = useState(RESPOND_PROMPTS[0].id);
  const activePrompt = useMemo(
    () => categoryPrompts.find(item => item.id === selectedPromptId) ?? categoryPrompts[0],
    [categoryPrompts, selectedPromptId]
  );

  const [selectedSampleId, setSelectedSampleId] = useState('');
  const [customReply, setCustomReply] = useState('');
  const [checks, setChecks] = useState(null);

  const doneIds = state.respondDone ?? [];
  const activeCategory = RESPOND_CATEGORIES.find(c => c.id === categoryId) ?? RESPOND_CATEGORIES[0];

  const handleSelectCategory = id => {
    setCategoryId(id);
    const first = RESPOND_PROMPTS.find(p => p.categoryId === id);
    if (first) setSelectedPromptId(first.id);
    setSelectedSampleId('');
    setChecks(null);
  };

  const handleSelectPrompt = id => {
    setSelectedPromptId(id);
    setSelectedSampleId('');
    setChecks(null);
  };

  const handleUseSample = sample => {
    setSelectedSampleId(sample.id);
    setCustomReply(local(sample.text));
    setChecks(null);
  };

  const handleCheckReply = () => {
    const res = evaluateDraftRuleBased(customReply, te);
    if (!res) return;
    setChecks(res);
    if (activePrompt) {
      markRespond(activePrompt.id);
    }
  };

  return (
    <div className="cm-tool-page">
      <div className="cm-tool-top">
        <Link className="mm-back-link" to={BASE}>
          <ArrowLeft size={16} />
          {tr('Communication Home', 'సంభాషణ హోమ్')}
        </Link>
        <span className="cm-progress-pill">
          <MessageSquareHeart size={15} />
          {doneIds.length} / {RESPOND_PROMPTS.length} {tr('Situations Practiced', 'సందర్భాలు సాధన చేశారు')}
        </span>
      </div>

      <header className="cm-tool-hero">
        <span className="mm-kicker">
          <Sparkles size={14} />
          {tr('Practical Everyday Reply Studio', 'రోజువారీ సమాధాన సాధన వేదిక')}
        </span>
        <h1>{tr('How to Respond Practice Lab', 'ఎలా సమాధానం ఇవ్వాలి — సాధన ప్రయోగశాల')}</h1>
        <p>
          {tr(
            'Explore all 10 high-stakes conversation categories. Compare sample replies, write your own response in your own words, and run a local rule-based self-reflection checklist.',
            '10 ముఖ్య సంభాషణ విభాగాలలో ఎలా స్పందించాలో సాధన చేయండి. నమూనా సమాధానాలను పరిశీలించి, మీ స్వంత మాటల్లో జవాబు రాసి నియమాధారిత స్వీయ-పరిశీలన చేసుకోండి.'
          )}
        </p>
      </header>

      <div className="mm-filter-pills" role="tablist" aria-label={tr('Situation categories', 'సందర్భ విభాగాలు')}>
        {RESPOND_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={categoryId === cat.id}
            className={`mm-filter-pill ${categoryId === cat.id ? 'active' : ''}`}
            onClick={() => handleSelectCategory(cat.id)}
          >
            {tr(cat.en, cat.te)}
          </button>
        ))}
      </div>

      {activePrompt && (
        <div className="cm-two-col">
          <section className="cm-panel">
            <div className="cm-tool-top">
              <span className="cm-level-chip">{tr(activeCategory.en, activeCategory.te)}</span>
              <div className="cm-chip-row">
                {categoryPrompts.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`cm-chip-choice ${activePrompt.id === p.id ? 'active' : ''}`}
                    onClick={() => handleSelectPrompt(p.id)}
                  >
                    {tr(`Prompt ${idx + 1}`, `సందర్భం ${idx + 1}`)}
                    {doneIds.includes(p.id) ? ' ✓' : ''}
                  </button>
                ))}
              </div>
            </div>

            <h2>{local(activePrompt.title)}</h2>
            <div className="cm-situation-box">
              <h3>{tr('What was said to you:', 'ఎదుటివారు అన్న మాట:')}</h3>
              <p>{local(activePrompt.incoming)}</p>
            </div>

            <div className="cm-principle-note">
              <Info size={18} />
              <div>
                <strong>{tr('Key Principle', 'ప్రధాన సూత్రం')}</strong>
                <p>{local(activePrompt.guidance)}</p>
              </div>
            </div>

            <h3>{tr('Sample Replies to Compare (Click to load & adapt):', 'పోల్చి చూడడానికి నమూనా సమాధానాలు:')}</h3>
            <div className="cm-options-grid">
              {activePrompt.samples.map(sample => (
                <button
                  key={sample.id}
                  type="button"
                  className={`cm-option-card ${selectedSampleId === sample.id ? 'selected' : ''}`}
                  onClick={() => handleUseSample(sample)}
                >
                  <span className="cm-option-key">
                    <CheckCircle2 size={15} />
                  </span>
                  <div style={{ display: 'grid', gap: 4 }}>
                    <strong>{local(sample.style)}</strong>
                    <span>{local(sample.text)}</span>
                    <small style={{ color: 'var(--text-muted)' }}>{local(sample.why)}</small>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <aside className="cm-panel">
            <h2>{tr('Write & Reflect on Your Reply', 'మీ సమాధానాన్ని రాసి పరిశీలించుకోండి')}</h2>
            <div className="cm-field">
              <label htmlFor="resp-custom">{tr('Type or adapt a reply in your own words:', 'మీ స్వంత మాటల్లో జవాబు రాయండి:')}</label>
              <textarea
                id="resp-custom"
                rows={4}
                value={customReply}
                onChange={e => setCustomReply(e.target.value)}
                placeholder={tr('Write a calm, clear, respectful response here…', 'ప్రశాంతమైన, స్పష్టమైన, గౌరవపూర్వక జవాబు ఇక్కడ రాయండి…')}
              />
            </div>

            <div className="cm-btn-row">
              <button type="button" className="cm-primary-btn" onClick={handleCheckReply}>
                <ClipboardCheck size={16} />
                {tr('Check With Self-Reflection Checklist', 'స్వీయ-పరిశీలన పట్టికతో చూసుకోండి')}
              </button>
              <button
                type="button"
                className="cm-secondary-btn"
                onClick={() => markRespond(activePrompt.id)}
              >
                {doneIds.includes(activePrompt.id)
                  ? tr('Practiced ✓', 'సాధన పూర్తయింది ✓')
                  : tr('Mark Practiced', 'సాధనగా గుర్తించండి')}
              </button>
            </div>

            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {tr(
                'Honest note: This offline checklist scans basic calm cues, blame words, length, and next-step prompts locally in your browser — it is rule-based reflection guidance rather than AI judgment.',
                'నిజాయతీ గమనిక: ఈ ఆఫ్‌లైన్ పట్టిక మీ బ్రౌజర్‌లోనే ప్రశాంత పదాలు, నిందల పదాలు, నిడివి, తదుపరి అడుగు ఆధారంగా సాధారణ సూచనలు ఇస్తుంది.'
              )}
            </p>

            {checks && (
              <ul className="cm-check-list" aria-live="polite">
                {checks.map((row, idx) => (
                  <li key={idx}>
                    <ShieldCheck
                      size={18}
                      style={{ color: row.ok ? 'var(--accent-teal)' : 'var(--accent-purple)', flexShrink: 0 }}
                    />
                    <span>{row.label}</span>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
