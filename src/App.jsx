import Nav from './components/Nav.jsx'
import Section from './components/Section.jsx'
import Canvas from './components/Canvas.jsx'
import Finanzas from './components/Finanzas.jsx'
import {
  autoria,
  ficha,
  productos,
  diferenciadores,
  procesoPasos,
  ruta,
  zonas,
  segmentos,
  etapasLegales,
  socios,
  calidad,
  riesgos,
  cronograma,
  crecimiento,
  fuentes,
} from './data.js'
import { img, num } from './utils.js'

function Hero() {
  return (
    <header id="inicio" className="hero">
      <div className="hero__leaves" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="pill">
            <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
              <rect width="30" height="20" fill="#fff" />
              <rect width="13" height="8" fill="#002D62" />
              <rect x="17" y="12" width="13" height="8" fill="#002D62" />
              <rect x="17" width="13" height="8" fill="#CE1126" />
              <rect y="12" width="13" height="8" fill="#CE1126" />
            </svg>
            Producción propia · Exportación a EE. UU.
          </p>
          <h1>
            El sabor del trópico <em>en cada bocado</em>
          </h1>
          <p className="hero__lead">
            TropiBites RD transforma mango, piña y guineo de República Dominicana en snacks
            deshidratados de alto valor agregado para importadores y distribuidores de Florida.
          </p>
          <div className="hero__cta">
            <a href="#canvas" className="btn btn--primary">Ver el modelo Canvas</a>
            <a href="#finanzas" className="btn btn--ghost">Números del proyecto</a>
          </div>
          <dl className="hero__facts">
            <div>
              <dt>Origen</dt>
              <dd>República Dominicana</dd>
            </div>
            <div>
              <dt>Destino</dt>
              <dd>Florida, EE. UU.</dd>
            </div>
            <div>
              <dt>Inicio</dt>
              <dd>2027</dd>
            </div>
          </dl>
        </div>
        <div className="hero__media">
          <img src={img('productos.jpg')} alt="Empaques de mango, piña y banana deshidratados de TropiBites RD" />
          <div className="hero__badge">
            <strong>50 g</strong>
            <span>empaques individuales</span>
          </div>
        </div>
      </div>
    </header>
  )
}

