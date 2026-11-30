import {
  renderFullscreenIcon,
  renderHomeIcon,
  renderInfoIcon,
} from '../../icons/iconLibrary';
import type { IconConfig } from '../../theme/types';

interface HudControlsProps {
  icons: IconConfig;
  isFullscreen: boolean;
  isInfoOpen: boolean;
  isMobile: boolean;
  onGoHome: () => void;
  onToggleFullscreen: () => void;
  onOpenInfo: () => void;
}

export default function HudControls({
  icons,
  isFullscreen,
  isInfoOpen,
  isMobile,
  onGoHome,
  onToggleFullscreen,
  onOpenInfo,
}: HudControlsProps) {
  const iconSize = isMobile ? 21 : 24;

  if (isMobile) {
    return (
      <>
        <div className="hud-rail-mobile-left">
          <button
            type="button"
            className="hud-btn"
            onClick={onGoHome}
            title="Inicio"
            aria-label="Inicio"
          >
            {renderHomeIcon(icons.home, iconSize)}
          </button>
        </div>

        <div className="hud-rail-mobile-right">
          <button
            type="button"
            className="hud-btn"
            onClick={onToggleFullscreen}
            title={isFullscreen ? 'Salir de Pantalla Completa' : 'Pantalla Completa'}
            aria-label={isFullscreen ? 'Salir de Pantalla Completa' : 'Pantalla Completa'}
          >
            {renderFullscreenIcon(icons.fullscreen, isFullscreen, iconSize)}
          </button>
          <button
            type="button"
            className={`hud-btn hud-btn--info ${isInfoOpen ? 'active-hud' : ''}`}
            onClick={onOpenInfo}
            title="Información del juego"
            aria-label="Información del juego"
          >
            {renderInfoIcon(icons.info, iconSize)}
          </button>
        </div>
      </>
    );
  }

  return (
    <div className="hud-rail-desktop">
      <button
        type="button"
        className="hud-btn"
        onClick={onToggleFullscreen}
        title={isFullscreen ? 'Salir de Pantalla Completa' : 'Pantalla Completa'}
        aria-label={isFullscreen ? 'Salir de Pantalla Completa' : 'Pantalla Completa'}
      >
        {renderFullscreenIcon(icons.fullscreen, isFullscreen, iconSize)}
      </button>
      <button
        type="button"
        className="hud-btn"
        onClick={onGoHome}
        title="Inicio"
        aria-label="Inicio"
      >
        {renderHomeIcon(icons.home, iconSize)}
      </button>
      <button
        type="button"
        className={`hud-btn hud-btn--info ${isInfoOpen ? 'active-hud' : ''}`}
        onClick={onOpenInfo}
        title="Información del juego"
        aria-label="Información del juego"
      >
        {renderInfoIcon(icons.info, iconSize)}
      </button>
    </div>
  );
}

