# SiteProof Architecture and Technology Stack

| | |
|---|---|
| **Product** | SiteProof: construction-site defect reporting and follow-up |
| **Course** | ESCP Digital Product Design, 2026–27, group A4 |
| **Version** | 2.0, 7 December 2026 (replaces the React/TypeScript skeleton described in version 1) |
| **Status** | Working browser prototype with fictional data |
| **Source of product truth** | `product.md`; interface in `design.md`; research in `evidence.md` |

> **In one sentence:** SiteProof is a plain HTML, CSS and JavaScript web app with no framework and no server. It keeps fictional defect records in the browser and demonstrates the full hand-off **report → assign → work → review → close**, with rework and requests for help.

## 1. Purpose, scope and constraints

This document explains how the prototype in `siteproof/` is built and **why** each technology was chosen over the alternatives. It complements `product.md` (what the product does) and `design.md` (how it looks).

| Constraint (from the brief and the group) | Consequence for the architecture |
|---|---|
| Functional web prototype that reviewers can run easily | Opening `siteproof/index.html` by double-click must work, with no installation and no build step. |
| No external APIs, no backend | No `fetch`, no database server, no authentication service, no analytics, no CDN, no web fonts. All data stays in the browser. |
| Fictional data only | Demo people, project, issues and photo illustrations are generated in code (`seed.js`, `scenes.js`). |
| Worker and manager must be shown together | Two browser tabs share the same data but each keeps its own signed-in person; changes appear in the other tab immediately. |
| Small team, short deadline (11 Dec 2026), mixed coding experience | Few files, no compilation, readable code, rules in one place, automated tests for the rules. |
| Workshop requires a Storybook design system | Interface pieces are reusable functions that Storybook can render directly. |

Out of scope for the prototype: real accounts and authorization, synchronisation between devices, notifications, offline sync, multiple projects, legal acceptance (*Abnahme*).

## 2. Technology stack: what we use, why, and why not something else

