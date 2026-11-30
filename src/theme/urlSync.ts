import { ORIGINAL_THEME } from './presets';
import type { ThemeConfig } from './types';

const STORAGE_KEY = 'el-gran-botin-ui-studio-theme-v1';

function mergeWithDefaults(parsed: unknown): ThemeConfig {
  if (!parsed || typeof parsed !== 'object') {
    return structuredClone(ORIGINAL_THEME);
  }
  const obj = parsed as Partial<ThemeConfig>;
  return {
    name: typeof obj.name === 'string' && obj.name.trim() ? obj.name : ORIGINAL_THEME.name,
    modal: {
      ...ORIGINAL_THEME.modal,
      ...(obj.modal && typeof obj.modal === 'object' ? obj.modal : {}),
    },
    buttons: {
      ...ORIGINAL_THEME.buttons,
      ...(obj.buttons && typeof obj.buttons === 'object' ? obj.buttons : {}),
    },
    icons: {
      ...ORIGINAL_THEME.icons,
      ...(obj.icons && typeof obj.icons === 'object' ? obj.icons : {}),
    },
  };
}

export function encodeThemeToUrlParam(theme: ThemeConfig): string {
  const json = JSON.stringify(theme);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeThemeFromUrlParam(encoded: string): ThemeConfig | null {
  try {
    const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (padded.length % 4)) % 4;
    const binary = atob(padded + '='.repeat(padLen));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return mergeWithDefaults(JSON.parse(json));
  } catch {
    return null;
  }
}

export function loadInitialTheme(): ThemeConfig {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash;
    const hashMatch = /cfg=([^&]+)/.exec(hash);
    if (hashMatch?.[1]) {
      const fromHash = decodeThemeFromUrlParam(hashMatch[1]);
      if (fromHash) return fromHash;
    }

    const params = new URLSearchParams(window.location.search);
    const queryCfg = params.get('cfg');
    if (queryCfg) {
      const fromQuery = decodeThemeFromUrlParam(queryCfg);
      if (fromQuery) return fromQuery;
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return mergeWithDefaults(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }
  return structuredClone(ORIGINAL_THEME);
}

export function persistThemeToStorage(theme: ThemeConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
  } catch {
    // ignore storage errors
  }
}

export function buildShareUrl(theme: ThemeConfig): string {
  if (typeof window === 'undefined') return '';
  const encoded = encodeThemeToUrlParam(theme);
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#cfg=${encoded}`;
}

