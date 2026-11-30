import { useRef, useState, type CSSProperties } from 'react';
import { buildThemeStyleObject } from '../../theme/resolveThemeCssVars';
import type { PreviewStageMode, ThemeConfig } from '../../theme/types';
import BetResultPanel, { BetCard, ResultCard } from '../game/BetResultPanel';
import HistoryTab from '../game/HistoryTab';
import HudControls from '../game/HudControls';
import ModalLarge, { type ModalInfoTabDef, type ModalInfoTabId } from '../game/ModalLarge';
import {
  AlertModal,
  BuyModal,
  PendingSpinModal,
  ReplayWarningModal,
  SoundConsentModal,
} from '../game/OtherModals';
import RulesTab from '../game/RulesTab';
import SettingsTab from '../game/SettingsTab';
import SpinButtonOverlay from '../game/SpinButtonOverlay';
import ButtonsGallery from './ButtonsGallery';

interface PreviewStageProps {
  theme: ThemeConfig;
  isComparingOriginal: boolean;
  stageMode: PreviewStageMode;
  onStageModeChange: (mode: PreviewStageMode) => void;
}

const MODAL_TABS: ModalInfoTabDef[] = [
  { id: 'howToWin', label: 'CÓMO GANAR' },
  { id: 'history', label: 'HISTORIAL' },
  { id: 'rules', label: 'REGLAMENTO' },
  { id: 'settings', label: 'AJUSTES', hasIcon: true },
];

const ALERT_SUBMODES: { id: PreviewStageMode; label: string }[] = [
  { id: 'modal-sound', label: 'Sonido inicial' },
  { id: 'modal-alert', label: 'Alerta' },
  { id: 'modal-pending', label: 'Jugada pendiente' },
  { id: 'modal-replay', label: 'Repetición' },
];

function getInfoTabFromStage(mode: PreviewStageMode): ModalInfoTabId | null {
  switch (mode) {
    case 'modal-howToWin':
      return 'howToWin';
    case 'modal-history':
      return 'history';
    case 'modal-rules':
      return 'rules';
    case 'modal-settings':
      return 'settings';
    default:
      return null;
  }
}

