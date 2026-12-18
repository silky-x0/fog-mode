const assert = require("node:assert");
const { assessConnection } = require("../src/risk");

// Comfortable connection, small delay
let r = assessConnection({
  firstLegArrival: "2026-12-20T06:00:00+05:30",
  secondLegDeparture: "2026-12-20T07:30:00+05:30",
  delayMinutes: 10,
});
assert.strictEqual(r.level, "safe");

// Fog delay eats the buffer
r = assessConnection({
  firstLegArrival: "2026-12-20T06:00:00+05:30",
  secondLegDeparture: "2026-12-20T06:45:00+05:30",
  delayMinutes: 30,
  fogFactor: 0.8,
});
assert.ok(["risky", "missed"].includes(r.level), `expected risky/missed, got ${r.level}`);

// Clearly missed
r = assessConnection({
  firstLegArrival: "2026-12-20T06:00:00+05:30",
  secondLegDeparture: "2026-12-20T06:30:00+05:30",
  delayMinutes: 90,
});
assert.strictEqual(r.level, "missed");

console.log("All Fog Mode risk tests passed.");
