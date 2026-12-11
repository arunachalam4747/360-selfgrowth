import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookHeart,
  Check,
  Copy,
  PauseCircle,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { BASE } from '../data/catalog';
import { useCommunicationLanguage } from '../components/i18n';
import { useCommunicationProgress } from '../hooks/CommunicationProgress';

const STARTERS = [
  {
    id: 'feedback',
    labelEn: 'Gentle Feedback',
    labelTe: 'మృదువైన సూచన',
    values: {
      occasion: { en: 'Report errors before deadline', te: 'గడువు ముందు నివేదికలో తప్పులు కనిపించాయి' },
      listener: { en: 'Teammate rushing two tasks', te: 'రెండు పనుల ఒత్తిడిలో ఉన్న సహచరుడు' },
      goal: { en: 'Fix errors together without hurting effort', te: 'కష్టాన్ని గౌరవిస్తూనే తప్పులు సరిచేయడం' },
      keyPoint: { en: 'Pages 3 and 4 have different totals', te: 'మూడు మరియు నాలుగో పేజీ లెక్కల్లో తేడా ఉంది' },
      timing: 'private',
      tone: { en: 'Appreciated your quick draft — let us check totals together', te: 'మీరు త్వరగా చేసిన శ్రమ బాగుంది — కలిసి లెక్కలు సరిచూద్దామా' },
      closing: { en: 'Can we spend five calm minutes at 4 PM fixing both rows?', te: 'సాయంత్రం నాలుగింటికి ఐదు నిమిషాలు కలిసి సరిచేసుకుందామా?' },
    },
  },
  {
    id: 'boundary',
    labelEn: 'Healthy Boundary',
    labelTe: 'ఆరోగ్యకరమైన హద్దు',
    values: {
      occasion: { en: 'Late night extra errand request', te: 'రాత్రి ఆలస్యంగా అదనపు పని కోరిక' },
      listener: { en: 'Friend expecting immediate favor', te: 'వెంటనే సాయం ఆశిస్తున్న మిత్రుడు' },
      goal: { en: 'Protect sleep while staying warm', te: 'స్నేహాన్ని కాపాడుకుంటూ నా విశ్రాంతి సమయాన్ని రక్షించుకోవడం' },
      keyPoint: { en: 'I cannot step out after nine tonight', te: 'ఈ రాత్రి తొమ్మిది తర్వాత నేను బయటకు రావడం కుదరదు' },
      timing: 'calm',
      tone: { en: 'Glad to help you tomorrow morning when fresh', te: 'రేపు ఉదయం నేను సంతోషంగా సాయం చేయగలను' },
      closing: { en: 'Will 8 AM tomorrow still help your plan?', te: 'రేపు ఉదయం ఎనిమిదింటికి చేస్తే నీకు సరిపోతుందా?' },
    },
  },
  {
    id: 'repair',
    labelEn: 'Calm Apology',
    labelTe: 'నిజాయతీ క్షమాపణ',
    values: {
      occasion: { en: 'Spoke sharply during stress', te: 'ఒత్తిడిలో కఠినంగా మాట్లాడాను' },
      listener: { en: 'Family member hurt by tone', te: 'నా స్వరం వల్ల బాధపడ్డ కుటుంబ సభ్యుడు' },
      goal: { en: 'Take honest responsibility without excuses', te: 'సాకులు లేకుండా బాధ్యత తీసుకొని బంధాన్ని బాగుచేయడం' },
      keyPoint: { en: 'My impatient tone earlier was unfair to you', te: 'ఇందాక నేను అంత కఠినంగా మాట్లాడడం నా తప్పే' },
      timing: 'private',
      tone: { en: 'You were only trying to help me calmly', te: 'మీరు నా మంచికే ప్రేమగా సహాయం చేయాలనుకున్నారు' },
      closing: { en: 'I am truly sorry — let us talk calmly now', te: 'మనస్ఫూర్తిగా క్షమించమని అడుగుతున్నాను — ఇప్పుడు ప్రశాంతంగా మాట్లాడుకుందామా' },
    },
  },
];

