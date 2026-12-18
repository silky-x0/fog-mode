import { recheckJourney, type Journey } from "./journey.ts";
import type { RiskLevel } from "./risk.ts";

// Local simulation of an EventBridge-driven re-check loop:
// a foggy morning where delay grows every check.
const journey: Journey = {
  firstLegArrival: "2026-12-20T06:00:00+05:30",
  secondLegDeparture: "2026-12-20T07:00:00+05:30",
  transferMinutes: 10,
};

const checks: { time: string; delay: number; fog: number }[] = [
  { time: "04:00", delay: 5, fog: 0.3 },
  { time: "04:30", delay: 15, fog: 0.5 },
  { time: "05:00", delay: 28, fog: 0.7 },
  { time: "05:30", delay: 35, fog: 0.8 },
  { time: "06:00", delay: 50, fog: 1.0 },
];

let lastLevel: RiskLevel | undefined;
for (const check of checks) {
  const result = recheckJourney({ ...journey, lastLevel }, check.delay, check.fog);
  console.log(
    `${check.time} delay=${check.delay}m fog=${check.fog} -> ${result.level.toUpperCase()} ` +
      `(buffer ${result.effectiveBufferMinutes}m)${result.alert ? "  🔔 SNS ALERT: " + result.message : ""}`,
  );
  lastLevel = result.level;
}
