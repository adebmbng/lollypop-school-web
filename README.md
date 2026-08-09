# Lollypop School KG Graduation

A Vite + React + TypeScript website for a story-led kindergarten graduation experience themed **“The Journey to Tomorrow.”**

The repository is initialized; product implementation has not started. The default Vite screen is temporary.

## Start here

1. Read [AGENTS.md](./AGENTS.md).
2. Read the complete [development-task.md](./development-task.md).
3. Begin with the earliest unblocked checkbox in Phase 0.

The master task includes product scope, routes, experience flows, privacy rules for children, backend/data design, seat concurrency, accessibility, performance budgets, testing, phased implementation, definition of done, and all OpenAI/ChatGPT image-generation prompts.

## Current commands

```sh
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

Additional typecheck, test, and E2E scripts are specified as Phase 0 work.

## Important privacy rule

QR tokens are the real profile access mechanism. The optional selfie experience may only count two faces locally on the device as a playful reveal; it must not recognize a child, upload camera frames, or store biometric/photo data.
