import type { CSSProperties } from 'react';
import {
  darkenHex,
  deriveBorderColor,
  getAutoContrastText,
  getContrastTextOnAccent,
  hexToRgba,
  isLightColor,
  lightenHex,
  normalizeHex,
} from './colorUtils';
import type { HudShape, ThemeConfig } from './types';

export interface ResolvedColors {
  modalSurface: string;
  modalSurfaceTop: string;
  modalSurfaceBottom: string;
  modalInnerSurface: string;
  modalSubSurface: string;
  modalBorder: string;
  modalDivider: string;
  modalTextMain: string;
  modalTextMuted: string;
  modalAccent: string;
  modalAccentTop: string;
  modalAccentBottom: string;
  modalAccentText: string;
  modalSecondaryBtn: string;
  modalSecondaryBtnText: string;
  hudBgTop: string;
  hudBgBottom: string;
  hudRadius: string;
}

function getHudRadius(shape: HudShape): string {
  switch (shape) {
    case 'circle':
      return '50%';
    case 'soft-square':
      return '8px';
    case 'bevel':
      return '18px 6px 18px 6px';
    case 'rounded':
    default:
      return '14px';
  }
}

export function resolveThemeColors(theme: ThemeConfig): ResolvedColors {
  const m = theme.modal;
  const b = theme.buttons;

  const modalSurface = normalizeHex(m.surface, '#161b22');
  const modalSurfaceTop = m.useGradient ? lightenHex(modalSurface, 4) : modalSurface;
  const modalSurfaceBottom = m.useGradient ? darkenHex(modalSurface, 2) : modalSurface;

  const lift = Math.max(2, Math.min(24, Number(m.innerLightenAmount) || 7));
  const modalInnerSurface = m.autoInnerSurface
    ? lightenHex(modalSurface, lift)
    : normalizeHex(m.innerSurface, lightenHex(modalSurface, lift));

  const modalSubSurface = m.autoSubSurface
    ? lightenHex(modalInnerSurface, Math.max(3, Math.round(lift * 0.55)))
    : normalizeHex(m.subSurface, lightenHex(modalInnerSurface, 4));

  const modalBorder = m.autoBorder
    ? deriveBorderColor(modalSurface)
    : normalizeHex(m.border, '#2e3744');

  const isLightModal = isLightColor(modalSurface);
  const modalDivider = isLightModal
    ? hexToRgba('#0f172a', 0.12)
    : hexToRgba('#f0f6fc', 0.1);

  const autoText = getAutoContrastText(modalSurface);
  const modalTextMain = m.autoText ? autoText.main : normalizeHex(m.textMain, autoText.main);
  const modalTextMuted = m.autoText ? autoText.muted : normalizeHex(m.textMuted, autoText.muted);

  const modalAccent = normalizeHex(m.accent, '#2f7df6');
  const modalAccentTop = lightenHex(modalAccent, 7);
  const modalAccentBottom = darkenHex(modalAccent, 10);
  const modalAccentText = getContrastTextOnAccent(modalAccent);

  const modalSecondaryBtn = normalizeHex(m.secondaryBtn, '#21262d');
  const modalSecondaryBtnText = getAutoContrastText(modalSecondaryBtn).main;

  const hudBgTop = normalizeHex(b.hudBgTop, '#2c2c31');
  const hudBgBottom = b.hudAutoGradient
    ? darkenHex(hudBgTop, 11)
    : normalizeHex(b.hudBgBottom, '#141417');

  return {
    modalSurface,
    modalSurfaceTop,
    modalSurfaceBottom,
    modalInnerSurface,
    modalSubSurface,
    modalBorder,
    modalDivider,
    modalTextMain,
    modalTextMuted,
    modalAccent,
    modalAccentTop,
    modalAccentBottom,
    modalAccentText,
    modalSecondaryBtn,
    modalSecondaryBtnText,
    hudBgTop,
    hudBgBottom,
    hudRadius: getHudRadius(b.hudShape),
  };
}

