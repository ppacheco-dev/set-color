import { useState } from 'react';
import {
  BET_ADJUST_ICON_OPTIONS,
  BUY_AUTO_ICON_OPTIONS,
  BUY_MANUAL_ICON_OPTIONS,
  FULLSCREEN_ICON_OPTIONS,
  HOME_ICON_OPTIONS,
  INFO_ICON_OPTIONS,
  MODAL_CLOSE_ICON_OPTIONS,
  REPLAY_ICON_OPTIONS,
  SETTINGS_TAB_ICON_OPTIONS,
  SOUND_ICON_OPTIONS,
  SPIN_ICON_OPTIONS,
  TURBO_ICON_OPTIONS,
  renderBetAdjustGlyph,
  renderBuyAutoIcon,
  renderBuyManualIcon,
  renderFullscreenIcon,
  renderHomeIcon,
  renderInfoIcon,
  renderModalCloseIcon,
  renderReplayIcon,
  renderSettingsTabIcon,
  renderSoundIcon,
  renderTurboIcon,
} from '../../icons/iconLibrary';
import { darkenHex, isLightColor, lightenHex } from '../../theme/colorUtils';
import { ICON_PACKS, THEME_PRESETS } from '../../theme/presets';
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

export type EditorStep = 'modals' | 'buttons' | 'icons';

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

  const updateIcons = (patch: Partial<IconConfig>, previewTarget?: PreviewStageMode) => {
    onChange((prev) => ({
      ...prev,
      icons: { ...prev.icons, ...patch },
    }));
    if (previewTarget) {
      onRequestPreview(previewTarget);
    }
  };

  // Cambia el color de todos los botones juntos de forma armónica y simple
  const applyUnifiedButtonBg = (baseHex: string) => {
    const bottom = darkenHex(baseHex, 14);
    const border = isLightColor(baseHex) ? darkenHex(baseHex, 18) : lightenHex(baseHex, 16);
    const autoIcon = isLightColor(baseHex) ? '#1e293b' : '#ffffff';
    updateButtons({
      hudBgTop: baseHex,
      hudAutoGradient: true,
      hudBgBottom: bottom,
      hudBorder: border,
      hudIconColor: autoIcon,
      sideBtnBgTop: baseHex,
      sideBtnBgBottom: bottom,
      sideBtnBorder: border,
      sideBtnIconColor: autoIcon,
      betBtnBgTop: lightenHex(baseHex, 4),
      betBtnBgBottom: bottom,
      betBtnBorder: border,
      betBtnIconColor: autoIcon,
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

  const handleSelectModalSurface = (hex: string) => {
    updateModal({
      surface: hex,
      autoText: true,
      autoBorder: true,
    });
  };

  const lightnessLevel =
    theme.modal.innerLightenAmount <= 6
      ? 'soft'
      : theme.modal.innerLightenAmount <= 11
        ? 'medium'
        : 'bright';

  return (
    <aside className="studio-sidebar">
      {/* Navegación clara en 3 pasos */}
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
        <button
          type="button"
          className={`step-nav-btn ${activeStep === 'icons' ? 'is-active' : ''}`}
          onClick={() => onStepChange('icons')}
        >
          <span className="step-num">3</span>
          <span className="step-label">Íconos</span>
        </button>
      </nav>

      {/* Área de controles con buen tamaño de letra */}
      <div className="sidebar-scroll">
        {/* Presets rápidos al inicio */}
        <section className="easy-card easy-card--presets">
          <div className="easy-card-title">Estilos listos para probar</div>
          <p className="easy-card-help">Toca cualquiera para ver cómo queda y luego cámbialo a tu gusto.</p>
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

        {/* ══════════════ PASO 1: VENTANAS (MODALES) ══════════════ */}
        {activeStep === 'modals' && (
          <div className="step-content">
            <section className="easy-card">
              <div className="easy-card-title">Color de las ventanas</div>
              <SimpleColorPicker
                label="Color principal del fondo"
                description="Cambia el fondo de Cómo Ganar, Historial, Reglamento, Ajustes y Compra."
                value={theme.modal.surface}
                swatches={MODAL_BG_SWATCHES}
                onChange={handleSelectModalSurface}
              />
            </section>

            <section className="easy-card easy-card--featured">
              <div className="easy-card-title">Recuadros de adentro (más claros)</div>
              <p className="easy-card-help">
                Las tarjetas y secciones dentro de cada ventana se pueden aclarar solas o elegir un
                color distinto.
              </p>

              {/* Muestra visual grande de ambos tonos */}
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

            {/* Ajuste fino opcional (cerrado por defecto para no abrumar) */}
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

        {/* ══════════════ PASO 2: BOTONES ══════════════ */}
        {activeStep === 'buttons' && (
          <div className="step-content">
            <section className="easy-card">
              <div className="easy-card-title">Color de los botones</div>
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
              <div className="easy-card-title">Forma de los botones</div>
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

            {/* Ajuste fino por separado (opcional) */}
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

        {/* ══════════════ PASO 3: ÍCONOS ══════════════ */}
        {activeStep === 'icons' && (
          <div className="step-content">
            <section className="easy-card">
              <div className="easy-card-title">Cambiar todos los íconos juntos</div>
              <div className="choice-row-3">
                {ICON_PACKS.map((pack) => (
                  <button
                    key={pack.id}
                    type="button"
                    className="med-choice-btn"
                    onClick={() => updateIcons(pack.icons)}
                  >
                    {pack.id === 'original'
                      ? 'Original'
                      : pack.id === 'modern-minimal'
                        ? 'Moderno'
                        : 'Llamativo'}
                  </button>
                ))}
              </div>
            </section>

            <section className="easy-card">
              <div className="easy-card-title">Íconos de los botones del juego</div>
              <p className="easy-card-help">
                Al tocar una opción, la pantalla derecha muestra el cambio al instante.
              </p>

              <div className="icon-group">
                <span className="simple-field-label">Botón Inicio</span>
                <div className="icon-choice-grid">
                  {HOME_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.home === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ home: opt.id }, 'game')}
                    >
                      <span className="big-icon-glyph">{renderHomeIcon(opt.id, 26)}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="icon-group">
                <span className="simple-field-label">Pantalla Completa</span>
                <div className="icon-choice-grid">
                  {FULLSCREEN_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.fullscreen === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ fullscreen: opt.id }, 'game')}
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
                <span className="simple-field-label">Botón Información</span>
                <div className="icon-choice-grid">
                  {INFO_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.info === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ info: opt.id }, 'game')}
                    >
                      <span className="big-icon-glyph">{renderInfoIcon(opt.id, 25)}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="icon-group">
                <span className="simple-field-label">Botón grande Jugar</span>
                <div className="icon-choice-grid">
                  {SPIN_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.spin === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ spin: opt.id }, 'game')}
                    >
                      <span className="big-icon-text-only">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="icon-group">
                <span className="simple-field-label">Botón Sonido</span>
                <div className="icon-choice-grid">
                  {SOUND_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.sound === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ sound: opt.id }, 'game')}
                    >
                      <span className="big-icon-glyph">{renderSoundIcon(opt.id, true, 26)}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="icon-group">
                <span className="simple-field-label">Botón Rápido (Turbo)</span>
                <div className="icon-choice-grid">
                  {TURBO_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.turbo === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ turbo: opt.id }, 'game')}
                    >
                      <span className="big-icon-glyph">{renderTurboIcon(opt.id, 26)}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="icon-group">
                <span className="simple-field-label">Subir y bajar apuesta</span>
                <div className="icon-choice-grid">
                  {BET_ADJUST_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.betAdjust === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ betAdjust: opt.id }, 'game')}
                    >
                      <span className="big-icon-glyph big-icon-pair">
                        {renderBetAdjustGlyph(opt.id, 'minus')}
                        {renderBetAdjustGlyph(opt.id, 'plus')}
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="easy-card">
              <div className="easy-card-title">Íconos dentro de las ventanas</div>

              <div className="icon-group">
                <span className="simple-field-label">Cerrar ventana</span>
                <div className="icon-choice-grid icon-choice-grid--3">
                  {MODAL_CLOSE_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.modalClose === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ modalClose: opt.id }, 'modal-howToWin')}
                    >
                      <span className="big-icon-glyph">{renderModalCloseIcon(opt.id, 24)}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="icon-group">
                <span className="simple-field-label">Pestaña Ajustes</span>
                <div className="icon-choice-grid icon-choice-grid--3">
                  {SETTINGS_TAB_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.settingsTab === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ settingsTab: opt.id }, 'modal-settings')}
                    >
                      <span className="big-icon-glyph">{renderSettingsTabIcon(opt.id, 24)}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="icon-group">
                <span className="simple-field-label">Ver jugada (Historial)</span>
                <div className="icon-choice-grid">
                  {REPLAY_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.replayEye === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ replayEye: opt.id }, 'modal-history')}
                    >
                      <span className="big-icon-glyph">{renderReplayIcon(opt.id, 24)}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="icon-group">
                <span className="simple-field-label">Compra Automática</span>
                <div className="icon-choice-grid">
                  {BUY_AUTO_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.buyAuto === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ buyAuto: opt.id }, 'modal-buy')}
                    >
                      <span className="big-icon-glyph">{renderBuyAutoIcon(opt.id, 26)}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="icon-group">
                <span className="simple-field-label">Compra Manual</span>
                <div className="icon-choice-grid">
                  {BUY_MANUAL_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`big-icon-btn ${theme.icons.buyManual === opt.id ? 'is-active' : ''}`}
                      onClick={() => updateIcons({ buyManual: opt.id }, 'modal-buy')}
                    >
                      <span className="big-icon-glyph">{renderBuyManualIcon(opt.id, 26)}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Pie guiado paso a paso */}
      <div className="sidebar-footer">
        {activeStep === 'modals' && (
          <button
            type="button"
            className="step-footer-btn step-footer-btn--primary"
            onClick={() => onStepChange('buttons')}
          >
            Siguiente: Elegir botones →
          </button>
        )}

        {activeStep === 'buttons' && (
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
              className="step-footer-btn step-footer-btn--primary"
              onClick={() => onStepChange('icons')}
            >
              Siguiente: Íconos →
            </button>
          </div>
        )}

        {activeStep === 'icons' && (
          <div className="step-footer-split">
            <button
              type="button"
              className="step-footer-btn"
              onClick={() => onStepChange('buttons')}
            >
              ← Botones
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
