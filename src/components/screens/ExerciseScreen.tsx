'use client'

import { BreathingExercise } from '../BreathingExercise'
import { GroundingExercise } from '../GroundingExercise'
import { ScreenLayout } from '../ScreenLayout'
import type { ExerciseKind } from '@/lib/types'

type ExerciseScreenProps = {
  exercise: ExerciseKind
  onSwitch: (exercise: ExerciseKind) => void
  onFinish: () => void
  onSkip: () => void
  onBack: () => void
}

export function ExerciseScreen({
  exercise,
  onSwitch,
  onFinish,
  onSkip,
  onBack,
}: ExerciseScreenProps) {
  return (
    <ScreenLayout animationKey={`exercise-${exercise}`} onBack={onBack}>
      {exercise === 'breathing' ? (
        <BreathingExercise
          onFinish={onFinish}
          onSwitch={() => onSwitch('grounding')}
          onSkip={onSkip}
        />
      ) : (
        <GroundingExercise
          onFinish={onFinish}
          onSwitch={() => onSwitch('breathing')}
          onSkip={onSkip}
        />
      )}
    </ScreenLayout>
  )
}
