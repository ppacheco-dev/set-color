const ANIMAL_IMG = {
  ardilla: '/skins/elgranbotin/animales/ardilla2.webp',
  erizo: '/skins/elgranbotin/animales/Erizo2.webp',
  conejo: '/skins/elgranbotin/animales/conejo3.webp',
  nutria: '/skins/elgranbotin/animales/Nutria.webp',
  mapache: '/skins/elgranbotin/animales/mapache2.webp',
  foca: '/skins/elgranbotin/animales/foca3.webp',
  pinguino: '/skins/elgranbotin/animales/Pinguino3.webp',
  puma: '/skins/elgranbotin/animales/Puma4.webp',
  condor: '/skins/elgranbotin/animales/condor2.webp',
  moneda: '/skins/elgranbotin/animales/moneda.webp',
  cofre: '/skins/elgranbotin/animales/cofre.webp',
};

const CLUSTER_GROUPS = [
  {
    id: 'tier-1',
    symbols: [
      { label: 'Erizo', imageUrl: ANIMAL_IMG.erizo },
      { label: 'Ardilla', imageUrl: ANIMAL_IMG.ardilla },
      { label: 'Nutria', imageUrl: ANIMAL_IMG.nutria },
      { label: 'Conejo', imageUrl: ANIMAL_IMG.conejo },
    ],
    payouts: [
      { count: '4 Figuras', multiplier: 'x0.6' },
      { count: '5 Figuras', multiplier: 'x1.0' },
      { count: '6 Figuras', multiplier: 'x1.2' },
      { count: '7 Figuras', multiplier: 'x1.3' },
      { count: '8 Figuras', multiplier: 'x1.6' },
      { count: '9 Figuras', multiplier: 'x1.8' },
      { count: '10 Figuras', multiplier: 'x2.0' },
      { count: '11 Figuras', multiplier: 'x2.2' },
      { count: '12 Figuras', multiplier: 'x2.4' },
      { count: '13 Figuras', multiplier: 'x2.6' },
      { count: '14 Figuras', multiplier: 'x3.8' },
      { count: '15 Figuras', multiplier: 'x5.0' },
      { count: '16 Figuras', multiplier: 'x7.0' },
    ],
  },
  {
    id: 'tier-2',
    symbols: [
      { label: 'Foca', imageUrl: ANIMAL_IMG.foca },
      { label: 'Mapache', imageUrl: ANIMAL_IMG.mapache },
      { label: 'Pingüino', imageUrl: ANIMAL_IMG.pinguino },
    ],
    payouts: [
      { count: '4 Figuras', multiplier: 'x1.0' },
      { count: '5 Figuras', multiplier: 'x1.2' },
      { count: '6 Figuras', multiplier: 'x1.8' },
      { count: '7 Figuras', multiplier: 'x2.0' },
      { count: '8 Figuras', multiplier: 'x2.5' },
      { count: '9 Figuras', multiplier: 'x3.0' },
      { count: '10 Figuras', multiplier: 'x3.5' },
      { count: '11 Figuras', multiplier: 'x4.8' },
    ],
  },
  {
    id: 'tier-3',
    symbols: [
      { label: 'Puma', imageUrl: ANIMAL_IMG.puma },
      { label: 'Cóndor', imageUrl: ANIMAL_IMG.condor },
    ],
    payouts: [
      { count: '4 Figuras', multiplier: 'x2.0' },
      { count: '5 Figuras', multiplier: 'x2.2' },
      { count: '6 Figuras', multiplier: 'x2.4' },
      { count: '7 Figuras', multiplier: 'x2.8' },
      { count: '8 Figuras', multiplier: 'x4.0' },
      { count: '9 Figuras', multiplier: 'x6.0' },
      { count: '10 Figuras', multiplier: 'x9.0' },
    ],
  },
];

