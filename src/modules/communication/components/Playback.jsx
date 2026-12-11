import { useEffect, useRef, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { useCommunicationLanguage } from './i18n';

let activeSpeech;

export function stopCommunicationSpeech() {
  activeSpeech?.stop();
}

export default function Playback({ text, locale = 'en-IN', rate = 1, label }) {
  const { tr } = useCommunicationLanguage();
  const [status, setStatus] = useState('');
  const owner = useRef(null);
  useEffect(() => () => {
    if (activeSpeech === owner.current) stopCommunicationSpeech();
  }, [text]);

  const play = () => {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setStatus('unavailable');
      return;
    }
    if (activeSpeech && owner.current === activeSpeech) {
      stopCommunicationSpeech();
      return;
    }

    stopCommunicationSpeech();
    const synth = window.speechSynthesis;
    const voices = synth.getVoices();
    const voice = voices.find(item => item.lang.toLowerCase() === locale.toLowerCase()) ||
      voices.find(item => item.lang.toLowerCase().startsWith(locale.slice(0, 2).toLowerCase()));
    if (!voice) {
      setStatus('unavailable');
      return;
    }

    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = rate;
    const instance = {
      stop() {
        if (activeSpeech !== instance) return;
        activeSpeech = null;
        synth.cancel();
        setStatus('');
      },
    };
    const end = next => {
      if (activeSpeech !== instance) return;
      activeSpeech = null;
      setStatus(next);
    };
    utterance.onend = () => end('');
    utterance.onerror = () => end('unavailable');
    owner.current = instance;
    activeSpeech = instance;
    setStatus('playing');
    synth.speak(utterance);
  };

  return (
    <div className="cm-actions">
      <button type="button" className="btn btn-secondary cm-compact" onClick={play}>
        {status === 'playing' ? <Square size={14} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
        {status === 'playing' ? tr('Stop', 'ఆపండి') : label || tr('Listen', 'వినండి')}
      </button>
      {status === 'unavailable' && <span role="status" className="cm-muted">{tr('A matching voice is unavailable on this device. You can read the text aloud.', 'ఈ పరికరంలో సరిపోయే వాయిస్ అందుబాటులో లేదు. మీరు పాఠాన్ని పైకి చదవవచ్చు.')}</span>}
    </div>
  );
}
