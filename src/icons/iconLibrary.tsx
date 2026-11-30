import type { ReactNode } from 'react';
import type {
  BetAdjustIconId,
  BuyAutoIconId,
  BuyManualIconId,
  FullscreenIconId,
  HomeIconId,
  InfoIconId,
  ModalCloseIconId,
  ReplayIconId,
  SettingsTabIconId,
  SoundIconId,
  SpinIconId,
  TurboIconId,
} from '../theme/types';

export interface IconOption<T extends string> {
  id: T;
  label: string;
}

export const HOME_ICON_OPTIONS: IconOption<HomeIconId>[] = [
  { id: 'house', label: 'Casa clásica' },
  { id: 'house-solid', label: 'Casa sólida' },
  { id: 'house-door', label: 'Casa con puerta' },
  { id: 'house-circle', label: 'Casa en círculo' },
  { id: 'door', label: 'Puerta Lobby' },
  { id: 'arrow-back', label: 'Flecha volver' },
  { id: 'chevron-back', label: 'Volver círculo' },
  { id: 'grid', label: 'Cuadrícula' },
];

export const FULLSCREEN_ICON_OPTIONS: IconOption<FullscreenIconId>[] = [
  { id: 'corners', label: 'Esquinas' },
  { id: 'arrows-diag', label: '2 Diagonales' },
  { id: 'arrows-4', label: '4 Flechas' },
  { id: 'frame', label: 'Marco fino' },
  { id: 'frame-bold', label: 'Marco grueso' },
  { id: 'monitor', label: 'Pantalla TV' },
  { id: 'window-max', label: 'Ventana ampliar' },
  { id: 'arrows-cross', label: 'Expandir cruz' },
];

export const INFO_ICON_OPTIONS: IconOption<InfoIconId>[] = [
  { id: 'serif-i', label: 'i Clásica' },
  { id: 'info-circle', label: 'Círculo i' },
  { id: 'info-solid', label: 'i Rellena' },
  { id: 'info-square', label: 'Cuadro i' },
  { id: 'question-circle', label: 'Ayuda ?' },
  { id: 'menu-bars', label: 'Menú 3 líneas' },
  { id: 'book', label: 'Libro reglas' },
  { id: 'doc-lines', label: 'Hoja reglas' },
];

export const SPIN_ICON_OPTIONS: IconOption<SpinIconId>[] = [
  { id: 'arrows-text', label: 'Flechas + Jugar' },
  { id: 'play-triangle', label: 'Triángulo Play' },
  { id: 'arrows-only', label: 'Solo flechas' },
  { id: 'sparkle-play', label: 'Estrella + Play' },
];

export const SOUND_ICON_OPTIONS: IconOption<SoundIconId>[] = [
  { id: 'speaker', label: 'Parlante' },
  { id: 'music-note', label: 'Nota musical' },
  { id: 'headphones', label: 'Audífonos' },
  { id: 'bell', label: 'Campana' },
];

export const TURBO_ICON_OPTIONS: IconOption<TurboIconId>[] = [
  { id: 'bolt', label: 'Rayo clásico' },
  { id: 'fast-forward', label: 'Doble flecha' },
  { id: 'gauge', label: 'Velocímetro' },
  { id: 'flame', label: 'Llama' },
];

export const BET_ADJUST_ICON_OPTIONS: IconOption<BetAdjustIconId>[] = [
  { id: 'plus-minus', label: '− / +' },
  { id: 'chevrons', label: '‹ / ›' },
  { id: 'triangles', label: '◀ / ▶' },
  { id: 'arrows-v', label: '↓ / ↑' },
];

export const MODAL_CLOSE_ICON_OPTIONS: IconOption<ModalCloseIconId>[] = [
  { id: 'x-thin', label: 'X Fina' },
  { id: 'x-bold', label: 'X Gruesa' },
  { id: 'arrow-left', label: 'Volver' },
];

export const SETTINGS_TAB_ICON_OPTIONS: IconOption<SettingsTabIconId>[] = [
  { id: 'gear', label: 'Engranaje' },
  { id: 'sliders', label: 'Ecualizador' },
  { id: 'wrench', label: 'Llave' },
];

