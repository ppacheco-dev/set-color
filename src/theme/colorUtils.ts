export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface HslColor {
  h: number;
  s: number;
  l: number;
}

const HEX_REGEX = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function normalizeHex(input: string, fallback = '#161b22'): string {
  const trimmed = String(input ?? '').trim();
  const match = HEX_REGEX.exec(trimmed);
  if (!match) return fallback;
  let hex = match[1];
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map((ch) => ch + ch)
      .join('');
  }
  return `#${hex.toLowerCase()}`;
}

export function hexToRgb(hex: string): RgbColor {
  const clean = normalizeHex(hex).slice(1);
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clampByte = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clampByte(r), clampByte(g), clampByte(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
  );
}

export function rgbToHsl(r: number, g: number, b: number): HslColor {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case rn:
        h = ((gn - bn) / delta + (gn < bn ? 6 : 0)) * 60;
        break;
      case gn:
        h = ((bn - rn) / delta + 2) * 60;
        break;
      default:
        h = ((rn - gn) / delta + 4) * 60;
        break;
    }
  }

  return { h, s, l };
}

export function hslToRgb(h: number, s: number, l: number): RgbColor {
  const hn = ((h % 360) + 360) % 360;
  const sn = Math.max(0, Math.min(1, s));
  const ln = Math.max(0, Math.min(1, l));

  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = ln - c / 2;

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (hn < 60) {
    r1 = c;
    g1 = x;
  } else if (hn < 120) {
    r1 = x;
    g1 = c;
  } else if (hn < 180) {
    g1 = c;
    b1 = x;
  } else if (hn < 240) {
    g1 = x;
    b1 = c;
  } else if (hn < 300) {
    r1 = x;
    b1 = c;
  } else {
    r1 = c;
    b1 = x;
  }

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

/**
 * Aclara un color hex en porcentaje de luminosidad HSL preservando el matiz.
 * Si el color ya es casi blanco puro (l > 0.96), aplica un ligero tono suave
 * para que las tarjetas internas no desaparezcan contra el fondo.
 */
export function lightenHex(hex: string, amountPct: number): string {
  const { r, g, b } = hexToRgb(hex);
  const { h, s, l } = rgbToHsl(r, g, b);
  const delta = amountPct / 100;

  if (l >= 0.96 && delta > 0) {
    const rgb = hslToRgb(h, Math.max(s * 0.6, 0.04), Math.max(0.88, l - Math.min(delta * 0.5, 0.05)));
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  }

  const nextL = Math.max(0, Math.min(0.99, l + delta));
  // Suavizamos ligeramente la saturación en tonos muy oscuros aclarados para evitar colores neón accidentales
  const nextS = l < 0.08 && s === 0 ? 0 : Math.min(1, s * (nextL > 0.85 ? 0.88 : 0.98));
  const rgb = hslToRgb(h, nextS, nextL);
  return rgbToHex(rgb.r, rgb.g, rgb.b);
}

export function darkenHex(hex: string, amountPct: number): string {
  const { r, g, b } = hexToRgb(hex);
  const { h, s, l } = rgbToHsl(r, g, b);
  const nextL = Math.max(0.02, Math.min(1, l - amountPct / 100));
  const rgb = hslToRgb(h, s, nextL);
  return rgbToHex(rgb.r, rgb.g, rgb.b);
}

export function mixHex(hexA: string, hexB: string, weightB: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  return rgbToHex(
    a.r + (b.r - a.r) * w,
    a.g + (b.g - a.g) * w,
    a.b + (b.b - a.b) * w,
  );
}

export function hexToRgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  const clamped = Math.max(0, Math.min(1, alpha));
  return `rgba(${r}, ${g}, ${b}, ${Number(clamped.toFixed(3))})`;
}

export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function isLightColor(hex: string): boolean {
  return getRelativeLuminance(hex) > 0.42;
}

export function getAutoContrastText(surfaceHex: string): {
  main: string;
  muted: string;
} {
  if (isLightColor(surfaceHex)) {
    return {
      main: '#141a24',
      muted: '#4d5b6e',
    };
  }
  return {
    main: '#f0f6fc',
    muted: '#94a3b8',
  };
}

export function getContrastTextOnAccent(accentHex: string): string {
  return getRelativeLuminance(accentHex) > 0.5 ? '#10151e' : '#ffffff';
}

export function deriveBorderColor(surfaceHex: string): string {
  if (isLightColor(surfaceHex)) {
    return darkenHex(surfaceHex, 14);
  }
  return lightenHex(surfaceHex, 13);
}

