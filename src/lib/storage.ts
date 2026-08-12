import type { ResetFeedback, ResetSession } from './types'
import { STATE_OPTIONS } from './types'

const STORAGE_KEY = 'reset.sessions.v1'

/** Only ever show a short, recent tail of history. */
export const HISTORY_LIMIT = 10

/**
 * LocalStorage can be missing (SSR), disabled (private mode, blocked cookies)
 * or full. Every access here fails quietly rather than breaking the flow.
 */
function readRaw(): string | null {
  try {
    if (typeof window === 'undefined') return null
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function writeRaw(value: string): boolean {
  try {
    if (typeof window === 'undefined') return false
    window.localStorage.setItem(STORAGE_KEY, value)
    return true
  } catch {
    return false
  }
}

function isSession(value: unknown): value is ResetSession {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Partial<ResetSession>
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.nextAction === 'string' &&
    STATE_OPTIONS.some((option) => option.id === candidate.state) &&
    (candidate.exercise === 'breathing' ||
      candidate.exercise === 'grounding' ||
      candidate.exercise === 'skipped')
  )
}

/** Newest first. Anything unreadable is treated as "no history". */
export function loadSessions(): ResetSession[] {
  const raw = readRaw()
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isSession).slice(0, HISTORY_LIMIT)
  } catch {
    return []
  }
}

function persist(sessions: ResetSession[]): ResetSession[] {
  const trimmed = sessions.slice(0, HISTORY_LIMIT)
  writeRaw(JSON.stringify(trimmed))
  return trimmed
}

export function saveSession(session: ResetSession): ResetSession[] {
  return persist([session, ...loadSessions().filter((s) => s.id !== session.id)])
}

export function saveFeedback(
  id: string,
  feedback: ResetFeedback,
): ResetSession[] {
  return persist(
    loadSessions().map((session) =>
      session.id === id ? { ...session, feedback } : session,
    ),
  )
}

export function clearSessions(): ResetSession[] {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // Nothing else to do — the list simply stays as it is.
  }
  return []
}
