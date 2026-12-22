import { initializeApp } from 'firebase/app'
import { getFirestore, doc } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage'
import { firebaseConfig, isFirebaseConfigured, PLAYER_SLUG } from './firebaseConfig'

const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null
export const db = app ? getFirestore(app) : null
export const auth = app ? getAuth(app) : null
export const storage = app ? getStorage(app) : null

// Doc de partidos ('last' | 'next') namespaceado bajo el jugador actual
export function playerMatchDoc(slot) {
  return doc(db, 'players', PLAYER_SLUG, 'matches', slot)
}

// Estadísticas que escribe la sincronización con API-Football desde el
// panel de resultados ('season' = totales de la temporada en curso).
export function playerStatsDoc(slot) {
  return doc(db, 'players', PLAYER_SLUG, 'stats', slot)
}
