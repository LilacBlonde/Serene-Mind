# Reset

A 60–90 second tool for moments of overwhelm, racing thoughts, task paralysis,
or too many competing demands. It helps you settle slightly and pick one tiny
next move. That is all it does.

It is not a medical or mental-health treatment, a diagnostic tool, a meditation
library, a task manager, or a productivity dashboard. There are no accounts,
streaks, scores, or notifications, and nothing leaves the device.

## The flow

One screen at a time, one primary action per screen:

1. **Home** — "Too much at once?" and a single large button.
2. **State** — pick the closest of five plain descriptions.
3. **Regulation** — breathing (3s in / 5s out × 5) or grounding (three
   prompts). The recommended one shows first; the other is one tap away, and
   the whole step can be skipped.
4. **Open loop** — optionally write the thing pulling at you, up to 160
   characters.
5. **Tiny next action** — pick a two-minute move, then confirm an if–then
   commitment you can edit.
6. **Completion** — the move, and a non-judgemental check-in. Every answer is
   valid; "still overwhelmed" offers a quiet pointer to local support.
7. **Recent resets** — the last 10, newest first, with no statistics of any
   kind. Clearing asks for confirmation first.

Home is always the entry point. Nothing resumes mid-flow.

## Technical notes

- Next.js (App Router) + TypeScript + Tailwind CSS v4. No backend, auth,
  analytics, APIs, or AI calls.
- The whole flow is client state in `src/components/ResetFlow.tsx`; screens are
  rendered by step, not by route.
- History lives in LocalStorage behind `src/lib/storage.ts` and the
  `useResetHistory` hook. Reads happen after mount, so there are no hydration
  mismatches, and every access fails quietly when storage is unavailable.
- A session is written only when "Start now" is pressed. Incomplete flows stay
  in memory and are discarded.
- `prefers-reduced-motion` replaces the breathing animation with a static shape
  and text cues. Haptics are attempted where supported and skipped silently
  otherwise.
- Icons are inline SVGs; there are no external image assets or fonts.

```
src/
  app/            layout, page, global styles
  components/     ScreenLayout, PrimaryButton, OptionCard, exercises, dialog
  components/screens/  one file per step of the flow
  lib/            types, storage, hooks, suggestions, time, haptics
```

## Development

```
npm install
npm run dev        # start dev server on http://localhost:3000
npm run build      # production build (also typechecks)
npm run start      # serve the production build
npm run lint       # oxlint
npm run typecheck  # tsc --noEmit
```
