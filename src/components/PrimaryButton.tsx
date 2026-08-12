'use client'

import type { ButtonHTMLAttributes } from 'react'

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** `large` is for the one button that carries a whole screen. */
  size?: 'default' | 'large'
}

export function PrimaryButton({
  size = 'default',
  className = '',
  type = 'button',
  ...props
}: PrimaryButtonProps) {
  const sizing = size === 'large' ? 'py-6 text-xl' : 'py-4.5 text-lg'

  return (
    <button
      type={type}
      className={`w-full rounded-card bg-accent px-6 font-medium text-white transition-[background-color,transform] duration-200 hover:bg-accent-ink active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-line disabled:text-ink-soft ${sizing} ${className}`}
      {...props}
    />
  )
}

type TextButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

/** Quiet secondary action. Still a full 44px touch target. */
export function TextButton({
  className = '',
  type = 'button',
  ...props
}: TextButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center rounded-xl px-3 text-[0.95rem] text-ink-soft transition-colors duration-200 hover:text-ink ${className}`}
      {...props}
    />
  )
}
