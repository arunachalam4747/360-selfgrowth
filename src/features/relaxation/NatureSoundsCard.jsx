import { useEffect, useRef, useState } from 'react';
import { CloudRain, Droplets, Pause, Play, Square, Trees, Volume2, Waves, Wind } from 'lucide-react';
import { NATURE_SOUND_TRACKS } from './relaxationData';

const TRACK_ICONS = {
  CloudRain,
  Waves,
  Trees,
  Droplets,
  Wind,
};

export default function NatureSoundsCard({ copy }) {
  const [activeId, setActiveId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volumes, setVolumes] = useState({
    'gentle-rain': 0.55,
    'ocean-waves': 0.55,
    'forest-birds': 0.55,
    'flowing-water': 0.55,
    'soft-wind': 0.55,
  });
  const [errorMsg, setErrorMsg] = useState('');

  const audioRef = useRef(null);

  const cleanupAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  useEffect(() => {
    return () => {
      cleanupAudio();
      audioRef.current = null;
    };
  }, []);

  const handlePlayPause = async (track) => {
    setErrorMsg('');

    // Clicking Pause on currently playing track
    if (activeId === track.id && isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    // Resume same track if paused
    if (activeId === track.id && !isPlaying && audioRef.current) {
      try {
        audioRef.current.volume = volumes[track.id] ?? 0.55;
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setErrorMsg(copy.errorNote);
        setIsPlaying(false);
      }
      return;
    }

    // Start a different track cleanly
    cleanupAudio();
    const audio = audioRef.current || new Audio();
    audioRef.current = audio;
    audio.src = track.src;
    audio.loop = true;
    audio.volume = volumes[track.id] ?? 0.55;

    try {
      await audio.play();
      setActiveId(track.id);
      setIsPlaying(true);
    } catch {
      setErrorMsg(copy.errorNote);
      setIsPlaying(false);
    }
  };

  const handleStop = () => {
    cleanupAudio();
    setIsPlaying(false);
    setActiveId(null);
  };

  const handleVolumeChange = (trackId, rawVal) => {
    const val = Math.max(0, Math.min(1, Number(rawVal)));
    setVolumes((prev) => ({ ...prev, [trackId]: val }));
    if (audioRef.current && activeId === trackId) {
      audioRef.current.volume = val;
    }
  };

  return (
    <section id="sounds" className="d2-panel rc-section" aria-labelledby="rc-sounds-heading">
      <div className="rc-section-head">
        <div>
          <span className="rc-pill-tag">
            <Volume2 size={15} aria-hidden="true" />
            <span>{copy.autoplayNotice}</span>
          </span>
          <h2 id="rc-sounds-heading" className="d2-section-title">
            {copy.title}
          </h2>
          <p className="d2-section-subtitle">{copy.subtitle}</p>
        </div>
        {activeId && (
          <button type="button" className="rc-btn rc-btn--secondary" onClick={handleStop}>
            <Square size={15} aria-hidden="true" />
            <span>{copy.stopBtn}</span>
          </button>
        )}
      </div>

      {errorMsg && (
        <div className="rc-inline-safety" role="alert">
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="rc-sounds-grid">
        {NATURE_SOUND_TRACKS.map((track) => {
          const Icon = TRACK_ICONS[track.icon] || Wind;
          const meta = copy.tracks[track.id];
          const playingThis = activeId === track.id && isPlaying;
          const volPercent = Math.round((volumes[track.id] ?? 0.55) * 100);

          return (
            <article
              key={track.id}
              className={`rc-sound-card ${playingThis ? 'is-playing' : ''}`}
            >
              <div className="rc-sound-top">
                <span className={`module-icon module-icon--${track.accent}`} aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div className="rc-sound-meta">
                  <h3>{meta.name}</h3>
                  <p>{meta.desc}</p>
                </div>
                <span className={`rc-status-chip ${playingThis ? 'is-teal' : 'is-muted'}`}>
                  {playingThis ? copy.playingLabel : copy.pausedLabel}
                </span>
              </div>

              <div className="rc-sound-controls">
                <button
                  type="button"
                  className={`rc-btn ${playingThis ? 'rc-btn--primary' : 'rc-btn--secondary'}`}
                  onClick={() => handlePlayPause(track)}
                >
                  {playingThis ? (
                    <>
                      <Pause size={16} aria-hidden="true" />
                      <span>{copy.pauseBtn}</span>
                    </>
                  ) : (
                    <>
                      <Play size={16} aria-hidden="true" />
                      <span>{copy.playBtn}</span>
                    </>
                  )}
                </button>

                <label className="rc-volume-wrap">
                  <span>{copy.volumeLabel}: {volPercent}%</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={volumes[track.id] ?? 0.55}
                    aria-label={`${meta.name} ${copy.volumeLabel}`}
                    onChange={(e) => handleVolumeChange(track.id, e.target.value)}
                  />
                </label>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
