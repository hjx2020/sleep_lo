import { useState, useEffect, useRef } from 'react';
import { NoiseControl } from './components/NoiseControl';
import { TimerControl } from './components/TimerControl';
import { useAudioEngine } from './hooks/useAudioEngine';
import { useTimer } from './hooks/useTimer';
import { useLanguage, languageNames, type Language } from './i18n';
import './App.css';

const THEMES = [
  { name: 'auto', bg: '' }, // Auto-morphing theme
  { name: 'night', bg: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)' },
  { name: 'ocean', bg: 'linear-gradient(135deg, #0a1628 0%, #1a3a5c 50%, #0d2137 100%)' },
  { name: 'forest', bg: 'linear-gradient(135deg, #0d1f0d 0%, #1a3d1a 50%, #0f2b0f 100%)' },
  { name: 'sunset', bg: 'linear-gradient(135deg, #1a0a1a 0%, #3d1a3d 50%, #2b0f2b 100%)' },
];

// Generate morphing gradient based on hue
const getMorphingGradient = (hue: number) => {
  return `linear-gradient(135deg, 
    hsl(${hue}, 30%, 8%) 0%, 
    hsl(${(hue + 30) % 360}, 40%, 18%) 50%, 
    hsl(${(hue + 60) % 360}, 30%, 10%) 100%)`;
};

