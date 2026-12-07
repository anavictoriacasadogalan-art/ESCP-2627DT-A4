# SiteProof Product Requirements Document

> **Product stage:** MVP prototype (course project)  
> **Version:** 1.1, 7 December 2026. Aligned with the working prototype in `siteproof/` and the prototype review of 5 December 2026 (`evidence.md`, R2)  
> **Document purpose:** Define what the product does, who it serves, and what the first usable version must deliver.  
> **Structure:** the four UX planes: 1 Strategy · 2 Scope · 3 Structure · 4 Skeleton. The visual surface is described in `design.md`.

## 1. Strategy

### 1.1 Product overview

SiteProof is a mobile-friendly web app that helps construction teams **report, assign, track and close defects on site**.

Workers use a simple reporting screen to document a defect with a photo, a short description, its location, when it was first noticed and, if they have an idea, its likely cause. The report appears immediately on the **site manager's dashboard**, where the manager assigns a responsible worker, a priority, a deadline and instructions, follows the repair, answers requests for more time or more people, and finally checks the work before closing it.

**Core value:** One traceable workflow from spotting a construction defect to confirming that it has been fixed.

### 1.2 Problem and opportunity

Construction defects are often communicated verbally, on paper, or across disconnected messages. These methods make it difficult to keep evidence, understand the issue, establish responsibility and follow up on deadlines.

**The product aims to:**

- Capture clear, consistent defect information at the point of discovery.
- Give site managers one overview of outstanding issues.
- Make responsibility and deadlines explicit.
- Reduce forgotten reports and improve accountability and traceability.

These problems and benefits started as **product hypotheses**. Our real research so far (`evidence.md`, R1 and R2) supports the core idea: an architect described defect records scattered across WhatsApp, photos and Excel, and an owner and an architect who reviewed the prototype on 5 December 2026 valued the overview of *what has to be done, how urgent it is and who does it*. The same review exposed two gaps, described in §2.4 and §4.3. Time savings, cost of defects and willingness to pay have not been measured.

### 1.3 Target users and interfaces

| User | Main need | Interface / permissions |
|---|---|---|
| **Construction worker** (own staff or subcontractor staff) | Report a problem quickly while on site; know what to fix and by when. | Worker interface: report issues, see own tasks and reports, start and finish work, add updates, ask for more time or more people. |
| **Site manager** | See all reported defects and coordinate fixes. | Manager dashboard: review reports, assign worker, priority, deadline and instructions, answer requests, check work, close or send back. |
| **Responsible person (assignee) and helpers** | Understand what to fix, with whom and by when. | Use the worker interface; no separate third interface. Helpers added by the manager see the task and can add updates and requests. |
| **Owner / client** (secondary) | Overview of progress across the site. | Not a separate role in the prototype; uses the manager view (validated in R2). |

**Design principle:** Two role-based experiences, with fewer steps for workers and more oversight tools for managers. Only workers report defects (they are the ones on the spot); only managers assign, review and close.

### 1.4 Core user journey

1. **Discover:** A worker notices a defect at a construction site.
2. **Document:** The worker photographs it and records what it is, where it is, what happened, when it was noticed and the likely cause, or ticks *Not sure* / *I don't know*. A safety risk can be flagged.
3. **Submit:** The report is saved and appears on the site manager's dashboard under *Needs your decision*.
4. **Assign:** The manager chooses a responsible worker, priority, deadline and instructions.
5. **Fix:** The worker starts the work, adds updates and, if needed, asks for more time or more people; the manager approves or declines.
6. **Submit for review:** The worker marks the task as done with a short note and an optional after-photo. The issue becomes *Ready for review*.
7. **Check and close:** The manager checks the work and closes the issue, or sends it back for rework with a reason.

## 2. Scope

### 2.1 Functional requirements

