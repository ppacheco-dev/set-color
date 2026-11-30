export type HudShape = 'rounded' | 'soft-square' | 'circle' | 'bevel';
export type ButtonSurfaceStyle = 'gradient3d' | 'flat' | 'glass' | 'neon';
export type SpinButtonStyle = 'classic-gold' | 'minimal-ring' | 'double-halo';

export type HomeIconId =
  | 'house'
  | 'house-solid'
  | 'house-door'
  | 'house-circle'
  | 'door'
  | 'arrow-back'
  | 'chevron-back'
  | 'grid';
export type FullscreenIconId =
  | 'corners'
  | 'arrows-diag'
  | 'arrows-4'
  | 'frame'
  | 'frame-bold'
  | 'monitor'
  | 'window-max'
  | 'arrows-cross';
export type InfoIconId =
  | 'serif-i'
  | 'info-circle'
  | 'info-solid'
  | 'info-square'
  | 'question-circle'
  | 'menu-bars'
  | 'book'
  | 'doc-lines';
export type SpinIconId = 'arrows-text' | 'play-triangle' | 'arrows-only' | 'sparkle-play';
export type SoundIconId = 'speaker' | 'music-note' | 'headphones' | 'bell';
export type TurboIconId = 'bolt' | 'fast-forward' | 'gauge' | 'flame';
export type BetAdjustIconId = 'plus-minus' | 'chevrons' | 'triangles' | 'arrows-v';
export type ModalCloseIconId = 'x-thin' | 'x-bold' | 'arrow-left';
export type SettingsTabIconId = 'gear' | 'sliders' | 'wrench';
export type ReplayIconId = 'eye' | 'play-circle' | 'search' | 'film';
export type BuyAutoIconId = 'ticket' | 'bolt' | 'sparkles' | 'rocket';
export type BuyManualIconId = 'video-play' | 'hand-tap' | 'gamepad' | 'cards';

export interface IconConfig {
  home: HomeIconId;
  fullscreen: FullscreenIconId;
  info: InfoIconId;
  spin: SpinIconId;
  sound: SoundIconId;
  turbo: TurboIconId;
  betAdjust: BetAdjustIconId;
  modalClose: ModalCloseIconId;
  settingsTab: SettingsTabIconId;
  replayEye: ReplayIconId;
  buyAuto: BuyAutoIconId;
  buyManual: BuyManualIconId;
}

export interface ModalThemeConfig {
  surface: string;
  useGradient: boolean;
  /** Cuando es true, las secciones internas son automáticamente un poco más claras que el modal */
  autoInnerSurface: boolean;
  /** Porcentaje de aclarado automático (3% a 24%) */
  innerLightenAmount: number;
  /** Color manual de secciones internas (tarjetas, pasos, panel audio, opciones de compra, filas) */
  innerSurface: string;
  /** Cuando es true, las sub-secciones anidadas se calculan ligeramente más claras que innerSurface */
  autoSubSurface: boolean;
  /** Color manual para sub-secciones anidadas (artículos, badges, cabeceras de íconos, botón replay) */
  subSurface: string;
  autoBorder: boolean;
  border: string;
  autoText: boolean;
  textMain: string;
  textMuted: string;
  accent: string;
  secondaryBtn: string;
  winColor: string;
  musicSliderColor: string;
  sfxSliderColor: string;
  borderRadius: number;
}

export interface UiButtonsThemeConfig {
  /** Si es true, cambiar el color del modal actualiza automáticamente los botones UI */
  syncWithModal: boolean;
  surfaceStyle: ButtonSurfaceStyle;
  hudShape: HudShape;
  hudBgTop: string;
  hudAutoGradient: boolean;
  hudBgBottom: string;
  hudBorder: string;
  hudIconColor: string;
  hudActiveGlow: string;

  spinStyle: SpinButtonStyle;
  spinRingColor: string;
  spinBgTop: string;
  spinBgBottom: string;
  spinArrowColor: string;
  spinTextColor: string;
  spinPulseColor: string;

  sideBtnBgTop: string;
  sideBtnBgBottom: string;
  sideBtnBorder: string;
  sideBtnIconColor: string;
  turboActiveColor: string;

  panelBg: string;
  panelOpacity: number;
  panelBorder: string;
  panelLabelColor: string;
  betValueColor: string;
  resultLabelColor: string;
  resultValueColor: string;
  betBtnBgTop: string;
  betBtnBgBottom: string;
  betBtnBorder: string;
  betBtnIconColor: string;
}

export interface ThemeConfig {
  name: string;
  modal: ModalThemeConfig;
  buttons: UiButtonsThemeConfig;
  icons: IconConfig;
}

export type PreviewStageMode =
  | 'game'
  | 'modal-howToWin'
  | 'modal-history'
  | 'modal-rules'
  | 'modal-settings'
  | 'modal-buy'
  | 'modal-sound'
  | 'modal-alert'
  | 'modal-pending'
  | 'modal-replay'
  | 'buttons-gallery';

export type PreviewBackdropKind = 'game-bg' | 'lobby-bg' | 'dark' | 'light' | 'custom';

