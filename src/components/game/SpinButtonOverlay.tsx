import { useId } from 'react';
import { renderSoundIcon, renderTurboIcon } from '../../icons/iconLibrary';
import { darkenHex, lightenHex, normalizeHex } from '../../theme/colorUtils';
import type { IconConfig, UiButtonsThemeConfig } from '../../theme/types';

interface SpinButtonOverlayProps {
  buttons: UiButtonsThemeConfig;
  icons: IconConfig;
  isBusy: boolean;
  isMuted: boolean;
  isTurbo: boolean;
  isMobile?: boolean;
  isReplay?: boolean;
  onSpin: () => void;
  onToggleSound: () => void;
  onToggleTurbo: () => void;
}

export default function SpinButtonOverlay({
  buttons,
  icons,
  isBusy,
  isMuted,
  isTurbo,
  isMobile = false,
  isReplay = false,
  onSpin,
  onToggleSound,
  onToggleTurbo,
}: SpinButtonOverlayProps) {
  const uid = useId().replace(/:/g, '');
  const isSoundOn = !isMuted;
  const iconSize = isMobile ? 23 : 21;

  const ringBase = normalizeHex(buttons.spinRingColor, '#f5cb42');
  const ringHi = lightenHex(ringBase, 24);
  const ringMid = lightenHex(ringBase, 10);
  const ringDark = darkenHex(ringBase, 22);
  const ringDeep = darkenHex(ringBase, 38);

  const arrowBase = normalizeHex(buttons.spinArrowColor, '#f8d866');
  const arrowHi = lightenHex(arrowBase, 18);
  const arrowDark = darkenHex(arrowBase, 18);

  const bgTop = normalizeHex(buttons.spinBgTop, '#4b4b53');
  const bgBottom = normalizeHex(buttons.spinBgBottom, '#121215');
  const textColor = normalizeHex(buttons.spinTextColor, '#ffffff');

  const sideTop = normalizeHex(buttons.sideBtnBgTop, '#323238');
  const sideBottom =
    buttons.surfaceStyle === 'flat' ? sideTop : normalizeHex(buttons.sideBtnBgBottom, '#141417');

  const aroId = `sboJAro-${uid}`;
  const fondoId = `sboJFondo-${uid}`;
  const oroId = `sboJOro-${uid}`;
  const soundBgId = `sboBtnSonidoBg-${uid}`;
  const turboBgId = `sboBtnTurboBg-${uid}`;

  return (
    <div className={`sbo-cluster${isMobile ? ' sbo-cluster--mobile' : ''}`}>
      {!isBusy && <div className="sbo-onda" aria-hidden="true" />}

      <div className="sbo-boton-jugar" aria-hidden="true">
        <svg width="116" height="116" viewBox="0 0 116 116">
          <defs>
            <linearGradient id={aroId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={ringBase} />
              <stop offset=".18" stopColor={ringHi} />
              <stop offset=".5" stopColor={ringMid} />
              <stop offset=".74" stopColor={ringHi} />
              <stop offset=".86" stopColor={ringDark} />
              <stop offset="1" stopColor={ringDeep} />
            </linearGradient>
            <radialGradient id={fondoId} cx=".5" cy=".36" r=".72">
              <stop offset="0" stopColor={bgTop} />
              <stop offset="1" stopColor={bgBottom} />
            </radialGradient>
            <linearGradient id={oroId} gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="96">
              <stop offset="0" stopColor={arrowDark} />
              <stop offset=".22" stopColor={arrowHi} />
              <stop offset=".55" stopColor={arrowBase} />
              <stop offset=".78" stopColor={arrowHi} />
              <stop offset="1" stopColor={arrowDark} />
            </linearGradient>
          </defs>

          {buttons.spinStyle === 'minimal-ring' ? (
            <>
              <circle cx="58" cy="58" r="55" fill={`url(#${fondoId})`} stroke={ringBase} strokeWidth="4" />
            </>
          ) : buttons.spinStyle === 'double-halo' ? (
            <>
              <circle cx="58" cy="58" r="56.5" fill="none" stroke={ringHi} strokeWidth="2" opacity="0.7" />
              <circle cx="58" cy="58" r="53" fill={`url(#${aroId})`} />
              <circle cx="58" cy="58" r="48.5" fill={`url(#${fondoId})`} stroke={ringDeep} strokeWidth="1.5" />
            </>
          ) : (
            <>
              <circle cx="58" cy="58" r="57" fill={`url(#${aroId})`} />
              <circle cx="58" cy="58" r="52" fill={`url(#${fondoId})`} stroke={ringDeep} strokeWidth="1.5" />
            </>
          )}

          {(icons.spin === 'arrows-text' || icons.spin === 'arrows-only') && (
            <g className={isBusy ? 'sbo-flechas sbo-flechas--gira' : 'sbo-flechas'}>
              <path
                d="M25.4 42.8A36 36 0 0 1 87.5 37.4"
                fill="none"
                stroke={`url(#${oroId})`}
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M93.5 30.3L79.3 41.3L94.3 50.8Z"
                fill={`url(#${oroId})`}
                stroke={`url(#${oroId})`}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M90.6 73.2A36 36 0 0 1 28.5 78.6"
                fill="none"
                stroke={`url(#${oroId})`}
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M22.5 85.7L36.7 74.7L21.7 65.2Z"
                fill={`url(#${oroId})`}
                stroke={`url(#${oroId})`}
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
          )}

          {icons.spin === 'arrows-text' && (
            <text
              x="58"
              y="64"
              textAnchor="middle"
              fontFamily="Nunito, system-ui, sans-serif"
              fontWeight="900"
              fontSize={isReplay ? '16.5' : '18.5'}
              fill={textColor}
            >
              {isReplay ? 'Repetir' : 'Jugar'}
            </text>
          )}

          {icons.spin === 'play-triangle' && (
            <g className={isBusy ? 'sbo-flechas sbo-flechas--gira' : 'sbo-flechas'}>
              <polygon
                points="46,35 84,58 46,81"
                fill={`url(#${oroId})`}
                stroke={textColor}
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
          )}

          {icons.spin === 'sparkle-play' && (
            <g>
              <g className={isBusy ? 'sbo-flechas sbo-flechas--gira' : 'sbo-flechas'}>
                <circle cx="58" cy="58" r="39" fill="none" stroke={`url(#${oroId})`} strokeWidth="3.5" strokeDasharray="10 7" />
              </g>
              <path
                d="M58 29l4.2 11.4L73.6 44.6 62.2 48.8 58 60.2 53.8 48.8 42.4 44.6l11.4-4.2L58 29z"
                fill={`url(#${oroId})`}
              />
              <text
                x="58"
                y="80"
                textAnchor="middle"
                fontFamily="Nunito, system-ui, sans-serif"
                fontWeight="900"
                fontSize="14.5"
                letterSpacing="1"
                fill={textColor}
              >
                {isReplay ? 'REPETIR' : 'JUGAR'}
              </text>
            </g>
          )}
        </svg>
      </div>

      <button
        className={isBusy ? 'sbo-jugar sbo-jugar--ocupado' : 'sbo-jugar'}
        type="button"
        aria-label={isReplay ? 'Repetir' : 'Jugar'}
        title="Haz clic para probar la animación de giro"
        onClick={onSpin}
      />

      <button
        className="sbo-boton sbo-boton--sonido"
        type="button"
        aria-pressed={isSoundOn}
        aria-label="Sonido"
        title="Sonido"
        onClick={onToggleSound}
      >
        <svg className="sbo-boton-fondo" viewBox="0 0 50 50" aria-hidden="true">
          <defs>
            <linearGradient id={soundBgId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={sideTop} />
              <stop offset="100%" stopColor={sideBottom} />
            </linearGradient>
          </defs>
          <circle
            className="sbo-boton-circulo"
            cx="25"
            cy="25"
            r="24"
            fill={`url(#${soundBgId})`}
            fillOpacity={buttons.surfaceStyle === 'glass' ? 0.65 : 1}
          />
        </svg>
        {renderSoundIcon(icons.sound, isSoundOn, iconSize)}
      </button>
      {isMobile && (
        <div className="sbo-etq sbo-etq--sonido" aria-hidden="true">
          Sonido
        </div>
      )}

      <button
        className={isTurbo ? 'sbo-boton sbo-boton--turbo sbo-boton--activo' : 'sbo-boton sbo-boton--turbo'}
        type="button"
        aria-pressed={isTurbo}
        aria-label="Turbo"
        title="Turbo"
        onClick={onToggleTurbo}
      >
        <svg className="sbo-boton-fondo" viewBox="0 0 50 50" aria-hidden="true">
          <defs>
            <linearGradient id={turboBgId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={sideTop} />
              <stop offset="100%" stopColor={sideBottom} />
            </linearGradient>
          </defs>
          <circle
            className="sbo-boton-circulo"
            cx="25"
            cy="25"
            r="24"
            fill={`url(#${turboBgId})`}
            fillOpacity={buttons.surfaceStyle === 'glass' ? 0.65 : 1}
          />
        </svg>
        {renderTurboIcon(icons.turbo, iconSize)}
      </button>
      {isMobile && (
        <div className="sbo-etq sbo-etq--turbo" aria-hidden="true">
          Turbo
        </div>
      )}
    </div>
  );
}