export const REPLAY_ICON_OPTIONS: IconOption<ReplayIconId>[] = [
  { id: 'eye', label: 'Ojo clásico' },
  { id: 'play-circle', label: 'Play circular' },
  { id: 'search', label: 'Lupa detalle' },
  { id: 'film', label: 'Claqueta / Video' },
];

export const BUY_AUTO_ICON_OPTIONS: IconOption<BuyAutoIconId>[] = [
  { id: 'ticket', label: 'Ticket clásico' },
  { id: 'bolt', label: 'Rayo rápido' },
  { id: 'sparkles', label: 'Estrellas' },
  { id: 'rocket', label: 'Cohete' },
];

export const BUY_MANUAL_ICON_OPTIONS: IconOption<BuyManualIconId>[] = [
  { id: 'video-play', label: 'Video Play' },
  { id: 'hand-tap', label: 'Toque manual' },
  { id: 'gamepad', label: 'Control' },
  { id: 'cards', label: 'Uno a uno' },
];

export function renderHomeIcon(id: HomeIconId, size = 24): ReactNode {
  switch (id) {
    case 'house':
      return <i className="ph ph-house" style={{ fontSize: size, lineHeight: 1 }} aria-hidden="true" />;
    case 'house-solid':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.47 3.84a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.06l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 0 0 1.061 1.06l8.69-8.69Z" />
          <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
        </svg>
      );
    case 'house-door':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
          <path d="M9.5 21v-7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7" />
        </svg>
      );
    case 'house-circle':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.8" />
          <path d="M7.5 11.5 12 7.5l4.5 4" />
          <path d="M8.8 11v5.2h6.4V11" />
        </svg>
      );
    case 'door':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      );
    case 'arrow-back':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
      );
    case 'chevron-back':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="m13.5 8-4 4 4 4" />
        </svg>
      );
    case 'grid':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
  }
}

export function renderFullscreenIcon(id: FullscreenIconId, isFullscreen = false, size = 24): ReactNode {
  switch (id) {
    case 'corners':
      return (
        <i
          className={isFullscreen ? 'ph ph-corners-in' : 'ph ph-corners-out'}
          style={{ fontSize: size, lineHeight: 1 }}
          aria-hidden="true"
        />
      );
    case 'arrows-diag':
      return isFullscreen ? (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="4 14 10 14 10 20" />
          <polyline points="20 10 14 10 14 4" />
          <line x1="14" y1="10" x2="21" y2="3" />
          <line x1="3" y1="21" x2="10" y2="14" />
        </svg>
      ) : (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="15 3 21 3 21 9" />
          <polyline points="9 21 3 21 3 15" />
          <line x1="21" y1="3" x2="14" y2="10" />
          <line x1="3" y1="21" x2="10" y2="14" />
        </svg>
      );
    case 'arrows-4':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 3 21 3 21 8" />
          <line x1="15" y1="9" x2="21" y2="3" />
          <polyline points="8 3 3 3 3 8" />
          <line x1="9" y1="9" x2="3" y2="3" />
          <polyline points="16 21 21 21 21 16" />
          <line x1="15" y1="15" x2="21" y2="21" />
          <polyline points="8 21 3 21 3 16" />
          <line x1="9" y1="15" x2="3" y2="21" />
        </svg>
      );
    case 'frame':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9V5a1 1 0 0 1 1-1h4" />
          <path d="M20 9V5a1 1 0 0 0-1-1h-4" />
          <path d="M4 15v4a1 1 0 0 0 1 1h4" />
          <path d="M20 15v4a1 1 0 0 1-1 1h-4" />
          {isFullscreen && <rect x="9" y="9" width="6" height="6" rx="1" />}
        </svg>
      );
    case 'frame-bold':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9V5h4" />
          <path d="M20 9V5h-4" />
          <path d="M4 15v4h4" />
          <path d="M20 15v4h-4" />
        </svg>
      );
    case 'monitor':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2.5" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case 'window-max':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <polyline points="13 8 17 8 17 12" />
          <line x1="11" y1="14" x2="17" y2="8" />
        </svg>
      );
    case 'arrows-cross':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="9 5 12 2 15 5" />
          <polyline points="9 19 12 22 15 19" />
          <polyline points="5 9 2 12 5 15" />
          <polyline points="19 9 22 12 19 15" />
          <line x1="12" y1="2" x2="12" y2="22" />
          <line x1="2" y1="12" x2="22" y2="12" />
        </svg>
      );
  }
}

