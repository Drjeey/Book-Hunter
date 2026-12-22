export type Toast = { id: number; message: string; actionLabel?: string; onAction?: () => void; duration: number }

let nextId = 0
export function showToast(message: string, options: { actionLabel?: string; onAction?: () => void; duration?: number } = {}) {
  const toast: Toast = { id: ++nextId, message, duration: 5000, ...options }
  window.dispatchEvent(new CustomEvent<Toast>('bookhunt:toast', { detail: toast }))
}