export function buildThemeCssVars(theme: ThemeConfig): Record<string, string> {
  const r = resolveThemeColors(theme);
  const m = theme.modal;
  const b = theme.buttons;

  const accentBorder = lightenHex(r.modalAccent, 12);
  const accentGlow = hexToRgba(r.modalAccent, 0.42);
  const accentSoftBg = hexToRgba(r.modalAccent, 0.12);
  const accentSoftBorder = hexToRgba(r.modalAccent, 0.34);

  const modalBgGradient = m.useGradient
    ? `linear-gradient(180deg, ${r.modalSurfaceTop} 0%, ${r.modalSurfaceBottom} 100%)`
    : r.modalSurface;

  const modalAlertGradient = m.useGradient
    ? `linear-gradient(180deg, ${hexToRgba(r.modalAccent, 0.08)} 0%, ${hexToRgba(r.modalAccent, 0)} 26%), linear-gradient(152deg, ${r.modalSurfaceTop} 0%, ${r.modalSurface} 56%, ${r.modalSurfaceBottom} 100%)`
    : r.modalSurface;

  const isLightModal = isLightColor(r.modalSurface);
  const tableHeadBg = isLightModal
    ? darkenHex(r.modalSurface, 5)
    : darkenHex(r.modalSurface, 4);

  const hudBorder = normalizeHex(b.hudBorder, '#4c4c54');
  const hudIcon = normalizeHex(b.hudIconColor, '#ffffff');
  const hudGlow = normalizeHex(b.hudActiveGlow, '#ffffff');

  let hudBgValue = `linear-gradient(180deg, ${r.hudBgTop} 0%, ${r.hudBgBottom} 100%)`;
  let hudHoverBgValue = `linear-gradient(180deg, ${lightenHex(r.hudBgTop, 5)} 0%, ${lightenHex(r.hudBgBottom, 5)} 100%)`;
  let hudBoxShadow = `inset 0 1px 0 ${hexToRgba('#ffffff', 0.18)}, 0 4px 10px rgba(0, 0, 0, 0.45)`;
  let hudBackdrop = 'none';

  if (b.surfaceStyle === 'flat') {
    hudBgValue = r.hudBgTop;
    hudHoverBgValue = lightenHex(r.hudBgTop, 6);
    hudBoxShadow = '0 4px 10px rgba(0, 0, 0, 0.3)';
  } else if (b.surfaceStyle === 'glass') {
    hudBgValue = `linear-gradient(180deg, ${hexToRgba(r.hudBgTop, 0.62)} 0%, ${hexToRgba(r.hudBgBottom, 0.5)} 100%)`;
    hudHoverBgValue = `linear-gradient(180deg, ${hexToRgba(r.hudBgTop, 0.78)} 0%, ${hexToRgba(r.hudBgBottom, 0.65)} 100%)`;
    hudBoxShadow = `inset 0 1px 0 ${hexToRgba('#ffffff', 0.3)}, 0 8px 20px rgba(0, 0, 0, 0.35)`;
    hudBackdrop = 'blur(12px) saturate(1.25)';
  } else if (b.surfaceStyle === 'neon') {
    hudBgValue = `linear-gradient(180deg, ${hexToRgba(r.hudBgTop, 0.9)} 0%, ${hexToRgba(r.hudBgBottom, 0.95)} 100%)`;
    hudHoverBgValue = `linear-gradient(180deg, ${lightenHex(r.hudBgTop, 6)} 0%, ${r.hudBgBottom} 100%)`;
    hudBoxShadow = `0 0 14px ${hexToRgba(hudBorder, 0.55)}, inset 0 0 8px ${hexToRgba(hudBorder, 0.25)}`;
  }

  const panelOpacity = Math.max(20, Math.min(100, Number(b.panelOpacity) || 74)) / 100;
  const panelBgHex = normalizeHex(b.panelBg, '#060c18');
  const panelBgTop = hexToRgba(lightenHex(panelBgHex, 3), panelOpacity);
  const panelBgBottom = hexToRgba(panelBgHex, Math.max(0.18, panelOpacity - 0.06));
  const panelBorderHex = normalizeHex(b.panelBorder, '#ffebbe');

  const betBtnTop = normalizeHex(b.betBtnBgTop, '#43434a');
  const betBtnBottom = normalizeHex(b.betBtnBgBottom, '#1a1a1e');
  const betBtnBorder = normalizeHex(b.betBtnBorder, '#595960');

  const sliderTrack = isLightModal
    ? darkenHex(r.modalInnerSurface, 12)
    : darkenHex(r.modalSurface, 3);

  const winColor = normalizeHex(m.winColor, '#6fdc8c');

  return {
    '--bg-color': r.modalSurface,
    '--panel-color': r.modalInnerSurface,
    '--border-color': r.modalBorder,
    '--hover-color': r.modalSubSurface,
    '--text-main': r.modalTextMain,
    '--text-muted': r.modalTextMuted,
    '--text-strong': r.modalTextMain,
    '--accent-blue': r.modalAccent,
    '--accent-green': winColor,
    '--accent-gold': normalizeHex(m.sfxSliderColor, '#e3b341'),

    '--modal-surface': r.modalSurface,
    '--modal-surface-gradient': modalBgGradient,
    '--modal-alert-gradient': modalAlertGradient,
    '--modal-inner-surface': r.modalInnerSurface,
    '--modal-sub-surface': r.modalSubSurface,
    '--modal-table-head': tableHeadBg,
    '--modal-icon-well-bg': isLightModal ? 'rgba(15, 23, 42, 0.07)' : 'rgba(0, 0, 0, 0.3)',
    '--modal-border': r.modalBorder,
    '--modal-border-hover': lightenHex(r.modalBorder, 12),
    '--modal-divider': r.modalDivider,
    '--modal-text-main': r.modalTextMain,
    '--modal-text-muted': r.modalTextMuted,
    '--modal-radius': `${Math.max(0, Math.min(32, m.borderRadius))}px`,

    '--modal-accent': r.modalAccent,
    '--modal-accent-top': r.modalAccentTop,
    '--modal-accent-bottom': r.modalAccentBottom,
    '--modal-accent-border': accentBorder,
    '--modal-accent-glow': accentGlow,
    '--modal-accent-text': r.modalAccentText,
    '--modal-accent-soft-bg': accentSoftBg,
    '--modal-accent-soft-border': accentSoftBorder,

    '--modal-secondary-top': lightenHex(r.modalSecondaryBtn, 5),
    '--modal-secondary-mid': r.modalSecondaryBtn,
    '--modal-secondary-bottom': darkenHex(r.modalSecondaryBtn, 5),
    '--modal-secondary-border': deriveBorderColor(r.modalSecondaryBtn),
    '--modal-secondary-text': r.modalSecondaryBtnText,

    '--modal-win-color': winColor,
    '--loading-slider-track': sliderTrack,
    '--loading-slider-music': normalizeHex(m.musicSliderColor, '#9b7eff'),
    '--loading-slider-sfx': normalizeHex(m.sfxSliderColor, '#e3b341'),
    '--loading-slider-thumb': isLightModal ? r.modalAccent : '#ffffff',

    '--hud-control-radius': r.hudRadius,
    '--hud-btn-bg': hudBgValue,
    '--hud-btn-hover-bg': hudHoverBgValue,
    '--hud-btn-border': b.surfaceStyle === 'neon' ? hudBorder : hexToRgba(hudBorder, 0.72),
    '--hud-btn-hover-border': lightenHex(hudBorder, 18),
    '--hud-btn-icon': hudIcon,
    '--hud-btn-shadow': hudBoxShadow,
    '--hud-btn-backdrop': hudBackdrop,
    '--hud-btn-active-border': hexToRgba(hudGlow, 0.9),
    '--hud-btn-active-glow': hexToRgba(hudGlow, 0.45),

    '--sbo-pulse-color': hexToRgba(normalizeHex(b.spinPulseColor, '#ffce54'), 0.9),
    '--sbo-hover-glow': hexToRgba(normalizeHex(b.spinPulseColor, '#ffce54'), 0.6),
    '--sbo-side-border': normalizeHex(b.sideBtnBorder, '#48484f'),
    '--sbo-side-border-hover': lightenHex(normalizeHex(b.sideBtnBorder, '#48484f'), 20),
    '--sbo-side-icon': normalizeHex(b.sideBtnIconColor, '#ffffff'),
    '--sbo-turbo-active': normalizeHex(b.turboActiveColor, '#ffd23f'),
    '--sbo-turbo-active-glow': hexToRgba(normalizeHex(b.turboActiveColor, '#ffd23f'), 0.5),

    '--brp-panel-bg': `linear-gradient(180deg, ${panelBgTop} 0%, ${panelBgBottom} 100%)`,
    '--brp-panel-border': hexToRgba(panelBorderHex, 0.32),
    '--brp-label-color': normalizeHex(b.panelLabelColor, '#fff0c8'),
    '--brp-bet-value-color': normalizeHex(b.betValueColor, '#fff4c4'),
    '--brp-result-label-color': normalizeHex(b.resultLabelColor, '#ffd876'),
    '--brp-result-value-color': normalizeHex(b.resultValueColor, '#ffd84a'),
    '--brp-btn-bg':
      b.surfaceStyle === 'flat'
        ? betBtnTop
        : `linear-gradient(180deg, ${betBtnTop} 0%, ${betBtnBottom} 100%)`,
    '--brp-btn-border': betBtnBorder,
    '--brp-btn-border-hover': lightenHex(betBtnBorder, 18),
    '--brp-btn-icon': normalizeHex(b.betBtnIconColor, '#ffffff'),
  };
}

export function buildThemeStyleObject(theme: ThemeConfig): CSSProperties {
  return buildThemeCssVars(theme) as unknown as CSSProperties;
}

export function generateCssTokensExport(theme: ThemeConfig): string {
  const vars = buildThemeCssVars(theme);
  const r = resolveThemeColors(theme);
  const lines = [
    `/* Tema exportado desde El Gran Botín UI Studio: "${theme.name}" */`,
    `/* Secciones internas: ${r.modalInnerSurface} (${theme.modal.autoInnerSurface ? `auto +${theme.modal.innerLightenAmount}%` : 'manual'}) */`,
    `/* Sub-secciones: ${r.modalSubSurface} (${theme.modal.autoSubSurface ? 'auto' : 'manual'}) */`,
    ':root {',
    ...Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`),
    '}',
  ];
  return lines.join('\n');
}

