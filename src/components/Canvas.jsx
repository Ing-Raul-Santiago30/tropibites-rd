import { useState } from 'react'
import { canvas } from '../data.js'

export default function Canvas() {
  const [sel, setSel] = useState('propuesta')
  const item = canvas.find((c) => c.id === sel)

  return (
    <>
      <p className="hint">Toca cualquier bloque para ver el desarrollo del pilar.</p>
      <div className="bmc" role="tablist" aria-label="Pilares del modelo Canvas">
        {canvas.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={sel === c.id}
            aria-controls="bmc-detalle"
            className={`bmc__cell bmc__cell--${c.area} ${sel === c.id ? 'is-selected' : ''}`}
            onClick={() => setSel(c.id)}
          >
            <span className="bmc__top">
              <span className="bmc__icon" aria-hidden="true">{c.icono}</span>
              <span className="bmc__n">{c.n}</span>
            </span>
            <strong className="bmc__title">{c.titulo}</strong>
            <ul>
              {c.resumen.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </button>
        ))}
      </div>

      <article id="bmc-detalle" className="bmc-detail" role="tabpanel" key={item.id}>
        <div className="bmc-detail__head">
          <span className="bmc-detail__icon" aria-hidden="true">{item.icono}</span>
          <div>
            <p className="eyebrow">Pilar {item.n}</p>
            <h3>{item.titulo}</h3>
          </div>
        </div>
        <p className="bmc-detail__def">{item.definicion}</p>
        <ul className="checklist">
          {item.puntos.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="result">
          <strong>Resultado esperado:</strong> {item.resultado}
        </p>
      </article>
    </>
  )
}
