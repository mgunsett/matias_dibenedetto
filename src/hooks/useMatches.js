import { useState, useEffect } from 'react'
import { isFirebaseConfigured } from '../lib/firebaseConfig'
import { defaultMatches, docToMatch } from '../data/matchData'

export default function useMatches() {
  const [matches, setMatches] = useState(defaultMatches)
  const [loading, setLoading] = useState(isFirebaseConfigured)

  useEffect(() => {
    if (!isFirebaseConfigured) return

    const fetchMatches = async () => {
      try {
        // El SDK se descarga aparte para no frenar la primera carga
        const [{ getDoc }, { playerMatchDoc }] = await Promise.all([
          import('firebase/firestore'),
          import('../lib/firebase'),
        ])
        const [lastSnap, nextSnap] = await Promise.all([
          getDoc(playerMatchDoc('last')),
          getDoc(playerMatchDoc('next')),
        ])

        const result = { ...defaultMatches }
        if (lastSnap.exists()) result.last = docToMatch(lastSnap.data())
        if (nextSnap.exists()) result.next = docToMatch(nextSnap.data())
        setMatches(result)
      } catch {
        // falls back to defaultMatches silently
      } finally {
        setLoading(false)
      }
    }

    fetchMatches()
  }, [])

  return { matches, loading }
}
