/** RAF cadence guard, not an animation-duration heuristic. Stop decorative motion
 * after a sustained sample below the requested 24 fps; keep its last readable frame.
 * This is a progressive static fallback, not a promise about customer hardware.
 */
export function createMotionBudget(minFps = 24) {
  let start = 0, frames = 0, limited = false
  return {
    get limited() { return limited },
    reset() { start = 0; frames = 0 },
    sample(now: number) {
      if (limited) return true
      if (!start) { start = now; return false }
      frames += 1
      if (now - start >= 750 && frames >= 4) {
        limited = frames * 1000 / (now - start) < minFps
        start = now; frames = 0
      }
      return limited
    },
  }
}
