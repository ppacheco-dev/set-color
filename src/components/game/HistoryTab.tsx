import { useState } from 'react';
import {
  formatHistoryDate,
  formatPoints,
  MOCK_HISTORY,
  type MockHistoryItem,
} from '../../data/mockGameData';
import { renderReplayIcon } from '../../icons/iconLibrary';
import type { ReplayIconId } from '../../theme/types';

interface HistoryTabProps {
  replayIcon: ReplayIconId;
  onReplayItem?: (item: MockHistoryItem) => void;
}

const ITEMS_PER_PAGE = 5;

export default function HistoryTab({ replayIcon, onReplayItem }: HistoryTabProps) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(MOCK_HISTORY.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = MOCK_HISTORY.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  return (
    <div className="tab-pane active tab-pane-history">
      <p className="history-intro-copy">
        Cada jugada queda registrada con su ticket. El botón de ver jugada la vuelve a mostrar en
        pantalla, tal como ocurrió.
      </p>
      <div className="history-table-wrap">
        <table className="history-table">
          <thead>
            <tr className="history-head-row">
              <th className="history-head-cell history-head-cell-date">Fecha</th>
              <th className="history-head-cell">N°Ticket</th>
              <th className="history-head-cell">Precio</th>
              <th className="history-head-cell">Premio</th>
              <th className="history-head-cell history-head-cell-center" aria-label="Ver jugada" />
            </tr>
          </thead>
          <tbody>
            {pageItems.map((item) => {
              const isWin = item.estadoFin === 2 && item.win > 0;
              return (
                <tr key={item.id} className="history-row">
                  <td className="history-cell history-cell-date">
                    {formatHistoryDate(item.timestamp)}
                  </td>
                  <td className="history-cell">{item.ticketId}</td>
                  <td className="history-cell">${formatPoints(item.bet)}</td>
                  <td className={`history-cell ${isWin ? 'history-cell-win' : 'history-cell-muted'}`}>
                    {item.estadoFin === 1 ? (
                      '-'
                    ) : isWin ? (
                      <b className="history-win-amount">${formatPoints(item.win)}</b>
                    ) : (
                      `$${formatPoints(item.win)}`
                    )}
                  </td>
                  <td className="history-cell history-cell-action">
                    {!item.replayable ? (
                      <span className="history-cell-muted" style={{ fontSize: '12px' }}>
                        En proceso
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="btn-replay"
                        onClick={() => onReplayItem?.(item)}
                        title="Ver jugada"
                        aria-label={`Ver jugada ${item.ticketId}`}
                      >
                        {renderReplayIcon(replayIcon, 19)}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="pager-row">
        <button
          type="button"
          className="shop-btn-adjust"
          disabled={safePage === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          aria-label="Página anterior"
        >
          <i className="ph ph-caret-left" />
        </button>
        <span className="pager-label">
          Pág {safePage} de {totalPages}
        </span>
        <button
          type="button"
          className="shop-btn-adjust"
          disabled={safePage === totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          aria-label="Página siguiente"
        >
          <i className="ph ph-caret-right" />
        </button>
      </div>
    </div>
  );
}

