# SiteProof Design System

> **Version:** 1.1, 7 December 2026. Describes the interface as built in `siteproof/` (the demo the group selected).  
> **Basis:** `product.md` (requirements and screens), `evidence.md` (research), the prototype review of 5 December 2026 (R2).  
> **Live catalogue:** run `npm run storybook` in `siteproof/` (see `README.md`). Every story renders the same component functions the app uses (`siteproof/src/ui.js`) with the same stylesheet (`siteproof/src/styles.css`), so the catalogue and the app cannot drift apart.

## 1. Design purpose

SiteProof keeps defect reports, responsibility, deadlines and repair updates together. The interface has to work in two very different situations:

- **On site (worker):** standing, often one-handed, sometimes with gloves, in bright light or bad weather. A report must take under a minute.
- **At the desk or on a tablet (site manager):** many issues at once; the manager needs to see what needs a decision, who is overloaded and what is late.

So there are two experiences around one shared issue record:

| Experience | Who | Layout |
|---|---|---|
| **Worker** | Workers and subcontractor staff, including the responsible person and helpers on a task | One phone-width column (max 560 px), large buttons, a fixed action bar at the bottom of a task |
| **Manager** | Site manager (and, in the prototype, an owner who wants the overview) | Wide desk layout (max 1200 px) with two columns that stack on phones |

Only workers report defects; only managers assign, review and close (`product.md` FR-01).

## 2. Principles and research connection

| Principle | Interface response | Basis |
|---|---|---|
| **One overview** | Manager home starts with *Needs your decision*; KPI tiles double as filters; one record per issue with the full activity | KI-1, R1 (WhatsApp/photos/Excel), R2 ("what has to be done, how urgent, who does it") |
| **Make the issue understandable** | Photo first, short title, readable location (*Bldg B · Floor 3 · B-301*), the worker's own words | Product reporting requirements; R1 |
| **Don't force guesses** | *Not sure* for the time, *I don't know* for the cause; the cause is called "likely cause", never "cause" | `product.md` §3.3 |
| **Responsibility is visible** | Every card shows deadline and priority; the detail shows responsible worker, helpers and instructions | FR-05 |
| **Done is not checked** | *Ready for review* (worker says done) is a different colour and status from *Closed* (manager checked); sending back needs a reason | KI-5, FR-06, FR-07 |
| **Ask instead of drifting** | *Need more time* / *Need more workers* on every open task; the manager sees requests as decisions | FR-10 |
| **Safety first** | A safety-risk tick box on the report; safety issues are listed first and default to *Urgent* | FR-11 |
| **Free text where it matters** | Description, instructions, updates, rework reason and manager replies are all free text | KI-4, R2 (owner wants people to be able to write things like "the house has to be torn down") |
| **No extra burden** | Runs in the browser, no installation, no account creation in the demo | KI-6 (hypothesis) |

## 3. Visual language

**Idea: construction-site signage.** Dark graphite header bands, a safety-yellow accent and a thin yellow/black diagonal stripe under the header, like the barrier tape and signs workers see every day. The look is calm and high-contrast so that status colours stand out.

### 3.1 Colour tokens

All colours are CSS custom properties in `siteproof/src/styles.css`. Dark mode follows the device setting (`prefers-color-scheme`).

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#ECEEEF` | `#111416` | Page background |
| `--surface` / `--surface-2` | `#FFFFFF` / `#F4F5F6` | `#1A1E21` / `#22272B` | Cards, panels, inputs |
| `--ink` | `#15181B` | `#E8EBED` | Main text |
| `--ink-2` | `#4F575F` | `#AAB3BA` | Secondary text |
| `--ink-3` | `#626A73` | `#828C94` | Hints, timestamps |
| `--line` | `#D5DADE` | `#323A40` | Borders, dividers |
| `--band` / `--band-ink` | `#23282C` / `#F2F3F4` | `#0B0D0F` / `#EEF0F1` | Header band |
| `--accent` / `--accent-ink` | `#F5B800` / `#191919` | `#F7C21E` / `#171717` | Primary buttons, brand mark, stripe |
| `--danger` | `#C42B2B` | `#F28B8B` | Overdue, urgent priority, destructive actions (*Send back for rework*) |
| `--focus` | `#1F5FD6` | `#7FA8F5` | Keyboard focus ring |

Yellow is only ever used as a **background with dark text** (contrast 9.8:1), never as text on white.

### 3.2 Status colours

Each status has a text colour and a tinted background (`--st-<status>` / `--st-<status>-bg`). The badge always shows the **word** as well, so colour is never the only cue.

