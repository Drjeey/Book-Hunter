import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react'
import { saveReaderProfile } from './profileStorage'
import { emptyTasteProfile, loadTasteProfile, saveTasteProfile, tasteOptions, type TasteProfileValue } from './tasteClient'
import welcomeImage from './assets/illustrations/reader-corner-cutout.png'
import nameImage from './assets/illustrations/first-run-name.png'
import loveImage from './assets/illustrations/first-run-love.png'
import paceImage from './assets/illustrations/first-run-pace.png'
import avoidImage from './assets/illustrations/first-run-avoid.png'
import doneImage from './assets/illustrations/first-run-done.png'
import { BookHuntMark, CameraIcon, LockIcon } from './icons'
import './FirstRun.css'

type Stage = 'welcome' | 'name' | 'love' | 'read' | 'avoid' | 'done'
type Destination = 'home' | 'discover' | 'scan'
const stages: Stage[] = ['welcome', 'name', 'love', 'read', 'avoid', 'done']
const images: Record<Stage, string> = { welcome: welcomeImage, name: nameImage, love: loveImage, read: paceImage, avoid: avoidImage, done: doneImage }
const paceLabels: Record<TasteProfileValue['preferredPace'], string> = { any: 'No preference', slow: 'Slow and reflective', balanced: 'Balanced', fast: 'Fast-moving' }
const styleLabels: Record<TasteProfileValue['writingStyle'], string> = { any: 'No preference', direct: 'Direct and clear', lyrical: 'Lyrical and descriptive' }

