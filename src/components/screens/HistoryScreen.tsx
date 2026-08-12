'use client'

import { useState } from 'react'
import { ConfirmDialog } from '../ConfirmDialog'
import { TextButton } from '../PrimaryButton'
import { ScreenHeading, ScreenLayout } from '../ScreenLayout'
import { formatRelativeTime } from '@/lib/time'
import { FEEDBACK_LABELS, stateLabel, type ResetSession } from '@/lib/types'

type HistoryScreenProps = {
  sessions: ResetSession[]
  ready: boolean
  onClear: () => void
  onBack: () => void
}

export function HistoryScreen({
  sessions,
  ready,
  onClear,
  onBack,
}: HistoryScreenProps) {
  const [confirming, setConfirming] = useState(false)

  const confirmClear = () => {
    onClear()
    setConfirming(false)
  }

  return (
    <ScreenLayout
      animationKey="history"
      onBack={onBack}
      footer={
        sessions.length > 0 ? (
          <div className="flex justify-center">
            <TextButton onClick={() => setConfirming(true)}>
              Clear history
            </TextButton>
          </div>
        ) : null
      }
    >
      <ScreenHeading title="Recent resets" />

      {!ready ? null : sessions.length === 0 ? (
        <p className="text-[1.0625rem] text-ink-soft">No resets saved yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {sessions.map((session) => (
            <li
              key={session.id}
              className="rounded-card border border-line bg-surface px-5 py-4"
            >
              <p className="text-xs text-ink-soft">
                {formatRelativeTime(session.createdAt)}
              </p>
              <p className="mt-1.5 text-[0.95rem] text-ink-soft">
                {stateLabel(session.state)}
              </p>
              <p className="mt-1 text-[1.0625rem] leading-snug font-medium text-pretty">
                {session.nextAction}
              </p>
              {session.feedback ? (
                <p className="mt-3 inline-block rounded-full bg-accent-soft px-3 py-1 text-xs text-accent-ink">
                  {FEEDBACK_LABELS[session.feedback]}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={confirming}
        title="Clear history?"
        description="This removes saved reset sessions from this device."
        confirmLabel="Clear history"
        onConfirm={confirmClear}
        onCancel={() => setConfirming(false)}
      />
    </ScreenLayout>
  )
}
