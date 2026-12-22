// Ayudas de estilo compartidas por las secciones
export const EASE = 'cubic-bezier(0.23,1,0.32,1)'

// Estilos que solo corren con mouse (nunca en táctil): se pasan dentro de `sx`
export const fine = (styles) => ({ '@media (hover: hover) and (pointer: fine)': styles })

// Rótulos y textos en mayúsculas de la landing
export const caps = { fontFamily: 'mono', fontWeight: 700, textTransform: 'uppercase' }

// Foco visible en arena
export const focus = { outline: '2px solid', outlineColor: 'brand.amber', outlineOffset: '3px' }

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Scroll a una sección de la landing (con Lenis si está activo)
export function scrollToSection(href) {
  const target = document.querySelector(href)
  if (!target) return
  if (window.__lenis) window.__lenis.scrollTo(target, { offset: 0 })
  else target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
}
