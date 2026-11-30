import { BET_PRESETS, formatPoints } from '../../data/mockGameData';
import { renderBetAdjustGlyph } from '../../icons/iconLibrary';
import type { BetAdjustIconId } from '../../theme/types';

export interface BetCardProps {
  bet: number;
  isSpinning: boolean;
  isMobile?: boolean;
  betAdjustIcon: BetAdjustIconId;
  onBetChange: (nextBet: number) => void;
}

export function BetCard({
  bet,
  isSpinning,
  isMobile = false,
  betAdjustIcon,
  onBetChange,
}: BetCardProps) {
  const currentIdx = Math.max(0, BET_PRESETS.indexOf(bet));
  const canDecrement = !isSpinning && currentIdx > 0;
  const canIncrement = !isSpinning && currentIdx < BET_PRESETS.length - 1;
  const mobileClass = isMobile ? 'brp-card--mobile-play' : '';

  return (
    <div
      className={`brp-card brp-card--bet ${mobileClass}`}
      role="group"
      aria-label="APUESTA"
    >
      <span className="brp-label brp-label--bet">APUESTA</span>
      <div className="brp-bet-row">
        <button
          type="button"
          className="brp-btn brp-btn--minus"
          onClick={() => canDecrement && onBetChange(BET_PRESETS[currentIdx - 1])}
          disabled={!canDecrement}
          aria-label="Bajar apuesta"
        >
          {renderBetAdjustGlyph(betAdjustIcon, 'minus')}
        </button>
        <span className="brp-value brp-value--bet">${formatPoints(bet)}</span>
        <button
          type="button"
          className="brp-btn brp-btn--plus"
          onClick={() => canIncrement && onBetChange(BET_PRESETS[currentIdx + 1])}
          disabled={!canIncrement}
          aria-label="Subir apuesta"
        >
          {renderBetAdjustGlyph(betAdjustIcon, 'plus')}
        </button>
      </div>
    </div>
  );
}

export interface ResultCardProps {
  win: number;
  popKey: number;
  isMobile?: boolean;
}

export function ResultCard({ win, popKey, isMobile = false }: ResultCardProps) {
  const mobileClass = isMobile ? 'brp-card--mobile-play' : '';

  return (
    <div
      className={`brp-card brp-card--result ${mobileClass} ${win > 0 ? 'brp-card--won' : ''}`}
      role="status"
      aria-label="RESULTADO"
    >
      <span className="brp-label brp-label--result">RESULTADO</span>
      <span key={popKey} className="brp-value brp-value--result brp-value--pop">
        ${formatPoints(win)}
      </span>
    </div>
  );
}

interface BetResultPanelProps {
  bet: number;
  win: number;
  popKey: number;
  isSpinning: boolean;
  isMobile?: boolean;
  betAdjustIcon: BetAdjustIconId;
  onBetChange: (nextBet: number) => void;
}

export default function BetResultPanel({
  bet,
  win,
  popKey,
  isSpinning,
  isMobile = false,
  betAdjustIcon,
  onBetChange,
}: BetResultPanelProps) {
  return (
    <>
      <BetCard
        bet={bet}
        isSpinning={isSpinning}
        isMobile={isMobile}
        betAdjustIcon={betAdjustIcon}
        onBetChange={onBetChange}
      />
      <ResultCard win={win} popKey={popKey} isMobile={isMobile} />
    </>
  );
}
