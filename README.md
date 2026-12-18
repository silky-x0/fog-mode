# Fog Mode

Winter fog in north India turns a simple train change into a gamble: your first train runs late, the connection leaves without you, and you find out at the platform. Fog Mode watches both legs of your journey and warns you early enough to act.

Enter your two trains. Fog Mode estimates your real buffer after delay and platform transfer time, factors in fog severity (delays grow in fog), and tells you plainly: safe, tight, risky, or missed, with the next sensible action, including the next train to take instead.

## Screenshots

Demo UI showing a risky connection: 35 minute delay, dense fog, 1 minute of effective buffer left.

![Fog Mode demo UI showing a RISKY verdict](docs/screenshots/demo-ui.svg)

Simulation of a foggy morning. The verdict degrades from safe to tight to risky to missed as delay grows, and the SNS alert fires at risky, before the connection is lost.

![Fog Mode simulation output from SAFE to MISSED with SNS alerts](docs/screenshots/simulation.svg)

## How it works

- **Risk engine** (`src/risk.ts`, TypeScript): pure, tested logic that turns scheduled times, current delay, transfer time and fog severity into a connection verdict.
- **AWS architecture**: API Gateway and Lambda serve the risk check; EventBridge rechecks active journeys every few minutes as delays update; DynamoDB stores journeys and alert state; SNS sends the alert (SMS or email) the moment a connection turns risky.
- **Demo**: simulate a fog delayed arrival into Prayagraj and watch the verdict degrade from safe to missed, with the alert firing before the connection is lost.

## Built for Winter Hacks

Winter theme: getting home through the fog. Built on AWS: Lambda, API Gateway, EventBridge, DynamoDB, SNS.
