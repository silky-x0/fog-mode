# Fog Mode demo video script (under 3 minutes)

1. **Hook (0:00–0:20)** — "It's December in Prayagraj. Fog. Your train is two hours late, and your connection leaves in forty minutes. Will you make it? Usually, you find out at the platform. Fog Mode tells you hours earlier."
2. **The check (0:20–1:00)** — Enter both legs in the UI: arrival, connection departure, current delay, fog severity. Show a SAFE verdict with the effective buffer.
3. **Fog worsens (1:00–1:40)** — Increase delay and fog severity. Verdict degrades: tight → risky → missed, each with a concrete action. Point out delays grow in fog, which the engine models.
4. **AWS under the hood (1:40–2:30)** — Show the architecture: API Gateway + Lambda for the check, EventBridge re-checking every five minutes, DynamoDB for journey/alert state, SNS for the alert. Show the SAM template and the passing tests.
5. **Close (2:30–2:50)** — "Fog Mode: know before the platform tells you. Built solo for Winter Hacks on AWS."