const SPECIAL_SYMBOLS = [
  {
    key: 'wild',
    symbolLabel: 'Comodín',
    imageUrl: ANIMAL_IMG.moneda,
    title: 'Comodín',
    body: 'Reemplaza a cualquier símbolo base para ayudarte a completar uno o más clústeres al mismo tiempo. No sustituye al símbolo scatter ni puede formar ese premio especial.',
    highlights: [] as { label: string; value: string }[],
  },
  {
    key: 'scatter',
    symbolLabel: 'Premio Instantáneo',
    imageUrl: ANIMAL_IMG.cofre,
    title: 'Premio Instantáneo (Scatter)',
    body: 'Se concede cuando aparecen 3, 4 o 5 o más figuras scatter en cualquier posición del tablero, sin importar su alineación. El premio se multiplica por tu apuesta según la cantidad de scatters obtenidos.',
    highlights: [
      { label: '3 scatters', value: '2.0X' },
      { label: '4 scatters', value: '10.0X' },
      { label: '5 o más scatters', value: '50.0X' },
    ],
  },
];

const OFFICIAL_REGULATION_SECTIONS = [
  {
    id: 'reglamento',
    title: 'Reglamento',
    paragraphs: [
      'Los Videojuegos de Lotería de Concepción se rigen por el Decreto Supremo N°1.136, del Ministerio de Hacienda, publicado en el Diario Oficial del 27 de abril de 2005, cuyo texto fue sustituido por el Decreto Supremo N°158, del Ministerio de Hacienda, publicado con fecha 21 de abril del 2016, en lo sucesivo DS N°1.136, dictado en conformidad con el artículo 90 de la Ley 18.768 y Ley 18.568 de Lotería. Advertimos a nuestros clientes que el producto «Videojuegos» es un juego especializado que requiere conocer sus reglas, razón por la cual le invitamos a leer las reglas que presentamos a continuación, y en caso de dudas, usar el sistema de atención al cliente antes de jugar.',
    ],
  },
  {
    id: 'tabla-de-premios',
    title: 'Tabla de Premios',
    paragraphs: [
      'Los pagos de los VideoJuegos se realizarán de acuerdo con la tabla de premiación de los símbolos disponible en la sección «CÓMO GANAR» del juego.',
    ],
  },
  {
    id: 'fuerza-mayor',
    title: 'Hechos de fuerza mayor',
    paragraphs: [
      'Lotería de Concepción, realiza un esfuerzo importante en mantener actualizado y libre de errores sus sistemas. No obstante, lo anterior no garantiza que la información publicada a través de Internet, tanto de apuestas realizadas, como de resultados esté libre de errores. Lotería de Concepción podrá rectificar esta información cada vez que sea necesario, y no será responsable de causas de fuerza mayor o caso fortuito.',
    ],
  },
  {
    id: 'ataques-informaticos',
    title: 'Ataques al sistema de información o datos informáticos',
    paragraphs: [
      'Estos delitos, en sus diversas modalidades, se encuentran tipificados en los artículos 1°, 4°, 5°, 7° y 8° de la ley N°21.459.',
    ],
    articles: [
      {
        label: 'Artículo 1º.-',
        body: 'Sanciona a «El que obstaculice o impida el normal funcionamiento, total o parcial, de un sistema informático, a través de la introducción, transmisión, daño, deterioro, alteración o supresión de los datos informáticos…».',
      },
      {
        label: 'Artículo 4º.-',
        body: 'Ataque a la integridad de los datos informáticos: Castiga a «El que indebidamente altere, dañe o suprima datos informáticos…».',
      },
      {
        label: 'Artículo 5º.-',
        body: 'Castiga a quien «indebidamente introduzca, altere, dañe o suprima datos informáticos con la intención de que sean tomados como auténticos o utilizados para generar documentos auténticos…».',
      },
      {
        label: 'Artículo 7º.-',
        body: 'Sanciona a quien, «causando perjuicio a otro, con la finalidad de obtener un beneficio económico para sí o para un tercero, manipule un sistema informático, mediante la introducción, alteración, daño o supresión de datos informáticos…».',
      },
      {
        label: 'Artículo 8º.-',
        body: 'Sanciona a quien, para cometer los delitos anteriores, «entregare u obtuviere para su utilización, importare, difundiera o realizare otra forma de puesta a disposición uno o más dispositivos, programas computacionales, contraseñas, códigos de seguridad o de acceso…».',
      },
    ],
  },
];

function getAnimalImageStyle(imageUrl: string, targetSize = 46) {
  return {
    width: `${targetSize}px`,
    height: `${targetSize}px`,
    backgroundImage: `url(${imageUrl})`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    backgroundSize: 'contain',
  };
}

interface RulesTabProps {
  section: 'howToWin' | 'regulations';
}

