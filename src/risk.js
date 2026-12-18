// Fog Mode connection-risk engine.
// Given two train legs and a delay estimate for the first leg,
// decide whether the connection is safe, tight, or likely missed,
// and suggest the next sensible action.

function minutesBetween(a, b) {
  return Math.round((new Date(b) - new Date(a)) / 60000);
}

/**
 * @param {object} input
 * @param {string} input.firstLegArrival   ISO time the first train is scheduled to arrive
 * @param {string} input.secondLegDeparture ISO time the connecting train departs
 * @param {number} input.delayMinutes      current estimated delay of the first train
 * @param {number} [input.transferMinutes] time needed to change platforms (default 10)
 * @param {number} [input.fogFactor]       0..1 fog severity; worsens delay uncertainty
 */
function assessConnection(input) {
  const transfer = input.transferMinutes ?? 10;
  const fog = Math.min(1, Math.max(0, input.fogFactor ?? 0));
  const scheduledBuffer = minutesBetween(input.firstLegArrival, input.secondLegDeparture);
  // Fog makes delays grow: model expected extra delay as a share of the delay so far.
  const expectedDelay = Math.round(input.delayMinutes * (1 + fog * 0.5));
  const effectiveBuffer = scheduledBuffer - expectedDelay - transfer;

  let level;
  if (effectiveBuffer >= 30) level = "safe";
  else if (effectiveBuffer >= 10) level = "tight";
  else if (effectiveBuffer >= 0) level = "risky";
  else level = "missed";

  const actions = {
    safe: "Connection looks comfortable. We will keep watching and alert you if fog worsens.",
    tight: "Connection is tight. Head straight to your platform on arrival; keep luggage ready.",
    risky: "Connection is at risk. Consider the next train on this route and tell anyone meeting you.",
    missed: "You will likely miss this connection. Book the next available train now while seats remain.",
  };

  return {
    level,
    scheduledBufferMinutes: scheduledBuffer,
    expectedDelayMinutes: expectedDelay,
    effectiveBufferMinutes: effectiveBuffer,
    action: actions[level],
  };
}

module.exports = { assessConnection, minutesBetween };
