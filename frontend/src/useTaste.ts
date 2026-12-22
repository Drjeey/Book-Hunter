import { useEffect, useState } from 'react'
import { emptyTasteProfile, loadTasteProfile, type TasteProfileValue } from './tasteClient'

/** The saved reading taste, or null while loading. A load failure counts as "no preferences". */
export function useTaste() {
  const [taste, setTaste] = useState<TasteProfileValue | null>(null)
  useEffect(() => {
    let active = true
    loadTasteProfile().then(({ profile }) => { if (active) setTaste(profile) })
      .catch(() => { if (active) setTaste(emptyTasteProfile) })
    return () => { active = false }
  }, [])
  return taste
}
