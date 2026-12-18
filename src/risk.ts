export type RiskLevel = "safe" | "tight" | "risky" | "missed";

export interface ConnectionInput {
  firstLegArrival: string;
  secondLegDeparture: string;
  delayMinutes: number;
  transferMinutes?: number;
  fogFactor?: number; // 0..1 fog severity; worsens delay uncertainty
}

export interface ConnectionAssessment {
  level: RiskLevel;
  scheduledBufferMinutes: number;
  expectedDelayMinutes: number;
  effectiveBufferMinutes: number;
  action: string;
}

export function minutesBetween(a: string, b: string): number {
  return Math.round((new Date(b).getTime() - new Date(a).getTime()) / 60000);
}

export function assessConnection(input: ConnectionInput): ConnectionAssessment {
  const transfer = input.transferMinutes ?? 10;
  const fog = Math.min(1, Math.max(0, input.fogFactor ?? 0));
  const scheduledBuffer = minutesBetween(input.firstLegArrival, input.secondLegDeparture);
  const expectedDelay = Math.round(input.delayMinutes * (1 + fog * 0.5));
  const effectiveBuffer = scheduledBuffer - expectedDelay - transfer;

  const level: RiskLevel =
    effectiveBuffer >= 30 ? "safe" : effectiveBuffer >= 10 ? "tight" : effectiveBuffer >= 0 ? "risky" : "missed";

  const actions: Record<RiskLevel, string> = {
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