function App() {
  const { isPlaying, togglePlay, volumes, updateVolume, stopWithFade } = useAudioEngine();
  const { language, setLanguage, t } = useLanguage();
  const [currentTheme, setCurrentTheme] = useState(1); // Default to 'night'
  const [autoHue, setAutoHue] = useState(0);
  const autoHueRef = useRef(autoHue);

  // Section mute states
  const [baseMuted, setBaseMuted] = useState(false);
  const [envMuted, setEnvMuted] = useState(false);

  // Store pre-mute volumes
  const preMuteVolumes = useRef<{ base: Record<string, number>, env: Record<string, number> }>({
    base: { pink: 0, white: 0, brown: 0 },
    env: { rain: 0, wind: 0, fire: 0, cafe: 0, bird: 0 }
  });

  // Saved profile state
  const [hasSavedProfile, setHasSavedProfile] = useState(false);

  // Check for saved profile on mount
  useEffect(() => {
    const saved = localStorage.getItem('sleeplo_profile');
    setHasSavedProfile(!!saved);

    // Reset scroll position on mount to ensure header is visible below Dynamic Island
    window.scrollTo(0, 0);
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }, []);

  // Save current profile
  const saveProfile = () => {
    const profile = {
      volumes: { ...volumes },
      theme: currentTheme,
      savedAt: new Date().toISOString()
    };
    localStorage.setItem('sleeplo_profile', JSON.stringify(profile));
    setHasSavedProfile(true);
  };

  // Load saved profile
  const loadProfile = () => {
    const saved = localStorage.getItem('sleeplo_profile');
    if (!saved) return;

    try {
      const profile = JSON.parse(saved);
      // Restore volumes
      Object.entries(profile.volumes).forEach(([key, val]) => {
        updateVolume(key as any, val as number);
      });
      // Restore theme
      if (profile.theme !== undefined) {
        setCurrentTheme(profile.theme);
      }
      // Clear mute states
      setBaseMuted(false);
      setEnvMuted(false);
    } catch (e) {
      console.error('Failed to load profile', e);
    }
  };

  const { timeLeft, isActive, startTimer, stopTimer, adjustTimeBy, formatTime, duration } = useTimer(() => {
    if (isPlaying) stopWithFade(5); // Fade out over 5 seconds
  });

  // Auto-morphing color effect
  useEffect(() => {
    if (currentTheme !== 0) return; // Only run for auto theme

    const interval = setInterval(() => {
      autoHueRef.current = (autoHueRef.current + 0.5) % 360;
      setAutoHue(autoHueRef.current);
    }, 50);

    return () => clearInterval(interval);
  }, [currentTheme]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopTimer();
    } else {
      if (duration !== null) {
        startTimer(duration);
      } else {
        stopTimer();
      }
    }
    togglePlay();
  };

  const adjustTime = (minutes: number) => {
    if (timeLeft !== null && isActive) {
      adjustTimeBy(minutes * 60);
    }
  };

  // Toggle base noise section
  const toggleBaseMute = () => {
    if (!baseMuted) {
      // Muting - save current volumes and set to 0
      preMuteVolumes.current.base = { pink: volumes.pink, white: volumes.white, brown: volumes.brown };
      updateVolume('pink', 0);
      updateVolume('white', 0);
      updateVolume('brown', 0);
    } else {
      // Unmuting - restore previous volumes
      updateVolume('pink', preMuteVolumes.current.base.pink);
      updateVolume('white', preMuteVolumes.current.base.white);
      updateVolume('brown', preMuteVolumes.current.base.brown);
    }
    setBaseMuted(!baseMuted);
  };

  // Toggle environment section
  const toggleEnvMute = () => {
    if (!envMuted) {
      preMuteVolumes.current.env = {
        rain: volumes.rain, wind: volumes.wind, fire: volumes.fire,
        cafe: volumes.cafe, bird: volumes.bird
      };
      updateVolume('rain', 0);
      updateVolume('wind', 0);
      updateVolume('fire', 0);
      updateVolume('cafe', 0);
      updateVolume('bird', 0);
    } else {
      updateVolume('rain', preMuteVolumes.current.env.rain);
      updateVolume('wind', preMuteVolumes.current.env.wind);
      updateVolume('fire', preMuteVolumes.current.env.fire);
      updateVolume('cafe', preMuteVolumes.current.env.cafe);
      updateVolume('bird', preMuteVolumes.current.env.bird);
    }
    setEnvMuted(!envMuted);
  };

  // Get current background based on theme
  const getBackground = () => {
    if (currentTheme === 0) {
      return getMorphingGradient(autoHue);
    }
    return THEMES[currentTheme].bg;
  };

  return (
    <div className="app-container" style={{ background: getBackground() }}>
      <header className="app-header">
        <h1>🌙 {t('appTitle')}</h1>
        <p>{t('tagline')}</p>
        <div className="header-controls">
          <select
            className="language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
          >
            {(Object.keys(languageNames) as Language[]).map((lang) => (
              <option key={lang} value={lang}>
                {languageNames[lang]}
              </option>
            ))}
          </select>
          <div className="theme-selector">
            {THEMES.map((theme, idx) => (
              <button
                key={theme.name}
                className={`theme-btn ${idx === currentTheme ? 'active' : ''} ${theme.name === 'auto' ? 'auto-theme' : ''}`}
                style={theme.name === 'auto' ? {} : { background: theme.bg }}
                onClick={() => setCurrentTheme(idx)}
                title={theme.name === 'auto' ? 'Auto (morphing colors)' : theme.name}
              >
                {theme.name === 'auto' && '🌈'}
              </button>
            ))}
          </div>
          <div className="profile-controls">
            <button
              className="profile-btn"
              onClick={saveProfile}
              title={t('saveMix')}
            >
              ⭐ {t('saveMix')}
            </button>
            <button
              className="profile-btn"
              onClick={loadProfile}
              disabled={!hasSavedProfile}
              title={hasSavedProfile ? t('recallProfile') : t('noSavedProfile')}
            >
              ↩️ {t('recallProfile')}
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* Base Noise - Left Column */}
        <section className="control-section">
          <div className="section-header">
            <h2>🎵 {t('baseNoise')}</h2>
            <button
              className={`mute-toggle ${baseMuted ? 'muted' : ''}`}
              onClick={toggleBaseMute}
              title={baseMuted ? 'Unmute all base noises' : 'Mute all base noises'}
            >
              {baseMuted ? '🔇' : '🔊'}
            </button>
          </div>
          <div className="noise-grid">
            <NoiseControl
              label={t('pinkNoise')}
              icon="🌸"
              volume={volumes.pink}
              onChange={(v) => updateVolume('pink', v)}
              color="#ff99cc"
            />
            <NoiseControl
              label={t('whiteNoise')}
              icon="⚪"
              volume={volumes.white}
              onChange={(v) => updateVolume('white', v)}
              color="#a5b4fc"
            />
            <NoiseControl
              label={t('brownNoise')}
              icon="🟤"
              volume={volumes.brown}
              onChange={(v) => updateVolume('brown', v)}
              color="#dca54c"
            />
          </div>
        </section>

        {/* Environment - Right Column */}
        <section className="control-section">
          <div className="section-header">
            <h2>🌿 {t('environment')}</h2>
            <button
              className={`mute-toggle ${envMuted ? 'muted' : ''}`}
              onClick={toggleEnvMute}
              title={envMuted ? 'Unmute all environment sounds' : 'Mute all environment sounds'}
            >
              {envMuted ? '🔇' : '🔊'}
            </button>
          </div>
          <div className="noise-grid">
            <NoiseControl
              label={t('rain')}
              icon="🌧️"
              volume={volumes.rain}
              onChange={(v) => updateVolume('rain', v)}
              color="#60a5fa"
            />
            <NoiseControl
              label={t('wind')}
              icon="💨"
              volume={volumes.wind}
              onChange={(v) => updateVolume('wind', v)}
              color="#94a3b8"
            />
            <NoiseControl
              label={t('fire')}
              icon="🔥"
              volume={volumes.fire}
              onChange={(v) => updateVolume('fire', v)}
              color="#f87171"
            />
            <NoiseControl
              label={t('cafe')}
              icon="☕"
              volume={volumes.cafe}
              onChange={(v) => updateVolume('cafe', v)}
              color="#fbbf24"
            />
            <NoiseControl
              label={t('bird')}
              icon="🐦"
              volume={volumes.bird}
              onChange={(v) => updateVolume('bird', v)}
              color="#22c55e"
            />
          </div>
        </section>

        {/* Timer - Bottom Full Width */}
        <section className="control-section">
          <h2>⏱️ {t('timer')}</h2>
          <TimerControl
            onSetDuration={(min) => startTimer(min)}
            selectedDuration={duration}
            timeLeft={timeLeft}
            isActive={isActive}
            formatTime={formatTime}
          />
        </section>
      </main>

      <footer className="player-controls">
        <button
          className="time-adjust-btn"
          onClick={() => adjustTime(-5)}
          disabled={!isActive}
          title={t('subtractMinutes')}
        >
          -5m
        </button>
        <button
          className={`play-button ${isPlaying ? 'playing' : ''}`}
          onClick={handleTogglePlay}
        >
          {isPlaying ? (isActive ? `${t('stop')} (${formatTime(timeLeft || 0)})` : t('stop')) : t('startSleeping')}
        </button>
        <button
          className="time-adjust-btn"
          onClick={() => adjustTime(5)}
          disabled={!isActive}
          title={t('addMinutes')}
        >
          +5m
        </button>
      </footer>
    </div>
  );
}

export default App;