function ChoiceGroup({ title, values, choices, onToggle, avoid = false }: { title: string; values: string[]; choices: string[]; onToggle: (choice: string) => void; avoid?: boolean }) {
  return <section className="first-run-group" aria-label={title}>
    <div className="first-run-group-head"><h2>{title}</h2><span>{values.length} of 5</span></div>
    <div className="first-run-chips">{choices.map((choice) => {
      const selected = values.includes(choice)
      return <button type="button" key={choice} className={`first-run-chip ${selected ? 'selected' : ''} ${avoid ? 'avoid' : ''}`}
        aria-pressed={selected} disabled={!selected && values.length >= 5}
        onClick={() => onToggle(choice)}>
        {selected && <span aria-hidden="true">{avoid ? '×' : '✓'}</span>}{choice}
      </button>
    })}</div>
    {values.length >= 5 && <p className="first-run-hint">ⓘ That's five. Remove one to choose another.</p>}
  </section>
}

function Scale({ title, value, onChange, left, right }: { title: string; value: number | null; onChange: (value: number | null) => void; left: string; right: string }) {
  return <section className="first-run-group"><div className="first-run-group-head"><h2>{title}</h2><button type="button" className="first-run-text-button" onClick={() => onChange(null)} disabled={value === null}>Clear</button></div>
    <div className="first-run-scale" role="group" aria-label={title}>{[1, 2, 3, 4, 5].map((number) => <button key={number} type="button" aria-label={`${title}: ${number} of 5`} aria-pressed={value === number} className={value === number ? 'selected' : ''} onClick={() => onChange(number)}>{number}</button>)}</div>
    <div className="first-run-scale-labels"><span>{left}</span><span>{value === null ? 'No preference' : right}</span></div>
  </section>
}

export default function FirstRun({ onComplete }: { onComplete: (destination: Destination) => void }) {
  const [stage, setStage] = useState<Stage>('welcome')
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState<Blob | null>(null)
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [nameError, setNameError] = useState('')
  const [photoError, setPhotoError] = useState('')
  const [saveError, setSaveError] = useState('')
  const [saving, setSaving] = useState(false)
  const [taste, setTaste] = useState<TasteProfileValue>(emptyTasteProfile)
  const tasteEdited = useRef(false)
  const photoInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let active = true
    void loadTasteProfile().then(({ profile }) => { if (active && !tasteEdited.current) setTaste(profile) }).catch(() => { /* Local API may be offline; saving remains retryable. */ })
    return () => { active = false }
  }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [stage])
  useEffect(() => {
    if (!avatar) { setAvatarUrl(null); return }
    const url = URL.createObjectURL(avatar)
    setAvatarUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [avatar])

  const updateTaste = (patch: Partial<TasteProfileValue>) => { tasteEdited.current = true; setTaste((current) => ({ ...current, ...patch })) }
  // Toggle from the latest state, so two quick taps never overwrite each other.
  const toggleChoice = (key: 'favoriteGenres' | 'favoriteThemes' | 'avoidTraits', choice: string) => {
    tasteEdited.current = true
    setTaste((current) => {
      const values = current[key]
      if (values.includes(choice)) return { ...current, [key]: values.filter((value) => value !== choice) }
      return values.length >= 5 ? current : { ...current, [key]: [...values, choice] }
    })
  }
  const selectPhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      setPhotoError('Choose a PNG or JPEG under 2 MB.')
      event.target.value = ''
      return
    }
    setAvatar(file)
    setPhotoError('')
  }
  const continueName = async () => {
    const trimmed = name.trim()
    if (!trimmed) { setNameError('Enter a display name to continue.'); return }
    setSaving(true)
    setNameError('')
    try {
      await saveReaderProfile({ displayName: trimmed, avatar })
      setName(trimmed)
      setStage('love')
    } catch { setNameError('Your name could not be saved. Please try again.') }
    finally { setSaving(false) }
  }
  const finish = async () => {
    setSaving(true)
    setSaveError('')
    try { await saveTasteProfile(taste); setStage('done') }
    catch { setSaveError("Your choices couldn't be saved. They're still here, so you can try again.") }
    finally { setSaving(false) }
  }
  const back = () => setStage(stages[stages.indexOf(stage) - 1])
  const advance = () => setStage(stages[stages.indexOf(stage) + 1])
  const isSetup = stage === 'love' || stage === 'read' || stage === 'avoid'
  const hasTaste = taste.favoriteGenres.length > 0 || taste.favoriteThemes.length > 0 || taste.avoidTraits.length > 0 || taste.preferredPace !== 'any' || taste.writingStyle !== 'any' || taste.twistInterest !== null || taste.psychologicalDepth !== null
  const step = stage === 'love' ? 1 : stage === 'read' ? 2 : 3
  let content: ReactNode

  if (stage === 'welcome') content = <><div className="first-run-intro"><h1>Every shelf has a story.</h1><p className="first-run-script">yours starts here</p><p>Find books, scan a shelf, and keep a private record of what you read and what you think of it.</p></div><div className="first-run-footer"><button type="button" className="first-run-primary" onClick={advance}>Let's begin <span aria-hidden="true">→</span></button><p className="first-run-private"><LockIcon />Private to you. Nothing is shared.</p></div></>
  else if (stage === 'name') content = <><div className="first-run-heading"><h1>What should we call you?</h1><p>Your name appears only on this device, in your greeting.</p></div><div className="first-run-form"><div className="first-run-photo"><div className="first-run-photo-circle">{avatarUrl ? <img src={avatarUrl} alt="Selected profile photo" /> : <CameraIcon />}</div><input ref={photoInput} className="first-run-file-input" type="file" accept="image/png,image/jpeg" aria-label="Profile photo" onChange={selectPhoto} /><button type="button" className="first-run-text-button" onClick={() => photoInput.current?.click()}>{avatar ? 'Change photo' : 'Add a photo (optional)'}</button>{avatar && <button type="button" className="first-run-text-button" onClick={() => setAvatar(null)}>Remove</button>}{photoError && <p className="first-run-error" role="alert">⚠ {photoError}</p>}</div><label className="first-run-label" htmlFor="first-run-name">Display name</label><input id="first-run-name" className="first-run-input" value={name} maxLength={60} placeholder="Your first name" autoComplete="given-name" aria-invalid={!!nameError} aria-describedby={nameError ? 'first-run-name-error' : 'first-run-name-help'} onChange={(event) => { setName(event.target.value); setNameError('') }} /><p className="first-run-hint" id="first-run-name-help">Up to 60 characters</p>{nameError && <p className="first-run-error" id="first-run-name-error" role="alert">⚠ {nameError}</p>}</div><div className="first-run-footer"><button type="button" className="first-run-primary" onClick={() => void continueName()} disabled={!name.trim() || saving}>{saving ? 'Saving…' : 'Continue →'}</button></div></>
  else if (stage === 'love') content = <><div className="first-run-heading"><h1>What do you love to read?</h1><p>Pick up to five of each. You can change these any time in Profile.</p></div><div className="first-run-form"><ChoiceGroup title="Genres" values={taste.favoriteGenres} choices={tasteOptions.genres} onToggle={(choice) => toggleChoice('favoriteGenres', choice)} /><ChoiceGroup title="Themes" values={taste.favoriteThemes} choices={tasteOptions.themes} onToggle={(choice) => toggleChoice('favoriteThemes', choice)} /></div><div className="first-run-footer two"><button type="button" className="first-run-text-button" onClick={back}>Back</button><button type="button" className="first-run-primary" onClick={advance}>Continue →</button></div></>
  else if (stage === 'read') content = <><div className="first-run-heading"><h1>How do you like to read?</h1><p>All optional. Leave anything on No preference.</p></div><div className="first-run-form"><section className="first-run-group"><h2>Pace</h2><div className="first-run-pace" role="group" aria-label="Pace">{tasteOptions.paces.map((pace) => <button key={pace} type="button" className={taste.preferredPace === pace ? 'selected' : ''} aria-pressed={taste.preferredPace === pace} onClick={() => updateTaste({ preferredPace: pace })}><span aria-hidden="true" className="first-run-radio" />{paceLabels[pace]}</button>)}</div></section><section className="first-run-group"><h2>Writing style</h2><div className="first-run-style" role="group" aria-label="Writing style">{tasteOptions.writingStyles.map((style) => <button key={style} type="button" className={taste.writingStyle === style ? 'selected' : ''} aria-pressed={taste.writingStyle === style} onClick={() => updateTaste({ writingStyle: style })}>{styleLabels[style]}</button>)}</div></section><Scale title="Plot twists" value={taste.twistInterest} onChange={(twistInterest) => updateTaste({ twistInterest })} left="Not for me" right="Love them" /><Scale title="Psychological depth" value={taste.psychologicalDepth} onChange={(psychologicalDepth) => updateTaste({ psychologicalDepth })} left="Light" right="Deep" /></div><div className="first-run-footer two"><button type="button" className="first-run-text-button" onClick={back}>Back</button><button type="button" className="first-run-primary" onClick={advance}>Continue →</button></div></>
  else if (stage === 'avoid') content = <><div className="first-run-heading"><h1>Anything you'd rather avoid?</h1><p>We'll keep these in mind when suggesting books. Pick up to five.</p></div><div className="first-run-form"><ChoiceGroup title="Not for me" values={taste.avoidTraits} choices={tasteOptions.avoidTraits} onToggle={(choice) => toggleChoice('avoidTraits', choice)} avoid /><div className="first-run-summary"><h2>Your reading taste</h2><p><button type="button" onClick={() => setStage('love')}>Edit</button><strong>Loves:</strong> {[...taste.favoriteGenres, ...taste.favoriteThemes].join(', ') || 'No preference'}</p><p><button type="button" onClick={() => setStage('read')}>Edit</button><strong>Pace:</strong> {paceLabels[taste.preferredPace]} · <strong>Style:</strong> {styleLabels[taste.writingStyle]}</p><p><strong>Avoid:</strong> {taste.avoidTraits.join(', ') || 'Nothing selected'}</p></div>{saveError && <div className="first-run-error-box" role="alert">⚠ {saveError}<button type="button" className="first-run-text-button" onClick={() => setStage('done')}>Finish without saving</button></div>}</div><div className="first-run-footer two"><button type="button" className="first-run-text-button" onClick={back} disabled={saving}>Back</button><button type="button" className="first-run-primary" onClick={() => void finish()} disabled={saving}>{saving ? 'Saving…' : saveError ? 'Try again' : 'Save and finish →'}</button></div></>
  else content = <><div className="first-run-intro done"><h1>You're all set, {name}.</h1><p className="first-run-script">happy hunting</p><p>Start by finding a book you've been meaning to read, or scan a shelf to look up a book.</p></div><div className="first-run-footer"><button type="button" className="first-run-primary" onClick={() => onComplete('discover')}>Find a book →</button><button type="button" className="first-run-secondary" onClick={() => onComplete('scan')}>Scan a shelf</button><button type="button" className="first-run-text-button" onClick={() => onComplete('home')}>Go to Home</button></div></>

  return <main className={`first-run first-run-${stage}`}>
    <div className="first-run-art"><img src={images[stage]} alt="" /></div>
    <div className="first-run-panel"><div className="first-run-panel-inner">
      {stage === 'welcome' && <div className="first-run-brand"><BookHuntMark /><span>Book Hunter</span></div>}
      {(stage === 'name' || isSetup) && <div className="first-run-top"><button type="button" className="first-run-back" aria-label="Go back" disabled={saving} onClick={back}>←</button>{isSetup && <><div className="first-run-steps" aria-label={`Step ${step} of 3`}>{(['Love', 'Read', 'Avoid'] as const).map((label, index) => <span key={label} className={index + 1 === step ? 'current' : index + 1 < step ? 'completed' : ''}><i>{index + 1 < step ? '✓' : index + 1}</i>{label}</span>)}</div><button type="button" className="first-run-text-button skip" disabled={saving} onClick={() => stage === 'avoid' ? hasTaste ? void finish() : setStage('done') : advance()}>Skip for now</button></>}</div>}
      <img className="first-run-mobile-art" src={images[stage]} alt="" />{content}
    </div></div>
  </main>
}
