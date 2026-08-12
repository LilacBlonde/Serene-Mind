'use client'

import type { ButtonHTMLAttributes } from 'react'
import { CheckIcon } from './icons'

type OptionCardProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  selected?: boolean
}

/** A large, calm, tappable choice. Selection shows immediately. */
export function OptionCard({
  label,
  selected = false,
  className = '',
  type = 'button',
  ...props
}: OptionCardProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={`flex w-full items-center justify-between gap-3 rounded-card border px-5 py-5 text-left text-[1.0625rem] leading-snug transition-colors duration-200 ${
        selected
          ? 'border-accent bg-accent-soft text-ink'
          : 'border-line bg-surface text-ink hover:border-ink-soft/40'
      } ${className}`}
      {...props}
    >
      <span>{label}</span>
      <span
        className={`shrink-0 transition-opacity duration-200 ${
          selected ? 'text-accent opacity-100' : 'opacity-0'
        }`}
      >
        <CheckIcon className="size-5" />
      </span>
    </button>
  )
}
