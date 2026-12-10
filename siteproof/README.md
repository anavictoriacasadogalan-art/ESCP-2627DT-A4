# SiteProof prototype

The working web app for SiteProof. Full instructions, the demo walkthrough and the project documents are in the [main README](../README.md).

| Task | Command |
|---|---|
| Open the app online | https://anavictoriacasadogalan-art.github.io/ESCP-2627DT-A4/siteproof/ |
| Open the app without installing anything | open `index.html` in a browser |
| Install development tools (Node.js 22.12+) | `npm install` |
| Run on a local server | `npm start` → http://localhost:5173 |
| Run the 29 automated tests | `npm test` |
| Open the Storybook design system | `npm run storybook` → http://localhost:6006 |
| Build the static Storybook | `npm run build-storybook` → `storybook-static/` |
| Rebuild the online Storybook | `npm run publish-storybook` → `../docs/storybook/` (https://anavictoriacasadogalan-art.github.io/ESCP-2627DT-A4/docs/storybook/) |
| Build the one-file version | `npm run build` → `dist/siteproof.html` |

Code: `src/store.js` (rules and storage), `src/seed.js` (fictional demo data), `src/scenes.js` (demo drawings), `src/ui.js` (components shared with Storybook), `src/app.js` (screens), `src/styles.css` (design tokens and styles). How and why it is built this way: [architecture.md](../architecture.md).

All people, places and issues are fictional. The app makes no internet requests and stores data only in your browser.
