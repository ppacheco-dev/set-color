import {
  renderFullscreenIcon,
  renderHomeIcon,
  renderInfoIcon,
  renderModalCloseIcon,
  renderReplayIcon,
  renderSettingsTabIcon,
} from '../../icons/iconLibrary';
import type { ThemeConfig } from '../../theme/types';
import BetResultPanel from '../game/BetResultPanel';
import SpinButtonOverlay from '../game/SpinButtonOverlay';

interface ButtonsGalleryProps {
  theme: ThemeConfig;
  bet: number;
  win: number;
  popKey: number;
  isBusy: boolean;
  isMuted: boolean;
  isTurbo: boolean;
  isMobile: boolean;
  onSpin: () => void;
  onToggleSound: () => void;
  onToggleTurbo: () => void;
  onBetChange: (nextBet: number) => void;
}

export default function ButtonsGallery({
  theme,
  bet,
  win,
  popKey,
  isBusy,
  isMuted,
  isTurbo,
  isMobile,
  onSpin,
  onToggleSound,
  onToggleTurbo,
  onBetChange,
}: ButtonsGalleryProps) {
  return (
    <div className="buttons-gallery">
      <div className="gallery-card">
        <div className="gallery-card-head">
          <h4>Botones HUD (Inicio · Pantalla Completa · Info)</h4>
          <span>Estados: Normal, Hover, Activo y Deshabilitado</span>
        </div>
        <div className="gallery-row gallery-row--hud">
          <div className="gallery-item">
            <button type="button" className="hud-btn" aria-label="Inicio">
              {renderHomeIcon(theme.icons.home, 24)}
            </button>
            <small>Inicio</small>
          </div>
          <div className="gallery-item">
            <button type="button" className="hud-btn" aria-label="Pantalla completa">
              {renderFullscreenIcon(theme.icons.fullscreen, false, 24)}
            </button>
            <small>Expandir</small>
          </div>
          <div className="gallery-item">
            <button type="button" className="hud-btn" aria-label="Salir pantalla completa">
              {renderFullscreenIcon(theme.icons.fullscreen, true, 24)}
            </button>
            <small>Contraer</small>
          </div>
          <div className="gallery-item">
            <button type="button" className="hud-btn hud-btn--info" aria-label="Info">
              {renderInfoIcon(theme.icons.info, 24)}
            </button>
            <small>Info</small>
          </div>
          <div className="gallery-item">
            <button type="button" className="hud-btn is-hover-demo" aria-label="Hover">
              {renderHomeIcon(theme.icons.home, 24)}
            </button>
            <small>Hover</small>
          </div>
          <div className="gallery-item">
            <button type="button" className="hud-btn active-hud" aria-label="Activo">
              {renderInfoIcon(theme.icons.info, 24)}
            </button>
            <small>Activo</small>
          </div>
          <div className="gallery-item">
            <button type="button" className="hud-btn" disabled aria-label="Deshabilitado">
              {renderHomeIcon(theme.icons.home, 24)}
            </button>
            <small>Inactivo</small>
          </div>
        </div>
      </div>

      <div className="gallery-card">
        <div className="gallery-card-head">
          <h4>Clúster Jugar (Spin) + Sonido + Turbo</h4>
          <span>Haz clic en Jugar, Sonido o Turbo para probar las animaciones</span>
        </div>
        <div className="gallery-spin-stage">
          <div className="gallery-spin-slot">
            <SpinButtonOverlay
              buttons={theme.buttons}
              icons={theme.icons}
              isBusy={isBusy}
              isMuted={isMuted}
              isTurbo={isTurbo}
              isMobile={isMobile}
              onSpin={onSpin}
              onToggleSound={onToggleSound}
              onToggleTurbo={onToggleTurbo}
            />
            <span className="gallery-spin-caption">
              {isMobile ? 'Distribución Móvil' : 'Distribución Escritorio'}
            </span>
          </div>

          {!isMobile && (
            <div className="gallery-spin-slot">
              <SpinButtonOverlay
                buttons={theme.buttons}
                icons={theme.icons}
                isBusy={false}
                isMuted={true}
                isTurbo={true}
                isReplay={true}
                onSpin={onSpin}
                onToggleSound={onToggleSound}
                onToggleTurbo={onToggleTurbo}
              />
              <span className="gallery-spin-caption">Modo Repetir · Mute + Turbo ON</span>
            </div>
          )}
        </div>
      </div>

      <div className="gallery-card">
        <div className="gallery-card-head">
          <h4>Paneles de Apuesta (− / +) y Resultado</h4>
          <span>Prueba subir/bajar la apuesta con los botones circulares</span>
        </div>
        <div className="gallery-bet-row">
          <BetResultPanel
            bet={bet}
            win={win}
            popKey={popKey}
            isSpinning={isBusy}
            isMobile={isMobile}
            betAdjustIcon={theme.icons.betAdjust}
            onBetChange={onBetChange}
          />
        </div>
      </div>

      <div className="gallery-card">
        <div className="gallery-card-head">
          <h4>Botones Internos de Modales</h4>
          <span>Pestañas, Confirmación, Secundario, Velocidad, Audio, Replay y Cerrar</span>
        </div>
        <div className="gallery-modal-buttons">
          <button type="button" className="modal-info-tab is-active">
            <span>CÓMO GANAR</span>
          </button>
          <button type="button" className="modal-info-tab">
            {renderSettingsTabIcon(theme.icons.settingsTab, 16)}
            <span>AJUSTES</span>
          </button>
          <button type="button" className="modal-info-close" aria-label="Cerrar">
            {renderModalCloseIcon(theme.icons.modalClose, 20)}
          </button>
          <button type="button" className="btn-replay" aria-label="Ver jugada">
            {renderReplayIcon(theme.icons.replayEye, 19)}
          </button>
          <button type="button" className="sound-consent-btn sound-consent-btn-on">
            CON SONIDO
          </button>
          <button type="button" className="sound-consent-btn sound-consent-btn-off">
            EN SILENCIO
          </button>
          <button type="button" className="settings-speed-btn is-active">
            Rápido
          </button>
          <button type="button" className="settings-speed-btn">
            Normal
          </button>
          <button type="button" className="audio-toggle-btn">
            <span>Activado</span>
          </button>
          <button type="button" className="audio-toggle-btn is-muted">
            <span>Muteado</span>
          </button>
        </div>
      </div>
    </div>
  );
}

