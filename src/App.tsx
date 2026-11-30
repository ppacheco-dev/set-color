import { useEffect, useState } from 'react';
import EditorSidebar, { type EditorStep } from './components/studio/EditorSidebar';
import ExportDialog from './components/studio/ExportDialog';
import PreviewStage from './components/studio/PreviewStage';
import { ORIGINAL_THEME } from './theme/presets';
import type { PreviewStageMode, ThemeConfig } from './theme/types';
import { buildShareUrl, loadInitialTheme, persistThemeToStorage } from './theme/urlSync';

export default function App() {
  const [theme, setTheme] = useState<ThemeConfig>(() => loadInitialTheme());
  const [activeStep, setActiveStep] = useState<EditorStep>('modals');
  const [stageMode, setStageMode] = useState<PreviewStageMode>('modal-howToWin');
  const [isComparingOriginal, setIsComparingOriginal] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    persistThemeToStorage(theme);
  }, [theme]);

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(buildShareUrl(theme));
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setIsExportOpen(true);
    }
  };

  const handleStepChange = (step: EditorStep) => {
    setActiveStep(step);
    if (step === 'modals' && !stageMode.startsWith('modal-')) {
      setStageMode('modal-howToWin');
    } else if (step === 'buttons' && stageMode.startsWith('modal-')) {
      setStageMode('game');
    }
  };

  const handleReset = () => {
    setTheme(structuredClone(ORIGINAL_THEME));
    setIsComparingOriginal(false);
  };

  const displayedTheme = isComparingOriginal ? ORIGINAL_THEME : theme;

  return (
    <div className="studio-shell">
      <header className="studio-topbar">
        <div className="studio-brand">
          <div className="studio-brand-mark" aria-hidden="true">
            GB
          </div>
          <div className="studio-brand-text">
            <span className="studio-brand-title">El Gran Botín · Elegir Colores e Íconos</span>
            <span className="studio-brand-sub">
              Cambia los colores a la izquierda y mira el resultado a la derecha
            </span>
          </div>
        </div>

        <div className="studio-topbar-actions">
          <button
            type="button"
            className={`top-btn ${isComparingOriginal ? 'is-active' : ''}`}
            onClick={() => setIsComparingOriginal((c) => !c)}
          >
            {isComparingOriginal ? 'Ver mi diseño' : 'Ver original'}
          </button>

          <button type="button" className="top-btn" onClick={handleReset}>
            Reiniciar
          </button>

          <button type="button" className="top-btn" onClick={handleCopyShareLink}>
            {copiedLink ? '¡URL copiada!' : 'Copiar URL'}
          </button>

          <button
            type="button"
            className="top-btn top-btn--primary"
            onClick={() => setIsExportOpen(true)}
          >
            Exportar selección
          </button>
        </div>
      </header>

      <div className="studio-workspace">
        <EditorSidebar
          theme={theme}
          activeStep={activeStep}
          onStepChange={handleStepChange}
          onChange={(updater) => {
            setIsComparingOriginal(false);
            setTheme(updater);
          }}
          onSelectPreset={(preset) => {
            setIsComparingOriginal(false);
            setTheme(preset);
          }}
          onRequestPreview={(mode) => setStageMode(mode)}
          onOpenExport={() => setIsExportOpen(true)}
        />

        <PreviewStage
          theme={displayedTheme}
          isComparingOriginal={isComparingOriginal}
          stageMode={stageMode}
          onStageModeChange={setStageMode}
        />
      </div>

      {isExportOpen && (
        <ExportDialog
          theme={theme}
          onImportTheme={(next) => {
            setIsComparingOriginal(false);
            setTheme(next);
          }}
          onClose={() => setIsExportOpen(false)}
        />
      )}
    </div>
  );
}
