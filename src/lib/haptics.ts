/**
 * A very short buzz on devices that support it. Anything else — unsupported
 * browsers, denied permission, desktop — is silently fine.
 */
export function tapHaptic(durationMs = 12): void {
  try {
    if (typeof navigator === 'undefined') return
    if (typeof navigator.vibrate !== 'function') return
    navigator.vibrate(durationMs)
  } catch {
    // Haptics are decoration. Never let them surface an error.
  }
}
