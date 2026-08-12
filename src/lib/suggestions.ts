import type { OverwhelmState } from './types'

export const CUSTOM_ACTION_ID = 'custom'

export type ActionSuggestion = {
  id: string
  label: string
}

const DEFAULT_ACTIONS: ActionSuggestion[] = [
  { id: 'open-file', label: 'Open the relevant file' },
  { id: 'rough-sentence', label: 'Write one rough sentence' },
  { id: 'find-brief', label: 'Find the latest brief or message' },
  { id: 'clarify', label: 'Send one clarification question' },
  { id: 'timer', label: 'Set a 10-minute timer' },
  { id: 'tomorrow', label: "Put it on tomorrow's list" },
]

const STATE_ACTIONS: Partial<Record<OverwhelmState, ActionSuggestion[]>> = {
  avoiding: [
    { id: 'open-task', label: 'Open the task' },
    { id: 'two-minutes', label: 'Work on it for two minutes' },
    { id: 'ugly-version', label: 'Write the first ugly version' },
    { id: 'one-question', label: 'Ask one question' },
  ],
  'too-many': [
    { id: 'one-that-matters', label: 'Write down the one that matters now' },
    { id: 'one-tomorrow', label: "Put one task on tomorrow's list" },
    { id: 'most-urgent', label: 'Open the most urgent item' },
    { id: 'ask-clarification', label: 'Ask for clarification' },
  ],
}

/**
 * A light nudge from the words someone typed — plain keyword matching, no
 * model, no cleverness. It only reorders the general actions below; whatever
 * the chosen state prioritises always stays on top.
 */
const OPEN_LOOP_HINTS: { pattern: RegExp; actionIds: string[] }[] = [
  {
    pattern: /\b(email|message|reply|replies|slack|inbox|send|chase)\b/i,
    actionIds: ['clarify', 'find-brief'],
  },
  {
    pattern: /\b(write|writing|draft|copy|post|report|deck|brief|campaign)\b/i,
    actionIds: ['rough-sentence', 'open-file'],
  },
  {
    pattern: /\b(tomorrow|later|next week|deadline|due|late|overdue)\b/i,
    actionIds: ['tomorrow', 'timer'],
  },
]

const MAX_SUGGESTIONS = 6

/**
 * Suggestions for the tiny next action: state first, then the general list,
 * gently reordered by anything the person wrote in the open-loop step.
 */
export function suggestActions(
  state: OverwhelmState | undefined,
  openLoop?: string,
): ActionSuggestion[] {
  const stateActions = state ? (STATE_ACTIONS[state] ?? []) : []

  const text = openLoop?.trim()
  const hinted = new Set(
    text
      ? OPEN_LOOP_HINTS.filter((hint) => hint.pattern.test(text)).flatMap(
          (hint) => hint.actionIds,
        )
      : [],
  )

  const general =
    hinted.size > 0
      ? [
          ...DEFAULT_ACTIONS.filter((action) => hinted.has(action.id)),
          ...DEFAULT_ACTIONS.filter((action) => !hinted.has(action.id)),
        ]
      : DEFAULT_ACTIONS

  const seen = new Set<string>()
  const actions = [...stateActions, ...general].filter((action) => {
    if (seen.has(action.id)) return false
    seen.add(action.id)
    return true
  })

  return [
    ...actions.slice(0, MAX_SUGGESTIONS),
    { id: CUSTOM_ACTION_ID, label: 'Choose my own' },
  ]
}

/** "Open the task" → "open the task", so the if–then sentence reads naturally. */
export function toCommitmentPhrase(label: string): string {
  const trimmed = label.trim()
  if (!trimmed) return ''
  return trimmed.charAt(0).toLowerCase() + trimmed.slice(1)
}

/** The stored, human-readable form of whatever was committed to. */
export function toActionLabel(phrase: string): string {
  const trimmed = phrase.trim().replace(/\.$/, '')
  if (!trimmed) return ''
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1)
}
