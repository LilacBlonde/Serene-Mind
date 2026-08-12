'use client'

import { useEffect, useState } from 'react'
import { PrimaryButton, TextButton } from './PrimaryButton'
import { ScreenHeading } from './ScreenLayout'
import { tapHaptic } from '@/lib/haptics'
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'

const INHALE_MS = 3000
const EXHALE_MS = 5000
const CYCLES = 5

type Phase = 'inhale' | 'exhale' | 'done'

type BreathingExerciseProps = {
  onFinish: () => void
  onSwitch: () => void
  onSkip: () => void
}

export function BreathingExercise({
  onFinish,
  onSwitch,
  onSkip,
}: BreathingExerciseProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [phase, setPhase] = useState<Phase>('inhale')
  const [cycle, setCycle] = useState(1)
  const [expanded, setExpanded] = useState(false)

  // Five cycles of 3s in, 5s out — about forty seconds, no countdown shown.
  useEffect(() => {
    if (phase === 'done') return

    tapHaptic(phase === 'inhale' ? 14 : 10)

    const timer = window.setTimeout(
      () => {
        if (phase === 'inhale') {
          setPhase('exhale')
        } else if (cycle >= CYCLES) {
          setPhase('done')
        } else {
          setCycle((current) => current + 1)
          setPhase('inhale')
        }
      },
      phase === 'inhale' ? INHALE_MS : EXHALE_MS,
    )

    return () => window.clearTimeout(timer)
  }, [phase, cycle])

  useEffect(() => {
    if (phase === 'inhale') {
      // Wait a frame so the very first breath animates rather than jumps.
      const frame = requestAnimationFrame(() => setExpanded(true))
      return () => cancelAnimationFrame(frame)
    }
    if (phase === 'exhale') setExpanded(false)
  }, [phase])

  const done = phase === 'done'
  const cue = done ? 'Done' : phase === 'inhale' ? 'Breathe in' : 'Breathe out'

  return (
    <>
      <ScreenHeading
        title="Slow the next breath."
        description="Nothing to fix right now. Just follow the shape."
      />

      <div className="flex flex-1 flex-col items-center justify-center gap-6 pb-6">
        <div className="relative flex size-56 items-center justify-center">
          <div
            className="absolute size-56 rounded-full border border-accent/35 bg-accent-soft"
            style={
              reducedMotion
                ? { transform: 'scale(0.82)' }
                : {
                    transform: `scale(${expanded ? 1 : 0.62})`,
                    transitionProperty: 'transform',
                    transitionTimingFunction: 'ease-in-out',
                    transitionDuration: `${phase === 'inhale' ? INHALE_MS : EXHALE_MS}ms`,
                  }
            }
          />
          <p className="relative text-[1.0625rem] font-medium text-accent-ink">
            {cue}
          </p>
        </div>

        <p role="status" aria-live="polite" className="text-sm text-ink-soft">
          {done ? 'Five breaths done' : `${cue} · ${cycle} of ${CYCLES}`}
        </p>
      </div>

      <div className="pt-4">
        {done ? (
          <PrimaryButton onClick={onFinish}>Continue</PrimaryButton>
        ) : (
          <div className="flex flex-col items-center gap-1">
            <TextButton onClick={onSwitch}>Try grounding instead</TextButton>
            <TextButton onClick={onSkip}>Skip this step</TextButton>
          </div>
        )}
      </div>
    </>
  )
}