| Layer | Choice | Why we chose it | Alternatives considered and why not |
|---|---|---|---|
| **Language and UI** | Plain JavaScript (ES2020), HTML and CSS; **no framework** | The demo the group selected on 7 Dec 2026 is built this way and already works end to end. About 2,400 lines in five scripts are easy to read for reviewers. It runs straight from disk without a build. No framework updates or security advisories to follow. | **React + TypeScript + Vite** (our previous skeleton): the better choice for a product that will grow, but it needs a build step before anything can be opened, so double-click would no longer work. The skeleton only contained a starter screen, and porting the finished demo would have taken days with no visible gain before the deadline. **Vue / Svelte**: same build-step issue, and nobody in the group knows them. |
| **Rendering** | Template strings → `innerHTML`, one `render()` per state change; clicks handled by one delegated listener (`data-action`) | Simple to follow: state in, HTML out. All user text passes through one escaping function `esc()`, which is tested. | **Direct DOM building** (`createElement`): safer by default but 3–4× more code. **lit-html / Preact**: would need a download or a bundler. Re-rendering whole screens is fast enough for a few dozen issues. |
| **Code organisation** | Five classic scripts with a small "UMD" wrapper: each registers itself as `window.SP.*` in the browser and as a CommonJS module in Node | Browsers block ES modules (`<script type="module">`) on pages opened from disk (`file://`), so modules would break double-click. The wrapper also lets the Node tests and Storybook load exactly the same files. | **ES modules**: cleaner syntax, but needs a web server. **Bundler (Vite/Rollup) for the app**: adds a build step we deliberately avoid; Vite is used only as an optional dev server and inside Storybook. |
| **Data storage** | `localStorage` (key `siteproof.demo.v1`) for project, people and issues | Built into every browser, synchronous (simple code), survives refresh, and fires a `storage` event in other tabs, which gives us live two-tab sync for free. | **IndexedDB**: more space (good for many photos) but an asynchronous API and much more code; noted as the next step if photo storage becomes a problem. **Backend + database** (e.g. Firebase, Supabase): would give real multi-device sync, but the brief forbids external APIs and it would send data to a third party. |
| **Signed-in person** | `sessionStorage` (key `siteproof.session.v1`), one per tab | Lets a worker tab and a manager tab run side by side in one browser, which is how we demo the hand-off. | **Same `localStorage` key as the data**: the last sign-in would win in every tab, so the two-tab demo would not work. **Cookies**: no server to read them. |
| **Photos** | Shrunk in the browser with `<canvas>` to at most 1280 px, saved as JPEG (quality 0.72) data URL inside the issue | A phone photo of 3–8 MB becomes roughly 150–350 KB, so 15–25 photos fit in the ~5 MB a browser allows per site. | **Original files**: one photo could fill the whole storage. **Blobs in IndexedDB**: better for many photos, more code (see above). **Upload to a server**: not allowed. |
| **Demo photos** | SVG illustrations drawn in code (`scenes.js`) | No real or copyrighted site photos, no image files to manage, tiny, work offline, look the same everywhere. | **Stock photos**: licensing and file size. **Real photos from a site**: privacy, and the data must be fictional. |
| **Styling** | One stylesheet with CSS custom properties (design tokens); dark mode with `prefers-color-scheme` | Tokens are documented in `design.md` and shown in Storybook; no tooling needed. | **Tailwind / Sass / CSS-in-JS**: all need a build step. |
| **Fonts** | System font stacks; Barlow, Barlow Condensed and IBM Plex Mono only if installed | The app makes **no** internet requests (privacy, works offline, no external dependency). | **Google Fonts**: the original demo loaded them; removed because each page view would contact Google. **Bundling font files**: adds ~200 KB and licence files for a small visual gain. |
| **Automated tests** | Node's built-in test runner (`node --test`) and `node:assert` | Zero dependencies: tests run even without `npm install`. 29 tests cover every workflow rule, permissions, validation, storage and HTML escaping. | **Vitest / Jest**: very good, but extra dependencies for no extra benefit at this size. **Playwright end-to-end tests**: would test real clicks, but downloads browsers (hundreds of MB); we did the end-to-end check by hand instead (§9). |
| **Design system catalogue** | Storybook 11 with `@storybook/html-vite` and `@storybook/addon-docs` | Required by the workshop. The HTML renderer accepts HTML strings, so stories call the **real** component functions from `ui.js`; catalogue and app cannot drift apart. | **Storybook React renderer**: we have no React components. **A hand-made style-guide page**: not Storybook, and no controls or docs pages. |
| **Dev server (optional)** | Vite 8 (`npm start`) | Fast, already installed because Storybook uses it, auto-reloads on save. | **Python `http.server`** or any static server works too; the app does not depend on Vite. |
| **Single-file build** | `scripts/build-single-file.mjs` (Node standard library only) | Produces `dist/siteproof.html`, the whole app in one file, like the original demo, for e-mailing or uploading. | **Vite build with a single-file plugin**: an extra dependency for a 20-line job. |
| **Dependency management** | Exact versions in `package.json` and a committed `package-lock.json`; Node ≥ 22.12 | Every group member and reviewer installs the same versions. | **`latest` or `^` ranges**: installs could differ from day to day and break Storybook. |

**When we would change the stack.** If SiteProof became a real product (several projects, real accounts, phones syncing in the field), we would move to a typed framework (React + TypeScript), a backend with a database and file storage for photos, and an offline queue on the phone. The store's rules (§6) would move to the server unchanged in spirit, because they are already separate from the screens.

## 3. Repository structure

```text
ESCP-2627DT-A4/
├── README.md              How to run, test and demonstrate everything
├── evidence.md            Research and key insights
├── product.md             Requirements (Strategy, Scope, Structure, Skeleton)
├── design.md              Design system
├── architecture.md        This document
├── docs/                  Wireframes (HTML source + images) and screenshots used in the documents
└── siteproof/
    ├── index.html         Loads the stylesheet and the five scripts in order
    ├── favicon.svg
    ├── src/
    │   ├── store.js       Domain logic: statuses, rules, validation, permissions, storage (no DOM)
    │   ├── seed.js        Fictional project, 8 people, 13 issues; dates relative to "today"
    │   ├── scenes.js      SVG illustrations used as demo photos
    │   ├── ui.js          Pure interface components: data in, HTML string out
    │   ├── app.js         Screens, navigation, forms, photo handling, event wiring
    │   └── styles.css     Design tokens, layout, components, dark mode
    ├── tests/
    │   ├── helpers.js     In-memory storage, fixed clock, store factory
    │   ├── store.test.js  19 tests: workflow, roles, validation, requests, storage
    │   └── seed-and-ui.test.js  10 tests: demo data integrity, components, escaping
    ├── stories/           Storybook stories (+ Introduction.mdx, sp.js loader)
    ├── .storybook/        Storybook configuration (main.js, preview.js)
    ├── scripts/build-single-file.mjs
    ├── package.json       Scripts and pinned development tools
    └── package-lock.json
```

