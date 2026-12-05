import { useState } from 'react'
import { finanzas as f } from '../data.js'
import { rd, num, pct } from '../utils.js'

function Kpi({ label, value, note }) {
  return (
    <div className="kpi">
      <span className="kpi__label">{label}</span>
      <strong className="kpi__value">{value}</strong>
      {note && <span className="kpi__note">{note}</span>}
    </div>
  )
}

// Barra apilada de dos partes con leyenda y etiquetas directas
function SplitBar({ title, parts }) {
  const total = parts.reduce((s, p) => s + p.value, 0)
  return (
    <figure className="chart">
      <figcaption className="chart__title">{title}</figcaption>
      <div className="split" role="img" aria-label={parts.map((p) => `${p.label}: ${p.text}`).join(', ')}>
        {parts.map((p) => (
          <div
            key={p.label}
            className="split__seg"
            style={{ flexGrow: p.value / total, background: p.color }}
            title={`${p.label}: ${p.text}`}
          />
        ))}
      </div>
      <div className="split__labels">
        {parts.map((p) => (
          <div key={p.label} className="legend-item">
            <span className="swatch" style={{ background: p.color }} />
            <span>
              <span className="legend-item__name">{p.label}</span>
              <strong>{p.text}</strong>
            </span>
          </div>
        ))}
      </div>
    </figure>
  )
}

// Barras horizontales de un solo color, con tooltip al pasar el cursor
function HBars({ title, rows, total }) {
  const [hover, setHover] = useState(null)
  const max = Math.max(...rows.map((r) => r[1]))
  return (
    <figure className="chart">
      <figcaption className="chart__title">{title}</figcaption>
      <div className="hbars">
        {rows.map(([label, value], i) => (
          <div
            key={label}
            className={`hbars__row ${hover === i ? 'is-hover' : ''}`}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            tabIndex={0}
          >
            <span className="hbars__label">{label}</span>
            <span className="hbars__track">
              <span className="hbars__bar" style={{ width: `${(value / max) * 100}%` }} />
              {hover === i && (
                <span className="tooltip" role="status">
                  {rd(value)} · {pct(value / total)} del total
                </span>
              )}
            </span>
            <span className="hbars__value">{rd(value)}</span>
          </div>
        ))}
      </div>
    </figure>
  )
}