| ID | Requirement | Acceptance criteria (as implemented in the prototype) |
|---|---|---|
| **FR-01** | **Role-based access** | A person signs in as *Worker* or *Manager*. Workers see their tasks and the reporting screen; managers see the site overview. Every action checks the person's role and the issue's status before anything changes (e.g. a worker cannot close an issue, a manager cannot report one). The prototype simulates sign-in (any password). |
| **FR-02** | **Create a defect report** | A worker can send a report with: optional photo (recommended), title (3–80 characters), type, building and floor (required), room and exact spot (optional), description, when first noticed *or* "Not sure", likely cause *or* "I don't know". The cause is labelled as the reporter's opinion, never as a confirmed cause. |
| **FR-03** | **Record site context** | Each report gets a unique ID (`SP-1044` …) and is linked to the project, the reporter, the submission time and its location. |
| **FR-04** | **Manager defect inbox** | New reports appear at once under *Needs your decision* (safety risks first), together with open requests, work waiting to be checked and overdue tasks. The manager can open the full report and photo. |
| **FR-05** | **Assign responsibility and deadline** | The manager chooses a worker (with their current number of open tasks), priority (Low / Normal / High / Urgent), a deadline (today or later) and instructions (required). Worker, deadline and instructions can be changed later while the task is open; each change is logged. |
| **FR-06** | **Track progress with clear statuses** | Each issue has exactly one status: **New → Assigned → In progress → Ready for review → Closed**, plus **Rework needed** when the manager sends work back. Only the allowed transitions are possible (§3.4). *Overdue* is a flag on open tasks whose deadline has passed, not a status. |
| **FR-07** | **Resolution and verification** | Only the responsible worker can start the work and mark it as done; marking as done requires a short note and accepts an after-photo. The manager then either **approves and closes** (optional comment) or **sends it back for rework** (reason required, shown to the worker). |
| **FR-08** | **Overview and follow-up** | The manager sees counts (new, in progress, ready to check, overdue, open requests) and can filter by *All open, New, In progress, To check, Overdue, Requests, Closed, All* and search by ID, title, room, building or worker. A crew list shows each worker's open and overdue tasks. Site filtering is not needed while the prototype has one project. |
| **FR-09** | **Traceable history** | Every step (reported, assigned, changed, started, update, requests and answers, done, sent back, closed) is recorded with person, time and note and shown as *Activity* on the issue. |
| **FR-10** | **Requests for more time or more people** | Anyone on the task can ask for a later deadline (after the current one, with a reason) or for 1–5 more people (with a reason); only one open request of each kind per task. The manager approves (choosing the new date or the people) or declines, with an optional reply. Approval updates the deadline or adds helpers. Open requests are withdrawn when the issue is closed. |
| **FR-11** | **Safety-risk flag** | The reporter can mark *This is a safety risk for people on site*. Such reports are listed first for the manager, are marked on every card, and default to priority *Urgent* and a deadline of today when assigned. |
| **FR-12** | **Progress updates** | The responsible worker and helpers can add short updates from the task screen while the task is open; they appear in the activity history. |

**Priority:** FR-01 to FR-09 define the MVP. FR-10 to FR-12 were added during prototyping because they make the follow-up realistic (a deadline that cannot be met is the most common reason for a task to drift) and they are cheap to build. Notification delivery beyond dashboard visibility remains an enhancement.

### 2.2 Non-functional requirements

| Area | Requirement | In the prototype |
|---|---|---|
| **Usability** | Mobile-first reporting, usable with one hand on an active site. | One-column worker screens (max 560 px), large buttons (at least 46 px high), plain language, *Not sure* / *I don't know* options instead of forced guesses. |
| **Reliability** | Reports must not be silently lost; failures must be clear. | Every save is checked; if the browser cannot store data, a warning says "Saved for this visit only". Corrupted data falls back to the demo data instead of crashing. |
| **Security** | A real product needs authentication, permissions, secure storage and protected photos. | Simulated sign-in only; permission rules are enforced in one place (the store) and covered by tests. All text typed by users is escaped before display. |
| **Accessibility** | Readable text, clear labels, keyboard access, status not shown by colour alone. | Visible labels, visible focus ring, status always written as text, dialogs closable with Esc, light and dark mode, reduced motion respected. |
| **Performance** | Interactions feel instant on typical site phones. | No framework, no server round trips; photos are shrunk to 1280 px before saving. |
| **Privacy** | Collect only necessary information. | No personal data beyond name and job title; all demo people and places are fictional; the app makes no internet requests. |

### 2.3 Success measures

Targets should be set after a baseline or initial pilot.

| Metric | What it measures |
|---|---|
| **Reporting completion rate** | Share of started reports successfully submitted. |
| **Time to submit** | How quickly workers can document a defect (goal: under one minute). |
| **Time to assignment** | Time between report submission and manager assignment. |
| **On-time resolution rate** | Share of defects closed by the assigned deadline. |
| **Overdue open defects** | Number of open issues past their deadline. |
| **Rework rate** | Share of submitted repairs that are sent back. |
| **Traceability/completeness** | Share of defects with photo, location, owner and complete history. |

### 2.4 Scope boundaries

**Included in the MVP:** Two role-based interfaces, photo-based defect reporting, contextual explanations, safety-risk flag, manager dashboard, assignment with priority and deadline, requests for more time or people, review and rework, closure, and full history.

**Not required for the first version:** AI defect detection, automated root-cause diagnosis, advanced analytics, BIM/ERP integrations, cost estimation, or full project scheduling. Offline-first reporting, push/email notifications, multiple projects, photo annotation and real accounts are potential later improvements, subject to user testing.

**Validated gaps for the next iteration** (from the prototype review, `evidence.md` R2):

