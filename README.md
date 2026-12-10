# SiteProof

**Construction-site defects, from the first photo to the manager's check.**

**Try it online, no installation:** [open the app](https://anavictoriacasadogalan-art.github.io/ESCP-2627DT-A4/siteproof/) · [open the Storybook design system](https://anavictoriacasadogalan-art.github.io/ESCP-2627DT-A4/docs/storybook/)

SiteProof lets the people who find a problem on a construction site report it in under a minute, lets the site manager decide who fixes it and by when, and keeps every step (assignment, progress, requests for help, the repair and the manager's check) in one traceable record.

> **Course prototype.** ESCP Bachelor in Management, Digital Product Design 2026–27, group A4.
> All people, places, issues and photos are fictional. There is no real sign-in. The app uses no external APIs and makes no internet requests; everything runs and is stored in your browser.

| Worker: today's tasks | Worker: task detail | Manager: site overview |
|---|---|---|
| <img src="docs/screenshots/worker-home.png" alt="Worker home with today's tasks" width="200"> | <img src="docs/screenshots/worker-task.png" alt="Task detail with instructions and action bar" width="200"> | <img src="docs/screenshots/manager-overview.png" alt="Manager site overview with decisions and crew" width="420"> |

More screens: [`design.md`](design.md) §4 · wireframes: [`product.md`](product.md) §4.3

## Team

Ana Victoria Casado Galán · Melanie El Hadari · Johannes Freiherr von und zu Bodman · Gina Girod · Isabella Marra · Ombeline Solé

## Deliverables

| Deliverable | File | Contents |
|---|---|---|
| Key insights from user research | [`evidence.md`](evidence.md) | Research overview, key insights and learning cards, two real stakeholder conversations (including the prototype review of 5 December 2026), six simulated interviews marked as hypotheses, planned follow-up |
| Product requirements (PRD) | [`product.md`](product.md) | 1 Strategy · 2 Scope (requirements, user stories, Given/When/Then acceptance criteria, story map) · 3 Structure (screens, information architecture, data model, status model, user flow) · 4 Skeleton (acceptance test, navigation, wireframes) |
| Design system incl. Storybook | [`design.md`](design.md) and [`siteproof/stories/`](siteproof/stories) | Visual language, tokens, status colours, icons, dictionary, screenshots of the finished screens, components; runnable Storybook catalogue |
| Technology stack | [`architecture.md`](architecture.md) | Stack and the reasons for it, structure, data model, workflow rules, storage, testing |
| Functional prototype | [`siteproof/`](siteproof) | The web app, tests and Storybook |
| Instructions | this README | How to run, test and demonstrate everything |

**Checked against the course brief** (workshop of 28 October 2026 and the Blackboard announcements):

| Requirement | Where it is met |
|---|---|
| Key insights from user research in `evidence.md` | [`evidence.md`](evidence.md) §2 (key insights and learning cards), §3 (interviews) |
| PRD `product.md` covering 1 Strategy, 2 Scope, 3 Structure, 4 Skeleton | [`product.md`](product.md) §1–§4 |
| Design system including Storybook in `design.md` | [`design.md`](design.md), Storybook in [`siteproof/`](siteproof) (section 3 below) and [online](https://anavictoriacasadogalan-art.github.io/ESCP-2627DT-A4/docs/storybook/) |
| Technology stack in `architecture.md` | [`architecture.md`](architecture.md) |
| Functional, web-based prototype built with agentic coding | [`siteproof/`](siteproof), [online](https://anavictoriacasadogalan-art.github.io/ESCP-2627DT-A4/siteproof/); how it was built: section 8 below |
| No APIs, no real data | No network requests, fictional demo data only ([`architecture.md`](architecture.md), section 6 below) |
| README with all instructions | This file |
| Submission through commits to the group repository `ESCP-2627DT-A4` | This repository |

## 1. Run the app

### Online (quickest)

Open **https://anavictoriacasadogalan-art.github.io/ESCP-2627DT-A4/siteproof/** in any current browser. The app is published from this repository with GitHub Pages; it is the same code as in `siteproof/`.

### Option A: no installation, offline

Open [`siteproof/index.html`](siteproof/index.html) in a current version of Chrome, Edge, Firefox or Safari (double-click the file after downloading or cloning the repository). Nothing else is needed: the app is plain HTML, CSS and JavaScript.

### Option B: with a local web server

Requires [Node.js](https://nodejs.org) 22.12 or newer.

```bash
cd siteproof
npm install
npm start
```

This opens http://localhost:5173. `npm install` only installs development tools (Vite as a local server, Storybook); the app itself has no dependencies.

### Single-file version

```bash
cd siteproof
npm run build
```

This writes `siteproof/dist/siteproof.html`, the whole app in one file that can be sent by e-mail and opened anywhere.

## 2. Run the tests

```bash
cd siteproof
npm test
```

29 automated tests cover the complete workflow, role permissions, input validation, overdue logic, requests for more time or more workers, storage (refresh, several tabs, corrupted or blocked storage), the consistency of the demo data, and that the interface escapes text typed by users. They use Node's built-in test runner, so they also run without `npm install`.

## 3. Open the Storybook design system

```bash
cd siteproof
npm install
npm run storybook
```

This opens the component catalogue at http://localhost:6006. `npm run build-storybook` creates a static version in `siteproof/storybook-static/`. The stories render the same component functions the app uses (`siteproof/src/ui.js`), so the catalogue always matches the app.

**Online, without installing anything:** https://anavictoriacasadogalan-art.github.io/ESCP-2627DT-A4/docs/storybook/ (the built catalogue in [`docs/storybook/`](docs/storybook), published with GitHub Pages; `npm run publish-storybook` rebuilds it).

## 4. Demonstrate the workflow (about 5 minutes)

Use **two tabs of the same browser**, one for a worker and one for the manager. Each tab keeps its own signed-in person, and a change in one tab appears in the other immediately. That stands in for two people on two phones, without any server.

1. **Tab 1, worker reports.** Choose *Worker*, tap **Mira Schulz**, then *Sign in as worker*. Tap **Report an issue**, add a photo if you like, and fill in what the problem is, where it is, and what happened. Tick *Not sure* or *I don't know* if the time or cause is unknown. Then select **Send to site manager**.
2. **Tab 2, manager assigns.** Open the app again in a new tab and sign in as *Manager* → **Katrin Vogel**. The new report is already at the top of **Needs your decision**. Open it, choose **Lukas Becker**, a priority, a deadline and short instructions, and select **Assign and send to worker**.
3. **Tab 1, worker fixes.** Tap the avatar at the top right → **Switch user** → *Worker* → **Lukas Becker**. The task is in his list. Open it, select **Start work**, then **Mark as done** with a short note (and an optional after-photo).
4. **Tab 2, manager checks.** The issue now shows *Ready for review*. Read the note, write a comment and select **Send back for rework**.
5. **Tab 1, rework.** Lukas sees *Sent back by Katrin* and the reason. **Start the rework** → **Mark as done** again.
6. **Tab 2, close.** **Approve and close.** The *Activity* list shows every step with person and time.
7. **Extras.**
   - In the demo data, Jonas Weber asked for more time (SP-1034) and for a second person (SP-1040). Approve both as Katrin and watch the deadline and team change.
   - Use the KPI tiles, filters and search on the manager dashboard.
   - Refresh the page: everything is still there.
   - Reset: avatar → **Reset demo data**.

## 5. What the prototype covers

| Need (from `product.md`) | In the prototype |
|---|---|
| Report a defect with photo, description, location, when noticed, likely cause; *unknown* allowed | Worker → *Report an issue* |
| Mark safety risks | *This is a safety risk* tick box; safety issues come first for the manager |
| Manager inbox with overview | *Site overview*: KPI tiles, *Needs your decision*, crew workload, issue table with filters and search |
| Assign responsibility, priority, deadline, instructions | Manager → issue → *Assign the repair*; later changes under *Change worker, deadline or instructions* |
| Progress and help | Worker → *Start work*, *Add update*, *Need more time*, *Need more workers*; manager approves or declines |
| Separate "done" from "checked" | Worker *Mark as done* → **Ready for review**; manager *Approve and close* → **Closed**, or *Send back for rework* → **Rework needed** |
| Overdue follow-up | *Overdue* flag on cards, table and KPI tile |
| Traceable history | *Activity* timeline on every issue |

Statuses: **New → Assigned → In progress → Ready for review → Closed**, with **Rework needed** when the manager sends work back. *Overdue* and *Safety risk* are flags, not statuses.

## 6. Data, privacy and limitations

- **Storage:** issues are saved in the browser's `localStorage` (they survive a refresh). Who is signed in is kept per tab in `sessionStorage`. Another browser or device starts with its own copy of the demo data; there is no server and no synchronisation between devices.
- **Photos** you add are shrunk to at most 1280 px and stored in the browser. Browsers allow only a few megabytes, so after roughly 15–25 photos new changes may only last until the page is closed; the app then shows a warning. *Reset demo data* clears them.
- **Sign-in is simulated:** any password works, and anyone using the browser can choose any demo person. A real product would need proper accounts and permissions.
- **Closing an issue** is an internal check by the site manager, not formal legal acceptance (*Abnahme*) of construction work.
- **Not included yet:** costs and quotes, a distinction between internal staff and external companies (both raised in our prototype review, see `evidence.md` R2 and `product.md` §2.4), notifications, offline use, multiple projects.

## 7. Repository structure

```text
.
├── README.md            You are here
├── evidence.md          User research and key insights
├── product.md           Product requirements (Strategy, Scope, Structure, Skeleton)
├── design.md            Design system
├── architecture.md      Technology stack and how the app is built
├── docs/
│   ├── wireframes/      Low-fidelity wireframes (HTML source and rendered images)
│   ├── screenshots/     Screenshots of the prototype used in the documents
│   └── storybook/       Built Storybook catalogue, published online
└── siteproof/           The prototype
    ├── index.html       Entry page (open this)
    ├── favicon.svg
    ├── src/
    │   ├── store.js     Workflow rules, validation, permissions, storage
    │   ├── seed.js      Fictional demo project, people and issues
    │   ├── scenes.js    Illustrated stand-ins for site photos (SVG)
    │   ├── ui.js        Reusable interface components (used by app and Storybook)
    │   ├── app.js       Screens and event handling
    │   └── styles.css   Design tokens and styles
    ├── tests/           Automated tests (node --test)
    ├── stories/         Storybook stories and introduction
    ├── .storybook/      Storybook configuration
    ├── scripts/         Single-file build
    └── package.json     Scripts and development tools
```

## 8. How it was built

The prototype was created with agentic coding (Claude), based on the briefing documents in this repository. The group selected the SiteProof demo on 7 December 2026; it replaced an earlier, smaller React/TypeScript skeleton, which is still in the Git history. Reasons for each technology choice are in [`architecture.md`](architecture.md).
