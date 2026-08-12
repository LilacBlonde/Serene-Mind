'use client'

import { PrimaryButton, TextButton } from '../PrimaryButton'
import { ScreenLayout } from '../ScreenLayout'

type HomeScreenProps = {
  onStart: () => void
  onHistory: () => void
}

export function HomeScreen({ onStart, onHistory }: HomeScreenProps) {
  return (
    <ScreenLayout
      animationKey="home"
      footer={
        <div className="flex flex-col items-center gap-3">
          <PrimaryButton size="large" onClick={onStart}>
            Reset me
          </PrimaryButton>
          <TextButton onClick={onHistory}>Recent resets</TextButton>
        </div>
      }
    >
      <p className="text-sm font-medium tracking-[0.14em] text-ink-soft uppercase">
        Reset
      </p>

      <div className="flex flex-1 flex-col justify-center pb-10">
        <h1 className="text-[2.125rem] leading-tight font-semibold tracking-[-0.02em] text-balance">
          Too much at once?
        </h1>
        <p className="mt-4 text-[1.125rem] leading-relaxed text-ink-soft text-pretty">
          Take one minute. Find your next small move.
        </p>
      </div>
    </ScreenLayout>
  )
}
