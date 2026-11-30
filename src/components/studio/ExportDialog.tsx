import { useState } from 'react';
import { generateCssTokensExport, resolveThemeColors } from '../../theme/resolveThemeCssVars';
import type { ThemeConfig } from '../../theme/types';
import { buildShareUrl } from '../../theme/urlSync';

interface ExportDialogProps {
  theme: ThemeConfig;
  onImportTheme: (next: ThemeConfig) => void;
  onClose: () => void;
}

export default function ExportDialog({ theme, onImportTheme, onClose }: ExportDialogProps) {
  const [copiedKey, setCopiedKey] = useState<string>('');
  const [showTech, setShowTech] = useState(false);
  const [techTab, setTechTab] = useState<'json' | 'css' | 'import'>('json');
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState('');

  const resolved = resolveThemeColors(theme);
  const jsonExport = JSON.stringify(
    {
      name: theme.name,
      resolvedModalPalette: {
        modalSurface: resolved.modalSurface,
        modalInnerSurface: resolved.modalInnerSurface,
        modalSubSurface: resolved.modalSubSurface,
        modalBorder: resolved.modalBorder,
        modalTextMain: resolved.modalTextMain,
        modalTextMuted: resolved.modalTextMuted,
        modalAccent: resolved.modalAccent,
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
      window.setTimeout(() => setCopiedKey(''), 2800);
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
        setImportError('El archivo pegado no corresponde a un diseño guardado.');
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
      setImportError('No se pudo leer el texto pegado.');
    }
  };

  const slug =
    theme.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'mi-diseno-el-gran-botin';

  return (
    <div className="studio-dialog-backdrop" onClick={onClose}>
      <div className="studio-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="studio-dialog-head">
          <div>
            <h3>Guardar y enviar tu diseño</h3>
            <p>Elige la opción más cómoda para compartir los colores e íconos elegidos.</p>
          </div>
          <button type="button" className="studio-close-btn" onClick={onClose} aria-label="Cerrar">
            Cerrar ✕
          </button>
        </div>

        <div className="studio-dialog-body">
          {/* Resumen visual de colores elegidos */}
          <div className="export-visual-strip">
            {[
              { label: 'Ventana', color: resolved.modalSurface },
              { label: 'Recuadros', color: resolved.modalInnerSurface },
              { label: 'Destacado', color: resolved.modalAccent },
              { label: 'Botones', color: resolved.hudBgTop },
              { label: 'Botón Jugar', color: theme.buttons.spinRingColor },
            ].map((item) => (
              <div className="export-visual-chip" key={item.label}>
                <span className="export-visual-dot" style={{ backgroundColor: item.color }} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          {/* 2 acciones grandes y simples */}
          <div className="export-easy-actions">
            <button
              type="button"
              className="export-big-btn export-big-btn--primary"
              onClick={() => copyText('url', shareUrl)}
            >
              <strong>
                {copiedKey === 'url'
                  ? '✓ ¡Enlace copiado!'
                  : '1. Copiar enlace para enviar por WhatsApp o correo'}
              </strong>
              <span>
                {copiedKey === 'url'
                  ? 'Ahora solo pégalo en tu mensaje y envíalo.'
                  : 'Copia una dirección con todos tus colores e íconos guardados.'}
              </span>
            </button>

            <button
              type="button"
              className="export-big-btn"
              onClick={() => downloadFile(`${slug}.json`, jsonExport, 'application/json')}
            >
              <strong>2. Descargar archivo con mi diseño</strong>
              <span>Guarda un archivo en tu computador para enviarlo después.</span>
            </button>
          </div>

          {/* Sección técnica plegada por defecto para el desarrollador */}
          <div className="export-tech-box">
            <button
              type="button"
              className="optional-toggle-btn"
              aria-expanded={showTech}
              onClick={() => setShowTech((v) => !v)}
            >
              <span>Opciones técnicas (para el desarrollador)</span>
              <span className="optional-chevron">{showTech ? '▲' : '▼'}</span>
            </button>

            {showTech && (
              <div className="export-tech-body">
                <div className="export-tech-tabs">
                  <button
                    type="button"
                    className={techTab === 'json' ? 'is-active' : ''}
                    onClick={() => setTechTab('json')}
                  >
                    Código JSON
                  </button>
                  <button
                    type="button"
                    className={techTab === 'css' ? 'is-active' : ''}
                    onClick={() => setTechTab('css')}
                  >
                    Variables CSS
                  </button>
                  <button
                    type="button"
                    className={techTab === 'import' ? 'is-active' : ''}
                    onClick={() => setTechTab('import')}
                  >
                    Cargar JSON
                  </button>
                </div>

                {techTab === 'json' && (
                  <div className="export-code-wrap">
                    <button
                      type="button"
                      className="top-btn"
                      onClick={() => copyText('json', jsonExport)}
                    >
                      {copiedKey === 'json' ? '¡Copiado!' : 'Copiar JSON'}
                    </button>
                    <pre className="export-code">{jsonExport}</pre>
                  </div>
                )}

                {techTab === 'css' && (
                  <div className="export-code-wrap">
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        className="top-btn"
                        onClick={() => copyText('css', cssExport)}
                      >
                        {copiedKey === 'css' ? '¡Copiado!' : 'Copiar CSS'}
                      </button>
                      <button
                        type="button"
                        className="top-btn"
                        onClick={() => downloadFile(`${slug}-tokens.css`, cssExport, 'text/css')}
                      >
                        Descargar tokens.css
                      </button>
                    </div>
                    <pre className="export-code">{cssExport}</pre>
                  </div>
                )}

                {techTab === 'import' && (
                  <div className="export-code-wrap">
                    <textarea
                      value={importText}
                      onChange={(e) => setImportText(e.target.value)}
                      placeholder="Pega aquí el contenido del archivo .json..."
                      className="export-textarea"
                    />
                    {importError && <p className="export-error">{importError}</p>}
                    <button type="button" className="top-btn top-btn--primary" onClick={handleImport}>
                      Aplicar diseño pegado
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
