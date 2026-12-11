import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { BASE } from '../data/catalog';
import { useCommunicationLanguage } from '../components/i18n';
import { useCommunicationProgress } from '../hooks/CommunicationProgress';
import VoiceRecorder from '../components/VoiceRecorder';

const MODES = [
  { id: 'topic', en: 'Topic Explanation', te: 'విషయ వివరణ' },
  { id: 'thoughts', en: 'Thought Organization', te: 'ఆలోచనల క్రమబద్ధీకరణ' },
  { id: 'intro', en: 'Self-Introduction', te: 'స్వీయ పరిచయం' },
  { id: 'story', en: 'Storytelling', te: 'కథ చెప్పడం' },
  { id: 'interview', en: 'Interview Answers', te: 'ఇంటర్వ్యూ సమాధానాలు' },
  { id: 'presentation', en: 'Presentation Practice', te: 'సభలో వివరణ సాధన' },
];

const PROMPTS = [
  {
    id: 'spk-topic-1',
    mode: 'topic',
    titleEn: 'Explain Clean Water Habits to a Neighbor',
    titleTe: 'పొరుగింటి వారికి శుభ్రమైన నీటి అలవాట్లు వివరించడం',
    promptEn: 'Speak calmly for up to one minute explaining three simple ways a family keeps drinking water clean at home.',
    promptTe: 'ఒక కుటుంబం ఇంట్లో తాగునీటిని శుభ్రంగా ఉంచుకునే మూడు సులభ మార్గాలను ఒక నిమిషం పాటు ప్రశాంతంగా వివరించండి.',
    frameEn: '1. Why it matters -> 2. Three easy steps -> 3. Friendly takeaway sentence',
    frameTe: '1. ఎందుకు ముఖ్యం -> 2. మూడు సులభ దశలు -> 3. ఆప్యాయ ముగింపు మాట',
  },
  {
    id: 'spk-topic-2',
    mode: 'topic',
    titleEn: 'Describe Your Favorite Useful Skill',
    titleTe: 'మీకు ఉపయోగపడిన ఒక మంచి నైపుణ్యాన్ని వివరించడం',
    promptEn: 'Pick one everyday skill (cooking, budgeting, cycling, note-taking) and teach a beginner the very first step.',
    promptTe: 'రోజువారీ జీవితంలో ఉపయోగపడే ఒక నైపుణ్యాన్ని ఎంచుకొని కొత్తవారికి మొదటి అడుగును ప్రశాంతంగా చెప్పండి.',
    frameEn: '1. Name the skill -> 2. Common beginner mistake -> 3. Easy first action',
    frameTe: '1. నైపుణ్యం పేరు -> 2. సాధారణ తప్పు -> 3. సులువైన మొదటి అడుగు',
  },
  {
    id: 'spk-thoughts-1',
    mode: 'thoughts',
    titleEn: 'One Core Point Before Giving Advice',
    titleTe: 'సలహా ఇచ్చే ముందు ఒక్క ముఖ్య ఆలోచనను అమర్చుకోవడం',
    promptEn: 'Imagine a tired friend wants advice on managing phone distractions. Organize your thoughts into Problem -> One Idea -> Question.',
    promptTe: 'ఫోన్ వ్యాపకంపై సలహా అడిగిన అలసిన మిత్రుడికి సమస్య -> ఒక్క ఆలోచన -> చిన్న ప్రశ్న క్రమంలో మాట్లాడండి.',
    frameEn: 'Acknowledge feeling -> Share 1 helpful idea -> Ask what feels doable',
    frameTe: 'భావాన్ని గుర్తించండి -> ఒక్క ఆలోచన చెప్పండి -> ఏది సులువో అడగండి',
  },
  {
    id: 'spk-thoughts-2',
    mode: 'thoughts',
    titleEn: 'Three-Point Unhurried Morning Plan',
    titleTe: 'గజిబిజి లేని మూడు అంశాల ఉదయ ప్రణాళిక',
    promptEn: 'Speak smoothly stating what you want to finish this week in three calm sentences — one sentence per priority.',
    promptTe: 'ఈ వారం మీరు పూర్తి చేయాలనుకుంటున్న మూడు ముఖ్య పనులను నిదానంగా మూడు వాక్యాల్లో చెప్పండి.',
    frameEn: 'First priority -> Second step -> Steady boundary',
    frameTe: 'మొదటి ప్రాధాన్యత -> రెండో అడుగు -> ప్రశాంత సమయ హద్దు',
  },
  {
    id: 'spk-intro-1',
    mode: 'intro',
    titleEn: 'Fresh 45-Second Workshop Introduction',
    titleTe: 'వర్క్‌షాప్ కోసం నలభై ఐదు సెకన్ల స్వీయ పరిచయం',
    promptEn: 'Introduce your name warmly, pause half a breath, share what you enjoy learning right now, and one way you like helping groups.',
    promptTe: 'మీ పేరు చెప్పి ఒక్క క్షణం ఆగి, ప్రస్తుతం నేర్చుకుంటున్న ఆసక్తిని మరియు బృందానికి మీరు సహాయపడే తీరును చెప్పండి.',
    frameEn: 'Warm greeting + Name -> Current focus -> Friendly goal here',
    frameTe: 'ఆప్యాయ పలకరింపు + పేరు -> ప్రస్తుత ఆసక్తి -> ఇక్కడి లక్ష్యం',
  },
  {
    id: 'spk-intro-2',
    mode: 'intro',
    titleEn: 'Neighbor or Community Greeting Intro',
    titleTe: 'కొత్త పరిసరాల్లో సహజ స్వీయ పరిచయం',
    promptEn: 'Practice welcoming yourself to an unfamiliar study group or neighborhood table calmly without rushing.',
    promptTe: 'కొత్త అధ్యయన బృందంలో కంగారు లేకుండా మిమ్మల్ని మీరు ఆత్మీయంగా పరిచయం చేసుకోవడం సాధన చేయండి.',
    frameEn: 'Open smile -> Name & link -> Light curious question to the listener',
    frameTe: 'చిరునవ్వు -> పేరు & సంబంధం -> వినేవారిపై చిన్న ఆసక్తి ప్రశ్న',
  },
  {
    id: 'spk-story-1',
    mode: 'story',
    titleEn: '60-Second Small Mistake & Lesson Story',
    titleTe: 'అరవై సెకన్లలో చిన్న పొరపాటు — నేర్చుకున్న పాఠం కథ',
    promptEn: 'Start inside the turning moment, describe one sensory detail calmly, and close with the practical lesson it taught you.',
    promptTe: 'మలుపు తిరిగిన క్షణంతో మొదలుపెట్టి, ఒక స్పష్ట దృశ్యాన్ని చెప్పి, చివరగా నేర్చుకున్న పాఠంతో ముగించండి.',
    frameEn: 'Setting moment -> Turning point -> Honest takeaway',
    frameTe: 'సన్నివేశం -> కీలక మలుపు -> హృదయపూర్వక పాఠం',
  },
  {
    id: 'spk-story-2',
    mode: 'story',
    titleEn: 'Story About Everyday Kindness Witnessed',
    titleTe: 'మీరు చూసిన ఒక చిన్న దయగల సంఘటన కథ',
    promptEn: 'Tell a true brief memory where one small kind sentence or quiet action helped someone feel calmer.',
    promptTe: 'ఒక చిన్న మృదువైన మాట లేదా సహాయం ఎవరికైనా ఎంతో ఊరట ఇచ్చిన నిజ సంఘటనను చెప్పండి.',
    frameEn: 'Who was stressed -> What small act happened -> Warm outcome',
    frameTe: 'ఎవరు కంగారులో ఉన్నారు -> జరిగిన చిన్న సహాయం -> ఆత్మీయ ఫలితం',
  },
  {
    id: 'spk-interview-1',
    mode: 'interview',
    titleEn: 'Tell Us About Handling a Difficult Task',
    titleTe: 'కష్టమైన పనిని ఎలా పూర్తి చేశారో చెప్పడం',
    promptEn: 'Answer steadily using Situation -> Action you took -> Clear outcome in under one minute without bragging.',
    promptTe: 'గొప్పలు చెప్పకుండా సందర్భం -> మీరు తీసుకున్న చర్య -> స్పష్ట ఫలితం క్రమంలో నిమిషంలోపు చెప్పండి.',
    frameEn: 'Brief challenge -> Two steps you took -> Final team benefit',
    frameTe: 'చిన్న సవాలు -> మీరు చేసిన రెండు అడుగులు -> బృందానికి కలిగిన లాభం',
  },
  {
    id: 'spk-interview-2',
    mode: 'interview',
    titleEn: 'Why Do You Want This Role or Responsibility?',
    titleTe: 'ఈ బాధ్యత ఎందుకు తీసుకోవాలనుకుంటున్నారు?',
    promptEn: 'Connect your genuine strengths honestly to how you hope to serve the team calmly.',
    promptTe: 'మీ నిజమైన బలాలను బృందానికి ఎలా ఉపయోగపడతాయో నిజాయతీగా, స్థిరంగా చెప్పండి.',
    frameEn: 'Genuine appreciation -> Matching skill proof -> Eager readiness',
    frameTe: 'సంస్థపై గౌరవం -> తగిన అనుభవ ఉదాహరణ -> నేర్చుకోవాలనే ఉత్సాహం',
  },
  {
    id: 'spk-pres-1',
    mode: 'presentation',
    titleEn: 'Strong 60-Second Opening Hook + Purpose',
    titleTe: 'అరవై సెకన్ల స్పష్ట సభా ఆరంభం మరియు ఉద్దేశం',
    promptEn: 'Imagine stepping before thirty students or coworkers: deliver an attention-catching opening sentence and state your 3 main sections clearly.',
    promptTe: 'ముప్పై మంది ముందు నిలబడి ఆకర్షణీయమైన మొదటి వాక్యంతో పాటు మీ మూడు ముఖ్యాంశాలను స్పష్టంగా చెప్పండి.',
    frameEn: 'Relatable hook -> Purpose statement -> Simple 3-part map',
    frameTe: 'ఆకట్టుకునే ప్రశ్న/మాట -> లక్ష్య ప్రకటన -> మూడు భాగాల రూపరేఖ',
  },
  {
    id: 'spk-pres-2',
    mode: 'presentation',
    titleEn: 'Calm Closing With One Clear Call to Action',
    titleTe: 'ఒక్క స్పష్టమైన అడుగుతో ప్రశాంత సభా ముగింపు',
    promptEn: 'Summarize your main message in one crisp sentence and invite one concrete step listeners can try today.',
    promptTe: 'మీ ప్రసంగ సారాన్ని ఒక్క వాక్యంలో చెప్పి, ఈరోజే చేయగల ఒక సులభ అడుగును ఆహ్వానించండి.',
    frameEn: 'Core summary -> Why now -> Clear encouraging close',
    frameTe: 'ప్రధాన సారం -> ఎందుకు ఇప్పుడు -> ఉత్సాహపరిచే ముగింపు',
  },
];