export function renderInfoIcon(id: InfoIconId, size = 24): ReactNode {
  switch (id) {
    case 'serif-i':
      return (
        <span className="hud-info-glyph" style={{ fontSize: Math.round(size * 1.15) }}>
          i
        </span>
      );
    case 'info-circle':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <line x1="12" y1="16" x2="12" y2="11.5" />
          <circle cx="12" cy="8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'info-solid':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.25a9.75 9.75 0 1 0 0 19.5 9.75 9.75 0 0 0 0-19.5Zm0 4.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Zm-1.25 4.5a1 1 0 0 1 1-1h.5a1 1 0 0 1 1 1v4.75h.5a1 1 0 1 1 0 2h-3.5a1 1 0 1 1 0-2h.5v-3.75a1 1 0 0 1 0-1Z"
          />
        </svg>
      );
    case 'info-square':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <line x1="12" y1="16.2" x2="12" y2="11.5" />
          <circle cx="12" cy="8.2" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'question-circle':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9.3 9.4a2.8 2.8 0 0 1 5.4.9c0 1.9-2.7 2.4-2.7 3.9" />
          <circle cx="12" cy="17.2" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'menu-bars':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <line x1="4" y1="6.5" x2="20" y2="6.5" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17.5" x2="20" y2="17.5" />
        </svg>
      );
    case 'book':
      return <i className="ph ph-book-open" style={{ fontSize: size, lineHeight: 1 }} aria-hidden="true" />;
    case 'doc-lines':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <polyline points="14 3 14 8 19 8" />
          <line x1="9" y1="13" x2="15" y2="13" />
          <line x1="9" y1="17" x2="13" y2="17" />
        </svg>
      );
  }
}

export function renderSoundIcon(id: SoundIconId, isSoundOn: boolean, size = 22): ReactNode {
  switch (id) {
    case 'speaker':
      return isSoundOn ? (
        <svg className="sbo-boton-icono" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
          <path d="M16.5 8.5a5 5 0 0 1 0 7" />
          <path d="M19 6a8.5 8.5 0 0 1 0 12" />
        </svg>
      ) : (
        <svg className="sbo-boton-icono" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
          <path d="M17 9l5 6M22 9l-5 6" />
        </svg>
      );
    case 'music-note':
      return isSoundOn ? (
        <svg className="sbo-boton-icono" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" fill="currentColor" />
          <circle cx="18" cy="16" r="3" fill="currentColor" />
        </svg>
      ) : (
        <svg className="sbo-boton-icono" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18V5l12-2v13" opacity="0.45" />
          <circle cx="6" cy="18" r="3" opacity="0.45" />
          <line x1="3" y1="3" x2="21" y2="21" />
        </svg>
      );
    case 'headphones':
      return (
        <svg className="sbo-boton-icono" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
          <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
          {!isSoundOn && <line x1="3" y1="3" x2="21" y2="21" />}
        </svg>
      );
    case 'bell':
      return (
        <svg className="sbo-boton-icono" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          {!isSoundOn && <line x1="3" y1="3" x2="21" y2="21" />}
        </svg>
      );
  }
}

export function renderTurboIcon(id: TurboIconId, size = 22): ReactNode {
  switch (id) {
    case 'bolt':
      return (
        <svg className="sbo-boton-icono" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path className="sbo-rayo" d="M13.5 2L4 13.5h6.5L9 22l10-12h-6.5z" strokeLinejoin="round" />
        </svg>
      );
    case 'fast-forward':
      return (
        <svg className="sbo-boton-icono" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path className="sbo-rayo" d="M3 6.5v11l8-5.5-8-5.5zm10 0v11l8-5.5-8-5.5z" />
        </svg>
      );
    case 'gauge':
      return (
        <svg className="sbo-boton-icono" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className="sbo-rayo-stroke" d="M4 17a8 8 0 1 1 16 0" />
          <path className="sbo-rayo-stroke" d="M12 17l4.5-5" />
          <path className="sbo-rayo-stroke" d="M3 17h18" />
        </svg>
      );
    case 'flame':
      return (
        <svg className="sbo-boton-icono" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path className="sbo-rayo" d="M12.3 2c.4 3.5-1.6 5.2-2.8 6.8-.9 1.2-1.5 2.4-1.5 3.8 0 2.2 1.8 4 4 4s4-1.8 4-4c0-1.9-.9-3.3-1.8-4.5 2.4 1.3 4.8 3.9 4.8 7.4A7 7 0 0 1 12 22a7 7 0 0 1-7-7c0-3.9 2.6-6.9 4.7-9.1C11 4.5 11.9 3.3 12.3 2z" />
        </svg>
      );
  }
}

