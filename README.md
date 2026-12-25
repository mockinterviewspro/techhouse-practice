# TechHouse guided mock practice
Use with participant consent. Use mock answers only. Anyone holding a room link can read it. The browser speech service may process audio remotely. No Meet integration. The server keeps the latest text. Access expires after 120 minutes. Expired rows are cleaned on later empty submissions. End room clears the answer.
## Local
Node 26. Run npm test and npm start, or double-click Start.cmd. Visit http://127.0.0.1:8787 in Chrome. Preview candidate view, type a sentence, then test Steady text and Start dictation. Local preview works on this PC only.
## Publish
Upload the extracted contents to the root of a private GitHub repository. In Cloudflare Workers connect the repository and select main. Use worker name techhouse-practice, build command npm run build and deploy command npm run deploy. Wrangler 4 provisions D1 binding DB. Check the binding after first deploy. Retain its database ID for later deployments. Verify the workers.dev link with sample data on two browsers. Do not commit credentials.
## Source
room.html contains both views and speech logic. server.mjs serves the API. build.mjs embeds the page in dist/server/index.js. local.mjs supplies an in-memory SQLite preview. This demo has no account authentication or abuse controls. Add those before wider use.
