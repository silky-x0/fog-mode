import { assessConnection, type ConnectionInput } from "./risk.ts";

interface ApiEvent {
  body?: string | Partial<ConnectionInput> | null;
}

interface ApiResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
}

function json(statusCode: number, payload: unknown): ApiResponse {
  return {
    statusCode,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    body: JSON.stringify(payload),
  };
}

// Lambda handler behind API Gateway: POST /assess
export async function handler(event: ApiEvent): Promise<ApiResponse> {
  try {
    const body: Partial<ConnectionInput> =
      typeof event.body === "string" ? JSON.parse(event.body) : event.body ?? {};
    const required: (keyof ConnectionInput)[] = ["firstLegArrival", "secondLegDeparture", "delayMinutes"];
    for (const field of required) {
      if (body[field] === undefined) return json(400, { error: `Missing field: ${field}` });
    }
    return json(200, assessConnection(body as ConnectionInput));
  } catch (err) {
    return json(500, { error: "Could not assess connection", detail: String((err as Error).message ?? err) });
  }
}
