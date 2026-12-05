import { useReveal } from '../utils.js'

export default function Section({ id, eyebrow, title, intro, tone, children }) {
  const [ref, visible] = useReveal()
  return (
    <section id={id} className={`section ${tone ? `section--${tone}` : ''}`}>
      <div ref={ref} className={`container reveal ${visible ? 'is-visible' : ''}`}>
        <header className="section__head">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
          {intro && <p className="lead">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
