import { useState } from 'react';
import {
  FULLSCREEN_ICON_OPTIONS,
  HOME_ICON_OPTIONS,
  INFO_ICON_OPTIONS,
  renderFullscreenIcon,
  renderHomeIcon,
  renderInfoIcon,
} from '../../icons/iconLibrary';
import { darkenHex, isLightColor, lightenHex } from '../../theme/colorUtils';
import { THEME_PRESETS } from '../../theme/presets';
import { resolveThemeColors } from '../../theme/resolveThemeCssVars';
import type {
  ButtonSurfaceStyle,
  HudShape,
  IconConfig,
  ModalThemeConfig,
  PreviewStageMode,
  SpinButtonStyle,
  ThemeConfig,
  UiButtonsThemeConfig,
} from '../../theme/types';
import SimpleColorPicker, {
  ACCENT_SWATCHES,
  BUTTON_BG_SWATCHES,
  ICON_COLOR_SWATCHES,
  INNER_LIGHT_SWATCHES,
  MODAL_BG_SWATCHES,
} from './SimpleColorPicker';

export type EditorStep = 'modals' | 'buttons';

interface EditorSidebarProps {
  theme: ThemeConfig;
  activeStep: EditorStep;
  onStepChange: (step: EditorStep) => void;
  onChange: (updater: (prev: ThemeConfig) => ThemeConfig) => void;
  onSelectPreset: (preset: ThemeConfig) => void;
  onRequestPreview: (mode: PreviewStageMode) => void;
  onOpenExport: () => void;
}

const SPIN_RING_SWATCHES = [
  { hex: '#f5cb42', label: 'Dorado original' },
  { hex: '#2f7df6', label: 'Azul brillante' },
  { hex: '#16a34a', label: 'Verde esmeralda' },
  { hex: '#e11d48', label: 'Rojo rubí' },
  { hex: '#9333ea', label: 'Morado' },
  { hex: '#06b6d4', label: 'Turquesa' },
  { hex: '#f97316', label: 'Naranjo' },
  { hex: '#e2e8f0', label: 'Plateado' },
];

