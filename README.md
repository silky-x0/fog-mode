# Fog Mode

Winter fog in north India turns a simple train change into a gamble: your first train runs late, the connection leaves without you, and you find out at the platform. Fog Mode watches both legs of your journey and warns you early enough to act.

Enter your two trains. Fog Mode estimates your real buffer after delay and platform-transfer time, factors in fog severity (delays grow in fog), and tells you plainly: safe, tight, risky, or missed — with the next sensible action, including the next train to take instead.

## How it works

- **Risk engine** (`src/risk.ts` (TypeScript)): pure, tested logic that turns scheduled times, current delay, transfer time and fog severity into a connection verdict.
- **AWS architecture**: API Gateway + Lambda serve the risk check; EventBridge re-checks active journeys every few minutes as delays update; DynamoDB stores journeys and alert state; SNS sends the alert (SMS/email) the moment a connection turns risky.
- **Demo**: simulate a fog-delayed arrival into Prayagraj and watch the verdict degrade from safe to missed, with the alert firing before the connection is lost.

## Built for Winter Hacks

Winter theme: getting home through the fog. Built on AWS: Lambda, API Gateway, EventBridge, DynamoDB, SNS.
