'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { OptionCard } from '../OptionCard'
import { PrimaryButton } from '../PrimaryButton'
import { ScreenHeading, ScreenLayout } from '../ScreenLayout'
import { tapHaptic } from '@/lib/haptics'
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'
import {
  CUSTOM_ACTION_ID,
  suggestActions,
  toActionLabel,
  toCommitmentPhrase,
} from '@/lib/suggestions'
import type { OverwhelmState } from '@/lib/types'

const MAX_LENGTH = 120

type ActionScreenProps = {
  state: OverwhelmState | undefined
  openLoop?: string
  onCommit: (nextAction: string) => void
  onBack: () => void
}

export function ActionScreen({
  state,
  openLoop,
  onCommit,
  onBack,
}: ActionScreenProps) {
  const reducedMotion = usePrefersReducedMotion()
  const suggestions = useMemo(
    () => suggestActions(state, openLoop),
    [state, openLoop],
  )

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [phrase, setPhrase] = useState('')
  const commitmentRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const select = (id: string, label: string) => {
    tapHaptic()
    setSelectedId(id)
    setPhrase(id === CUSTOM_ACTION_ID ? '' : toCommitmentPhrase(label))
  }

  useEffect(() => {
    if (!selectedId) return
    commitmentRef.current?.scrollIntoView({
      block: 'nearest',
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
    if (selectedId === CUSTOM_ACTION_ID) inputRef.current?.focus()
  }, [selectedId, reducedMotion])

  const ready = phrase.trim().length > 0

  return (
    <ScreenLayout
      animationKey="action"
      onBack={onBack}
      footer={
        <PrimaryButton
          disabled={!ready}
          onClick={() => onCommit(toActionLabel(phrase))}
        >
          Start now
        </PrimaryButton>
      }
    >
      <ScreenHeading
        title="Make it smaller."
        description="Choose a move that takes about two minutes. Not the whole task."
      />

      <ul className="flex flex-col gap-3">
        {suggestions.map((suggestion) => (
          <li key={suggestion.id}>
            <OptionCard
              label={suggestion.label}
              selected={selectedId === suggestion.id}
              onClick={() => select(suggestion.id, suggestion.label)}
            />
          </li>
        ))}
      </ul>

      {selectedId ? (
        <div
          ref={commitmentRef}
          className="mt-6 animate-screen-in rounded-card border border-accent/30 bg-accent-soft px-5 py-5"
        >
          <label htmlFor="commitment" className="text-[0.95rem] text-accent-ink">
            When I close this app, I will…
          </label>
          <textarea
            id="commitment"
            ref={inputRef}
            value={phrase}
            onChange={(event) =>
              setPhrase(event.target.value.slice(0, MAX_LENGTH))
            }
            maxLength={MAX_LENGTH}
            rows={2}
            autoComplete="off"
            placeholder="My two-minute move…"
            className="mt-2 w-full resize-none rounded-xl border border-accent/25 bg-surface px-4 py-3 text-[1.0625rem] leading-snug text-ink placeholder:text-ink-soft/70"
          />
        </div>
      ) : null}
    </ScreenLayout>
  )
}