export default function EditorSidebar({
  theme,
  activeStep,
  onStepChange,
  onChange,
  onSelectPreset,
  onRequestPreview,
  onOpenExport,
}: EditorSidebarProps) {
  const [showModalAdvanced, setShowModalAdvanced] = useState(false);
  const [showButtonAdvanced, setShowButtonAdvanced] = useState(false);

  const resolved = resolveThemeColors(theme);

  const updateModal = (patch: Partial<ModalThemeConfig>) => {
    onChange((prev) => ({
      ...prev,
      modal: { ...prev.modal, ...patch },
    }));
  };

  const updateButtons = (patch: Partial<UiButtonsThemeConfig>) => {
    onChange((prev) => ({
      ...prev,
      buttons: { ...prev.buttons, ...patch },
    }));
  };

  const updateIcons = (patch: Partial<IconConfig>) => {
    onChange((prev) => ({
      ...prev,
      icons: { ...prev.icons, ...patch },
    }));
    onRequestPreview('game');
  };

  // Calcula una paleta completa y armónica para todos los UIButtons a partir de un color base
  const buildButtonColorsFromBase = (
    baseHex: string,
    includePanelsAndSpin = false,
  ): Partial<UiButtonsThemeConfig> => {
    const isLight = isLightColor(baseHex);
    const top = includePanelsAndSpin
      ? isLight
        ? lightenHex(baseHex, 4)
        : lightenHex(baseHex, 7)
      : baseHex;
    const bottom = darkenHex(top, isLight ? 10 : 12);
    const border = isLight ? darkenHex(baseHex, 18) : lightenHex(baseHex, 18);
    const autoIcon = isLight ? '#1e293b' : '#ffffff';

    const patch: Partial<UiButtonsThemeConfig> = {
      hudBgTop: top,
      hudAutoGradient: true,
      hudBgBottom: bottom,
      hudBorder: border,
      hudIconColor: autoIcon,
      sideBtnBgTop: top,
      sideBtnBgBottom: bottom,
      sideBtnBorder: border,
      sideBtnIconColor: autoIcon,
      betBtnBgTop: lightenHex(top, 4),
      betBtnBgBottom: bottom,
      betBtnBorder: border,
      betBtnIconColor: autoIcon,
    };

    if (includePanelsAndSpin) {
      patch.spinBgTop = lightenHex(baseHex, 10);
      patch.spinBgBottom = darkenHex(baseHex, 8);
      patch.spinTextColor = autoIcon;
      patch.panelBg = darkenHex(baseHex, isLight ? 6 : 4);
      patch.panelBorder = isLight ? darkenHex(baseHex, 24) : lightenHex(baseHex, 28);
    }

    return patch;
  };

  const applyUnifiedButtonBg = (baseHex: string) => {
    updateButtons({
      syncWithModal: false,
      ...buildButtonColorsFromBase(baseHex, false),
    });
  };

  const applyUnifiedButtonIconColor = (iconHex: string) => {
    updateButtons({
      hudIconColor: iconHex,
      sideBtnIconColor: iconHex,
      betBtnIconColor: iconHex,
      spinTextColor: iconHex,
    });
  };

  const applyUnifiedSpinAccent = (accentHex: string) => {
    updateButtons({
      spinRingColor: accentHex,
      spinArrowColor: lightenHex(accentHex, 8),
      spinPulseColor: accentHex,
      turboActiveColor: accentHex,
      hudActiveGlow: accentHex,
    });
  };

  const handleToggleSyncButtons = (enabled: boolean) => {
    onChange((prev) => ({
      ...prev,
      buttons: {
        ...prev.buttons,
        syncWithModal: enabled,
        ...(enabled ? buildButtonColorsFromBase(prev.modal.surface, true) : {}),
      },
    }));
  };

  const handleSelectModalSurface = (hex: string) => {
    onChange((prev) => ({
      ...prev,
      modal: {
        ...prev.modal,
        surface: hex,
        autoText: true,
        autoBorder: true,
      },
      buttons: prev.buttons.syncWithModal
        ? {
            ...prev.buttons,
            ...buildButtonColorsFromBase(hex, true),
          }
        : prev.buttons,
    }));
  };

  const lightnessLevel =
    theme.modal.innerLightenAmount <= 6
      ? 'soft'
      : theme.modal.innerLightenAmount <= 11
        ? 'medium'
        : 'bright';

  return (
    <aside className="studio-sidebar">
      {/* Navegación clara en 2 pasos */}
      <nav className="step-nav" aria-label="Pasos de personalización">
        <button
          type="button"
          className={`step-nav-btn ${activeStep === 'modals' ? 'is-active' : ''}`}
          onClick={() => onStepChange('modals')}
        >
          <span className="step-num">1</span>
          <span className="step-label">Ventanas</span>
        </button>
        <button
          type="button"
          className={`step-nav-btn ${activeStep === 'buttons' ? 'is-active' : ''}`}
          onClick={() => onStepChange('buttons')}
        >
          <span className="step-num">2</span>
          <span className="step-label">Botones</span>
        </button>
      </nav>

      {/* Área de controles */}
      <div className="sidebar-scroll">
        {/* ══════════════ PASO 1: VENTANAS (MODALES) ══════════════ */}
        {activeStep === 'modals' && (
          <div className="step-content">
            <section className="easy-card easy-card--presets">
              <div className="easy-card-title">Estilos listos para probar</div>
              <p className="easy-card-help">
                Toca cualquiera para ver cómo queda y luego cámbialo a tu gusto.
              </p>
              <div className="presets-grid">
                {THEME_PRESETS.map((preset) => {
                  const isCurrent = theme.name === preset.config.name;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={`preset-card ${isCurrent ? 'is-active' : ''}`}
                      onClick={() => onSelectPreset(structuredClone(preset.config))}
                    >
                      <span className="preset-dots">
                        {preset.swatches.map((hex, i) => (
                          <span key={i} className="preset-dot" style={{ backgroundColor: hex }} />
                        ))}
                      </span>
                      <span className="preset-label">{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="easy-card">
              <div className="easy-card-title">Color de las ventanas</div>
              <SimpleColorPicker
                label="Color principal del fondo"
                description="Cambia el fondo de Cómo Ganar, Historial, Reglamento, Ajustes y Compra."
                value={theme.modal.surface}
                swatches={MODAL_BG_SWATCHES}
                onChange={handleSelectModalSurface}
              />

              <button
                type="button"
                role="switch"
                aria-checked={theme.buttons.syncWithModal}
                className={`sync-toggle-card ${theme.buttons.syncWithModal ? 'is-on' : ''}`}
                onClick={() => handleToggleSyncButtons(!theme.buttons.syncWithModal)}
              >
                <div className="sync-toggle-copy">
                  <strong>Usar este mismo color en los botones</strong>
                  <span>
                    {theme.buttons.syncWithModal
                      ? 'Activado: los botones cambian automáticamente junto con la ventana.'
                      : 'Actívalo si quieres que todos los botones tengan el mismo color.'}
                  </span>
                </div>
                <span className="sync-switch-track" aria-hidden="true">
                  <span className="sync-switch-thumb" />
                </span>
              </button>
            </section>

            <section className="easy-card easy-card--featured">
              <div className="easy-card-title">Recuadros de adentro (más claros)</div>
              <p className="easy-card-help">
                Las tarjetas y secciones dentro de cada ventana se pueden aclarar solas o elegir un
                color distinto.
              </p>

              <div className="tone-compare-bar">
                <div className="tone-compare-box" style={{ backgroundColor: resolved.modalSurface }}>
                  <span style={{ color: resolved.modalTextMain }}>Fondo ventana</span>
                </div>
                <div className="tone-compare-arrow" aria-hidden="true">→</div>
                <div className="tone-compare-box" style={{ backgroundColor: resolved.modalInnerSurface }}>
                  <span style={{ color: resolved.modalTextMain }}>Recuadros internos</span>
                </div>
              </div>

              <div className="choice-row-2">
                <button
                  type="button"
                  className={`big-choice-btn ${theme.modal.autoInnerSurface ? 'is-active' : ''}`}
                  onClick={() => updateModal({ autoInnerSurface: true, autoSubSurface: true })}
                >
                  Automático
                  <small>Un poco más claro</small>
                </button>
                <button
                  type="button"
                  className={`big-choice-btn ${!theme.modal.autoInnerSurface ? 'is-active' : ''}`}
                  onClick={() =>
                    updateModal({
                      autoInnerSurface: false,
                      innerSurface: resolved.modalInnerSurface,
                    })
                  }
                >
                  Elegir a mano
                  <small>Cualquier color</small>
                </button>
              </div>

              {theme.modal.autoInnerSurface ? (
                <div className="lightness-presets">
                  <span className="simple-field-label">¿Qué tan claros los recuadros?</span>
                  <div className="choice-row-3">
                    <button
                      type="button"
                      className={`med-choice-btn ${lightnessLevel === 'soft' ? 'is-active' : ''}`}
                      onClick={() => updateModal({ innerLightenAmount: 5 })}
                    >
                      Suave
                    </button>
                    <button
                      type="button"
                      className={`med-choice-btn ${lightnessLevel === 'medium' ? 'is-active' : ''}`}
                      onClick={() => updateModal({ innerLightenAmount: 9 })}
                    >
                      Medio
                    </button>
                    <button
                      type="button"
                      className={`med-choice-btn ${lightnessLevel === 'bright' ? 'is-active' : ''}`}
                      onClick={() => updateModal({ innerLightenAmount: 15 })}
                    >
                      Más claro
                    </button>
                  </div>
                </div>
              ) : (
                <SimpleColorPicker
                  label="Color de los recuadros internos"
                  value={resolved.modalInnerSurface}
                  swatches={INNER_LIGHT_SWATCHES}
                  onChange={(innerSurface) =>
                    updateModal({ autoInnerSurface: false, innerSurface })
                  }
                />
              )}
            </section>

            <section className="easy-card">
              <div className="easy-card-title">Color destacado en ventanas</div>
              <SimpleColorPicker
                label="Botón Aceptar y pestaña activa"
                description="También resalta los premios por figura y títulos de artículos."
                value={theme.modal.accent}
                swatches={ACCENT_SWATCHES}
                onChange={(accent) => updateModal({ accent })}
              />
            </section>

            <section className="easy-card easy-card--optional">
              <button
                type="button"
                className="optional-toggle-btn"
                aria-expanded={showModalAdvanced}
                onClick={() => setShowModalAdvanced((v) => !v)}
              >
                <span>Más opciones de las ventanas</span>
                <span className="optional-chevron">{showModalAdvanced ? '▲' : '▼'}</span>
              </button>

              {showModalAdvanced && (
                <div className="optional-body">
                  <SimpleColorPicker
                    label="Sub-recuadros (artículos y filas alternas)"
                    value={resolved.modalSubSurface}
                    swatches={INNER_LIGHT_SWATCHES}
                    onChange={(subSurface) =>
                      updateModal({ autoSubSurface: false, subSurface })
                    }
                  />
                  {!theme.modal.autoSubSurface && (
                    <button
                      type="button"
                      className="link-reset-btn"
                      onClick={() => updateModal({ autoSubSurface: true })}
                    >
                      Volver a sub-recuadros automáticos
                    </button>
                  )}

                  <SimpleColorPicker
                    label="Color de los bordes"
                    value={resolved.modalBorder}
                    swatches={ICON_COLOR_SWATCHES}
                    onChange={(border) => updateModal({ autoBorder: false, border })}
                  />

                  <SimpleColorPicker
                    label="Color de las letras principales"
                    value={resolved.modalTextMain}
                    swatches={ICON_COLOR_SWATCHES}
                    onChange={(textMain) => updateModal({ autoText: false, textMain })}
                  />

                  <SimpleColorPicker
                    label="Color de texto secundario"
                    value={resolved.modalTextMuted}
                    swatches={ICON_COLOR_SWATCHES}
                    onChange={(textMuted) => updateModal({ autoText: false, textMuted })}
                  />

                  <SimpleColorPicker
                    label="Color de montos ganadores"
                    value={theme.modal.winColor}
                    swatches={ACCENT_SWATCHES}
                    onChange={(winColor) => updateModal({ winColor })}
                  />

                  <SimpleColorPicker
                    label='Botón "En silencio"'
                    value={theme.modal.secondaryBtn}
                    swatches={BUTTON_BG_SWATCHES}
                    onChange={(secondaryBtn) => updateModal({ secondaryBtn })}
                  />
                </div>
              )}
            </section>
          </div>
        )}

        {/* ══════════════ PASO 2: BOTONES Y DIBUJOS DE LOS 3 ÍCONOS ══════════════ */}
        {activeStep === 'buttons' && (
          <div className="step-content">
            <section className="easy-card">
              <div className="easy-card-title">Color de los botones</div>

              <button
                type="button"
                role="switch"
                aria-checked={theme.buttons.syncWithModal}
                className={`sync-toggle-card ${theme.buttons.syncWithModal ? 'is-on' : ''}`}
                onClick={() => handleToggleSyncButtons(!theme.buttons.syncWithModal)}
              >
                <div className="sync-toggle-copy">
                  <strong>Mismo color que las ventanas</strong>
                  <span>
                    {theme.buttons.syncWithModal
                      ? 'Activado: siguen el color del modal. Si eliges un color abajo, se separan.'
                      : 'Toca aquí para igualar los botones al color actual de la ventana.'}
                  </span>
                </div>
                <span className="sync-switch-track" aria-hidden="true">
                  <span className="sync-switch-thumb" />
                </span>
              </button>

              <SimpleColorPicker
                label="Fondo de botones"
                description="Cambia Inicio, Pantalla Completa, Info, Sonido, Rápido y botones − / +."
                value={theme.buttons.hudBgTop}
                swatches={BUTTON_BG_SWATCHES}
                onChange={applyUnifiedButtonBg}
              />

              <div className="easy-divider" />

              <SimpleColorPicker
                label="Color de los íconos"
                description="Color del dibujo dentro de cada botón."
                value={theme.buttons.hudIconColor}
                swatches={ICON_COLOR_SWATCHES}
                onChange={applyUnifiedButtonIconColor}
              />
            </section>

            {/* Dibujo de los 3 íconos solicitados: Pantalla completa, i y Home */}
            <section className="easy-card easy-card--featured">
              <div className="easy-card-title">Dibujo de los 3 botones superiores</div>
              <p className="easy-card-help">
                Elige el dibujo que prefieras para Pantalla completa, Información (i) e Inicio.
              </p>

              <div className="icon-group">
                <span className="simple-field-label">Pantalla completa</span>
                <div className="icon-choice-grid">
                  {FULLSCREEN_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.fullscreen === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ fullscreen: opt.id })}
                    >
                      <span className="big-icon-glyph">
                        {renderFullscreenIcon(opt.id, false, 26)}
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="icon-group">
                <span className="simple-field-label">Botón Información (i)</span>
                <div className="icon-choice-grid">
                  {INFO_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.info === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ info: opt.id })}
                    >
                      <span className="big-icon-glyph">{renderInfoIcon(opt.id, 25)}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="icon-group">
                <span className="simple-field-label">Botón Inicio (Home)</span>
                <div className="icon-choice-grid">
                  {HOME_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.home === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ home: opt.id })}
                    >
                      <span className="big-icon-glyph">{renderHomeIcon(opt.id, 26)}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="easy-card">
              <div className="easy-card-title">Botón grande «Jugar»</div>
              <SimpleColorPicker
                label="Color del borde y flechas"
                description="También ilumina el botón Rápido (Turbo) cuando está encendido."
                value={theme.buttons.spinRingColor}
                swatches={SPIN_RING_SWATCHES}
                onChange={applyUnifiedSpinAccent}
              />

              <div className="easy-divider" />

              <SimpleColorPicker
                label="Fondo interior del botón Jugar"
                value={theme.buttons.spinBgTop}
                swatches={BUTTON_BG_SWATCHES}
                onChange={(hex) =>
                  updateButtons({
                    spinBgTop: hex,
                    spinBgBottom: darkenHex(hex, 20),
                  })
                }
              />
            </section>

            <section className="easy-card">
              <div className="easy-card-title">Forma y cajas de apuesta</div>
              <div className="choice-row-3">
                {(
                  [
                    ['rounded', 'Redondeados'],
                    ['soft-square', 'Cuadrados'],
                    ['circle', 'Circulares'],
                  ] as [HudShape, string][]
                ).map(([shape, label]) => (
                  <button
                    key={shape}
                    type="button"
                    className={`med-choice-btn ${theme.buttons.hudShape === shape ? 'is-active' : ''}`}
                    onClick={() => updateButtons({ hudShape: shape })}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="easy-divider" />

              <SimpleColorPicker
                label="Fondo de Apuesta y Resultado"
                description="Color de las dos cajas inferiores donde salen los montos."
                value={theme.buttons.panelBg}
                swatches={MODAL_BG_SWATCHES}
                onChange={(panelBg) =>
                  updateButtons({
                    panelBg,
                    panelBorder: lightenHex(panelBg, 35),
                  })
                }
              />
            </section>

            <section className="easy-card easy-card--optional">
              <button
                type="button"
                className="optional-toggle-btn"
                aria-expanded={showButtonAdvanced}
                onClick={() => setShowButtonAdvanced((v) => !v)}
              >
                <span>Editar cada botón por separado</span>
                <span className="optional-chevron">{showButtonAdvanced ? '▲' : '▼'}</span>
              </button>

              {showButtonAdvanced && (
                <div className="optional-body">
                  <div>
                    <span className="simple-field-label">Estilo de superficie</span>
                    <div className="choice-row-2" style={{ marginTop: 8 }}>
                      {(
                        [
                          ['gradient3d', 'Clásico 3D'],
                          ['flat', 'Color liso'],
                          ['glass', 'Translúcido'],
                          ['neon', 'Borde brillante'],
                        ] as [ButtonSurfaceStyle, string][]
                      ).map(([style, label]) => (
                        <button
                          key={style}
                          type="button"
                          className={`med-choice-btn ${theme.buttons.surfaceStyle === style ? 'is-active' : ''}`}
                          onClick={() => updateButtons({ surfaceStyle: style })}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="simple-field-label">Estilo del aro Jugar</span>
                    <div className="choice-row-3" style={{ marginTop: 8 }}>
                      {(
                        [
                          ['classic-gold', 'Clásico'],
                          ['minimal-ring', 'Sencillo'],
                          ['double-halo', 'Doble aro'],
                        ] as [SpinButtonStyle, string][]
                      ).map(([style, label]) => (
                        <button
                          key={style}
                          type="button"
                          className={`med-choice-btn ${theme.buttons.spinStyle === style ? 'is-active' : ''}`}
                          onClick={() => updateButtons({ spinStyle: style })}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <SimpleColorPicker
                    label="Borde de botones superiores"
                    value={theme.buttons.hudBorder}
                    swatches={SPIN_RING_SWATCHES}
                    onChange={(hudBorder) => updateButtons({ hudBorder })}
                  />

                  <SimpleColorPicker
                    label="Botones Sonido y Rápido"
                    value={theme.buttons.sideBtnBgTop}
                    swatches={BUTTON_BG_SWATCHES}
                    onChange={(hex) =>
                      updateButtons({
                        sideBtnBgTop: hex,
                        sideBtnBgBottom: darkenHex(hex, 15),
                      })
                    }
                  />

                  <SimpleColorPicker
                    label="Botones − y + de Apuesta"
                    value={theme.buttons.betBtnBgTop}
                    swatches={BUTTON_BG_SWATCHES}
                    onChange={(hex) =>
                      updateButtons({
                        betBtnBgTop: hex,
                        betBtnBgBottom: darkenHex(hex, 15),
                      })
                    }
                  />

                  <SimpleColorPicker
                    label="Color monto de Resultado"
                    value={theme.buttons.resultValueColor}
                    swatches={SPIN_RING_SWATCHES}
                    onChange={(resultValueColor) => updateButtons({ resultValueColor })}
                  />
                </div>
              )}
            </section>
          </div>
        )}
      </div>

      {/* Pie guiado en 2 pasos */}
      <div className="sidebar-footer">
        {activeStep === 'modals' ? (
          <button
            type="button"
            className="step-footer-btn step-footer-btn--primary"
            onClick={() => onStepChange('buttons')}
          >
            Siguiente: Elegir botones →
          </button>
        ) : (
          <div className="step-footer-split">
            <button
              type="button"
              className="step-footer-btn"
              onClick={() => onStepChange('modals')}
            >
              ← Ventanas
            </button>
            <button
              type="button"
              className="step-footer-btn step-footer-btn--success"
              onClick={onOpenExport}
            >
              Listo · Enviar diseño ✓
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
