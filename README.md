# Tide-Fit

Offline-first workout logging and training toolkit.

## Build status

This repository is being bootstrapped as a zero-TypeScript Vue 3 + Vite + Capacitor application. The first implementation focuses on reliable workout logging, local persistence, exact plate arithmetic, and a reproducible Android build. Hardware integrations, compiled Rust/Go parity, and broad exercise-library coverage are staged follow-on work and are not represented as complete until verified.

## Development

- Node.js 20+
- `npm install`
- `npm run dev`
- `npm run build`

## Android

After installing dependencies and generating the Capacitor Android platform: `npx cap sync android` then `cd android && ./gradlew assembleRelease`.
