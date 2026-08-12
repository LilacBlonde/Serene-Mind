'use client'

import { useCallback, useEffect, useState } from 'react'
import { ActionScreen } from './screens/ActionScreen'
import { CaptureScreen } from './screens/CaptureScreen'
import { CompletionScreen } from './screens/CompletionScreen'
import { ExerciseScreen } from './screens/ExerciseScreen'
import { HistoryScreen } from './screens/HistoryScreen'
import { HomeScreen } from './screens/HomeScreen'
import { StateScreen } from './screens/StateScreen'
import { createId } from '@/lib/id'
import { useResetHistory } from '@/lib/useResetHistory'
import {
  STATE_OPTIONS,
  type DraftSession,
  type ExerciseKind,
  type OverwhelmState,
  type ResetFeedback,
  type ResetSession,
} from '@/lib/types'

type Step =
  | 'home'
  | 'state'
  | 'exercise'
  | 'capture'
  | 'action'
  | 'complete'
  | 'history'

function newDraft(): DraftSession {
  return { id: createId(), createdAt: new Date().toISOString() }
}

function recommendedExercise(state: OverwhelmState): ExerciseKind {
  return (
    STATE_OPTIONS.find((option) => option.id === state)?.recommended ?? 'breathing'
  )
}

/**
 * The whole reset lives in one place: a single screen at a time, an in-memory
 * draft while someone moves through it, and a write to storage only once they
 * commit to a next move.
 */
export function ResetFlow() {
  const { sessions, ready, save, recordFeedback, clear } = useResetHistory()

  const [step, setStep] = useState<Step>('home')
  const [draft, setDraft] = useState<DraftSession>(newDraft)
  const [openLoop, setOpenLoop] = useState('')
  const [savedSession, setSavedSession] = useState<ResetSession | null>(null)
  const [historyOrigin, setHistoryOrigin] = useState<Step>('home')

  const goHome = useCallback(() => {
    setStep('home')
    setDraft(newDraft())
    setOpenLoop('')
    setSavedSession(null)
  }, [])

  const startReset = () => {
    setDraft(newDraft())
    setOpenLoop('')
    setSavedSession(null)
    setStep('state')
  }

  const selectState = (state: OverwhelmState) => {
    setDraft((current) => ({
      ...current,
      state,
      exercise: recommendedExercise(state),
    }))
    setStep('exercise')
  }

  const switchExercise = (exercise: ExerciseKind) => {
    setDraft((current) => ({ ...current, exercise }))
  }

  const skipExercise = () => {
    setDraft((current) => ({ ...current, exercise: 'skipped' }))
    setStep('capture')
  }

  const commitAction = (nextAction: string) => {
    if (!draft.state) return

    const session: ResetSession = {
      id: draft.id,
      createdAt: new Date().toISOString(),
      state: draft.state,
      exercise: draft.exercise ?? 'skipped',
      openLoop: openLoop.trim() || undefined,
      nextAction,
    }

    save(session)
    setSavedSession(session)
    setStep('complete')
  }

  const chooseFeedback = (feedback: ResetFeedback) => {
    if (!savedSession) return
    recordFeedback(savedSession.id, feedback)
    setSavedSession({ ...savedSession, feedback })
  }

  const openHistory = (origin: Step) => {
    setHistoryOrigin(origin)
    setStep('history')
  }

  /** Escape mirrors the on-screen Back. Saved resets are never at risk. */
  const goBack = useCallback(() => {
    setStep((current) => {
      switch (current) {
        case 'state':
          return 'home'
        case 'exercise':
          return 'state'
        case 'capture':
          return 'exercise'
        case 'action':
          return 'capture'
        case 'complete':
          return 'home'
        case 'history':
          return historyOrigin
        default:
          return current
      }
    })
  }, [historyOrigin])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') goBack()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goBack])

  // Returning home from the completion screen also clears the finished reset.
  useEffect(() => {
    if (step === 'home' && savedSession) setSavedSession(null)
  }, [step, savedSession])

  switch (step) {
    case 'state':
      return <StateScreen onSelect={selectState} onBack={goHome} />

    case 'exercise':
      return (
        <ExerciseScreen
          exercise={
            draft.exercise && draft.exercise !== 'skipped'
              ? draft.exercise
              : 'breathing'
          }
          onSwitch={switchExercise}
          onFinish={() => setStep('capture')}
          onSkip={skipExercise}
          onBack={() => setStep('state')}
        />
      )

    case 'capture':
      return (
        <CaptureScreen
          value={openLoop}
          onChange={setOpenLoop}
          onContinue={() => setStep('action')}
          onSkip={() => {
            setOpenLoop('')
            setStep('action')
          }}
          onBack={() => setStep('exercise')}
        />
      )

    case 'action':
      return (
        <ActionScreen
          state={draft.state}
          openLoop={openLoop}
          onCommit={commitAction}
          onBack={() => setStep('capture')}
        />
      )

    case 'complete':
      if (!savedSession) return <HomeScreen onStart={startReset} onHistory={() => openHistory('home')} />
      return (
        <CompletionScreen
          nextAction={savedSession.nextAction}
          feedback={savedSession.feedback}
          onFeedback={chooseFeedback}
          onHome={goHome}
          onHistory={() => openHistory('complete')}
        />
      )

    case 'history':
      return (
        <HistoryScreen
          sessions={sessions}
          ready={ready}
          onClear={clear}
          onBack={() => setStep(historyOrigin)}
        />
      )

    default:
      return <HomeScreen onStart={startReset} onHistory={() => openHistory('home')} />
  }
}