export default function SpeakingPracticePage() {
  const { tr } = useCommunicationLanguage();
  const { state, markSpeaking } = useCommunicationProgress();

  const [mode, setMode] = useState(MODES[0].id);
  const modePrompts = useMemo(() => PROMPTS.filter(p => p.mode === mode), [mode]);
  const [promptId, setPromptId] = useState(PROMPTS[0].id);

  const activePrompt = useMemo(
    () => modePrompts.find(p => p.id === promptId) ?? modePrompts[0],
    [modePrompts, promptId]
  );

  const [secondsLeft, setSecondsLeft] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const practiced = state.speakingPracticed ?? [];

  const handleSelectMode = nextMode => {
    setMode(nextMode);
    const first = PROMPTS.find(p => p.mode === nextMode);
    if (first) setPromptId(first.id);
    setRunning(false);
    setSecondsLeft(60);
  };

  const formatTimer = s => {
    const mins = String(Math.floor(s / 60)).padStart(2, '0');
    const secs = String(s % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <div className="cm-tool-page">
      <div className="cm-tool-top">
        <Link className="mm-back-link" to={BASE}>
          <ArrowLeft size={16} />
          {tr('Communication Home', 'సంభాషణ హోమ్')}
        </Link>
        <span className="cm-progress-pill">
          <Mic size={15} />
          {practiced.length} / {PROMPTS.length} {tr('Speaking Rounds Completed', 'మాట్లాడే సాధనలు పూర్తయ్యాయి')}
        </span>
      </div>

      <header className="cm-tool-hero">
        <span className="mm-kicker">
          <Sparkles size={14} />
          {tr('Optional Low-Pressure Speaking Studio', 'ఒత్తిడి లేని స్వర సాధన వేదిక')}
        </span>
        <h1>{tr('Optional Speaking Practice', 'ఐచ్ఛిక మాట్లాడే సాధన')}</h1>
        <p>
          {tr(
            'Practice speaking out loud at your own calm pace across six everyday formats. Use the optional 1-minute timer and private audio recorder — nothing is uploaded anywhere.',
            'ఆరు రకాల రోజువారీ సందర్భాల్లో మీ సహజ వేగంతో బయటకు మాట్లాడి సాధన చేయండి. ఐచ్ఛిక ఒక నిమిషం గడియారం మరియు వ్యక్తిగత ఆడియో రికార్డర్ మీ పరికరంలోనే సురక్షితంగా ఉంటాయి.'
          )}
        </p>
      </header>

      <div className="mm-filter-pills" role="tablist" aria-label={tr('Speaking practice modes', 'మాట్లాడే సాధన రకాలు')}>
        {MODES.map(item => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={mode === item.id}
            className={`mm-filter-pill ${mode === item.id ? 'active' : ''}`}
            onClick={() => handleSelectMode(item.id)}
          >
            {tr(item.en, item.te)}
          </button>
        ))}
      </div>

      {activePrompt && (
        <div className="cm-two-col">
          <section className="cm-panel">
            <div className="cm-chip-row">
              {modePrompts.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`cm-chip-choice ${activePrompt.id === p.id ? 'active' : ''}`}
                  onClick={() => {
                    setPromptId(p.id);
                    setRunning(false);
                    setSecondsLeft(60);
                  }}
                >
                  {tr(`Topic ${idx + 1}`, `అంశం ${idx + 1}`)}
                  {practiced.includes(p.id) ? ' ✓' : ''}
                </button>
              ))}
            </div>

            <h2>{tr(activePrompt.titleEn, activePrompt.titleTe)}</h2>

            <div className="cm-situation-box">
              <h3>{tr('Speaking Prompt', 'సాధన అంశం')}</h3>
              <p>{tr(activePrompt.promptEn, activePrompt.promptTe)}</p>
            </div>

            <div className="cm-principle-note">
              <Sparkles size={18} />
              <div>
                <strong>{tr('Suggested Flow', 'సూచించిన క్రమం')}</strong>
                <p>{tr(activePrompt.frameEn, activePrompt.frameTe)}</p>
              </div>
            </div>

            <div className="cm-btn-row">
              <button
                type="button"
                className="cm-primary-btn"
                onClick={() => markSpeaking(activePrompt.id)}
              >
                <CheckCircle2 size={16} />
                {practiced.includes(activePrompt.id)
                  ? tr('Practiced ✓', 'సాధన పూర్తయింది ✓')
                  : tr('Mark This Round Practiced', 'ఈ సాధన పూర్తయినట్టు గుర్తించండి')}
              </button>
            </div>
          </section>

          <aside className="cm-panel">
            <h2>{tr('1-Minute Pace Timer & Voice Recorder', 'ఒక నిమిషం గడియారం & స్వర రికార్డర్')}</h2>

            <div className="cm-day-card">
              <div className="cm-tool-top">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
                  <Clock size={16} />
                  {tr('Optional 60-Second Timer', 'ఐచ్ఛిక 60 సెకన్ల గడియారం')}
                </span>
                <span className="cm-timer-display" aria-live="polite">{formatTimer(secondsLeft)}</span>
              </div>

              <div className="cm-btn-row">
                <button
                  type="button"
                  className="cm-secondary-btn"
                  onClick={() => {
                    if (secondsLeft === 0) setSecondsLeft(60);
                    setRunning(prev => !prev);
                  }}
                >
                  {running ? <Pause size={15} /> : <Play size={15} />}
                  {running
                    ? tr('Pause Timer', 'ఆపండి')
                    : secondsLeft === 0
                      ? tr('Restart Minute', 'మళ్ళీ మొదలుపెట్టండి')
                      : tr('Start 1 Minute', 'నిమిషం మొదలుపెట్టండి')}
                </button>
                <button
                  type="button"
                  className="cm-secondary-btn"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(60);
                  }}
                >
                  <RotateCcw size={15} />
                  {tr('Reset', 'రీసెట్')}
                </button>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                {tr(
                  'Tip: Speaking calmly with natural breath pauses matters more than filling every second.',
                  'సూచన: నిమిషం మొత్తం నింపడం కంటే సహజ విరామాలతో ప్రశాంతంగా చెప్పడమే ముఖ్యం.'
                )}
              </p>
            </div>

            <VoiceRecorder />
          </aside>
        </div>
      )}
    </div>
  );
}