Generated folders (`node_modules/`, `dist/`, `storybook-static/`) are not committed (`.gitignore`). The one exception is `docs/storybook/`, a built copy of the Storybook catalogue that is committed on purpose so that it can be viewed online (see §10).

## 4. Runtime architecture

```mermaid
flowchart LR
    subgraph Browser tab
        UI["app.js<br/>screens + events"] -->|calls action| ST["store.js<br/>rules + state"]
        ST -->|notify| UI
        UI -->|uses| CMP["ui.js<br/>components"]
        SEED["seed.js + scenes.js<br/>demo data"] -->|first start / reset| ST
    end
    ST <-->|issues, people| LS[("localStorage<br/>shared by all tabs")]
    ST <-->|signed-in person| SS[("sessionStorage<br/>this tab only")]
    LS -. "storage event" .-> OTHER["Other tab:<br/>store.reload() → render()"]
```

**One user action, step by step** (e.g. the manager assigns a worker):

1. A click or form submit reaches one delegated listener in `app.js` (`data-action` / `data-form`).
2. `app.js` reads the form and calls the store, e.g. `store.assignIssue(managerId, 'SP-1044', {...})`.
3. The store checks **role → status → input**. If anything is wrong it throws an `Error` with a sentence for the user, which the form shows above its button; nothing is changed.
4. If valid, the store changes the issue, appends an event to its history, saves to `localStorage`, and notifies listeners.
5. `app.js` re-renders the current screen and shows a confirmation toast. If saving failed (storage full or blocked), the toast says "Saved for this visit only".
6. Any other open tab receives the browser's `storage` event, calls `store.reload()` and re-renders, unless the person there is typing a report, which is never interrupted.

**Why rules live in the store and not in the screens:** every permission and status rule exists exactly once, can be tested without a browser, and cannot be bypassed by a screen that forgets a check.

## 5. Data model

Everything shared is one JSON object under `siteproof.demo.v1`:

```js
{
  version: 1,                       // data format; other versions are ignored and the demo data is used
  project: { name, code, address, buildings: ['A','B','C'], floors: ['Basement', … 'Roof'] },
  users:   [{ id: 'w1', role: 'worker', name, title, username, color }, …],   // 2 managers, 6 workers
  issues:  [Issue, …],
  nextIssueNo: 1044,                // next ID: SP-1044
  nextId: 100,                      // counter for event and request IDs
  seededAt: '2026-12-07T…'
}
```

```js
Issue = {
  id: 'SP-1034', title, category,
  location: { building, floor, room, detail },
  description, observedAt | null, observedUnknown, cause, causeUnknown, hazard,
  photo: { type: 'scene', scene } | { type: 'data', src } | null,   // drawing from scenes.js or a real photo
  reporterId, createdAt,
  status: 'reported' | 'assigned' | 'in_progress' | 'rework' | 'review' | 'closed',
  priority: 'low' | 'normal' | 'high' | 'urgent' | null,
  assigneeId, helperIds: [], instructions, dueDate: 'YYYY-MM-DD', assignedAt,
  completion: { note, photo, at, by } | null,
  reworkReason, closedAt,
  requests: [{ id, type: 'time' | 'workers', by, at, reason,
               proposedDate | count, status: 'pending' | 'approved' | 'declined' | 'withdrawn',
               response, resolvedAt, resolvedBy }],
  events:   [{ id, at, by, type, text, note? }]       // the Activity history, append-only
}
```

Design decisions in the model:

- **Status keys vs labels.** Code uses stable keys (`reported`, `review`); the interface shows labels (*New*, *Ready for review*) defined once in `store.js` (`STATUS`). Renaming a label never breaks stored data.
- **Overdue is computed, not stored** (`isOverdue`): an open issue (*Assigned*, *In progress*, *Rework needed*) whose deadline is before today. A stored flag could go stale overnight.
- **Deadlines are calendar dates** (`YYYY-MM-DD`, local time), not timestamps, so "due today" does not jump at midnight UTC.
- **Unknowns are explicit** (`observedUnknown`, `causeUnknown`) instead of empty strings, so "not filled in" and "the worker said they don't know" stay different.
- **History is append-only.** Every action adds an event; nothing edits or deletes events.
- **Demo dates are relative.** `seed.js` builds deadlines and history from "today", so the demo always has tasks due today, one overdue task and fresh requests, whenever it is opened.