- **Internal vs external assignees:** mark each responsible person as an internal employee or an external company, because an external company cannot simply be told what to do.
- **Quote step for external companies:** an optional "quote requested → quote accepted" step before an external company is assigned.
- **Estimated hours and cost:** optional fields visible to managers, so a repair's cost is known before it is approved.

These are deliberately left out of the course prototype: they add a commercial workflow on top of the defect workflow, and we want to test them with a site supervisor first (`evidence.md`, F1).

### 2.5 User stories

| No. | User story | Functional requirements | Non-functional requirements | Screens |
|---|---|---|---|---|
| US-01 | As a **worker**, I want to report a problem with a photo in under a minute, so that the site manager knows about it right away. | FR-02, FR-03, FR-11 | Mobile-first, works without a photo, unknown answers allowed | Report an issue → Report sent |
| US-02 | As a **worker**, I want to see today's tasks with deadline and priority, so that I know what to do first. | FR-01, FR-06 | Readable outdoors, status as text not colour only | Worker home |
| US-03 | As a **worker**, I want to ask for more time or more people when a task is bigger than expected, so that I don't miss the deadline silently. | FR-10, FR-12 | One open request per kind, clear answer | Task detail → *Ask for more time* / *Ask for more workers* |
| US-04 | As a **worker**, I want to mark a repair as done with a note and an after-photo, so that the manager can check it without calling me. | FR-07 | Photo shrunk before saving, clear confirmation | Task detail → *Mark as done* |
| US-05 | As a **site manager**, I want to see first what needs my decision (safety risks, new reports, requests, work to check), so that nothing waits on me unnoticed. | FR-04, FR-11 | Overview loads instantly | Site overview → *Needs your decision* |
| US-06 | As a **site manager**, I want to assign a worker with priority, deadline and instructions, so that responsibility is explicit. | FR-05 | Deadline cannot be in the past, every change logged | Issue detail → *Assign the repair* |
| US-07 | As a **site manager**, I want to check the work before an issue is closed and send it back with a reason if needed, so that "done" really means fixed. | FR-06, FR-07 | Reason required for rework, visible to the worker | Issue detail → *Check the work* |
| US-08 | As a **site manager**, I want to filter and search all issues and see who is overloaded, so that I can follow up on late work. | FR-08 | Filters and search respond instantly | Site overview → KPI tiles, *Crew today*, *All issues* |
| US-09 | As an **owner**, I want a complete history of every defect, so that I can see what was done, by whom and when. | FR-09 | History cannot be edited | Issue detail → *Activity* |

## 3. Structure

### 3.1 Key screens

**Shared**

- **Sign in:** choose *Worker* or *Manager*, then a demo person; a notice says that data and people are fictional.
- **Account sheet:** who is signed in, *Switch user*, *Reset demo data*.

**Worker experience** (one phone-width column)