function Stats() {
  const items = [
    ['24,000', 'paquetes al mes'],
    ['1,200 kg', 'de fruta deshidratada'],
    ['3', 'frutas tropicales'],
    ['8', 'colaboradores'],
    ['B2B', 'modelo comercial'],
  ]
  return (
    <div className="stats">
      <div className="container stats__inner">
        {items.map(([v, l]) => (
          <div key={l} className="stat">
            <strong>{v}</strong>
            <span>{l}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Stats />

      <main>
        <Section
          id="proyecto"
          eyebrow="Resumen ejecutivo"
          title="Fruta dominicana con valor agregado"
          intro="Una iniciativa para aprovechar la disponibilidad de frutas tropicales de República Dominicana y transformarlas en productos de mayor valor para su comercialización internacional."
        >
          <div className="grid-2 grid-2--wide grid-2--start">
            <div className="prose">
              <p>
                La empresa establecerá una <strong>planta de procesamiento propia</strong> en la zona
                industrial del Gran Santo Domingo, donde realizará la recepción, selección, lavado,
                corte, deshidratación, empaque, almacenamiento y preparación de pedidos para exportación.
              </p>
              <p>
                Su mercado inicial será <strong>Florida, Estados Unidos</strong>, donde buscará relaciones
                comerciales con importadores, distribuidores de alimentos, supermercados y tiendas
                especializadas en productos tropicales.
              </p>
              <p>
                El modelo será principalmente <strong>B2B (Business to Business)</strong>: venderá a empresas
                importadoras y distribuidoras en lugar de depender, al inicio, de ventas al consumidor final.
              </p>
            </div>
            <div className="card ficha">
              <h3>Ficha de identificación empresarial</h3>
              <dl>
                {ficha.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Section>

        <Section
          id="productos"
          eyebrow="Propuesta de valor"
          title="Tres frutas, una sola línea"
          intro="Snacks elaborados con frutas tropicales dominicanas, deshidratadas en planta propia y presentadas en empaques prácticos para la distribución internacional."
          tone="cream"
        >
          <div className="products">
            {productos.map((p) => (
              <article key={p.nombre} className="product">
                <div
                  className="product__img"
                  role="img"
                  aria-label={p.nombre}
                  style={{ backgroundImage: `url(${img('frutas.jpg')})`, backgroundPosition: `${p.pos} 50%` }}
                />
                <div className="product__body">
                  <h3>{p.nombre}</h3>
                  <p>{p.texto}</p>
                  <div className="product__meta">
                    <span><strong>{p.kg} kg</strong> al mes</span>
                    <span><strong>{num(p.paquetes)}</strong> empaques</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <h3 className="subhead">¿Qué nos diferencia?</h3>
          <div className="features">
            {diferenciadores.map(([t, d]) => (
              <div key={t} className="feature">
                <strong>{t}</strong>
                <span>{d}</span>
              </div>
            ))}
          </div>
          <p className="note">
            No se usarán expresiones como “orgánico”, “sin azúcar añadida”, “100% natural” o “libre de
            conservantes” hasta verificar que cada producto cumple las condiciones para hacerlo.
          </p>
        </Section>

        <Section
          id="canvas"
          eyebrow="Modelo de negocio"
          title="Los nueve pilares del Canvas"
          intro="El modelo CANVAS resume cómo TropiBites RD crea, entrega y captura valor."
        >
          <Canvas />
        </Section>

        <Section
          id="operacion"
          eyebrow="Actividades y recursos clave"
          title="Del campo al contenedor"
          intro="El proceso productivo controla cada etapa, desde la recepción de la fruta hasta el despacho internacional, para ofrecer alimentos estandarizados y seguros."
          tone="green"
        >
          <div className="gallery">
            <img src={img('seleccion.jpg')} alt="Selección y clasificación de piñas en línea de producción" />
            <img src={img('deshidratacion.jpg')} alt="Carros de bandejas con fruta en deshidratación" />
            <img src={img('planta.jpg')} alt="Planta de procesamiento de alimentos con equipos de acero inoxidable" />
          </div>
          <ol className="steps">
            {procesoPasos.map(([t, d], i) => (
              <li key={t} className="step">
                <span className="step__n">{String(i + 1).padStart(2, '0')}</span>
                <strong>{t}</strong>
                <span>{d}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="mercado"
          eyebrow="Segmento y canales"
          title="Rumbo a Florida"
          intro="Florida ofrece conectividad comercial con el Caribe, infraestructura logística y empresas dedicadas a importar y distribuir alimentos."
        >
          <div className="grid-2 grid-2--wide">
            <figure className="photo">
              <img src={img('puerto.jpg')} alt="Buque portacontenedores en el puerto" />
              <figcaption>Incoterm FOB Puerto de Caucedo (Incoterms 2020)</figcaption>
            </figure>
            <div>
              <h3 className="subhead subhead--flush">Ruta de exportación</h3>
              <ol className="route">
                {ruta.map(([t, d]) => (
                  <li key={t}>
                    <strong>{t}</strong>
                    <span>{d}</span>
                  </li>
                ))}
              </ol>
              <p className="note">
                Con FOB, TropiBites asume costos y responsabilidades hasta colocar la mercancía a bordo del
                buque y hacer el despacho de exportación. El comprador asume el flete marítimo, el seguro (si lo
                contrata) y la importación.
              </p>
            </div>
          </div>

          <div className="grid-2 grid-2--wide grid-2--top">
            <div>
              <h3 className="subhead subhead--flush">Zonas prioritarias</h3>
              <div className="zones">
                {zonas.map(([z, d]) => (
                  <div key={z} className="zone">
                    <span className="zone__pin" aria-hidden="true">📍</span>
                    <strong>{z}</strong>
                    <span>{d}</span>
                  </div>
                ))}
              </div>
              <p className="note">Son áreas objetivo de prospección, no clientes ya contratados.</p>
            </div>
            <div>
              <h3 className="subhead subhead--flush">Tipos de comprador</h3>
              <ul className="segments">
                {segmentos.map(([s, n, p]) => (
                  <li key={s}>
                    <div>
                      <strong>{s}</strong>
                      <span>{n}</span>
                    </div>
                    <span className={`prio prio--${p === 'Muy alta' ? 'alta' : p === 'Media' ? 'media' : 'ind'}`}>
                      {p}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="note">
                Meta inicial: captar al menos <strong>tres compradores empresariales recurrentes</strong> en
                el primer año.
              </p>
            </div>
          </div>
        </Section>

        <Section
          id="finanzas"
          eyebrow="Estructura de costos e ingresos"
          title="Los números del proyecto"
          intro="Inversión de RD$9,366,500 financiada con aportes iguales de cuatro socios y un préstamo empresarial. Tasa de planificación: RD$61.67 por dólar."
          tone="cream"
        >
          <Finanzas />
        </Section>

        <Section
          id="legal"
          eyebrow="Viabilidad legal"
          title="Formalidad y cumplimiento en dos países"
          intro="TropiBites Dominicana, S.R.L. se constituirá conforme a la legislación dominicana. Para exportar alimentos a EE. UU. debe cumplir requisitos en ambos países."
        >
          <div className="stages">
            {etapasLegales.map((e, i) => (
              <div key={e.titulo} className="stage">
                <span className="stage__n">Etapa {i + 1}</span>
                <h3>{e.titulo}</h3>
                <ol>
                  {e.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          <div className="grid-2 grid-2--top">
            <div className="card">
              <h3>Organización de los socios</h3>
              <p className="muted">
                S.R.L. con cuatro socios fundadores al 25%, con aportes de RD$1,404,975 cada uno. Supervisan las
                áreas; el personal contratado ejecuta las funciones operativas.
              </p>
              <ul className="partners">
                {socios.map(([s, r]) => (
                  <li key={s}>
                    <span className="partners__tag">{s}</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3>Calidad e inocuidad alimentaria</h3>
              <ul className="tags">
                {calidad.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="muted">
                La vida útil de cada fruta se validará con estudios de estabilidad: no se asignará una fecha de
                vencimiento arbitraria.
              </p>
            </div>
          </div>
        </Section>

        <Section
          id="riesgos"
          eyebrow="Análisis de riesgos"
          title="Anticiparse a lo que puede salir mal"
          tone="green"
        >
          <div className="risks">
            {riesgos.map(([r, c, m]) => (
              <div key={r} className="risk">
                <strong>{r}</strong>
                <span className="risk__c">{c}</span>
                <span className="risk__m">{m}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="plan"
          eyebrow="Cronograma de implementación"
          title="Plan de trabajo 2027"
          intro="El cronograma supone que los permisos se completan a tiempo. La producción comercial no comenzará antes de contar con las autorizaciones necesarias."
        >
          <ol className="timeline">
            {cronograma.map(([m, a]) => (
              <li key={m}>
                <span className="timeline__m">{m}</span>
                <span>{a}</span>
              </li>
            ))}
          </ol>

          <h3 className="subhead">Estrategia de crecimiento comercial</h3>
          <ol className="growth">
            {crecimiento.map(([t, d], i) => (
              <li key={t}>
                <span className="growth__n">{i + 1}</span>
                <strong>{t}</strong>
                <span>{d}</span>
              </li>
            ))}
          </ol>
        </Section>

        <section className="closing">
          <div className="container closing__inner">
            <p className="eyebrow">Conclusión</p>
            <blockquote>
              TropiBites RD tiene potencial para convertirse en una iniciativa de exportación con valor
              agregado, capaz de aprovechar los recursos agrícolas nacionales y proyectar los productos
              dominicanos hacia nuevos mercados internacionales.
            </blockquote>
            <p>
              Su viabilidad dependerá de controlar los costos, alcanzar los volúmenes de venta proyectados,
              cumplir las exigencias regulatorias y establecer relaciones comerciales recurrentes.
            </p>
          </div>
        </section>

        <Section id="fuentes" eyebrow="Bibliografía" title="Fuentes institucionales">
          <ul className="sources">
            {fuentes.map(([n, d, url]) => (
              <li key={n}>
                <a href={url} target="_blank" rel="noreferrer">
                  <strong>{n}</strong>
                  <span>{d}</span>
                  <span className="sources__arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <span className="brand">
            <span className="brand__mark" aria-hidden="true">🥭</span>
            TropiBites <span className="brand__rd">RD</span>
          </span>
          <span>
            {autoria.curso}
            {autoria.autora && ` · ${autoria.autora}`}
          </span>
          <a href="#inicio">Volver arriba ↑</a>
        </div>
      </footer>
    </>
  )
}