| Status | Light (text / background) | Contrast | Meaning for the user |
|---|---|---|---|
| **New** | `#1F5FD6` / `#E4ECFC` | 4.8:1 | Reported, nobody assigned yet |
| **Assigned** | `#4F5A66` / `#E6E9EC` | 5.8:1 | Worker, priority and deadline set |
| **In progress** | `#975104` / `#FCEBD3` | 5.1:1 | Work has started |
| **Rework needed** | `#A8380D` / `#FCE3D7` | 5.3:1 | Sent back by the manager, with a reason |
| **Ready for review** | `#6B3FD0` / `#EDE6FC` | 5.3:1 | Worker says done; manager has to check |
| **Closed** | `#13773D` / `#DDF2E4` | 4.8:1 | Manager checked and closed |

All status pairs meet WCAG AA (4.5:1) in light and dark mode (dark mode 6.4–7.5:1). Three light tokens (`--ink-3`, *In progress*, *Rework needed*) were darkened on 7 December 2026 because they were just below 4.5:1.

**Flags and tags** (not statuses, shown next to the status):

| Flag / tag | Look | When |
|---|---|---|
| **Overdue** | Red *Overdue* badge; red deadline text "2 days overdue"; red left edge on task cards | Open task (Assigned, In progress, Rework needed) past its deadline |
| **Safety risk** | Safety-yellow badge with dark text; yellow/black striped left edge on task cards; yellow-framed tick box on the report form | Reporter ticked the safety box |
| **Priority** | Text tag "Low / Normal / High / Urgent priority"; High in amber, Urgent in red | Set by the manager |
| **Deadline** | "Due today", "Due tomorrow", "Due Fri 12 Dec", "1 day overdue" | Every assigned task |
| **Request chips** | Yellow chip: "More time asked" / "Help asked" on task cards, "1 request" in the manager's table | A request is waiting for the manager |

### 3.3 Typography

| Role | Font stack | Use |
|---|---|---|
| Display | Barlow Condensed → Arial Narrow → Roboto Condensed → sans-serif | Headings, brand name, KPI numbers |
| Body | Barlow → Segoe UI → system-ui → sans-serif | All running text, 16 px base, line height 1.45 |
| Mono | IBM Plex Mono → ui-monospace → Menlo → Consolas | Issue IDs (`SP-1034`), dates in tables |

**No web fonts are downloaded**: the app makes no internet requests (privacy, offline demo, no external dependency). If Barlow or IBM Plex Mono are installed on the device they are used; otherwise the condensed and system fonts in each stack take over. We accepted that the look varies slightly between devices.

### 3.4 Shape, spacing and motion

- **Corners:** 10 px for cards and panels (`--r`), 7 px for buttons and inputs (`--r-sm`).
- **Touch targets:** buttons and inputs are at least 46 px high; the main report button is 54 px.
- **Spacing:** 4 px steps (8, 12, 16, 20, 22, 24 px are most used); pages have 16 px side padding and respect phone safe areas.
- **Shadow:** one soft shadow (`--shadow`) for cards; none on flat panels.
- **Motion:** only short fades for sheets and toasts; switched off when the device asks for reduced motion.

## 4. Screens and layout

| Screen | Main contents | Main actions |
|---|---|---|
| **Sign in** | Brand panel "Spot it. Assign it. Close it." with the four workflow steps, role switch (*Worker* / *Manager*), username and password (any password), *Demo accounts · tap to fill in*, demo notice | *Sign in as worker / manager* |
| **Worker home** | Greeting and date; *Today's tasks*; *Coming up*; *Waiting for manager check*; *Issues I reported*; *Recently closed* | *Report an issue*; open a task |
| **Report an issue** | Photo (recommended), *What's the problem?*, type, building / floor / room / exact spot, *What happened?*, *When did you first notice it?* + *Not sure*, *Why do you think it happened?* + *I don't know*, safety-risk box | *Send to site manager* |
| **Report sent** | Big tick, the new ID, who can see it now | *Back to my tasks*, *Report another* |
| **Task detail (worker)** | Photo, title, status and flags; *The report*; *Team*; *Requests to the manager*; *Your completion note*; *Activity*; rework notice with the manager's reason | Action bar: *Start work* / *Start the rework* / *Mark as done*, *Add update*, *Need more time*, *Need more workers* |
| **Site overview (manager)** | KPI tiles (New reports, In progress, Ready to check, Overdue, Open requests); *Needs your decision*; *Crew today* with open/late counts; *All issues* table with filter tabs and search | Click a tile, tab, decision or row |
| **Issue detail (manager)** | Left: photo, *Original report*, worker's completion note, *Activity*. Right: the panel for the current status | *Assign and send to worker*; approve/decline requests; *Approve and close* / *Send back for rework*; *Change worker, deadline or instructions* |
| **Sheets** | Small dialogs: *Mark as done*, *Add an update*, *Ask for more time*, *Ask for more workers*, *Account* (switch user, reset demo data) | Submit, close (✕, Esc or tap outside) |

### Layout rules

