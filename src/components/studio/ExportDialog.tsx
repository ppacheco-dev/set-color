import { useState } from 'react';
import { ORIGINAL_THEME } from '../../theme/presets';
import { generateCssTokensExport, resolveThemeColors } from '../../theme/resolveThemeCssVars';
import type { ThemeConfig } from '../../theme/types';
import { buildShareUrl } from '../../theme/urlSync';

interface ExportDialogProps {
  theme: ThemeConfig;
  onImportTheme: (next: ThemeConfig) => void;
  onClose: () => void;
}

interface ColorEntry {
  label: string;
  color: string;
  original: string;
  changed: boolean;
}

export default function ExportDialog({ theme, onImportTheme, onClose }: ExportDialogProps) {
  const [tab, setTab] = useState<'summary' | 'json' | 'css' | 'import'>('summary');
  const [onlyChanged, setOnlyChanged] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string>('');
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState('');

  const resolved = resolveThemeColors(theme);
  const originalResolved = resolveThemeColors(ORIGINAL_THEME);

  const norm = (hex: string) => hex.trim().toLowerCase();

  const colorEntries: ColorEntry[] = [
    {
      label: 'Fondo Modal',
      color: resolved.modalSurface,
      original: originalResolved.modalSurface,
    },
    {
      label: 'Secciones Internas',
      color: resolved.modalInnerSurface,
      original: originalResolved.modalInnerSurface,
    },
    {
      label: 'Sub-secciones',
      color: resolved.modalSubSurface,
      original: originalResolved.modalSubSurface,
    },
    {
      label: 'Bordes Modal',
      color: resolved.modalBorder,
      original: originalResolved.modalBorder,
    },
    {
      label: 'Acento / Destacado',
      color: resolved.modalAccent,
      original: originalResolved.modalAccent,
    },
    {
      label: 'Texto Principal Modal',
      color: resolved.modalTextMain,
      original: originalResolved.modalTextMain,
    },
    {
      label: 'Texto Secundario Modal',
      color: resolved.modalTextMuted,
      original: originalResolved.modalTextMuted,
    },
    {
      label: 'Color Premio / Ganador',
      color: theme.modal.winColor,
      original: ORIGINAL_THEME.modal.winColor,
    },
    {
      label: 'Botón "En silencio"',
      color: theme.modal.secondaryBtn,
      original: ORIGINAL_THEME.modal.secondaryBtn,
    },
    {
      label: 'Botones HUD (Fondo)',
      color: resolved.hudBgTop,
      original: originalResolved.hudBgTop,
    },
    {
      label: 'Botones HUD (Borde)',
      color: theme.buttons.hudBorder,
      original: ORIGINAL_THEME.buttons.hudBorder,
    },
    {
      label: 'Color Íconos Botones',
      color: theme.buttons.hudIconColor,
      original: ORIGINAL_THEME.buttons.hudIconColor,
    },
    {
      label: 'Aro Botón Jugar',
      color: theme.buttons.spinRingColor,
      original: ORIGINAL_THEME.buttons.spinRingColor,
    },
    {
      label: 'Interior Botón Jugar',
      color: theme.buttons.spinBgTop,
      original: ORIGINAL_THEME.buttons.spinBgTop,
    },
    {
      label: 'Botones Sonido / Turbo',
      color: theme.buttons.sideBtnBgTop,
      original: ORIGINAL_THEME.buttons.sideBtnBgTop,
    },
    {
      label: 'Color Turbo Activo',
      color: theme.buttons.turboActiveColor,
      original: ORIGINAL_THEME.buttons.turboActiveColor,
    },
    {
      label: 'Fondo Apuesta / Resultado',
      color: theme.buttons.panelBg,
      original: ORIGINAL_THEME.buttons.panelBg,
    },
    {
      label: 'Botones − / + Apuesta',
      color: theme.buttons.betBtnBgTop,
      original: ORIGINAL_THEME.buttons.betBtnBgTop,
    },
    {
      label: 'Monto Resultado',
      color: theme.buttons.resultValueColor,
      original: ORIGINAL_THEME.buttons.resultValueColor,
    },
  ].map((entry) => ({
    ...entry,
    changed: norm(entry.color) !== norm(entry.original),
  }));

  const changedEntries = colorEntries.filter((e) => e.changed);
  const displayedColors = onlyChanged ? changedEntries : colorEntries;

  const iconChanges = [
    {
      label: 'Pantalla completa',
      value: theme.icons.fullscreen,
      changed: theme.icons.fullscreen !== ORIGINAL_THEME.icons.fullscreen,
    },
    {
      label: 'Información (i)',
      value: theme.icons.info,
      changed: theme.icons.info !== ORIGINAL_THEME.icons.info,
    },
    {
      label: 'Inicio (Home)',
      value: theme.icons.home,
      changed: theme.icons.home !== ORIGINAL_THEME.icons.home,
    },
  ];

  const changedSummaryText = [
    `Diseño: ${theme.name}`,
    `URL: ${buildShareUrl(theme)}`,
    '',
    'Colores cambiados:',
    ...(changedEntries.length > 0
      ? changedEntries.map((c) => `- ${c.label}: ${c.color} (antes ${c.original})`)
      : ['- Sin cambios respecto al tema original']),
    '',
    'Íconos elegidos:',
    ...iconChanges.map((i) => `- ${i.label}: ${i.value}${i.changed ? ' (cambiado)' : ''}`),
  ].join('\n');

  const jsonExport = JSON.stringify(
    {
      name: theme.name,
      changedColors: Object.fromEntries(changedEntries.map((c) => [c.label, c.color])),
      resolvedModalPalette: {
        modalSurface: resolved.modalSurface,
        modalInnerSurface: resolved.modalInnerSurface,
        modalSubSurface: resolved.modalSubSurface,
        modalBorder: resolved.modalBorder,
        modalTextMain: resolved.modalTextMain,
        modalTextMuted: resolved.modalTextMuted,
        modalAccent: resolved.modalAccent,
      },
      icons: {
        fullscreen: theme.icons.fullscreen,
        info: theme.icons.info,
        home: theme.icons.home,
      },
      config: theme,
    },
    null,
    2,
  );

  const cssExport = generateCssTokensExport(theme);
  const shareUrl = buildShareUrl(theme);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 2200);
    } catch {
      setCopiedKey('');
    }
  };

  const downloadFile = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    setImportError('');
    try {
      const parsed = JSON.parse(importText);
      const candidate = parsed?.config ?? parsed;
      if (!candidate || typeof candidate !== 'object' || !candidate.modal || !candidate.buttons) {
        setImportError('El JSON no tiene la estructura esperada (modal, buttons, icons).');
        return;
      }
      onImportTheme({
        name: candidate.name || theme.name,
        modal: { ...theme.modal, ...candidate.modal },
        buttons: { ...theme.buttons, ...candidate.buttons },
        icons: { ...theme.icons, ...(candidate.icons || {}) },
      });
      onClose();
    } catch {
      setImportError('JSON inválido. Revisa que hayas pegado el archivo completo.');
    }
  };

  const slug =
    theme.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'tema-el-gran-botin';

  return (
    <div className="studio-dialog-backdrop" onClick={onClose}>
      <div className="studio-dialog studio-dialog--wide" onClick={(e) => e.stopPropagation()}>
        <div className="studio-dialog-head">
          <div>
            <h3>Exportar / Compartir Selección</h3>
            <p>Copia la URL directa o revisa y copia todos los códigos de color elegidos.</p>
          </div>
          <button type="button" className="studio-close-btn" onClick={onClose} aria-label="Cerrar">
            Cerrar ✕
          </button>
        </div>

        <div className="studio-dialog-tabs">
          <button
            type="button"
            className={tab === 'summary' ? 'is-active' : ''}
            onClick={() => setTab('summary')}
          >
            Resumen visual
          </button>
          <button
            type="button"
            className={tab === 'json' ? 'is-active' : ''}
            onClick={() => setTab('json')}
          >
            JSON completo
          </button>
          <button
            type="button"
            className={tab === 'css' ? 'is-active' : ''}
            onClick={() => setTab('css')}
          >
            Variables CSS
          </button>
          <button
            type="button"
            className={tab === 'import' ? 'is-active' : ''}
            onClick={() => setTab('import')}
          >
            Importar JSON
          </button>
        </div>

        <div className="studio-dialog-body">
          {tab === 'summary' && (
            <div className="export-summary">
              <div className="export-share-box">
                <span className="export-share-label">Enlace directo con este diseño:</span>
                <div className="export-share-row">
                  <input type="text" readOnly value={shareUrl} className="export-share-input" />
                  <button
                    type="button"
                    className="top-btn top-btn--primary"
                    onClick={() => copyText('url', shareUrl)}
                  >
                    {copiedKey === 'url' ? '¡URL copiada!' : 'Copiar URL'}
                  </button>
                </div>
              </div>

              <div className="export-palette-bar">
                <div className="export-palette-filters">
                  <button
                    type="button"
                    className={`export-filter-btn ${!onlyChanged ? 'is-active' : ''}`}
                    onClick={() => setOnlyChanged(false)}
                  >
                    Todos ({colorEntries.length})
                  </button>
                  <button
                    type="button"
                    className={`export-filter-btn ${onlyChanged ? 'is-active' : ''}`}
                    onClick={() => setOnlyChanged(true)}
                  >
                    Solo cambiados ({changedEntries.length})
                  </button>
                </div>

                <button
                  type="button"
                  className="export-copy-summary-btn"
                  onClick={() => copyText('summary', changedSummaryText)}
                >
                  {copiedKey === 'summary' ? '✓ ¡Resumen copiado!' : 'Copiar lista de cambios'}
                </button>
              </div>

              {displayedColors.length === 0 ? (
                <div className="export-empty-note">
                  Todavía no hay colores distintos al diseño original de El Gran Botín.
                </div>
              ) : (
                <div className="export-palette-grid">
                  {displayedColors.map((swatch) => (
                    <button
                      type="button"
                      className={`export-swatch-card ${swatch.changed ? 'is-changed' : ''}`}
                      key={swatch.label}
                      onClick={() => copyText(`hex-${swatch.label}`, swatch.color)}
                      title="Clic para copiar código hexadecimal"
                    >
                      <span className="export-swatch-dot" style={{ background: swatch.color }} />
                      <div className="export-swatch-meta">
                        <div className="export-swatch-title-row">
                          <strong>{swatch.label}</strong>
                          {swatch.changed && <span className="export-changed-tag">Cambiado</span>}
                        </div>
                        <code>
                          {copiedKey === `hex-${swatch.label}` ? '¡Copiado!' : swatch.color}
                        </code>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <div className="export-icons-summary">
                <h4>Íconos seleccionados</h4>
                <div className="export-icons-pills">
                  {iconChanges.map((item) => (
                    <span key={item.label} className={item.changed ? 'is-changed' : ''}>
                      {item.label}: <b>{item.value}</b>
                      {item.changed ? ' · Cambiado' : ''}
                    </span>
                  ))}
                  <span>
                    Forma botones: <b>{theme.buttons.hudShape}</b>
                  </span>
                </div>
              </div>
            </div>
          )}

          {tab === 'json' && (
            <div className="export-code-wrap">
              <div className="export-code-actions">
                <button
                  type="button"
                  className="top-btn"
                  onClick={() => copyText('json', jsonExport)}
                >
                  {copiedKey === 'json' ? '¡Copiado!' : 'Copiar JSON'}
                </button>
                <button
                  type="button"
                  className="top-btn top-btn--primary"
                  onClick={() => downloadFile(`${slug}.json`, jsonExport, 'application/json')}
                >
                  Descargar .json
                </button>
              </div>
              <pre className="export-code">{jsonExport}</pre>
            </div>
          )}

          {tab === 'css' && (
            <div className="export-code-wrap">
              <div className="export-code-actions">
                <button
                  type="button"
                  className="top-btn"
                  onClick={() => copyText('css', cssExport)}
                >
                  {copiedKey === 'css' ? '¡Copiado!' : 'Copiar CSS'}
                </button>
                <button
                  type="button"
                  className="top-btn top-btn--primary"
                  onClick={() => downloadFile(`${slug}-tokens.css`, cssExport, 'text/css')}
                >
                  Descargar tokens.css
                </button>
              </div>
              <pre className="export-code">{cssExport}</pre>
            </div>
          )}

          {tab === 'import' && (
            <div className="export-code-wrap">
              <p className="export-import-help">
                Pega un JSON exportado previamente para restaurar la propuesta:
              </p>
              <textarea
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder='{ "name": "...", "config": { ... } }'
                className="export-textarea"
              />
              {importError && <p className="export-error">{importError}</p>}
              <div className="export-code-actions">
                <button type="button" className="top-btn top-btn--primary" onClick={handleImport}>
                  Cargar configuración
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
