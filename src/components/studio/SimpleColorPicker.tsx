import { isLightColor, normalizeHex } from '../../theme/colorUtils';

export interface SwatchColor {
  hex: string;
  label: string;
}

export const MODAL_BG_SWATCHES: SwatchColor[] = [
  { hex: '#161b22', label: 'Azul oscuro original' },
  { hex: '#122238', label: 'Azul marino' },
  { hex: '#112a22', label: 'Verde bosque' },
  { hex: '#2a131c', label: 'Burdeo elegante' },
  { hex: '#1f1633', label: 'Morado noche' },
  { hex: '#221c16', label: 'Café oscuro' },
  { hex: '#18181b', label: 'Negro grafito' },
  { hex: '#ece5d8', label: 'Crema claro' },
];

export const ACCENT_SWATCHES: SwatchColor[] = [
  { hex: '#2f7df6', label: 'Azul original' },
  { hex: '#e5a928', label: 'Dorado' },
  { hex: '#16a34a', label: 'Verde esmeralda' },
  { hex: '#dc2626', label: 'Rojo vivo' },
  { hex: '#9333ea', label: 'Morado' },
  { hex: '#ea580c', label: 'Naranjo' },
  { hex: '#0891b2', label: 'Turquesa' },
  { hex: '#db2777', label: 'Fucsia' },
];

export const BUTTON_BG_SWATCHES: SwatchColor[] = [
  { hex: '#2c2c31', label: 'Gris oscuro original' },
  { hex: '#1e3a5f', label: 'Azul marino' },
  { hex: '#1b4332', label: 'Verde oscuro' },
  { hex: '#4c1d2c', label: 'Burdeo' },
  { hex: '#3b235a', label: 'Morado' },
  { hex: '#473620', label: 'Bronce oscuro' },
  { hex: '#b91c1c', label: 'Rojo intenso' },
  { hex: '#f4efe6', label: 'Claro marfil' },
];

export const ICON_COLOR_SWATCHES: SwatchColor[] = [
  { hex: '#ffffff', label: 'Blanco' },
  { hex: '#ffe074', label: 'Amarillo oro' },
  { hex: '#86efac', label: 'Verde claro' },
  { hex: '#93c5fd', label: 'Celeste' },
  { hex: '#fda4af', label: 'Rosado claro' },
  { hex: '#1e293b', label: 'Oscuro' },
];

export const INNER_LIGHT_SWATCHES: SwatchColor[] = [
  { hex: '#242d3a', label: 'Gris azulado claro' },
  { hex: '#1e3a56', label: 'Azul medio' },
  { hex: '#1d4436', label: 'Verde medio' },
  { hex: '#45202e', label: 'Burdeo claro' },
  { hex: '#332552', label: 'Morado medio' },
  { hex: '#3b3024', label: 'Café claro' },
  { hex: '#ffffff', label: 'Blanco puro' },
  { hex: '#f7f3eb', label: 'Crema muy claro' },
];

interface SimpleColorPickerProps {
  label: string;
  description?: string;
  value: string;
  defaultValue?: string;
  swatches: SwatchColor[];
  onChange: (hex: string) => void;
  onReset?: () => void;
}

export default function SimpleColorPicker({
  label,
  description,
  value,
  defaultValue,
  swatches,
  onChange,
  onReset,
}: SimpleColorPickerProps) {
  const current = normalizeHex(value, swatches[0]?.hex ?? '#161b22');
  const normDefault = defaultValue ? normalizeHex(defaultValue) : null;
  const isChanged = normDefault !== null && current !== normDefault;

  // Garantiza que el color por defecto (original) siempre esté disponible primero para seleccionar
  const effectiveSwatches: (SwatchColor & { isDefault?: boolean })[] = (() => {
    if (!normDefault) return swatches;
    const exists = swatches.some((sw) => normalizeHex(sw.hex) === normDefault);
    if (exists) {
      return [
        ...swatches
          .filter((sw) => normalizeHex(sw.hex) === normDefault)
          .map((sw) => ({ ...sw, label: `${sw.label} (Por defecto)`, isDefault: true })),
        ...swatches.filter((sw) => normalizeHex(sw.hex) !== normDefault),
      ];
    }
    return [
      { hex: normDefault, label: 'Color por defecto (Original)', isDefault: true },
      ...swatches,
    ];
  })();

  const handleReset = () => {
    if (onReset) {
      onReset();
    } else if (normDefault) {
      onChange(normDefault);
    }
  };

  return (
    <div className="simple-color-block">
      <div className="simple-color-header">
        <span className="simple-field-label">{label}</span>
        <div className="simple-color-header-right">
          {isChanged && normDefault && (
            <button
              type="button"
              className="field-reset-btn"
              onClick={handleReset}
              title="Volver al color por defecto de El Gran Botín"
            >
              <span
                className="field-reset-dot"
                style={{ backgroundColor: normDefault }}
                aria-hidden="true"
              />
              ↺ Original
            </button>
          )}
          <span className="simple-current-pill" title="Color actual">
            <span className="simple-current-dot" style={{ backgroundColor: current }} />
          </span>
        </div>
      </div>
      {description && <p className="simple-field-desc">{description}</p>}

      <div className="simple-swatch-grid">
        {effectiveSwatches.map((sw) => {
          const isSelected = normalizeHex(sw.hex) === current;
          return (
            <button
              key={sw.hex}
              type="button"
              className={`simple-swatch-btn ${isSelected ? 'is-selected' : ''} ${
                sw.isDefault ? 'is-default-swatch' : ''
              }`}
              style={{ backgroundColor: sw.hex }}
              onClick={() => (sw.isDefault && onReset ? onReset() : onChange(sw.hex))}
              title={sw.label}
              aria-label={`${label}: ${sw.label}`}
              aria-pressed={isSelected}
            >
              {isSelected ? (
                <span
                  className="simple-swatch-check"
                  style={{ color: isLightColor(sw.hex) ? '#0f172a' : '#ffffff' }}
                  aria-hidden="true"
                >
                  ✓
                </span>
              ) : sw.isDefault ? (
                <span
                  className="simple-swatch-default-tag"
                  style={{ color: isLightColor(sw.hex) ? '#0f172a' : '#ffffff' }}
                  aria-hidden="true"
                >
                  Orig
                </span>
              ) : null}
            </button>
          );
        })}

        <label className="simple-custom-color-btn" title="Elegir cualquier otro color">
          <input
            type="color"
            value={current}
            onChange={(e) => onChange(e.target.value)}
            aria-label={`Elegir otro color para ${label}`}
          />
          <span className="simple-custom-wheel" aria-hidden="true" />
          <span>Otro</span>
        </label>
      </div>
    </div>
  );
}
