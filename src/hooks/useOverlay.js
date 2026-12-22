import { useEffect } from 'react'

// Visores a pantalla completa: la página no se mueve, Escape cierra y al
// cerrar el foco vuelve al elemento que lo abrió. `ref` es el contenedor.
export default function useOverlay(ref, onClose) {
  useEffect(() => {
    const opener = document.activeElement
    window.__lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    ref.current?.querySelector('button')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab') return
      const items = [...ref.current.querySelectorAll('button')]
      if (!items.length) return
      const i = items.indexOf(document.activeElement)
      e.preventDefault()
      items[(i + (e.shiftKey ? -1 : 1) + items.length) % items.length].focus()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.__lenis?.start()
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      opener?.focus?.({ preventScroll: true })
    }
  }, [ref, onClose])
}
