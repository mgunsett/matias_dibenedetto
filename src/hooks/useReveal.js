import { useEffect } from 'react'
import { gsap } from 'gsap'

// Entrada de una sección: los elementos con [data-reveal] suben y aparecen en
// cascada la primera vez que se ven. Usa IntersectionObserver para no depender
// de posiciones calculadas de antemano (cambian al cargar fuentes o abrir fotos).
export default function useReveal(ref) {
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const items = gsap.utils.toArray('[data-reveal]', ref.current)
      gsap.set(items, { y: 28, opacity: 0 })
      const io = new IntersectionObserver((entries) => {
        const seen = entries.filter((e) => e.isIntersecting).map((e) => e.target)
        if (!seen.length) return
        seen.forEach((el) => io.unobserve(el))
        gsap.to(seen, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.07, clearProps: 'transform,opacity' })
      }, { rootMargin: '0px 0px -8% 0px' })
      items.forEach((el) => io.observe(el))
      return () => io.disconnect()
    })
    return () => mm.revert()
  }, [ref])
}