export function renderBetAdjustGlyph(id: BetAdjustIconId, dir: 'minus' | 'plus'): ReactNode {
  switch (id) {
    case 'plus-minus':
      return dir === 'minus' ? '−' : '+';
    case 'chevrons':
      return dir === 'minus' ? '‹' : '›';
    case 'triangles':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {dir === 'minus' ? (
            <path d="M15 5l-8 7 8 7V5z" />
          ) : (
            <path d="M9 5l8 7-8 7V5z" />
          )}
        </svg>
      );
    case 'arrows-v':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {dir === 'minus' ? (
            <>
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </>
          ) : (
            <>
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </>
          )}
        </svg>
      );
  }
}

export function renderModalCloseIcon(id: ModalCloseIconId, size = 22): ReactNode {
  switch (id) {
    case 'x-thin':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      );
    case 'x-bold':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" aria-hidden="true">
          <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
        </svg>
      );
    case 'arrow-left':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
      );
  }
}

export function renderSettingsTabIcon(id: SettingsTabIconId, size = 17): ReactNode {
  switch (id) {
    case 'gear':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
        </svg>
      );
    case 'sliders':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="4" y1="6" x2="20" y2="6" />
          <circle cx="9" cy="6" r="2" fill="currentColor" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <circle cx="15" cy="12" r="2" fill="currentColor" />
          <line x1="4" y1="18" x2="20" y2="18" />
          <circle cx="10" cy="18" r="2" fill="currentColor" />
        </svg>
      );
    case 'wrench':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
  }
}

export function renderReplayIcon(id: ReplayIconId, size = 20): ReactNode {
  switch (id) {
    case 'eye':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </svg>
      );
    case 'play-circle':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" />
        </svg>
      );
    case 'search':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      );
    case 'film':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2.5" />
          <polygon points="10 9 15.5 12 10 15 10 9" fill="currentColor" />
        </svg>
      );
  }
}

export function renderBuyAutoIcon(id: BuyAutoIconId, size = 32): ReactNode {
  switch (id) {
    case 'ticket':
      return <i className="ph ph-ticket buy-option-icon" style={{ fontSize: size, lineHeight: 1 }} aria-hidden="true" />;
    case 'bolt':
      return (
        <svg className="buy-option-icon" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 2L4 13.5h6.5L9 22l10-12h-6.5z" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg className="buy-option-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" fill="currentColor" />
          <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" fill="currentColor" />
        </svg>
      );
    case 'rocket':
      return (
        <svg className="buy-option-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
      );
  }
}

export function renderBuyManualIcon(id: BuyManualIconId, size = 32): ReactNode {
  switch (id) {
    case 'video-play':
      return <i className="ph ph-youtube-logo buy-option-icon" style={{ fontSize: size, lineHeight: 1 }} aria-hidden="true" />;
    case 'hand-tap':
      return (
        <svg className="buy-option-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 11V6a2 2 0 0 0-4 0v1" />
          <path d="M14 10V4a2 2 0 0 0-4 0v6" />
          <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
          <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-5.9-2.5L3.3 16a2 2 0 0 1 2.9-2.7L8 15" />
        </svg>
      );
    case 'gamepad':
      return (
        <svg className="buy-option-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="6" y1="12" x2="10" y2="12" />
          <line x1="8" y1="10" x2="8" y2="14" />
          <circle cx="15" cy="13" r="0.8" fill="currentColor" />
          <circle cx="17.5" cy="11" r="0.8" fill="currentColor" />
          <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
        </svg>
      );
    case 'cards':
      return (
        <svg className="buy-option-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="7" y="3" width="13" height="16" rx="2.5" />
          <path d="M4 7v12a2.5 2.5 0 0 0 2.5 2.5H16" />
        </svg>
      );
  }
}

