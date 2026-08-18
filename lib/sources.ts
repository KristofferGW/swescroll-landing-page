// Attribution entry points. /sophie and friends serve the normal landing
// page but keep their own URL, so the visit can be credited to the channel
// that sent it. Add a slug here to create a new one — nothing else needed.
export const TRAFFIC_SOURCES = ["sophie"] as const;

export type TrafficSource = (typeof TRAFFIC_SOURCES)[number];

export function isTrafficSource(value: string): value is TrafficSource {
  return (TRAFFIC_SOURCES as readonly string[]).includes(value);
}