function Simulador() {
  const [units, setUnits] = useState(f.capacidad)
  const ingresos = units * f.precio
  const variables = units * f.costoVariable
  const margen = ingresos - variables
  const operativo = margen - f.costosFijos
  const caja = operativo - f.cuota
  const pe = Math.ceil(f.costosFijos / (f.precio - f.costoVariable))
  const peCaja = Math.ceil((f.costosFijos + f.cuota) / (f.precio - f.costoVariable))

  const estado =
    caja >= 0
      ? { cls: 'good', icon: '✓', text: 'Cubre costos operativos y la cuota del préstamo' }
      : operativo >= 0
        ? { cls: 'warn', icon: '!', text: 'Cubre costos operativos, pero no toda la cuota del préstamo' }
        : { cls: 'bad', icon: '✕', text: 'Por debajo del punto de equilibrio operativo' }

  return (
    <div className="sim">
      <div className="sim__head">
        <div>
          <p className="eyebrow">Simulador</p>
          <h3>¿Cuántos paquetes hay que vender?</h3>
          <p className="muted">
            Mueve el control para ver el resultado mensual según las unidades vendidas.
          </p>
        </div>
        <output className="sim__units" htmlFor="units">
          {num(units)} <small>paquetes / mes</small>
          <span className="muted">{pct(units / f.capacidad, 0)} de la capacidad</span>
        </output>
      </div>

      <div className="sim__slider">
        <input
          id="units"
          type="range"
          min={0}
          max={f.capacidad}
          step={100}
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          aria-label="Paquetes vendidos por mes"
        />
        <div className="sim__marks" aria-hidden="true">
          <span style={{ left: `${(pe / f.capacidad) * 100}%` }}>
            <i />
            Equilibrio operativo
            <br />
            {num(pe)}
          </span>
          <span style={{ left: `${(peCaja / f.capacidad) * 100}%` }} className="below">
            <i />
            Equilibrio con préstamo
            <br />
            {num(peCaja)}
          </span>
        </div>
      </div>

      <div className={`status status--${estado.cls}`} role="status">
        <span className="status__icon" aria-hidden="true">{estado.icon}</span>
        {estado.text}
      </div>

      <table className="table table--compact">
        <tbody>
          <tr>
            <td>Ingresos ({num(units)} × {rd(f.precio, 2)})</td>
            <td>{rd(ingresos)}</td>
          </tr>
          <tr>
            <td>(−) Costos variables ({num(units)} × {rd(f.costoVariable, 2)})</td>
            <td>{rd(variables)}</td>
          </tr>
          <tr>
            <td>Margen de contribución</td>
            <td>{rd(margen)}</td>
          </tr>
          <tr>
            <td>(−) Costos fijos</td>
            <td>{rd(f.costosFijos)}</td>
          </tr>
          <tr className="row-strong">
            <td>Resultado operativo (antes de depreciación, intereses e impuestos)</td>
            <td>{operativo < 0 ? '−' : ''}{rd(Math.abs(operativo))}</td>
          </tr>
          <tr>
            <td>(−) Cuota estimada del préstamo</td>
            <td>{rd(f.cuota)}</td>
          </tr>
          <tr className="row-strong">
            <td>Efectivo disponible antes de impuestos</td>
            <td>{caja < 0 ? '−' : ''}{rd(Math.abs(caja))}</td>
          </tr>
        </tbody>
      </table>
      <p className="note">
        El resultado operativo no es la ganancia neta: todavía faltan depreciación, intereses e impuestos.
        La tasa del 14% es un supuesto académico, no una oferta bancaria confirmada.
      </p>
    </div>
  )
}

export default function Finanzas() {
  const margenUnit = f.precio - f.costoVariable
  return (
    <>
      <div className="kpis">
        <Kpi label="Inversión total" value={rd(f.inversionTotal)} note="Incluye 10% de imprevistos" />
        <Kpi label="Aporte por socio" value={rd(f.aportePorSocio)} note="4 socios · 25% cada uno" />
        <Kpi label="Precio de exportación" value={`US$${f.precioUSD}`} note={`≈ ${rd(f.precio, 2)} por paquete`} />
        <Kpi label="Ingresos a plena capacidad" value={rd(f.precio * f.capacidad)} note="Por mes · 24,000 paquetes" />
      </div>

      <div className="grid-2">
        <SplitBar
          title="¿Cómo se financia la inversión?"
          parts={[
            { label: 'Aportes de los socios (60%)', value: f.aporteSocios, text: rd(f.aporteSocios), color: 'var(--c1)' },
            { label: 'Préstamo empresarial (40%)', value: f.prestamo, text: rd(f.prestamo), color: 'var(--c2)' },
          ]}
        />
        <SplitBar
          title="¿Qué hay dentro del precio de un paquete?"
          parts={[
            { label: 'Costo variable', value: f.costoVariable, text: rd(f.costoVariable, 2), color: 'var(--c2)' },
            { label: 'Margen de contribución', value: margenUnit, text: rd(margenUnit, 2), color: 'var(--c1)' },
          ]}
        />
      </div>

      <div className="grid-2 grid-2--wide">
        <HBars title="Inversión inicial por concepto" rows={f.inversion} total={f.inversionTotal} />
        <div className="stack">
          <HBars
            title="Costos fijos mensuales · RD$720,000"
            rows={f.fijos}
            total={f.costosFijos}
          />
          <div className="chart">
            <p className="chart__title">Costo variable por empaque de 50 g</p>
            <table className="table table--compact">
              <tbody>
                {f.variables.map(([c, v]) => (
                  <tr key={c}>
                    <td>{c}</td>
                    <td>{rd(v, 2)}</td>
                  </tr>
                ))}
                <tr className="row-strong">
                  <td>Costo variable unitario</td>
                  <td>{rd(f.costoVariable, 2)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Simulador />
    </>
  )
}
