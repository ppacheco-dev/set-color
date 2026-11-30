import type { CSSProperties } from 'react';

interface SettingsTabProps {
  speedLevel: 1 | 2;
  onSpeedChange: (level: 1 | 2) => void;
  isMuted: boolean;
  onToggleSound: () => void;
  musicVolume: number;
  onMusicChange: (val: number) => void;
  sfxVolume: number;
  onSfxChange: (val: number) => void;
}

export default function SettingsTab({
  speedLevel,
  onSpeedChange,
  isMuted,
  onToggleSound,
  musicVolume,
  onMusicChange,
  sfxVolume,
  onSfxChange,
}: SettingsTabProps) {
  return (
    <div className="tab-pane active">
      <div className="settings-section">
        <div className="settings-head">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="settings-head-icon"
            aria-hidden="true"
          >
            <path d="M4 18a8 8 0 1 1 16 0" />
            <path d="M12 18l4-5" />
            <path d="M3 18h18" />
          </svg>
          <span className="settings-head-title">Velocidad de Juego</span>
        </div>
        <div className="settings-speed-row">
          <button
            type="button"
            className={`settings-speed-btn ${speedLevel === 1 ? 'is-active' : ''}`}
            aria-pressed={speedLevel === 1}
            onClick={() => onSpeedChange(1)}
          >
            Normal
          </button>
          <button
            type="button"
            className={`settings-speed-btn ${speedLevel === 2 ? 'is-active' : ''}`}
            aria-pressed={speedLevel === 2}
            onClick={() => onSpeedChange(2)}
          >
            Rápido
          </button>
        </div>
      </div>

      <div>
        <div className="settings-audio-head">
          <div className="settings-head">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="settings-head-icon"
              aria-hidden="true"
            >
              <path d="M4 9h4l5-4v14l-5-4H4z" />
              <path d="M16.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 6a8.5 8.5 0 0 1 0 12" />
            </svg>
            <span className="settings-head-title">Configuración de Audio</span>
          </div>
          <button
            type="button"
            aria-pressed={isMuted}
            onClick={onToggleSound}
            className={`audio-toggle-btn ${isMuted ? 'is-muted' : ''}`}
          >
            {isMuted ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 9h4l5-4v14l-5-4H4z" />
                <path d="M17 9l5 6M22 9l-5 6" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 9h4l5-4v14l-5-4H4z" />
                <path d="M16.5 8.5a5 5 0 0 1 0 7" />
              </svg>
            )}
            <span>{isMuted ? 'Muteado' : 'Activado'}</span>
          </button>
        </div>

        <div className="settings-audio-panel">
          <div className={`volume-row ${isMuted ? 'is-muted' : ''}`}>
            <i className="ph ph-music-notes volume-icon" />
            <div className="volume-main">
              <div className="volume-head">
                <span className="volume-label">Música de Fondo</span>
                <span className="volume-value">{musicVolume}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={musicVolume}
                onChange={(event) => onMusicChange(Number(event.target.value))}
                className="volume-range volume-range-music"
                style={{ '--vol-value': `${musicVolume}%` } as CSSProperties}
              />
            </div>
          </div>

          <div className={`volume-row ${isMuted ? 'is-muted' : ''}`}>
            <i className="ph ph-coin volume-icon" />
            <div className="volume-main">
              <div className="volume-head">
                <span className="volume-label">Efectos de Sonido</span>
                <span className="volume-value">{sfxVolume}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={sfxVolume}
                onChange={(event) => onSfxChange(Number(event.target.value))}
                className="volume-range volume-range-sfx"
                style={{ '--vol-value': `${sfxVolume}%` } as CSSProperties}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