- **Worker home:** greeting and date; *Report an issue*; *Today's tasks*; *Coming up*; *Waiting for manager check*; *Issues I reported*; *Recently closed*.
- **Report an issue:** photo, title, type, location (building, floor, room, exact spot), what happened, when noticed (or *Not sure*), likely cause (or *I don't know*), safety-risk tick box, *Send to site manager*.
- **Report sent:** confirmation with the new issue ID.
- **Task detail:** photo, the report, team, requests to the manager, completion note, activity. A fixed action bar offers *Start work* / *Start the rework* / *Mark as done*, plus *Add update*, *Need more time*, *Need more workers*.
- **Sheets** (small dialogs): *Mark as done*, *Add an update*, *Ask for more time*, *Ask for more workers*.

**Site manager experience** (wide desk layout that stacks on phones)

- **Site overview:** KPI tiles that also act as filters; *Needs your decision*; *Crew today*; *All issues* table with filter tabs and search.
- **Issue detail:** left column with the original report, the worker's completion note and the activity; right column with the panel that fits the status: *Assign the repair* (New), *Follow-up* with requests to answer (open tasks), *Check the work* (Ready for review), and *Change worker, deadline or instructions*.

### 3.2 Information architecture

The product has two role-based paths around a shared issue record:

```text
SiteProof
├── Sign in (role → person)
├── Worker experience
│   ├── Worker home (today, coming up, waiting for check, my reports, closed)
│   ├── Report an issue → Report sent
│   └── Task detail (+ sheets: done, update, more time, more workers)
└── Manager experience
    ├── Site overview (KPIs, needs your decision, crew, all issues)
    └── Issue detail (report, completion, activity | assign, follow-up, requests, check)
```

Both experiences read and write the same project, people and issue data. The assignee and helpers use the worker path.

### 3.3 Data model

| Record | Fields |
|---|---|
| **Project** | name, code, address, buildings, floors |
| **User** | id, role (`worker` / `manager`), name, job title, user name, avatar colour |
| **Issue** | id (`SP-…`), title, category, location (building, floor, room, detail), description, observed time *or* "not sure", likely cause *or* "unknown", safety-risk flag, photo, reporter, created time, status, priority, responsible worker, helpers, instructions, deadline, assigned time, completion (note, photo, time, by), rework reason, closed time |
| **Request** (on an issue) | id, type (`time` / `workers`), by, time, reason, proposed date *or* number of people, status (`pending` / `approved` / `declined` / `withdrawn`), manager's reply, answered by and when |
| **Event** (on an issue) | id, time, by, type (`reported`, `assigned`, `updated`, `started`, `note`, `request`, `request_approved`, `request_declined`, `review`, `returned`, `closed`), text, optional note |

A suspected cause is stored and shown as the reporter's opinion ("likely cause"), never as a **confirmed cause**, so the platform does not present a worker's first assessment as fact.

### 3.4 Status model

```mermaid
stateDiagram-v2
    [*] --> New: worker reports
    New --> Assigned: manager assigns
    Assigned --> InProgress: worker starts
    InProgress --> ReadyForReview: worker marks as done
    ReadyForReview --> Closed: manager approves
    ReadyForReview --> ReworkNeeded: manager sends back (reason)
    ReworkNeeded --> InProgress: worker starts the rework
    Closed --> [*]
```

| Status | Meaning | Who moves it on |
|---|---|---|
| New | Reported, nobody assigned yet | Manager (assign) |
| Assigned | Worker, priority, deadline and instructions set | Responsible worker (start) |
| In progress | Work has started | Responsible worker (mark as done) |
| Rework needed | Manager sent the work back with a reason | Responsible worker (start the rework) |
| Ready for review | Worker says it is done; waiting for the manager's check | Manager (close or send back) |
| Closed | Manager checked and closed it | — |

*Overdue* is calculated: an issue that is Assigned, In progress or Rework needed and whose deadline is before today. *Closed* is an internal check by the site manager, not formal legal acceptance (*Abnahme*) of construction work.

## 4. Skeleton

### 4.1 End-to-end MVP acceptance test

The first version is usable when the following scenario works end-to-end (it does in the prototype; its core is also checked by the automated test *"the full workflow"* in `siteproof/tests/store.test.js`):

1. A worker signs in and submits a defect with photo, location and explanation.
2. The report appears at once on the manager dashboard under *Needs your decision*, without re-entering anything.
3. The manager assigns a worker with priority, deadline and instructions.
4. The responsible worker starts the work, adds an update and marks it as done with a note.
5. The manager sends it back with a reason; the worker sees the reason, does the rework and marks it as done again.
6. The manager closes the issue and the activity history shows every step with person and time.

### 4.2 Navigation and interaction flow

```text
Sign in (Worker | Manager → person)
  Worker
    → Worker home
      → Report an issue → Report sent → back to home
      → Task detail
          → Start work
          → Add update | Need more time | Need more workers   (sheets)
          → Mark as done (note, optional photo)                (sheet)
          → [if sent back] read reason → Start the rework → Mark as done
  Manager
    → Site overview
      → KPI tile / filter / search → Issue detail
      → Needs your decision item  → Issue detail
          → New:              Assign the repair
          → Open:             Approve or decline requests; change worker, deadline or instructions
          → Ready for review: Approve and close | Send back for rework (reason)
  Both
    → Avatar → Account sheet → Switch user | Reset demo data
```

### 4.3 Assumptions, risks and decisions to validate

| Topic | Current working assumption / question |
|---|---|
| **Assignee access** | An assignee may be an existing worker or another authorized team member; no third interface is needed initially. |
| **Who reports** | Only workers report in the prototype; validate whether managers also need to report defects they find during walk-throughs. |
| **Report fields** | Photos and clear descriptions are central; workers can indicate that a cause or time is unknown. Validate whether a photo should become mandatory. |
| **Verification** | Managers confirm completion before closure; validate whether this matches site practice (F1). |
| **Connectivity** | Construction-site connectivity may be unreliable; the prototype stores locally, a real product needs offline sync. |
| **Site organization** | Every report belongs to one project; validate whether detailed location (room) should be mandatory. |
| **Notifications** | Dashboard visibility is enough in the prototype; confirm whether push or e-mail alerts are essential to launch. |
| **Adoption** | Test whether reporting is fast enough for workers and assignment is clear enough for managers. |
| **Internal vs external assignees** | Validated gap (R2): owners deploy their own staff directly, but external companies may need to quote first. Next: test with a site supervisor (F1) how the two processes differ. |
| **Costs** | Validated gap (R2): owners want estimated hours and price before approving work. Next: test at which step the estimate is needed and who may see it (F1). |

## Product definition in one sentence

**SiteProof is a role-based construction defect management tool that lets workers document problems immediately and gives site managers a clear, accountable workflow to assign repairs, set deadlines, check the work and track every defect until it is closed.**