const TIMING_OPTIONS = [
  { id: 'calm', en: 'Talk now — feeling steady & calm', te: 'ఇప్పుడే మాట్లాడుతాను — మనసు ప్రశాంతంగా ఉంది' },
  { id: 'wait', en: 'Pause 15 minutes until heat cools', te: 'కోపం చల్లారేదాకా పదిహేను నిమిషాలు ఆగుతాను' },
  { id: 'private', en: 'Step aside for private one-on-one chat', te: 'నలుగురిలో కాకుండా ప్రైవేట్‌గా మాట్లాడుతాను' },
  { id: 'note', en: 'Send a short polite written note first', te: 'ముందు చిన్న మర్యాదపూర్వక సందేశం పంపుతాను' },
];

export default function ThinkBeforeSpeakingPage() {
  const { tr } = useCommunicationLanguage();
  const { state, saveThinkDraft, deleteThinkDraft, addJournalEntry } = useCommunicationProgress();

  const [occasion, setOccasion] = useState('');
  const [listener, setListener] = useState('');
  const [goal, setGoal] = useState('');
  const [keyPoint, setKeyPoint] = useState('');
  const [timing, setTiming] = useState('calm');
  const [tone, setTone] = useState('');
  const [closing, setClosing] = useState('');
  const [copied, setCopied] = useState(false);
  const [statusNotice, setStatusNotice] = useState('');

  const timingLabel = useMemo(() => {
    const found = TIMING_OPTIONS.find(opt => opt.id === timing) ?? TIMING_OPTIONS[0];
    return tr(found.en, found.te);
  }, [timing, tr]);

  const assembledMessage = useMemo(() => {
    const parts = [
      tone.trim(),
      keyPoint.trim(),
      closing.trim(),
    ].filter(Boolean);

    if (!parts.length) {
      return tr(
        'Answer any steps on the left to assemble a calm, clear message draft here.',
        'ఎడమవైపు ప్రశ్నలకు సమాధానాలు రాస్తే ఇక్కడ ప్రశాంతమైన, స్పష్టమైన మాటల ముసాయిదా సిద్ధమవుతుంది.'
      );
    }

    return parts.join(' ');
  }, [tone, keyPoint, closing, tr]);

  const applyStarter = starter => {
    const v = starter.values;
    setOccasion(tr(v.occasion.en, v.occasion.te));
    setListener(tr(v.listener.en, v.listener.te));
    setGoal(tr(v.goal.en, v.goal.te));
    setKeyPoint(tr(v.keyPoint.en, v.keyPoint.te));
    setTiming(v.timing);
    setTone(tr(v.tone.en, v.tone.te));
    setClosing(tr(v.closing.en, v.closing.te));
    setStatusNotice('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(assembledMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSaveDraft = () => {
    if (!keyPoint.trim() && !tone.trim() && !closing.trim()) return;
    saveThinkDraft({
      occasion,
      listener,
      goal,
      keyPoint,
      timing,
      tone,
      closing,
      assembledEn: assembledMessage,
      assembledTe: assembledMessage,
    });
    setStatusNotice(tr('Draft saved locally.', 'ముసాయిదా మీ పరికరంలో భద్రపరచబడింది.'));
  };

  const handleSendToJournal = () => {
    if (!keyPoint.trim() && !tone.trim() && !closing.trim()) return;
    addJournalEntry({
      date: new Date().toISOString().slice(0, 10),
      title: occasion.trim() || tr('Thoughtful Pause Reflection', 'ఆలోచనాత్మక విరామ నోట్'),
      mood: tr('Thoughtful', 'ఆలోచనాత్మకంగా'),
      learned: goal.trim() || timingLabel,
      practiced: assembledMessage,
      improvement: tr('Notice how pausing reshaped tone before speaking.', 'మాట్లాడే ముందు ఆగడం స్వరాన్ని ఎలా మార్చిందో గమనించండి.'),
      tag: tr('Pause & Prepare', 'ఆగి ఆలోచించడం'),
    });
    setStatusNotice(tr('Saved to Communication Growth Journal.', 'సంభాషణ వృద్ధి డైరీలో జతచేయబడింది.'));
  };

  const drafts = state.thinkDrafts ?? [];

  return (
    <div className="cm-tool-page">
      <div className="cm-tool-top">
        <Link className="mm-back-link" to={BASE}>
          <ArrowLeft size={16} />
          {tr('Communication Home', 'సంభాషణ హోమ్')}
        </Link>
        <span className="cm-progress-pill">
          <PauseCircle size={15} />
          {drafts.length} {tr('Prepared Drafts Saved', 'ముసాయిదాలు సేవ్ అయ్యాయి')}
        </span>
      </div>

      <header className="cm-tool-hero">
        <span className="mm-kicker">
          <Sparkles size={14} />
          {tr('Pre-Conversation Clarity Builder', 'మాట్లాడే ముందు స్పష్టత సాధనం')}
        </span>
        <h1>{tr('Think Before Speaking Tool', 'మాట్లాడే ముందు ఆలోచించే సాధనం')}</h1>
        <p>
          {tr(
            'Slow down for 60 seconds before a delicate, emotional, or important talk. Walk through 7 quick prompts to shape clear, respectful, blame-free words.',
            'సున్నితమైన లేదా ముఖ్యమైన మాట మాట్లాడే ముందు 60 సెకన్లు ఆగండి. ఈ 7 చిన్న ప్రశ్నల ద్వారా నిందలు లేని, స్పష్టమైన, గౌరవపూర్వక మాటలను సిద్ధం చేసుకోండి.'
          )}
        </p>
      </header>

      <div className="cm-btn-row" aria-label={tr('Sample starters', 'నమూనా ప్రారంభాలు')}>
        <strong style={{ fontSize: '0.88rem' }}>{tr('Quick Starters:', 'నమూనా ఉదాహరణలు:')}</strong>
        {STARTERS.map(s => (
          <button key={s.id} type="button" className="cm-chip-choice" onClick={() => applyStarter(s)}>
            {tr(s.labelEn, s.labelTe)}
          </button>
        ))}
      </div>

      <div className="cm-two-col">
        <section className="cm-panel">
          <h2>{tr('7 Guiding Questions', '7 మార్గదర్శక ప్రశ్నలు')}</h2>

          <div className="cm-field">
            <label htmlFor="tbs-occasion">{tr('1. What is happening right now? (Situation / Context)', '1. ప్రస్తుతం ఏం జరుగుతోంది? (సందర్భం)')}</label>
            <input
              id="tbs-occasion"
              value={occasion}
              onChange={e => setOccasion(e.target.value)}
              placeholder={tr('Example: Partner missed shared deadline', 'ఉదాహరణ: భాగస్వామి సమయానికి ఫైలు పంపలేదు')}
            />
          </div>

          <div className="cm-field">
            <label htmlFor="tbs-listener">{tr('2. Who is listening, and what pressure might they be carrying?', '2. వినేవారు ఎవరు, వారు ఎలాంటి ఒత్తిడిలో ఉండవచ్చు?')}</label>
            <input
              id="tbs-listener"
              value={listener}
              onChange={e => setListener(e.target.value)}
              placeholder={tr('Example: Classmate juggling home chores and exams', 'ఉదాహరణ: ఇంటి పనులతో అలసిన మిత్రుడు')}
            />
          </div>

          <div className="cm-field">
            <label htmlFor="tbs-goal">{tr('3. What single helpful outcome do I truly want?', '3. నేను కోరుకునే అసలు ప్రయోజనం ఏమిటి?')}</label>
            <input
              id="tbs-goal"
              value={goal}
              onChange={e => setGoal(e.target.value)}
              placeholder={tr('Example: Finish file smoothly without hurting friendship', 'ఉదాహరణ: స్నేహం చెడకుండా పని పూర్తి చేయడం')}
            />
          </div>

          <div className="cm-field">
            <label htmlFor="tbs-point">{tr('4. What one clear fact needs to be said calmly?', '4. ప్రశాంతంగా చెప్పాల్సిన ఒక్క స్పష్టమైన విషయం ఏమిటి?')}</label>
            <textarea
              id="tbs-point"
              rows={2}
              value={keyPoint}
              onChange={e => setKeyPoint(e.target.value)}
              placeholder={tr('State plain facts without labels or blame…', 'నిందలు లేకుండా అసలు విషయాన్ని స్పష్టంగా రాయండి…')}
            />
          </div>

          <div className="cm-field">
            <span className="cm-label">{tr('5. Timing & Emotional Check — am I steady right now?', '5. సమయం మరియు భావోద్వేగ తనిఖీ — నేను ఇప్పుడు ప్రశాంతంగా ఉన్నానా?')}</span>
            <div className="cm-chip-row">
              {TIMING_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  className={`cm-chip-choice ${timing === opt.id ? 'active' : ''}`}
                  onClick={() => setTiming(opt.id)}
                >
                  {tr(opt.en, opt.te)}
                </button>
              ))}
            </div>
          </div>

          <div className="cm-field">
            <label htmlFor="tbs-tone">{tr('6. Respectful Opener — how can I honor their dignity first?', '6. గౌరవపూర్వక ఆరంభం — ముందు వారిని ఎలా గౌరవించగలను?')}</label>
            <input
              id="tbs-tone"
              value={tone}
              onChange={e => setTone(e.target.value)}
              placeholder={tr('Example: I appreciate your effort this week —', 'ఉదాహరణ: ఈ వారం మీరు చేసిన శ్రమ నాకు తెలుసు —')}
            />
          </div>

          <div className="cm-field">
            <label htmlFor="tbs-closing">{tr('7. Clean Next Step — what peaceful request closes the talk?', '7. తదుపరి స్పష్ట అడుగు — సహకారాన్ని కోరే ముగింపు మాట')}</label>
            <input
              id="tbs-closing"
              value={closing}
              onChange={e => setClosing(e.target.value)}
              placeholder={tr('Example: Could we spend ten minutes together at four?', 'ఉదాహరణ: సాయంత్రం నాలుగింటికి పది నిమిషాలు కలిసి చూద్దామా?')}
            />
          </div>
        </section>

        <aside className="cm-panel">
          <h2>{tr('Organized Draft Preview', 'సిద్ధమైన మాటల ముసాయిదా')}</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            <strong>{tr('Selected Timing:', 'ఎంచుకున్న సమయం:')}</strong> {timingLabel}
          </p>

          <div className="cm-draft-preview" aria-live="polite">
            {assembledMessage}
          </div>

          <div className="cm-btn-row">
            <button type="button" className="cm-secondary-btn" onClick={handleCopy}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? tr('Copied', 'కాపీ అయింది') : tr('Copy Draft', 'ముసాయిదా కాపీ చేయండి')}
            </button>
            <button type="button" className="cm-secondary-btn" onClick={handleSaveDraft}>
              <Save size={15} />
              {tr('Save Draft', 'భద్రపరచండి')}
            </button>
            <button type="button" className="cm-primary-btn" onClick={handleSendToJournal}>
              <BookHeart size={16} />
              {tr('Save to Journal', 'డైరీకి పంపండి')}
            </button>
          </div>

          {statusNotice && (
            <p role="status" style={{ margin: 0, color: 'var(--accent-teal)', fontWeight: 700, fontSize: '0.9rem' }}>
              {statusNotice}
            </p>
          )}

          {!!drafts.length && (
            <div style={{ display: 'grid', gap: 10, marginTop: 8 }}>
              <h3>{tr('Saved Drafts', 'భద్రపరిచిన ముసాయిదాలు')}</h3>
              {drafts.map(item => (
                <div key={item.id} className="cm-day-card">
                  <div className="cm-tool-top">
                    <strong>{item.occasion || tr('Prepared Thought', 'సిద్ధం చేసిన ఆలోచన')}</strong>
                    <button
                      type="button"
                      className="cm-icon-btn"
                      onClick={() => deleteThinkDraft(item.id)}
                      aria-label={tr('Delete draft', 'ముసాయిదా తొలగించండి')}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {item.assembledEn || item.keyPoint}
                  </p>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
