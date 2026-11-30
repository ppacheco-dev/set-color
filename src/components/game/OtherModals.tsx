import { renderBuyAutoIcon, renderBuyManualIcon } from '../../icons/iconLibrary';
import type { IconConfig } from '../../theme/types';

interface BuyModalProps {
  icons: IconConfig;
  onSelectMode?: (mode: 'auto' | 'manual') => void;
}

export function BuyModal({ icons, onSelectMode }: BuyModalProps) {
  return (
    <div className="modal-alert modal-alert-buy" onClick={(e) => e.stopPropagation()}>
      <h2 className="modal-buy-title">Visualizar Jugadas</h2>
      <p className="modal-buy-copy">
        Realizarás una compra de 10 jugadas por $5.000.
        <br />
        Elige cómo quieres visualizarlas:
      </p>
      <div className="buy-options-layout">
        <div
          className="buy-option-card"
          role="button"
          tabIndex={0}
          onClick={() => onSelectMode?.('auto')}
        >
          <div className="buy-option-head">
            {renderBuyAutoIcon(icons.buyAuto, 32)}
            <h3 className="buy-option-title">Automática</h3>
          </div>
          <p className="buy-option-copy">Resultados inmediatos con opción a repetición.</p>
        </div>

        <div
          className="buy-option-card"
          role="button"
          tabIndex={0}
          onClick={() => onSelectMode?.('manual')}
        >
          <div className="buy-option-head">
            {renderBuyManualIcon(icons.buyManual, 32)}
            <h3 className="buy-option-title">Manual</h3>
          </div>
          <p className="buy-option-copy">Jugadas una por una en la pantalla de juego.</p>
        </div>
      </div>
    </div>
  );
}

interface SoundConsentModalProps {
  onChoose?: (enabled: boolean) => void;
}

export function SoundConsentModal({ onChoose }: SoundConsentModalProps) {
  return (
    <div className="sound-consent-card" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
      <p className="sound-consent-eyebrow">Configuración inicial</p>
      <h3 className="sound-consent-title">¿Quieres habilitar sonidos?</h3>
      <p className="sound-consent-subtitle">
        Actívalo para escuchar música de fondo y efectos durante la jugada.
      </p>
      <div className="sound-consent-actions">
        <button
          type="button"
          className="sound-consent-btn sound-consent-btn-on"
          onClick={() => onChoose?.(true)}
        >
          CON SONIDO
        </button>
        <button
          type="button"
          className="sound-consent-btn sound-consent-btn-off"
          onClick={() => onChoose?.(false)}
        >
          EN SILENCIO
        </button>
      </div>
    </div>
  );
}

interface AlertModalProps {
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm?: () => void;
}

export function AlertModal({
  title,
  message,
  confirmLabel = 'Aceptar',
  onConfirm,
}: AlertModalProps) {
  return (
    <div className="modal-alert" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
      <h3 className="modal-alert-title">{title}</h3>
      <p className="modal-alert-text">{message}</p>
      <button type="button" className="btn-confirm" onClick={onConfirm}>
        {confirmLabel}
      </button>
    </div>
  );
}

export function PendingSpinModal({ onAccept }: { onAccept?: () => void }) {
  return (
    <AlertModal
      title="Jugada Pendiente"
      message="Tienes una jugada pendiente de visualización. Por favor aceptar para continuar."
      confirmLabel="Aceptar"
      onConfirm={onAccept}
    />
  );
}

export function ReplayWarningModal({ onContinue }: { onContinue?: () => void }) {
  return (
    <AlertModal
      title="Repetición de Jugada"
      message="Esta es una repetición de una jugada ya realizada. Al aceptar, comenzará automáticamente."
      confirmLabel="Aceptar"
      onConfirm={onContinue}
    />
  );
}