export default function RulesTab({ section }: RulesTabProps) {
  if (section === 'regulations') {
    return (
      <div className="tab-pane active">
        <div className="regulations-stack">
          {OFFICIAL_REGULATION_SECTIONS.map((sec) => (
            <section className="regulations-card" key={sec.id}>
              <h3 className="regulations-card-title">{sec.title}</h3>
              {sec.paragraphs.map((paragraph, idx) => (
                <p className="regulations-card-text" key={`${sec.id}-p-${idx}`}>
                  {paragraph}
                </p>
              ))}
              {Array.isArray(sec.articles) && sec.articles.length > 0 && (
                <div className="regulations-articles-list">
                  {sec.articles.map((art) => (
                    <div className="regulations-article-item" key={art.label}>
                      <span className="regulations-article-label">{art.label}</span>
                      <p className="regulations-article-body">{art.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}

          <div className="regulations-footer-badge">
            <span>Juega Responsable · Solo mayores de 18 años</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tab-pane active">
      <div className="info-modal-body">
        <div className="rules-guide-block">
          <h5 className="rules-guide-title">Cómo jugar</h5>
          <div className="rules-guide-card rules-guide-card-primary">
            <span className="rules-guide-step">1</span>
            <p className="rules-guide-copy">
              Selecciona tu apuesta y presiona el botón Jugar para ver el resultado.
            </p>
          </div>
          <div className="rules-guide-card rules-guide-card-secondary">
            <span className="rules-guide-step">2</span>
            <div className="rules-guide-body">
              <p className="rules-guide-copy rules-guide-copy-strong">Cómo ganas</p>
              <p className="rules-guide-copy">
                Las ganancias se forman con figuras iguales que se tocan por los lados (arriba,
                abajo, izquierda o derecha). Las diagonales no cuentan. Si el grupo cumple el
                tamaño mínimo, se paga según la tabla de multiplicadores.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rules-cluster-block">
        <h5 className="rules-cluster-title">Multiplicadores por clúster</h5>
        <p className="rules-cluster-intro">
          Cada valor indica cuántas veces se multiplica tu apuesta al formar un clúster de figuras
          del mismo tipo.
        </p>
        <div className="rules-cluster-cards-grid">
          {CLUSTER_GROUPS.map((group) => (
            <div className="rules-cluster-card" key={group.id}>
              <div className="rules-cluster-card-icons">
                {group.symbols.map((sym) => (
                  <div className="rules-cluster-icon-wrapper" key={sym.label} title={sym.label}>
                    <span
                      aria-label={sym.label}
                      className="rules-symbol-sprite"
                      role="img"
                      style={getAnimalImageStyle(sym.imageUrl, 44)}
                    />
                  </div>
                ))}
              </div>
              <table className="rules-cluster-group-table">
                <tbody>
                  {group.payouts.map((row, idx) => (
                    <tr className="rules-cluster-group-row" key={`${group.id}-${idx}`}>
                      <td className="rules-cluster-count-cell">{row.count}</td>
                      <td className="rules-cluster-mult-cell">{row.multiplier}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </div>

      <div className="rules-special-block">
        <h5 className="rules-special-title">Figuras especiales</h5>
        <p className="rules-special-intro">
          Estas 2 figuras funcionan distinto a los símbolos regulares y otorgan premios adicionales.
        </p>
        <ul className="rules-special-list">
          {SPECIAL_SYMBOLS.map((item) => (
            <li className="rules-special-card" key={item.key}>
              <div className="rules-special-card-image">
                <span
                  aria-label={item.symbolLabel}
                  className="rules-symbol-sprite"
                  role="img"
                  style={getAnimalImageStyle(item.imageUrl, 78)}
                  title={item.symbolLabel}
                />
              </div>
              <div className="rules-special-card-body">
                <h6 className="rules-special-card-title">{item.title}</h6>
                <p className="rules-special-card-copy">{item.body}</p>
                {item.highlights.length > 0 && (
                  <ul className="rules-special-card-highlights">
                    {item.highlights.map((highlight) => (
                      <li
                        className="rules-special-card-highlight"
                        key={`${item.key}-${highlight.label}`}
                      >
                        <span className="rules-special-card-highlight-label">
                          {highlight.label}
                        </span>
                        <span className="rules-special-card-highlight-value">
                          {highlight.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
