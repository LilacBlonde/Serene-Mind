/**
 * Small dependency-free id generator. Uses `crypto.randomUUID` where the
 * browser offers it and falls back to a timestamp plus random suffix.
 */
export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}
