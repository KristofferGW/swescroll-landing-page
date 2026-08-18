// Attribution entry points. /sophie and friends serve the landing page but
// keep their own URL, so a visit can be credited to whatever sent it.
// Adding one is two edits: the union below, and an entry in the record.
export type TrafficSource = "sophie" | "pinterest";

type SourceConfig = {
  /**
   * App named in the hero headline and the first "how it works" step.
   * Swapping it also swaps the hero screenshot, since the default one is a
   * capture of the TikTok lock screen and would contradict any other name.
   */
  lockedApp?: string;
};

export const DEFAULT_LOCKED_APP = "TikTok";

export const TRAFFIC_SOURCES: Record<TrafficSource, SourceConfig> = {
  sophie: {},
  pinterest: { lockedApp: "Pinterest" },
};

export function isTrafficSource(value: string): value is TrafficSource {
  return Object.hasOwn(TRAFFIC_SOURCES, value);
}

export function lockedAppFor(source?: string): string {
  return source && isTrafficSource(source)
    ? (TRAFFIC_SOURCES[source].lockedApp ?? DEFAULT_LOCKED_APP)
    : DEFAULT_LOCKED_APP;
}
