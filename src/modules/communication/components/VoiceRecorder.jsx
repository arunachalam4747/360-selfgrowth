import { useEffect, useRef, useState } from 'react';
import { Circle, Mic, Square, Trash2 } from 'lucide-react';
import { useCommunicationLanguage } from './i18n';
import { stopCommunicationSpeech } from './Playback';

const stopTracks = stream => stream?.getTracks().forEach(track => track.stop());

export default function VoiceRecorder({ disabled = false, onBusyChange }) {
  const { tr } = useCommunicationLanguage();
  const mounted = useRef(false);
  const recorder = useRef(null);
  const stream = useRef(null);
  const started = useRef(0);
  const audioUrl = useRef('');
  const [state, setState] = useState('idle');
  const [elapsed, setElapsed] = useState(0);
  const [savedDuration, setSavedDuration] = useState(0);
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const supported = Boolean(navigator.mediaDevices?.getUserMedia && 'MediaRecorder' in window);
  const busy = state === 'request' || state === 'recording' || state === 'ending';
  useEffect(() => onBusyChange?.(busy), [busy, onBusyChange]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (recorder.current?.state === 'recording') recorder.current.stop();
      stopTracks(stream.current);
      if (audioUrl.current) URL.revokeObjectURL(audioUrl.current);
    };
  }, []);

  useEffect(() => {
    if (state !== 'recording') return undefined;
    const timer = window.setInterval(() => setElapsed(Math.floor((Date.now() - started.current) / 1000)), 250);
    return () => window.clearInterval(timer);
  }, [state]);

  const remove = () => {
    if (audioUrl.current) URL.revokeObjectURL(audioUrl.current);
    audioUrl.current = '';
    setUrl('');
    setElapsed(0);
    setSavedDuration(0);
  };
  const stop = () => {
    const active = recorder.current;
    if (active?.state === 'recording') {
      setElapsed(Math.floor((Date.now() - started.current) / 1000));
      setState('ending');
      active.stop();
    }
    stopTracks(stream.current);
    stream.current = null;
  };
  const start = async () => {
    if (!supported || busy || disabled) return;
    stopCommunicationSpeech();
    setState('request');
    setError('');
    let input;
    try {
      input = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mounted.current) {
        stopTracks(input);
        return;
      }
      stream.current = input;
      const active = new MediaRecorder(input);
      recorder.current = active;
      const parts = [];
      let failed = false;
      active.addEventListener('dataavailable', event => {
        if (event.data.size) parts.push(event.data);
      });
      active.addEventListener('error', () => {
        failed = true;
        stopTracks(input);
        if (mounted.current) {
          setError('interrupted');
          setState('idle');
        }
      });
      active.addEventListener('stop', () => {
        stopTracks(input);
        if (stream.current === input) stream.current = null;
        if (!mounted.current || recorder.current !== active) return;
        if (!failed && parts.length) {
          if (audioUrl.current) URL.revokeObjectURL(audioUrl.current);
          audioUrl.current = URL.createObjectURL(new Blob(parts, { type: active.mimeType || parts[0].type }));
          setUrl(audioUrl.current);
          setSavedDuration(Math.floor((Date.now() - started.current) / 1000));
        } else if (!failed) {
          setError('empty');
        }
        setState('idle');
      });
      input.getAudioTracks().forEach(track => track.addEventListener('ended', () => {
        if (mounted.current && recorder.current === active && active.state === 'recording') {
          setError('interrupted');
          stop();
        }
      }));
      started.current = Date.now();
      setElapsed(0);
      active.start();
      setState('recording');
    } catch (reason) {
      stopTracks(input);
      stream.current = null;
      if (!mounted.current) return;
      const code = ['NotAllowedError', 'SecurityError'].includes(reason.name) ? 'denied' :
        ['NotFoundError', 'DevicesNotFoundError'].includes(reason.name) ? 'missing' : 'interrupted';
      setError(code);
      setState('idle');
    }
  };

  const message = {
    denied: tr('Microphone permission was declined. Text practice is available below.', 'మైక్రోఫోన్ అనుమతి లభించలేదు. కింద రాత సాధన అందుబాటులో ఉంది.'),
    missing: tr('A microphone could not be found. You can type your practice instead.', 'మైక్రోఫోన్ కనిపించలేదు. సాధనను టైప్ చేయవచ్చు.'),
    interrupted: tr('The recording was interrupted. Check your microphone and try again.', 'రికార్డింగ్ మధ్యలో ఆగింది. మైక్రోఫోన్ చూసి మళ్లీ ప్రయత్నించండి.'),
    empty: tr('This attempt produced no audio. You can try again.', 'ఈ ప్రయత్నంలో ఆడియో రాలేదు. మళ్లీ ప్రయత్నించవచ్చు.'),
  };

  return (
    <div className="cm-mini cm-stack">
      <h3>{tr('Voice recorder', 'వాయిస్ రికార్డర్')}</h3>
      <p className="cm-muted">{tr('Your recording stays in this open page. You can play or delete it here.', 'మీ రికార్డింగ్ ఈ పేజీ తెరిచి ఉన్నంతవరకే ఉంటుంది. ఇక్కడే వినవచ్చు లేదా తొలగించవచ్చు.')}</p>
      {!supported && <p role="status">{tr('This browser or connection does not support recording. Use text practice below.', 'ఈ బ్రౌజర్ లేదా కనెక్షన్‌లో రికార్డింగ్ సౌకర్యం లేదు. కింద రాత సాధన వాడండి.')}</p>}
      {error && <p role="status">{message[error]}</p>}
      {state === 'request' && <p role="status">{tr('Waiting for microphone permission…', 'మైక్రోఫోన్ అనుమతి కోసం వేచి ఉన్నాం…')}</p>}
      {state === 'recording' && <p className="cm-recording" role="status"><Circle size={13} fill="currentColor" aria-hidden="true" /> {tr('Recording', 'రికార్డ్ అవుతోంది')} · {elapsed} {tr('s', 'సె.')}</p>}
      {state === 'ending' && <p role="status">{tr('Preparing playback…', 'వినడానికి సిద్ధం చేస్తున్నాం…')}</p>}
      <div className="cm-actions">
        {state === 'recording' ? <button className="btn btn-primary" type="button" onClick={stop}><Square size={16} aria-hidden="true" /> {tr('Stop recording', 'రికార్డింగ్ ఆపండి')}</button> :
          <button className="btn btn-secondary" type="button" disabled={!supported || busy || disabled} onClick={start}><Mic size={16} aria-hidden="true" /> {url ? tr('Record again', 'మళ్లీ రికార్డ్ చేయండి') : tr('Start recording', 'రికార్డింగ్ మొదలుపెట్టండి')}</button>}
        {url && <button className="btn btn-secondary" type="button" disabled={busy} onClick={remove}><Trash2 size={16} aria-hidden="true" /> {tr('Delete recording', 'రికార్డింగ్ తొలగించండి')}</button>}
      </div>
      {url && !busy && <div><p>{tr('Recording duration', 'రికార్డింగ్ సమయం')} {savedDuration} {tr('s', 'సె.')}</p><audio controls src={url} aria-label={tr('Play your recording', 'మీ రికార్డింగ్ వినండి')} /></div>}
    </div>
  );
}
