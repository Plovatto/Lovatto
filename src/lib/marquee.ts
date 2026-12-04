interface PlaybackRateOptions {
  gain?: number
  min?: number
  max?: number
}

export function marqueePlaybackRate(
  scrollVelocity: number,
  { gain = 0.0015, min = -3, max = 8 }: PlaybackRateOptions = {},
): number {
  return Math.min(max, Math.max(min, 1 + scrollVelocity * gain))
}
