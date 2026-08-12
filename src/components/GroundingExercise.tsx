'use client'

import { useState } from 'react'
import { PrimaryButton, TextButton } from './PrimaryButton'
import { ScreenHeading } from './ScreenLayout'
import { tapHaptic } from '@/lib/haptics'

const PROMPTS = [
  'Name 3 things you can see.',
  'Notice 3 sounds around you.',
  'Feel 3 points of contact: feet, chair, hands.',
]

type GroundingExerciseProps = {
  onFinish: () => void
  onSwitch: () => void
  onSkip: () => void
}

export function GroundingExercise({
  onFinish,
  onSwitch,
  onSkip,
}: GroundingExerciseProps) {
  const [index, setIndex] = useState(0)
  const isLast = index === PROMPTS.length - 1

  const next = () => {
    tapHaptic()
    if (isLast) {
      onFinish()
      return
    }
    setIndex((current) => current + 1)
  }

  return (
    <>
      <ScreenHeading
        title="Come back to right here."
        description="You can do this silently."
      />

      <div className="rounded-card border border-line bg-surface px-6 py-10">
        <p
          key={index}
          role="status"
          aria-live="polite"
          className="animate-screen-in text-center text-[1.375rem] leading-snug font-medium text-balance"
        >
          {PROMPTS[index]}
        </p>
      </div>

      <p className="mt-4 text-center text-sm text-ink-soft">
        {index + 1} of {PROMPTS.length}
      </p>

      <div className="mt-auto pt-10">
        <PrimaryButton onClick={next}>{isLast ? 'Continue' : 'Next'}</PrimaryButton>
        <div className="mt-3 flex flex-col items-center gap-1">
          <TextButton onClick={onSwitch}>Try breathing instead</TextButton>
          <TextButton onClick={onSkip}>Skip this step</TextButton>
        </div>
      </div>
    </>
  )
}
