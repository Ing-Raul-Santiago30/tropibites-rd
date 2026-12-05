import { useEffect, useRef, useState } from 'react'

export const img = (name) => `${import.meta.env.BASE_URL}img/${name}`

export const rd = (n, decimals = 0) =>
  'RD$' +
  Number(n).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

export const num = (n) => Math.round(n).toLocaleString('en-US')

export const pct = (n, decimals = 1) => `${(n * 100).toFixed(decimals)}%`

// Hace aparecer suavemente un elemento cuando entra en pantalla
export function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, visible]
}