- **Worker screens** are one column on every device, so a worker sees the same thing on a phone and on a borrowed tablet. Primary actions sit in a fixed bar at the bottom where the thumb is.
- **Manager screens** use two columns above 1000 px (overview: decisions + crew; detail: record + action panel) and stack below that, with the action panel after the record. KPI tiles go from five in a row to three (≤1000 px) and two (≤520 px).
- **The issue table** becomes a list of compact rows at 760 px and below: photo, title and location, then one meta line with ID, status, worker, deadline and request count; the reporter column is dropped.
- **Sheets** slide up from the bottom on phones and appear as centred dialogs from 700 px.
- **The report form** is ordered as the worker thinks: *what* (photo, title, type) → *where* → *what happened* → *when* → *why* → *is it dangerous*. Only title, location and description are required; validation messages appear above the submit button and inputs are kept.

### Content style

- Plain, short, active language: "Send to site manager", "Mark as done", "Send back for rework".
- Questions as labels in the worker form ("What's the problem?", "Where is it?").
- Errors say what to do: "Tell the worker what still needs fixing."
- Names instead of roles where possible: "Sent back by Katrin", "Jonas needs more time".

## 5. Components and Storybook

The components are plain functions that return HTML (`siteproof/src/ui.js`). The app calls them to draw its screens, and Storybook calls the same functions, so the catalogue is the real thing, not a copy.

| Group in Storybook | Component (`ui.js`) | Stories |
|---|---|---|
| **Introduction** | – | What SiteProof is, how the catalogue is organised |
| **Foundations / Design tokens** | CSS tokens | Colours · Status colours · Typography |
| **Components / Button** | `button()` | Primary · Default · Danger · Ghost · Disabled · Full width |
| **Components / Status badge** | `statusBadge()`, `overdueBadge()`, `hazardBadge()`, `prioTag()`, `dueTag()` | New · Assigned · In progress · Rework needed · Ready for review · Closed · All statuses and flags · Priority and deadline tags |
| **Components / Notices, tiles and inputs** | `callout()`, `emptyState()`, `kpiTile()`, `avatar()`, `photoField()` | Rework · Waiting for review · Closed · Overdue · Empty state · KPI tiles · Avatars · Photo field (empty / photo chosen) |
| **Patterns / Task card** | `taskCard()` | Assigned (new) · In progress, due today · Safety risk, urgent · Overdue, more time asked · Help asked · Rework needed · Ready for review · Seen by a helper · Closed |
| **Patterns / Issue record** | `issueTable()`, `timeline()`, `reportFacts()`, `requestBlock()` | Issue table (manager) · Issue table, no matches · Activity timeline · Activity timeline, sent back · Report facts (cause known / unknown) · Request: more time waiting · more people approved · declined |

Stories use the fictional demo data (`siteproof/src/seed.js`) and include controls where a property is worth playing with (status, button variant, notice type, which issue a task card shows). The Storybook build currently has 49 entries.

**Why components are HTML-string functions and not React components:** the app has no framework (see `architecture.md`), so the components must work without one. Storybook's `html-vite` renderer accepts HTML strings directly. A side effect is that every component escapes user text in one place (`esc()`), which is tested.

## 6. Accessibility and feedback

**Built in:**

- Visible labels on all inputs (or `aria-label` where a row of inputs shares one label, e.g. building/floor/room).
- Visible focus ring (`3px solid var(--focus)`) on every interactive element.
- Status and flags always written as words; icons are decorative.
- Sheets are dialogs (`role="dialog"`, `aria-modal`, labelled by their heading), focus moves into the first field, **Esc** closes them and focus returns to the button that opened them.
- Form errors are announced (`role="alert"`); confirmations appear as toasts in a polite live region.
- KPI tiles and filter tabs are buttons with `aria-pressed`.
- Light and dark mode, reduced motion, text contrast at least 4.5:1 for all text tokens.
- Save feedback is honest: if the browser cannot store data, the toast says "Saved for this visit only".

**Known gaps (not yet done):** focus is not trapped inside an open sheet; the app has not been tested with a screen reader or by users with visual impairments; photos have no text alternative beyond the issue title.

## 7. Design validation

| Check | Status |
|---|---|
| Complete report → assign → done → send back → rework → close journey, worker and manager side by side | Done in the browser on phone (375 px) and desktop widths, 7 Dec 2026 |
| Prototype review with an owner and an architect | Done, 5 Dec 2026 (`evidence.md` R2): overview, role split and comment fields confirmed; cost and internal/external assignees missing |
| Contrast of all text tokens and status pairs | Measured against WCAG AA; three tokens adjusted |
| All component states in Storybook | Done (49 entries) |
| Test with a site supervisor and workers on site | Planned (`evidence.md` F1) |
| Keyboard-only and screen-reader walkthrough | Planned |

Out of scope for the course prototype: offline operation, real notifications, real authentication, multiple projects.
