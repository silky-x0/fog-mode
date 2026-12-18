# Fog Mode — Winter Hacks submission writeup (draft)

## Problem
Every winter, fog across north India delays trains by hours. If your journey has a connection, you usually find out you will miss it only when you reach the platform — too late to rebook while seats remain, too late to warn the people waiting for you.

## What Fog Mode does
Enter both legs of your journey: when your first train is scheduled to arrive, when your connection departs, and how late you currently are. Fog Mode computes your real buffer after expected delay and platform-transfer time, and adjusts for fog severity — because in dense fog, delays do not stay where they are, they grow. It gives a plain verdict — safe, tight, risky, or missed — and the next sensible action. As the delay updates, Fog Mode re-checks in the background and alerts you the moment your connection turns risky, while rebooking is still possible.

## How AWS is used
- **API Gateway + Lambda** serve the connection-risk check (`POST /assess`).
- **EventBridge** re-checks active journeys every five minutes as delays evolve.
- **DynamoDB** stores journeys and alert state, so users are alerted once per risk change, not spammed.
- **SNS** delivers the alert.
- The risk engine itself is a small, pure, unit-tested module, shared by the API and the demo UI.

## Why it fits winter
Fog Mode is built for the specific misery of winter travel in India: getting home through the fog. It turns an anxious guess — "will I make it?" — into an early, actionable warning.
