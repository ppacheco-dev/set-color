import type { ReactNode } from 'react';
import { renderModalCloseIcon, renderSettingsTabIcon } from '../../icons/iconLibrary';
import type { IconConfig } from '../../theme/types';

export type ModalInfoTabId = 'howToWin' | 'history' | 'rules' | 'settings';

export interface ModalInfoTabDef {
  id: ModalInfoTabId;
  label: string;
  hasIcon?: boolean;
}

interface ModalLargeProps {
  tabs: ModalInfoTabDef[];
  activeTab: ModalInfoTabId;
  icons: IconConfig;
  onSelectTab: (tab: ModalInfoTabId) => void;
  onClose: () => void;
  children: ReactNode;
}

export default function ModalLarge({
  tabs,
  activeTab,
  icons,
  onSelectTab,
  onClose,
  children,
}: ModalLargeProps) {
  return (
    <div
      className="modal-large"
      role="dialog"
      aria-modal="true"
      aria-label="Información del juego"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="modal-header modal-header--tabs">
        <div role="tablist" className="modal-info-tablist">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`modal-info-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectTab(tab.id)}
              >
                {tab.hasIcon && renderSettingsTabIcon(icons.settingsTab, 17)}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          aria-label="Cerrar"
          className="modal-info-close"
          onClick={onClose}
        >
          {renderModalCloseIcon(icons.modalClose, 22)}
        </button>
      </div>
      <div className="modal-content-area">{children}</div>
    </div>
  );
}

