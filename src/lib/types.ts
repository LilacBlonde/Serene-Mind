export type OverwhelmState =
  | 'racing'
  | 'too-many'
  | 'avoiding'
  | 'flooded'
  | 'tense'

export type ExerciseKind = 'breathing' | 'grounding'

export type ResetSession = {
  id: string
  createdAt: string
  state: OverwhelmState
  exercise: ExerciseKind | 'skipped'
  openLoop?: string
  nextAction: string
  feedback?: ResetFeedback
}

export type ResetFeedback = 'clearer' | 'same' | 'overwhelmed'

/** The session being built up while someone moves through the flow. */
export type DraftSession = {
  id: string
  createdAt: string
  state?: OverwhelmState
  exercise?: ExerciseKind | 'skipped'
  openLoop?: string
}

export type StateOption = {
  id: OverwhelmState
  label: string
  /** Exercise offered first for this state. The other one stays one tap away. */
  recommended: ExerciseKind
}

export const STATE_OPTIONS: StateOption[] = [
  { id: 'racing', label: 'My thoughts are racing', recommended: 'grounding' },
  {
    id: 'too-many',
    label: 'There are too many things at once',
    recommended: 'breathing',
  },
  {
    id: 'avoiding',
    label: "I'm stuck avoiding something",
    recommended: 'breathing',
  },
  { id: 'flooded', label: 'I feel emotionally flooded', recommended: 'grounding' },
  { id: 'tense', label: "I'm tense or drained", recommended: 'breathing' },
]

export function stateLabel(state: OverwhelmState): string {
  return STATE_OPTIONS.find((option) => option.id === state)?.label ?? ''
}

export const FEEDBACK_LABELS: Record<ResetFeedback, string> = {
  clearer: 'A little clearer',
  same: 'About the same',
  overwhelmed: 'Still overwhelmed',
}
