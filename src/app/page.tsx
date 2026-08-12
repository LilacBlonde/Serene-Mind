import { ResetFlow } from '@/components/ResetFlow'

/**
 * One page, one flow. Every launch starts on the home screen — there is no
 * route to resume, and nothing to catch up on.
 */
export default function Page() {
  return <ResetFlow />
}
