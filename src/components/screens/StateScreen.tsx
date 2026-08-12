'use client'

import { useEffect, useRef, useState } from 'react'
import { OptionCard } from '../OptionCard'
import { ScreenHeading, ScreenLayout } from '../ScreenLayout'
import { tapHaptic } from '@/lib/haptics'
import { STATE_OPTIONS, type OverwhelmState } from '@/lib/types'

/** Long enough to see the choice register, short enough to feel instant. */
const ADVANCE_DELAY_MS = 300

type StateScreenProps = {
  onSelect: (state: OverwhelmState) => void
  onBack: () => void
}

export function StateScreen({ onSelect, onBack }: StateScreenProps) {
  const [pending, setPending] = useState<OverwhelmState | null>(null)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const choose = (state: OverwhelmState) => {
    if (pending) return
    setPending(state)
    tapHaptic()
    timerRef.current = window.setTimeout(() => onSelect(state), ADVANCE_DELAY_MS)
  }

  return (
    <ScreenLayout animationKey="state" onBack={onBack}>
      <ScreenHeading
        title="What feels most true right now?"
        description="Choose the closest one. You do not need to get it exactly right."
      />

      <ul className="flex flex-col gap-3">
        {STATE_OPTIONS.map((option) => (
          <li key={option.id}>
            <OptionCard
              label={option.label}
              selected={pending === option.id}
              onClick={() => choose(option.id)}
            />
          </li>
        ))}
      </ul>
    </ScreenLayout>
  )
}
