'use client'

import { PrimaryButton, TextButton } from '../PrimaryButton'
import { ScreenHeading, ScreenLayout } from '../ScreenLayout'
import { ChevronDownIcon } from '../icons'
import { tapHaptic } from '@/lib/haptics'
import { FEEDBACK_LABELS, type ResetFeedback } from '@/lib/types'

const RESPONSES: Record<ResetFeedback, string> = {
  clearer: 'Good. Begin before your brain adds more to the list.',
  same: 'That is okay. You still chose one clear next move.',
  overwhelmed:
    'You do not have to handle it alone. Consider pausing, contacting someone you trust, or using local support.',
}

const FEEDBACK_ORDER: ResetFeedback[] = ['clearer', 'same', 'overwhelmed']

type CompletionScreenProps = {
  nextAction: string
  feedback?: ResetFeedback
  onFeedback: (feedback: ResetFeedback) => void
  onHome: () => void
  onHistory: () => void
}

export function CompletionScreen({
  nextAction,
  feedback,
  onFeedback,
  onHome,
  onHistory,
}: CompletionScreenProps) {
  const choose = (value: ResetFeedback) => {
    tapHaptic()
    onFeedback(value)
  }

  return (
    <ScreenLayout
      animationKey="complete"
      onBack={onHome}
      backLabel="Home"
      footer={
        feedback ? (
          <div className="flex animate-screen-in flex-col items-center gap-2">
            <PrimaryButton onClick={onHome}>Return home</PrimaryButton>
            <TextButton onClick={onHistory}>View recent resets</TextButton>
          </div>
        ) : null
      }
    >
      <ScreenHeading title="One small move is enough." />

      <div className="rounded-card border border-line bg-surface px-6 py-7">
        <p className="text-sm text-ink-soft">Your next move</p>
        <p className="mt-2 text-[1.25rem] leading-snug font-medium text-pretty">
          {nextAction}
        </p>
      </div>

      <div className="mt-10">
        <h2 className="text-[1.0625rem] font-medium">How do you feel now?</h2>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {FEEDBACK_ORDER.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={feedback === value}
              onClick={() => choose(value)}
              className={`min-h-24 rounded-card border px-1.5 py-3 text-[0.85rem] leading-snug text-balance transition-colors duration-200 ${
                feedback === value
                  ? 'border-accent bg-accent-soft text-ink'
                  : 'border-line bg-surface text-ink hover:border-ink-soft/40'
              }`}
            >
              {FEEDBACK_LABELS[value]}
            </button>
          ))}
        </div>

        {feedback ? (
          <p
            role="status"
            className="mt-5 animate-screen-in text-[1.0625rem] leading-relaxed text-ink-soft text-pretty"
          >
            {RESPONSES[feedback]}
          </p>
        ) : null}

        {feedback === 'overwhelmed' ? (
          <details className="group mt-5 animate-screen-in rounded-card border border-line bg-surface px-5 py-4">
            <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-3 text-[0.975rem] font-medium">
              Need immediate support?
              <ChevronDownIcon className="size-4 shrink-0 text-ink-soft transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
              If you feel unsafe or at risk of harming yourself, contact your local
              emergency service or a crisis-support service.
            </p>
          </details>
        ) : null}
      </div>
    </ScreenLayout>
  )
}
