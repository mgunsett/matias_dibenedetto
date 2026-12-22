import { playerData } from '../data/playerData'

const norm = (s = '') => s.normalize('NFD').replace(/[^\p{L}]/gu, '').toLowerCase()

// Rival todavía sin definir: "Rival", "Sin definir", "A confirmar"…
export const isTbd = (team) => !team?.name?.trim() || /^(rival|(sin|a|por) (rival|definir|confirmar))/i.test(team.name.trim())

// Siglas del equipo: las 3 primeras letras del nombre ("Alianza Lima" → ALI)
export const teamCode = (name = '') => (isTbd({ name }) ? 'Rival' : norm(name).slice(0, 3).toUpperCase())

// Escudo del equipo: el que se cargó en /admin o, si no tiene, el del club
// de la trayectoria del jugador que coincide con el nombre.
export function shieldOf(team) {
  if (team?.shield) return team.shield
  const n = norm(team?.name)
  if (n.length < 4) return null
  const club = playerData.clubs.find((c) => {
    const k = norm(c.name)
    return k.includes(n) || n.includes(k)
  })
  return club?.logo || null
}
