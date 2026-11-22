// Shared line icons for the Marginalia shell and onboarding (1.75 px rounded strokes).

export function BookHuntMark() {
  return <svg aria-hidden="true" className="brand-mark" viewBox="0 0 48 48" fill="none">
    <path d="M7 11.5c6.4-2.1 12.1-.9 17 3.2v25c-4.9-4.1-10.6-5.3-17-3.2v-25Z" />
    <path d="M41 11.5c-6.4-2.1-12.1-.9-17 3.2v25c4.9-4.1 10.6-5.3 17-3.2v-25Z" />
    <circle cx="34" cy="16" r="7.2" /><path d="m39.2 21.2 5.3 5.3" />
  </svg>
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export function LockIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" {...stroke}><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
}

export function CameraIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" {...stroke}><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" /><circle cx="12" cy="13" r="3.5" /></svg>
}