export default function PreviewStage({
  theme,
  isComparingOriginal,
  stageMode,
  onStageModeChange,
}: PreviewStageProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [bet, setBet] = useState(1000);
  const [win, setWin] = useState(14500);
  const [popKey, setPopKey] = useState(1);
  const [isBusy, setIsBusy] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speedLevel, setSpeedLevel] = useState<1 | 2>(1);
  const [musicVolume, setMusicVolume] = useState(65);
  const [sfxVolume, setSfxVolume] = useState(90);
  const [isFullscreenDemo, setIsFullscreenDemo] = useState(false);
  const [toast, setToast] = useState<string>('');

  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2200);
  };

  const handleDemoSpin = () => {
    if (isBusy) return;
    setIsBusy(true);
    const delay = speedLevel === 2 ? 750 : 1400;
    window.setTimeout(() => {
      const multipliers = [0, 1.2, 2, 4, 8, 12.5];
      const mult = multipliers[Math.floor(Math.random() * multipliers.length)];
      const nextWin = Math.round(bet * mult);
      setWin(nextWin);
      setPopKey((k) => k + 1);
      setIsBusy(false);
      showToast(
        nextWin > 0 ? `¡Premio de prueba: $${nextWin.toLocaleString('es-CL')}!` : 'Giro de prueba listo',
      );
    }, delay);
  };

  const isMobile = viewport === 'mobile';
  const activeInfoTab = getInfoTabFromStage(stageMode);
  const isAlertGroup =
    stageMode === 'modal-sound' ||
    stageMode === 'modal-alert' ||
    stageMode === 'modal-pending' ||
    stageMode === 'modal-replay';
  const isModalStage = stageMode.startsWith('modal-');
  const themeStyle = buildThemeStyleObject(theme);

  const backdropStyle: CSSProperties = {
    backgroundImage: 'url(/skins/elgranbotin/fondo_juego.webp)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <main className="studio-preview">
      {/* Barra superior simple y grande para elegir qué pantalla mirar */}
      <div className="preview-toolbar">
        <div className="preview-main-tabs" role="tablist" aria-label="Elegir vista previa">
          <button
            type="button"
            className={`preview-tab-btn ${activeInfoTab ? 'is-active' : ''}`}
            onClick={() => onStageModeChange('modal-howToWin')}
          >
            Ventana Info
          </button>
          <button
            type="button"
            className={`preview-tab-btn ${stageMode === 'game' ? 'is-active' : ''}`}
            onClick={() => onStageModeChange('game')}
          >
            Juego y Botones
          </button>
          <button
            type="button"
            className={`preview-tab-btn ${stageMode === 'modal-buy' ? 'is-active' : ''}`}
            onClick={() => onStageModeChange('modal-buy')}
          >
            Compra
          </button>
          <button
            type="button"
            className={`preview-tab-btn ${isAlertGroup ? 'is-active' : ''}`}
            onClick={() => onStageModeChange('modal-sound')}
          >
            Avisos
          </button>
          <button
            type="button"
            className={`preview-tab-btn ${stageMode === 'buttons-gallery' ? 'is-active' : ''}`}
            onClick={() => onStageModeChange('buttons-gallery')}
          >
            Todos los botones
          </button>
        </div>

        <div className="device-toggle" role="group" aria-label="Tamaño de pantalla">
          <button
            type="button"
            className={viewport === 'desktop' ? 'is-active' : ''}
            onClick={() => setViewport('desktop')}
          >
            Computador
          </button>
          <button
            type="button"
            className={viewport === 'mobile' ? 'is-active' : ''}
            onClick={() => setViewport('mobile')}
          >
            Celular
          </button>
        </div>
      </div>

      {/* Sub-barra limpia SOLO cuando se miran las ventanas de aviso */}
      {isAlertGroup && (
        <div className="preview-subbar">
          <span>Elegir aviso:</span>
          {ALERT_SUBMODES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`preview-sub-btn ${stageMode === item.id ? 'is-active' : ''}`}
              onClick={() => onStageModeChange(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Lienzo interactivo */}
      <div className="preview-canvas-shell">
        <div
          className={`preview-theme-root stage-viewport ${isMobile ? 'stage-viewport--mobile' : 'stage-viewport--desktop'
            }`}
          style={{ ...themeStyle, ...backdropStyle }}
        >
          {isComparingOriginal && (
            <div className="compare-ribbon">Viendo los colores ORIGINALES del juego</div>
          )}

          {stageMode === 'buttons-gallery' ? (
            <div className="stage-gallery-scroll">
              <ButtonsGallery
                theme={theme}
                bet={bet}
                win={win}
                popKey={popKey}
                isBusy={isBusy}
                isMuted={isMuted}
                isTurbo={speedLevel === 2}
                isMobile={isMobile}
                onSpin={handleDemoSpin}
                onToggleSound={() => setIsMuted((m) => !m)}
                onToggleTurbo={() => setSpeedLevel((s) => (s === 2 ? 1 : 2))}
                onBetChange={setBet}
              />
            </div>
          ) : (
            <>
              {/* Escena del juego de fondo + botones interactivos */}
              <div className="game-stage-layer">
                <HudControls
                  icons={theme.icons}
                  isFullscreen={isFullscreenDemo}
                  isInfoOpen={Boolean(activeInfoTab)}
                  isMobile={isMobile}
                  onGoHome={() => showToast('Botón Inicio probado')}
                  onToggleFullscreen={() => {
                    setIsFullscreenDemo((f) => !f);
                    showToast(
                      isFullscreenDemo
                        ? 'Vista normal activada'
                        : 'Pantalla completa probada',
                    );
                  }}
                  onOpenInfo={() => onStageModeChange('modal-howToWin')}
                />

                <div className={`game-controls-dock ${isMobile ? 'game-controls-dock--mobile' : ''}`}>
                  {isMobile ? (
                    <>
                      <div className="game-mobile-spin-row">
                        <SpinButtonOverlay
                          buttons={theme.buttons}
                          icons={theme.icons}
                          isBusy={isBusy}
                          isMuted={isMuted}
                          isTurbo={speedLevel === 2}
                          isMobile={true}
                          onSpin={handleDemoSpin}
                          onToggleSound={() => setIsMuted((m) => !m)}
                          onToggleTurbo={() => setSpeedLevel((s) => (s === 2 ? 1 : 2))}
                        />
                      </div>
                      <div className="game-mobile-panels-row">
                        <BetResultPanel
                          bet={bet}
                          win={win}
                          popKey={popKey}
                          isSpinning={isBusy}
                          isMobile={true}
                          betAdjustIcon={theme.icons.betAdjust}
                          onBetChange={setBet}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <BetCard
                        bet={bet}
                        isSpinning={isBusy}
                        isMobile={false}
                        betAdjustIcon={theme.icons.betAdjust}
                        onBetChange={setBet}
                      />
                      <div className="game-desktop-spin-slot">
                        <SpinButtonOverlay
                          buttons={theme.buttons}
                          icons={theme.icons}
                          isBusy={isBusy}
                          isMuted={isMuted}
                          isTurbo={speedLevel === 2}
                          isMobile={false}
                          onSpin={handleDemoSpin}
                          onToggleSound={() => setIsMuted((m) => !m)}
                          onToggleTurbo={() => setSpeedLevel((s) => (s === 2 ? 1 : 2))}
                        />
                      </div>
                      <ResultCard win={win} popKey={popKey} isMobile={false} />
                    </>
                  )}
                </div>
              </div>

              {/* Ventana modal activa */}
              {isModalStage && (
                <div className="modal-overlay active" onClick={() => onStageModeChange('game')}>
                  {activeInfoTab && (
                    <ModalLarge
                      tabs={MODAL_TABS}
                      activeTab={activeInfoTab}
                      icons={theme.icons}
                      onSelectTab={(tab) => onStageModeChange(`modal-${tab}` as PreviewStageMode)}
                      onClose={() => onStageModeChange('game')}
                    >
                      {activeInfoTab === 'howToWin' && <RulesTab section="howToWin" />}
                      {activeInfoTab === 'history' && (
                        <HistoryTab
                          replayIcon={theme.icons.replayEye}
                          onReplayItem={(item) => {
                            showToast(`Viendo aviso de repetición (${item.ticketId})`);
                            onStageModeChange('modal-replay');
                          }}
                        />
                      )}
                      {activeInfoTab === 'rules' && <RulesTab section="regulations" />}
                      {activeInfoTab === 'settings' && (
                        <SettingsTab
                          speedLevel={speedLevel}
                          onSpeedChange={setSpeedLevel}
                          isMuted={isMuted}
                          onToggleSound={() => setIsMuted((m) => !m)}
                          musicVolume={musicVolume}
                          onMusicChange={setMusicVolume}
                          sfxVolume={sfxVolume}
                          onSfxChange={setSfxVolume}
                        />
                      )}
                    </ModalLarge>
                  )}

                  {stageMode === 'modal-buy' && (
                    <BuyModal
                      icons={theme.icons}
                      onSelectMode={(mode) =>
                        showToast(
                          mode === 'auto'
                            ? 'Opción Automática seleccionada'
                            : 'Opción Manual seleccionada',
                        )
                      }
                    />
                  )}

                  {stageMode === 'modal-sound' && (
                    <SoundConsentModal
                      onChoose={(enabled) => {
                        setIsMuted(!enabled);
                        showToast(enabled ? 'Sonido activado' : 'Modo silencio activado');
                      }}
                    />
                  )}

                  {stageMode === 'modal-alert' && (
                    <AlertModal
                      title="Saldo insuficiente"
                      message="Tu saldo actual no alcanza para realizar esta apuesta. Ajusta el monto o recarga para continuar."
                      confirmLabel="Aceptar"
                      onConfirm={() => onStageModeChange('game')}
                    />
                  )}

                  {stageMode === 'modal-pending' && (
                    <PendingSpinModal onAccept={() => onStageModeChange('game')} />
                  )}

                  {stageMode === 'modal-replay' && (
                    <ReplayWarningModal onContinue={() => onStageModeChange('game')} />
                  )}
                </div>
              )}
            </>
          )}

          {toast && <div className="stage-toast">{toast}</div>}
        </div>
      </div>
    </main>
  );
}
