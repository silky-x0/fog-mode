const { assessConnection } = require("./risk");

const LEVEL_ORDER = { safe: 0, tight: 1, risky: 2, missed: 3 };

/**
 * Decide whether a re-check should alert the traveller.
 * Alert only when risk gets worse and reaches risky/missed,
 * so EventBridge re-checks do not spam.
 */
function shouldAlert(previousLevel, nextLevel) {
  if (!previousLevel) return LEVEL_ORDER[nextLevel] >= LEVEL_ORDER.risky;
  return LEVEL_ORDER[nextLevel] > LEVEL_ORDER[previousLevel] && LEVEL_ORDER[nextLevel] >= LEVEL_ORDER.risky;
}

function recheckJourney(journey, latestDelayMinutes, fogFactor) {
  const result = assessConnection({
    firstLegArrival: journey.firstLegArrival,
    secondLegDeparture: journey.secondLegDeparture,
    delayMinutes: latestDelayMinutes,
    transferMinutes: journey.transferMinutes,
    fogFactor,
  });
  return {
    ...result,
    alert: shouldAlert(journey.lastLevel, result.level),
    message: `Fog Mode: your connection is now ${result.level.toUpperCase()}. ${result.action}`,
  };
}

module.exports = { shouldAlert, recheckJourney, LEVEL_ORDER };
