const { assessConnection } = require("./risk");

// Lambda handler behind API Gateway: POST /assess
// Body: { firstLegArrival, secondLegDeparture, delayMinutes, transferMinutes?, fogFactor? }
exports.handler = async (event) => {
  try {
    const body = typeof event.body === "string" ? JSON.parse(event.body) : event.body || {};
    const required = ["firstLegArrival", "secondLegDeparture", "delayMinutes"];
    for (const field of required) {
      if (body[field] === undefined) {
        return json(400, { error: `Missing field: ${field}` });
      }
    }
    const result = assessConnection(body);
    return json(200, result);
  } catch (err) {
    return json(500, { error: "Could not assess connection", detail: String(err.message || err) });
  }
};

function json(statusCode, payload) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    body: JSON.stringify(payload),
  };
}
