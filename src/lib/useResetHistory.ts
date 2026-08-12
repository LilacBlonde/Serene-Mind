'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  clearSessions,
  loadSessions,
  saveFeedback,
  saveSession,
} from './storage'
import type { ResetFeedback, ResetSession } from './types'

type ResetHistory = {
  sessions: ResetSession[]
  /** False until the first client-side read, so nothing renders during SSR. */
  ready: boolean
  save: (session: ResetSession) => void
  recordFeedback: (id: string, feedback: ResetFeedback) => void
  clear: () => void
}

/**
 * Reads saved resets on the client only. Rendering the same empty list on the
 * server and on the first client paint keeps hydration stable.
 */
export function useResetHistory(): ResetHistory {
  const [sessions, setSessions] = useState<ResetSession[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setSessions(loadSessions())
    setReady(true)
  }, [])

  const save = useCallback((session: ResetSession) => {
    setSessions(saveSession(session))
  }, [])

  const recordFeedback = useCallback((id: string, feedback: ResetFeedback) => {
    setSessions(saveFeedback(id, feedback))
  }, [])

  const clear = useCallback(() => {
    setSessions(clearSessions())
  }, [])

  return { sessions, ready, save, recordFeedback, clear }
}
