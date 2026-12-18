import { assessConnection, type ConnectionAssessment, type RiskLevel } from "./risk.ts";

export const LEVEL_ORDER: Record<RiskLevel, number> = { safe: 0, tight: 1, risky: 2, missed: 3 };

export interface Journey {
  firstLegArrival: string;
  secondLegDeparture: string;
  transferMinutes?: number;
  lastLevel?: RiskLevel;
}

export interface RecheckResult extends ConnectionAssessment {
  alert: boolean;
  message: string;
}

export function shouldAlert(previousLevel: RiskLevel | undefined, nextLevel: RiskLevel): boolean {
  if (!previousLevel) return LEVEL_ORDER[nextLevel] >= LEVEL_ORDER.risky;
  return LEVEL_ORDER[nextLevel] > LEVEL_ORDER[previousLevel] && LEVEL_ORDER[nextLevel] >= LEVEL_ORDER.risky;
}

export function recheckJourney(journey: Journey, latestDelayMinutes: number, fogFactor: number): RecheckResult {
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
