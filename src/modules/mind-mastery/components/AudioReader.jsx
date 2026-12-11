import { useEffect, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export default function AudioReader({ textToRead, speechLanguage, localizeVoiceLabels = false }) {
  const { language } = useLanguage();
  const spoken = speechLanguage ?? language;
  const [voices, setVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [rate, setRate] = useState(1);
  const [status, setStatus] = useState('idle'); // idle | playing | paused

  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    if (!supported) return undefined;

    const loadVoices = () => {
      const all = window.speechSynthesis.getVoices() || [];
      setVoices(all);
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.cancel();
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, [supported]);

  useEffect(() => {
    if (supported) {
      window.speechSynthesis.cancel();
      setStatus('idle');
    }
  }, [spoken, textToRead, supported]);

  const matchingVoices = voices.filter((v) =>
    spoken === 'te'
      ? v.lang.toLowerCase().startsWith('te')
      : v.lang.toLowerCase().startsWith('en')
  );

  useEffect(() => {
    if (matchingVoices.length > 0) {
      if (!matchingVoices.some((v) => v.voiceURI === selectedVoiceURI)) {
        setSelectedVoiceURI(matchingVoices[0].voiceURI);
      }
    } else {
      setSelectedVoiceURI('');
    }
  }, [spoken, voices]); // eslint-disable-line react-hooks/exhaustive-deps

  const noTeluguVoice = spoken === 'te' && matchingVoices.length === 0;
  const noEnglishVoice = spoken === 'en' && matchingVoices.length === 0;

  const handlePlay = () => {
    if (!supported || noTeluguVoice || noEnglishVoice) return;
    if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textToRead);
    const chosenVoice = matchingVoices.find(
      (v) => v.voiceURI === selectedVoiceURI
    );
    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang;
    } else {
      utterance.lang = spoken === 'te' ? 'te-IN' : 'en-IN';
    }
    utterance.rate = rate;
    utterance.onend = () => setStatus('idle');
    utterance.onerror = () => setStatus('idle');
    window.speechSynthesis.speak(utterance);
    setStatus('playing');
  };

  const handlePause = () => {
    if (!supported) return;
    window.speechSynthesis.pause();
    setStatus('paused');
  };

  const handleStop = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setStatus('idle');
  };

  return (
    <div className="mm-audio-bar" aria-label={language === 'te' ? 'వినే సౌకర్యం' : 'Audio Reader'}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-primary)' }}>
        <Volume2 size={18} style={{ color: 'var(--accent-indigo)' }} aria-hidden="true" />
        <span>{language === 'te' ? (localizeVoiceLabels ? 'చదివి వినిపించండి' : 'వినండి (Read Aloud)') : 'Read Aloud'}</span>
      </div>

      {!supported ? (
        <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
          {language === 'te'
            ? 'ఈ బ్రౌజర్‌లో వాయిస్ రీడింగ్ అందుబాటులో లేదు.'
            : 'Speech synthesis is not supported in this browser.'}
        </span>
      ) : noTeluguVoice ? (
        <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          {language === 'te'
            ? 'ఈ డివైజ్ లేదా బ్రౌజర్‌లో తెలుగు వాయిస్ అందుబాటులో లేదు. ఇంగ్లీష్ వాయిస్‌తో తెలుగు చదవకుండా నిలిపివేయబడింది.'
            : 'Telugu voice is not available on this browser or device.'}
        </span>
      ) : noEnglishVoice ? (
        <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          {language === 'te' ? 'ఈ పరికరంలో ఇంగ్లీష్ ఆడియో వాయిస్ అందుబాటులో లేదు.' : 'An English speech voice is unavailable on this device.'}
        </span>
      ) : (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            {status !== 'playing' ? (
              <button type="button" className="btn btn-primary" onClick={handlePlay}>
                <Play size={15} aria-hidden="true" />
                <span>
                  {status === 'paused'
                    ? language === 'te'
                      ? 'కొనసాగించండి'
                      : 'Resume'
                    : language === 'te'
                      ? 'వినండి'
                      : 'Play'}
                </span>
              </button>
            ) : (
              <button type="button" className="btn btn-secondary" onClick={handlePause}>
                <Pause size={15} aria-hidden="true" />
                <span>{language === 'te' ? 'ఆపండి' : 'Pause'}</span>
              </button>
            )}

            {status !== 'idle' && (
              <button type="button" className="btn btn-secondary" onClick={handleStop}>
                <Square size={14} aria-hidden="true" />
                <span>{language === 'te' ? 'పూర్తిగా ఆపండి' : 'Stop'}</span>
              </button>
            )}

            <select
              className="d2-select"
              style={{ height: '38px' }}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              aria-label={language === 'te' ? 'చదివే వేగం' : 'Reading speed'}
            >
              <option value={0.85}>{localizeVoiceLabels ? '0.85×' : '0.85x'}</option>
              <option value={1}>{localizeVoiceLabels ? '1.0×' : '1.0x'}</option>
              <option value={1.15}>{localizeVoiceLabels ? '1.15×' : '1.15x'}</option>
            </select>

            {matchingVoices.length > 1 && (
              <select
                className="d2-select"
                style={{ height: '38px', maxWidth: '180px' }}
                value={selectedVoiceURI}
                onChange={(e) => setSelectedVoiceURI(e.target.value)}
                aria-label={language === 'te' ? 'వాయిస్ ఎంపిక' : 'Voice selection'}
              >
                {matchingVoices.map((v, index) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {localizeVoiceLabels ? `${language === 'te' ? 'స్వరం' : 'Voice'} ${index + 1}` : v.name}
                  </option>
                ))}
              </select>
            )}
          </div>
        </>
      )}
    </div>
  );
}