## 6. Workflow and permission rules

```mermaid
stateDiagram-v2
    [*] --> reported: createIssue (worker)
    reported --> assigned: assignIssue (manager)
    assigned --> in_progress: startWork (responsible worker)
    rework --> in_progress: startWork (responsible worker)
    in_progress --> review: submitForReview (responsible worker)
    review --> closed: closeIssue (manager)
    review --> rework: returnIssue (manager, reason)
    closed --> [*]
```

| Store action | Who may do it | Allowed when | Required input / effect |
|---|---|---|---|
| `createIssue` | Worker | – | Title 3–80 characters, building and floor, description; time noticed or "not sure"; cause optional or "unknown"; optional photo and safety flag. Gets the next `SP-` number. |
| `assignIssue` | Manager | New | A worker, a deadline today or later, instructions; priority (default *Normal*). |
| `updateAssignment` | Manager | Assigned, In progress, Rework needed | Changes worker, deadline and/or instructions; each change logged; "nothing changed" is refused. |
| `startWork` | Responsible worker | Assigned or Rework needed | Moves to In progress. |
| `addNote` | People on the task (responsible + helpers); the store also allows the manager | Any status (the interface offers it on open tasks) | Short text added to the history. |
| `submitForReview` | Responsible worker | In progress | Note required, after-photo optional. Moves to Ready for review. |
| `requestTime` | People on the task | Open | New date after the current deadline, reason; one open time request per task. |
| `requestWorkers` | People on the task | Open | 1–5 people, reason; one open help request per task. |
| `resolveRequest` | Manager | Request pending | Approve (new deadline, or which workers join as helpers) or decline; optional reply. |
| `closeIssue` | Manager | Ready for review | Optional comment. Moves to Closed; open requests become *withdrawn*. |
| `returnIssue` | Manager | Ready for review | Reason required, shown to the worker. Moves to Rework needed. |
| `login` / `logout` / `reset` | Anyone (demo) | – | Sign-in only selects a demo person; reset restores the demo data and keeps the person signed in. |

Every rule above is checked in `store.js`; the tests in `tests/store.test.js` cover each action's permission, status and validation rules (see §11).

## 7. Persistence, tabs and limits

| Topic | Behaviour |
|---|---|
| **Refresh** | Data is saved after every action and loaded on start; nothing is lost on refresh. |
| **Two tabs** | Data is shared (`localStorage`), the signed-in person is per tab (`sessionStorage`). A change in one tab re-renders the other at once. |
| **First start / reset** | If nothing valid is stored (first visit, other data version, corrupted JSON), the demo data from `seed.js` is used. *Reset demo data* does this on purpose. |
| **Storage blocked or full** | The app keeps working in memory; every action reports `persisted: false` and the user sees "Saved for this visit only". |
| **Capacity** | Browsers allow about 5 MB per site; roughly 15–25 added photos. |
| **Scope** | Data lives in one browser on one device. Another browser, a private window or another device starts with its own demo copy. Clearing site data deletes it. |

## 8. Security and privacy

- **Escaping:** all text that people type is passed through `esc()` before it is put into HTML, so a report titled `<img onerror=…>` is shown as text, never run. Tested in `seed-and-ui.test.js` and `store.test.js`.
- **No network:** the app makes no requests to other sites (checked in the browser's network panel: only the app's own files are loaded). No analytics, fonts or CDNs.
- **Simulated sign-in:** any password works and anyone can pick any demo person. The role checks in the store protect the **workflow** (e.g. a worker cannot close their own repair through the interface) but are not security: someone with browser developer tools could change the stored data. A real product needs server-side authentication and authorization.
- **Personal data:** none. All people, the site and the issues are fictional; demo photos are drawings.

## 9. Testing and quality checks

