import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { publicSite } from './deployment'
import { Segmented } from './ui'
import { loadTasteProfile, saveTasteProfile, type TasteOptions, type TasteProfileValue } from './tasteClient'

const scale = [{ value: 0, label: 'Any' }, ...[1, 2, 3, 4, 5].map((value) => ({ value, label: String(value) }))]
type SelectionField = 'favoriteGenres' | 'favoriteThemes' | 'avoidTraits'

const paceLabels = { any: 'No preference', slow: 'Slow and reflective', balanced: 'Balanced', fast: 'Fast-moving' }
const writingLabels = { any: 'No preference', direct: 'Direct and clear', lyrical: 'Lyrical and descriptive' }

function ChoiceGroup({ title, hint, choices, selected, onToggle }: {
  title: string
  hint: string
  choices: string[]
  selected: string[]
  onToggle: (choice: string) => void
}) {
  return (
    <fieldset className="taste-choice-group">
      <legend>{title}</legend>
      <p className="hint">{hint} Select up to five.</p>
      <div className="taste-choices">
        {choices.map((choice) => {
          const checked = selected.includes(choice)
          return (
            <label className={`taste-choice ${checked ? 'taste-choice-selected' : ''}`} key={choice}>
              <input type="checkbox" checked={checked} disabled={!checked && selected.length >= 5} onChange={() => onToggle(choice)} />
              <span>{choice}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export default function TasteProfile() {
  const [saved, setSaved] = useState<TasteProfileValue | null>(null)
  const [draft, setDraft] = useState<TasteProfileValue | null>(null)
  const [options, setOptions] = useState<TasteOptions | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const payload = await loadTasteProfile()
      setSaved(payload.profile)
      setDraft(payload.profile)
      setOptions(payload.options)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Your reading preferences could not be loaded.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { void load() }, [load])

  const isDirty = Boolean(saved && draft && JSON.stringify(saved) !== JSON.stringify(draft))

  function toggle(field: SelectionField, choice: string) {
    setDraft((current) => {
      if (!current) return current
      const values = current[field]
      return {
        ...current,
        [field]: values.includes(choice) ? values.filter((value) => value !== choice) : [...values, choice],
      }
    })
    setMessage('')
  }

  function change(patch: Partial<TasteProfileValue>) {
    setDraft((current) => current && { ...current, ...patch })
    setMessage('')
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft || !isDirty) return
    setSaving(true)
    setError('')
    setMessage('')
    try {
      const payload = await saveTasteProfile(draft)
      setSaved(payload.profile)
      setDraft(payload.profile)
      setMessage('Your reading preferences were saved.')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Your reading preferences could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="card stack" aria-labelledby="taste-heading">
      <h2 id="taste-heading">Reading taste</h2>
      <p>Choose what draws you to a book. These choices drive the suggestions on Discover.</p>

      {loading && <div className="hint" role="status">Loading your reading preferences…</div>}
      {!loading && (!draft || !options) && (
        <div className="notice" role="alert">
          <p>{error || 'Your reading preferences could not be loaded.'}</p>
          <button className="button button-secondary" type="button" onClick={() => void load()}>Try again</button>
        </div>
      )}
      {!loading && draft && options && (
        <form className="stack" onSubmit={(event) => void save(event)}>
          <fieldset disabled={saving} className="plain stack">
            <ChoiceGroup
              title="Genres you enjoy"
              hint="Choose the shelves you often browse."
              choices={options.genres}
              selected={draft.favoriteGenres}
              onToggle={(choice) => toggle('favoriteGenres', choice)}
            />
            <ChoiceGroup
              title="Themes that interest you"
              hint="Pick ideas that keep you reading."
              choices={options.themes}
              selected={draft.favoriteThemes}
              onToggle={(choice) => toggle('favoriteThemes', choice)}
            />
            <div className="stack">
              <div><h3>Preferred pace</h3><Segmented label="Preferred pace" value={draft.preferredPace} options={options.paces.map((value) => ({ value, label: paceLabels[value] }))} onChange={(preferredPace) => change({ preferredPace })} /></div>
              <div><h3>Writing style</h3><Segmented label="Writing style" value={draft.writingStyle} options={options.writingStyles.map((value) => ({ value, label: writingLabels[value] }))} onChange={(writingStyle) => change({ writingStyle })} /></div>
              <div><h3>Interest in plot twists</h3><Segmented label="Interest in plot twists" value={draft.twistInterest ?? 0} options={scale} onChange={(value) => change({ twistInterest: value || null })} /></div>
              <div><h3>Interest in psychological depth</h3><Segmented label="Interest in psychological depth" value={draft.psychologicalDepth ?? 0} options={scale} onChange={(value) => change({ psychologicalDepth: value || null })} /></div>
              <p className="hint">Plot twists: 1 is “not for me”, 5 is “love them”. Depth: 1 is light, 5 is deep.</p>
            </div>
            <ChoiceGroup
              title="Traits you prefer to avoid"
              hint="Suggestions push down books whose catalog subjects show violence, erotica or romance. The other traits cannot be detected."
              choices={options.avoidTraits}
              selected={draft.avoidTraits}
              onToggle={(choice) => toggle('avoidTraits', choice)}
            />
          </fieldset>

          {error && <p className="error-text" role="alert">{error}</p>}
          {message && <p className="success-text" role="status">{message}</p>}
          <div className="row">
            <button className="button button-text" type="button" disabled={!isDirty || saving} onClick={() => { setDraft(saved); setError(''); setMessage('') }}>Cancel</button>
            <button className="button button-primary" type="submit" disabled={!isDirty || saving}>{saving ? 'Saving…' : 'Save preferences'}</button>
          </div>
          <p className="hint">{publicSite
            ? 'These preferences are saved in this browser on this device. They are not synced or backed up online.'
            : "These preferences are saved in Book Hunter's database. This screen does not publish them."}</p>
        </form>
      )}
    </section>
  )
}
