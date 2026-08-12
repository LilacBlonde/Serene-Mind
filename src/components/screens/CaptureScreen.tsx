'use client'

import { PrimaryButton, TextButton } from '../PrimaryButton'
import { ScreenHeading, ScreenLayout } from '../ScreenLayout'

const MAX_LENGTH = 160

type CaptureScreenProps = {
  value: string
  onChange: (value: string) => void
  onContinue: () => void
  onSkip: () => void
  onBack: () => void
}

export function CaptureScreen({
  value,
  onChange,
  onContinue,
  onSkip,
  onBack,
}: CaptureScreenProps) {
  return (
    <ScreenLayout
      animationKey="capture"
      onBack={onBack}
      footer={
        <div className="flex flex-col items-center gap-2">
          <PrimaryButton onClick={onContinue}>Choose the next move</PrimaryButton>
          <TextButton onClick={onSkip}>Skip for now</TextButton>
        </div>
      }
    >
      <ScreenHeading
        title="What is pulling at you most?"
        description="Give it a place to sit. One sentence is enough."
      />

      <div>
        <label htmlFor="open-loop" className="sr-only">
          What is pulling at you most?
        </label>
        <textarea
          id="open-loop"
          value={value}
          onChange={(event) => onChange(event.target.value.slice(0, MAX_LENGTH))}
          maxLength={MAX_LENGTH}
          rows={4}
          autoComplete="off"
          placeholder="For example: I need to send the campaign but don't know where to begin."
          className="w-full resize-none rounded-card border border-line bg-surface px-5 py-4 text-[1.0625rem] leading-relaxed text-ink placeholder:text-ink-soft/70"
        />
        <p className="mt-2 text-right text-xs text-ink-soft" aria-hidden="true">
          {value.length}/{MAX_LENGTH}
        </p>
      </div>
    </ScreenLayout>
  )
}
