import assert from "node:assert";
import { assessConnection } from "../src/risk.ts";
import { shouldAlert } from "../src/journey.ts";

let r = assessConnection({
  firstLegArrival: "2026-12-20T06:00:00+05:30",
  secondLegDeparture: "2026-12-20T07:30:00+05:30",
  delayMinutes: 10,
});
assert.strictEqual(r.level, "safe");

r = assessConnection({
  firstLegArrival: "2026-12-20T06:00:00+05:30",
  secondLegDeparture: "2026-12-20T06:45:00+05:30",
  delayMinutes: 30,
  fogFactor: 0.8,
});
assert.ok(["risky", "missed"].includes(r.level));

r = assessConnection({
  firstLegArrival: "2026-12-20T06:00:00+05:30",
  secondLegDeparture: "2026-12-20T06:30:00+05:30",
  delayMinutes: 90,
});
assert.strictEqual(r.level, "missed");

assert.ok(shouldAlert("safe", "risky"));
assert.ok(!shouldAlert("risky", "risky"));
assert.ok(shouldAlert("risky", "missed"));

console.log("All Fog Mode tests passed.");
