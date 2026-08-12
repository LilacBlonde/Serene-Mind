'use client'

import type { ReactNode } from 'react'
import { ArrowLeftIcon } from './icons'

type ScreenLayoutProps = {
  children: ReactNode
  /** Pinned to the bottom of the screen, where thumbs already are. */
  footer?: ReactNode
  onBack?: () => void
  backLabel?: string
  /** Changes between screens so each one fades in on its own. */
  animationKey?: string
}

export function ScreenLayout({
  children,
  footer,
  onBack,
  backLabel = 'Back',
  animationKey,
}: ScreenLayoutProps) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[26rem] flex-col px-6 pt-[max(1rem,env(safe-area-inset-top))]">
      <div className="flex h-11 shrink-0 items-center">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2 text-[0.95rem] text-ink-soft transition-colors hover:text-ink"
          >
            <ArrowLeftIcon className="size-4" />
            {backLabel}
          </button>
        ) : null}
      </div>

      <main
        key={animationKey}
        className={`flex flex-1 flex-col animate-screen-in ${
          footer ? '' : 'pb-[max(1.5rem,env(safe-area-inset-bottom))]'
        }`}
      >
        {children}
      </main>

      {/* Sticky so the one primary action stays in reach on longer screens. */}
      {footer ? (
        <div className="sticky bottom-0 shrink-0 bg-canvas pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          {footer}
        </div>
      ) : null}
    </div>
  )
}

type ScreenHeadingProps = {
  title: string
  description?: string
}

export function ScreenHeading({ title, description }: ScreenHeadingProps) {
  return (
    <div className="mb-8">
      <h1 className="text-[1.75rem] leading-tight font-semibold tracking-[-0.01em] text-balance">
        {title}
      </h1>
      {description ? (
        <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-soft text-pretty">
          {description}
        </p>
      ) : null}
    </div>
  )
}
