// Ayudas de estilo compartidas por las secciones
export const EASE = 'cubic-bezier(0.23,1,0.32,1)'

// Estilos que solo corren con mouse (nunca en táctil): se pasan dentro de `sx`
export const fine = (styles) => ({ '@media (hover: hover) and (pointer: fine)': styles })

// Rótulos y textos en mayúsculas de la landing
export const caps = { fontFamily: 'mono', fontWeight: 700, textTransform: 'uppercase' }

// Títulos (h2 y h3): la misma tipografía del hero
export const title = { fontFamily: 'title', fontWeight: 400, textTransform: 'uppercase', overflowWrap: 'break-word' }

// Secciones a pantalla completa. En escritorio ocupan al menos el alto visible y su
// contenido se estira con él (hasta `maxH`), así entran enteras con cualquier zoom.
// El espacio de arriba deja lugar al navbar fijo. En mobile el alto es el natural.
export const screen = {
  display: 'flex', flexDirection: 'column', justifyContent: 'center',
  minH: { lg: '100vh' }, px: { base: 5, lg: '60px' },
  pt: { base: 16, lg: 'clamp(78px, 11vh, 128px)' }, pb: { base: 16, lg: 'clamp(18px, 5vh, 72px)' },
}
export const frame = {
  display: 'flex', flexDirection: 'column', flex: { lg: '1 1 auto' }, w: '100%', maxW: '1680px', maxH: { lg: '920px' }, mx: 'auto',
}
export const titleGap = { base: 7, lg: 'clamp(14px, 3.4vh, 40px)' }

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