| Check | How | Result (7 Dec 2026) |
|---|---|---|
| Unit tests for rules, permissions, validation, storage, demo data, components and escaping | `npm test` (29 tests, Node's built-in runner, in-memory storage and a fixed clock) | 29 / 29 pass |
| End-to-end workflow in a real browser | Worker tab and manager tab side by side: report → assign → start → done → send back (empty reason refused) → rework → done → close; history shows every step | Pass; no console errors; only local requests |
| Cross-tab sync and per-tab sign-in | Two tabs signed in as different people; action in one updates the other | Pass |
| Storybook | `npm run storybook` (dev) and `npm run build-storybook` (static, 49 entries) | Both work |
| Single-file build | `npm run build` → `dist/siteproof.html` (~145 KB), opened from disk | Works |
| Contrast | WCAG formula on all text tokens and status colours (see `design.md` §3.2) | All ≥ 4.5:1 after adjusting three tokens |

## 10. How to run

See `README.md` for the full instructions. In short:

```bash
# no installation: just open siteproof/index.html in a browser

cd siteproof
npm install          # development tools only (Vite, Storybook)
npm start            # app on http://localhost:5173
npm test             # 29 automated tests (also works without npm install)
npm run storybook    # design system on http://localhost:6006
npm run build        # dist/siteproof.html, the app in one file
npm run publish-storybook   # rebuild the online catalogue in docs/storybook/
```

**Online:** the repository is published with GitHub Pages from the `main` branch: the app at https://anavictoriacasadogalan-art.github.io/ESCP-2627DT-A4/siteproof/ and the Storybook catalogue at https://anavictoriacasadogalan-art.github.io/ESCP-2627DT-A4/docs/storybook/. The file `.nojekyll` makes GitHub serve the files unchanged; without it, Storybook's `_manager-chunks` folder would be dropped. Because the app uses only relative paths and makes no requests, the same files work from disk, a local server and GitHub Pages.

## 11. Requirement traceability

| Requirement (`product.md`) | Implemented in | Tested by (`siteproof/tests/`) |
|---|---|---|
| FR-01 Role-based access | `store.js` `asWorker`, `asManager`, `asAssignee`; `app.js` role-based home screens | "roles: only workers report, only managers assign, review and close"; "only the responsible worker can start work or mark it as done" |
| FR-02 Create a defect report | `store.js` `createIssue`; `app.js` *Report an issue* | "report validation: title, place and description are required; unknowns are allowed"; "text is stored as typed" |
| FR-03 Site context | `createIssue` (ID, reporter, time, location) | "a new report starts as "New" and appears first in the list"; "issue numbers are unique…" |
| FR-04 Manager inbox | `app.js` `todoItems`, `viewManagerHome` | "demo data: covers every status, an overdue task and open requests"; manual check |
| FR-05 Assign responsibility and deadline | `assignIssue`, `updateAssignment` | "assignment validation…"; "changing worker or deadline is logged…" |
| FR-06 Statuses | `STATUS`, `ACTIVE`, status checks in every action | "status rules: no skipping steps"; "ui.statusBadge uses the product status names" |
| FR-07 Resolution and verification | `submitForReview`, `closeIssue`, `returnIssue` | "the full workflow…"; "sending work back needs a reason" |
| FR-08 Overview and follow-up | `app.js` `FILTERS`, search, KPI tiles, crew list; `isOverdue` | "overdue is a flag on open work, not a status"; "ui.issueTable shows an empty state…" |
| FR-09 Traceable history | `log()` in every action; `ui.timeline` | "the full workflow…" (checks the events) |
| FR-10 Requests for time / people | `requestTime`, `requestWorkers`, `resolveRequest` | "asking for more time…"; "asking for more workers…"; "closing an issue withdraws requests…" |
| FR-11 Safety-risk flag | `createIssue` (`hazard`); `todoItems` ordering; assignment defaults | Demo data and manual check |
| FR-12 Progress updates | `addNote` | "asking for more workers: approval adds helpers, who can then post updates" |
| NFR Reliability | `save()`, `persisted` flag, fallback in `load()` | "data survives a reload…"; "corrupted or outdated saved data…"; "if the browser refuses to save…" |
| NFR Security (escaping) | `ui.esc` | "ui.esc neutralises HTML typed into a report"; "ui.taskCard escapes the title…" |

## 12. Known limitations and next steps

| Limitation | Next step for a real product |
|---|---|
| Data only in one browser | Backend API with a database (e.g. PostgreSQL) and file storage for photos |
| Simulated sign-in | Real accounts, roles per project, server-side permission checks |
| ~5 MB storage | Photos as files on a server, or Blobs in IndexedDB on the device |
| No offline sync | Service worker + local queue that sends reports when the connection returns |
| No notifications | Push or e-mail when a task is assigned, sent back or overdue |
| One project | Projects as a top-level record with their own people |
| No internal/external distinction, no costs | Planned after the site-supervisor interview (`evidence.md` F1, `product.md` §2.4) |
