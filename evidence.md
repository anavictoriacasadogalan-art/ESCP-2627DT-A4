# Evidence – SiteProof

> **What this document contains:** the user research behind SiteProof, the key insights we drew from it, and how those insights shaped the product.
> **Research status:** R1 and R2 are real stakeholder conversations. F1 is a planned follow-up interview and contains questions only, no answers. S1–S6 are simulated interviews (S1–S4 simulated with an AI assistant to prepare our interview guide, S5–S6 for concept exploration). The lecturer allows simulated interviews where real ones could not be held; we use them only as hypotheses, never as findings.

## 1. Research overview

**Research team (ESCP Bachelor in Management, Digital Product Design 2026–27, group A4):** Ana Victoria Casado Galán, Melanie El Hadari, Johannes Freiherr von und zu Bodman, Gina Girod, Isabella Marra, Ombeline Solé.

| ID | Source | Date | Stakeholder(s) | Interviewer(s) | Type | Evidence strength |
|---|---|---|---|---|---|---|
| **R1** | Video call (Zoom) | Not recorded; held before 28 Oct 2026 | An architect (name not recorded) | All six group members | Exploratory problem interview | Real; notes from the group's recollection, no verbatim quotes |
| **R2** | Prototype review | 5 Dec 2026 | Johannes von Bodman (owner) and Tobias Jaklin (architect, operations manager) | Johannes Freiherr von und zu Bodman | Solution feedback on the SiteProof demo | Real; statements translated from a written German message |
| **F1** | Planned interview | Not yet held | Martin Blessing (site supervisor) | Johannes Freiherr von und zu Bodman | Follow-up to test R2 findings on site | Planned; no answers recorded |
| **S1–S4** | Simulated interviews (AI assistant) | Added 28 Oct 2026 | Site manager, foreman, project manager, managing director | None (simulated) | Problem interviews to prepare the interview guide | Simulated; hypotheses only |
| **S5–S6** | Simulated interviews | Added 10 Nov 2026 | Client representative, site supervisor | None (simulated) | Concept exploration | Simulated; hypotheses only |

**Why we separate real research from hypotheses:** the workshop asks for user research, and a reviewer must be able to see which statements came from real people. Simulated interviews are still useful for forming questions, so we keep them, but we never use them as proof that a problem exists.

## 2. Key insights

Each insight uses the workshop format: *persona* wants *action* because *need* but *friction*.

| # | Key insight | Based on | Strength |
|---|---|---|---|
| **KI-1** | An **owner or site manager** wants **one overview of what has to be done, how urgent it is and who is doing it** because **defects otherwise get lost across phone photos, chat messages and spreadsheets**, but **keeping such lists precise and up to date by hand is hard**. | R1, R2 | Supported by real research |
| **KI-2** | An **owner** wants **to hand a defect to whoever should fix it** because **work needs a clear responsible party**, but **an external trade company cannot be directed like an employee: it may first have to submit a quote before it starts**. | R2 | Supported by real research |
| **KI-3** | An **owner or operations manager** wants **to know what a repair will cost (hours and price) before approving it** because **cost decides whether and how a defect is fixed**, but **SiteProof does not yet record estimates or quotes**. | R2 | Supported by real research |
| **KI-4** | An **owner** wants **tradespeople to be able to write freely about what they find** because **a repair can turn out much bigger than reported (in the reviewers' example, the house would have to be demolished)**, but **fixed form fields alone cannot capture that kind of escalation**. | R2 | Supported by real research |
| **KI-5** | A **site manager** wants **to mark an item as verified only after checking it** because **"done" messages from trades are not always true**, but **checking every item in person before handover takes too much time**. | S1, S3, S5, S6 | Hypothesis |
| **KI-6** | A **subcontractor foreman** wants **to receive precise, photo-based tasks and prove when work was finished** because **vague reports waste trips and unfair blame costs money**, but **they will not install yet another app or create another account**. | S2, S6 | Hypothesis |

### Learning cards

The two real conversations as learning cards (format from the course: *we believed → we observed → we learned → therefore we will*). Observations are kept apart from our interpretation, so a reader can check what the stakeholders actually said.

| | **L1 – Defect records are scattered** (R1) | **L2 – Internal and external work differ; cost is missing** (R2) |
|---|---|---|
| **Person responsible · date** | Whole team · before 28 October 2026 | Johannes Freiherr von und zu Bodman · 5 December 2026 |
| **We believed that** | Defects on site are communicated informally and get lost. | A manager can hand any defect directly to a worker, and the workflow is complete without cost information (the prototype was built this way). |
| **We observed** | The architect communicates site issues mainly through WhatsApp and photos, sometimes in an Excel list, and finds it hard to keep these records precise and up to date. | Without any instructions, the owner and the architect understood the role split and the workflow and liked the overview and the comment fields. They asked whether workers are internal or external, said an external company may first have to make an offer, and missed hours and cost. |
| **From that we learned** | The information exists, but it is spread over several channels and goes out of date. What is missing is one reliable record per defect. | The core workflow is understandable on its own. Direct assignment fits a company's own staff, not external trades. Cost is part of deciding whether and how to repair. |
| **Therefore we will** | Keep photo, location, responsible person, deadline and history in one record with a manager overview (`product.md` FR-02 to FR-09). | Keep the overview, the role split and the free-text fields. Plan internal/external assignees, a quote step and estimated hours and cost as Release 2 (`product.md` §2.7), and test them with a site supervisor first (F1). |
| **Data reliability** | Low to medium: one conversation, not recorded, notes written from memory afterwards. | Medium: real stakeholders in relevant roles, but one written message, recruited from the interviewer's personal network, and we did not watch them use the demo. |
| **Action required** | Yes: confirm with site staff (F1). | Yes: F1 before building Release 2. |

## 3. Primary research

### R1 – Architect (exploratory video call)

| | |
|---|---|
| **Date** | Not recorded; the call took place before 28 October 2026 |
| **Interviewers** | Ana Victoria Casado Galán, Melanie El Hadari, Johannes Freiherr von und zu Bodman, Gina Girod, Isabella Marra, Ombeline Solé (all attended) |
| **Stakeholder** | An architect; name and company not recorded |
| **Method** | Unstructured conversation via Zoom; not recorded |
| **Provenance** | Real conversation. The notes below are the group's shared recollection, written down afterwards. They are paraphrases, not verbatim quotes. |

**Findings**

- The architect mainly communicates site issues through **WhatsApp and photos**, and sometimes keeps an **Excel** list.
- Keeping these records **precise and up to date** is difficult; information is spread across several channels.

**Key insight:** Defect information already exists (photos, messages), but it is scattered and goes out of date, so nobody has one reliable record (KI-1).

**Product implication:** SiteProof keeps the photo, description, responsibility, deadline and history of a defect in one record instead of a chat thread.

### R2 – Prototype review with Gut Bodman (5 December 2026)

| | |
|---|---|
| **Date** | 5 December 2026 |
| **Interviewer** | Johannes Freiherr von und zu Bodman |
| **Participants** | **Johannes von Bodman**: CEO and owner of Gut Bodman GmbH & Co. KG and Conzil Estate GmbH. **Tobias Jaklin**: architect and operations manager, Gut Bodman Häuser. |
| **Company / context** | Owner side: Gut Bodman GmbH & Co. KG and Conzil Estate GmbH, owned and run by Johannes von Bodman. Tobias Jaklin runs operations for Gut Bodman Häuser. |
| **Recruitment** | Personal network of the interviewer |
| **Method** | Unmoderated prototype review. The interviewer sent the link to the SiteProof demo without further instructions. Johannes von Bodman and Tobias Jaklin went through the demo together and replied with one written message, written by Johannes von Bodman while Tobias Jaklin was present; at the end, Tobias Jaklin confirmed its content. |
| **Language** | German. The quotes below are the team's English translations. The original message is kept by the interviewer. |
| **Provenance** | Real stakeholder feedback |

**1. Did the concept come across?**

Yes. Both reviewers said they understood how SiteProof works and liked it. They noticed that the manager and the worker see different screens, and that the manager assigns workers and checks their work.

> "I think we have understood it, and we like it. There is the manager position (the screen is a bit different from the worker position), and the manager deploys the workers and checks the work. We understood all of that." (Johannes von Bodman)

**2. What did they think of the comment fields?**

They found them useful. Tobias Jaklin pointed out that a tradesperson can use them to report a finding that goes far beyond the original defect.

> "We also like the comment fields: if the tradesperson finds, as Tobias put it, that the house has to be torn down, he can write it in there." (Johannes von Bodman, reporting Tobias Jaklin)

**3. Who are the workers: internal or external?**

This was their main question. In their experience, an external company cannot be given orders the way an employee can.

> "One question we have: are the workers internal or external? You obviously can't deploy an external painting company the way you deploy your own employees, whom you tell directly what to do and with what priority. An external company might first have to make an offer." (Johannes von Bodman)

**4. What is missing?**

Cost. Quotes, estimated hours and the price of a repair are not covered.

> "The whole quotation process (cost estimate, how many hours, what it costs) would probably also still be missing." (Johannes von Bodman)

**5. Overall impression**

Positive. The demo gives an overview of what needs to be done, its priority and who is responsible, and it lets people report defects.

> "But otherwise the first impression is good: you get a nice overview of what needs to be done, what priority something has and who is doing it, and you can report defects." (Johannes von Bodman)

> "To sum up once more: the topic of costs isn't covered yet, and internal versus external partners, such as trade companies, are perhaps not differentiated well enough yet." (Johannes von Bodman)

> "Is all of that right, Tobias?" "Yes, yes. Otherwise it looks very systematic and differentiated, and it makes a good impression." (Johannes von Bodman and Tobias Jaklin)

**Key insights:** KI-1 (overview of tasks, priority and responsibility confirmed as valuable), KI-2 (internal staff and external companies need different handling), KI-3 (cost estimates and quotes are missing), KI-4 (free-text comments capture escalations).

**Product implications**

| Finding | What we do now | What we would do next |
|---|---|---|
| Overview, roles and comment fields work | Keep the manager dashboard, the role split and the free-text notes unchanged | – |
| Internal vs external assignees are not distinguished | Recorded as a validated gap in `product.md` (§2.4, §2.7 Release 2, §4.4) | Mark each assignee as *internal employee* or *external company* and show the difference on the defect record |
| External work may need a quote first | Recorded as out of scope for this prototype in `product.md` (§2.4) | Optional "quote requested → quote accepted" step before an external company is assigned |
| No cost information | Recorded as out of scope for this prototype in `product.md` (§2.4) | Optional estimated hours and cost fields, visible to managers only |

### F1 – Martin Blessing, site supervisor (planned follow-up)

| | |
|---|---|
| **Status** | Not yet conducted. **No statements from Martin Blessing are recorded in this document.** |
| **Stakeholder** | Martin Blessing, site supervisor (Baustellenaufsicht), Gut Bodman Häuser |
| **Interviewer** | Johannes Freiherr von und zu Bodman |
| **Purpose** | Test the R2 findings from the perspective of the person who checks work on site every day |

**Hypotheses to test (derived from R2):**

1. Defects fixed by internal staff and defects handed to external companies follow different processes.
2. For external companies, a quote has to be accepted before work is assigned.
3. Estimated hours and cost are needed when a defect is assigned, not only after the repair.
4. Free-text comments are enough to report when a repair turns out to be bigger than expected.

**Interview guide**

1. Walk me through the last defect you found on site. How did you report it, and to whom?
2. Which repairs go to your own staff, and which go to external companies? How does the process differ?
3. When does an external company have to send a quote before starting? Who approves it?
4. Would you enter estimated hours or cost when reporting or assigning a defect? Who should see it?
5. After trying the demo: which steps would you actually use on site, and which would you skip?
6. How do you check today that a repair has really been done?
7. What would stop your team from using SiteProof?

When the interview has taken place, its date, answers and key insight replace this guide.

## 4. Simulated interviews (hypotheses)

The following interviews were simulated before the prototype was built. **S1–S4** were simulated with an AI assistant on 28 October 2026 to prepare our interview guide and sharpen the hypotheses in `product.md`, as stated in the first version of this file. **S5–S6** were simulated in November to explore the concept from the client's and the site supervisor's side. The lecturer allows simulated interviews where real ones could not be held. None of them is used as proof in this document; they informed the questions we asked in R2 and plan to ask in F1.

### S1 – Site manager *(simulated interview)*

Persona: Site manager, ~45, at a general contractor with ~40 employees. Runs two residential refurbishment projects at once, coordinating 8–12 subcontractors per project.

**Interview date:** Simulated; added to this file on 28 October 2026.  
**Interviewer:** None; simulated with an AI assistant.  
**Company / project context:** General contractor managing two residential refurbishment projects.  
**Provenance:** Simulated interview to prepare the interview guide; a hypothesis, not a finding.  
**Verified quote:** None; the answers below are simulated, not real stakeholder statements.

**1. How do you currently keep track of defects?**

Mostly photos on his phone, WhatsApp groups with each trade, and an Excel list he updates in the evening. Before handover, he walks the site with a printed list.

**2. What happens after you report a defect to a subcontractor?**

He sends a photo and a short message. Often the reply is just “done” or a thumbs-up. He rarely gets a photo of the repair.

**3. How do you know a defect has really been fixed?**

He has to go and look himself. With 100+ open items near handover, he can’t check everything, so some get closed on trust.

**4. Can you describe a recent case where this went wrong?**

A balcony door seal was reported “fixed” twice but still leaked at the pre-handover inspection. The trade had already left the site, and getting them back took two weeks and delayed one apartment handover.

**5. How much time do you spend chasing updates?**

He estimates several hours a week on calls and messages just asking “is it done?”, more in the last month before handover.

**6. Have you used tools like PlanRadar or Procore?**

His company tested PlanRadar on one large project. It worked, but setup took time and many subcontractors never logged in, so he went back to WhatsApp for small projects.

**7. What would a tool need to do for you to use it?**

Be as fast as sending a WhatsApp photo. Work on site with bad reception. Let him mark items as “verified” only after he checks, separately from “done by the trade.”

**8. What would stop you from using it?**

If subcontractors need to install an app and create accounts. “If they don’t use it, it’s useless to me.”

**Key insight:** The site manager needs a fast shared record that distinguishes a contractor’s claim that work is done from the manager’s own verification.

**Product implication:** SiteProof should make reporting as quick as sending a photo, keep the workflow easy for subcontractors to access, and separate completion submission from manager verification.

### S2 – Subcontractor foreman *(simulated interview)*

Persona: Foreman of a 6-person drywall and painting company, ~38, works for 4–5 general contractors at the same time.

**Interview date:** Simulated; added to this file on 28 October 2026.  
**Interviewer:** None; simulated with an AI assistant.  
**Company / project context:** Small drywall and painting company working across several general-contractor projects.  
**Provenance:** Simulated interview to prepare the interview guide; a hypothesis, not a finding.  
**Verified quote:** None; the answers below are simulated, not real stakeholder statements.

**1. How do you receive defect reports today?**

Through WhatsApp, phone calls, emails and sometimes paper lists, and every general contractor does it differently.

**2. What makes a defect report easy or hard to act on?**

Easy: a photo, the exact apartment and room, and what is wrong. Hard: “wall in B2 not okay” with no photo. His team often drives to site and can’t find the problem.

**3. How do you show that you have fixed something?**

Usually a message saying it’s done. Sometimes a photo if the site manager asks.

**4. Have you ever been blamed for something unfairly?**

Yes. Other trades damaged his finished walls, and he was asked to fix it for free. He wishes he had proof of when his work was finished.

**5. Would you use a shared tool from the general contractor?**

Only if it’s free for him, needs no account or app download (e.g. a link), and takes under a minute per defect. He already has three apps from different contractors and uses none of them.

**6. What would make it worth it for you?**

Proof of completion with a date and photo, which protects him in disputes and helps him get paid faster.

**Key insight:** The foreman needs precise defect context and dated completion evidence so the team can act efficiently and protect itself from unfair responsibility.

**Product implication:** SiteProof should show the exact location, original report, assignee, deadline, completion note, and completion photo in one traceable record.

### S3 – Project manager / quality inspector *(simulated interview)*

Persona: Project manager at a mid-sized contractor, ~50, oversees 5–6 projects and their site managers.

**Interview date:** Simulated; added to this file on 28 October 2026.  
**Interviewer:** None; simulated with an AI assistant.  
**Company / project context:** Mid-sized contractor overseeing several construction projects and site managers.  
**Provenance:** Simulated interview to prepare the interview guide; a hypothesis, not a finding.  
**Verified quote:** None; the answers below are simulated, not real stakeholder statements.

**1. How do you get an overview of defects across projects?**

I ask site managers for status by phone or in weekly meetings. Excel lists exist, but each site manager keeps them differently.

**2. When do defect problems become visible to you?**

Usually too late, 2–3 weeks before handover, when a site manager says they can’t make the date.

**3. What does a late or failed handover cost?**

Client frustration, extra site visits, sometimes holding back part of the final payment, and occasional disputes. He couldn’t give exact numbers.

**4. What information would help you most?**

How many defects are open, how many are overdue, and how many were reopened after inspection, per project, without calling anyone.

**5. What’s your view on “verified” closure?**

Important, but it must be clear this is internal. Formal acceptance (Abnahme) with the client is a separate legal process.

**Key insight:** A project manager needs an overview of open, overdue, and repeatedly reopened defects without relying on repeated phone calls.

**Product implication:** SiteProof should provide dashboard counts, status and deadline visibility, history, and clear wording that internal closure is not formal legal acceptance.

### S4 – Managing director, small general contractor *(simulated interview)*

Persona: Owner and managing director of a residential general contractor with around 25 employees.

**Interview date:** Simulated; added to this file on 28 October 2026.  
**Interviewer:** None; simulated with an AI assistant.  
**Company / project context:** Small residential general contractor considering whether a focused defect tool would be worth piloting.  
**Provenance:** Simulated interview to prepare the interview guide; a hypothesis, not a finding.  
**Verified quote:** None; the answers below are simulated, not real stakeholder statements.

**1. What are your biggest operational headaches?**

Finding enough staff is a constant problem. Material prices are also difficult, and towards the end of a project we often have delays. Defects are usually part of that because they need to be fixed before we can properly finish and hand over the project.

**2. How much do defects and rework cost you?**

I don’t really track the exact cost. The bigger problem for me is when defects delay the handover. If we hand over late, we also get the final payment later, and that affects our cash flow.

**3. Have you bought construction software before?**

Yes, we already pay for accounting and scheduling software. We’ve also looked at tools like PlanRadar and Procore, but they felt too big and too expensive for the kind of projects we do.

**4. What would convince you to pay for a defect tool?**

First, my site managers would need to actually want it. It also has to be simple enough that our subcontractors will use it. I’d probably try it on one project first and see if it makes a noticeable difference. I wouldn’t want to sign a long contract before knowing that.

**5. How would you prefer to pay?**

Probably per active project, or maybe a small monthly fee for the whole company. I’m not going to spend a lot of time comparing different tools, though. It needs to be obviously useful and reasonably priced.

**6. Who decides whether to buy it?**

Ultimately, I make the decision. But if my site managers don’t see the value in it or don’t want to use it, I’m not going to buy it.

**Key insight:** The buyer’s decision depends on site-manager adoption and whether subcontractors will use the tool, not only on the existence of a defect-tracking feature.

**Product implication:** SiteProof should prioritize a low-friction pilot, simple worker access, and measurable improvements in coordination before proposing a broader commercial product.

### S5 – Client representative / housing association project lead *(simulated interview)*

Persona: Client-side project lead, ~42, responsible for several apartment refurbishment projects.

**Interview date:** Simulated; no real interview date.  
**Interviewer:** Simulated account; no real interviewer.  
**Company / project context:** Housing-association-side project lead coordinating apartment refurbishment handovers.  
**Provenance:** Simulated interview for concept exploration.  
**Verified quote:** None; responses are invented hypotheses, not a real stakeholder quotation.

**1. How do you receive information about defects and completion?**

Usually through progress meetings, email updates, and reports from the general contractor. The level of detail varies a lot between projects.

**2. What concerns you most about defect management?**

I want confidence that reported issues are actually resolved before the handover. Sometimes a report says an item is complete, but we discover during our inspection that the problem remains.

**3. Have delays caused problems for you?**

Yes. On one project, several unresolved defects delayed tenant move-in by almost three weeks. This created complaints from tenants and additional coordination work for our team.

**4. What evidence would you expect when a defect is closed?**

A clear before-and-after photo, the apartment or room location, the date of completion, and confirmation from the person responsible. For important items, I would also want an inspection record.

**5. Would you rely on a “verified” status in a digital tool?**

Yes, if it clearly showed who verified the item and when. However, I would not want the tool to be confused with formal client acceptance or contractual handover documentation.

**6. What would make a tool useful to you?**

A dashboard showing open, overdue, and repeatedly reopened defects across projects. I would also value a simple export that could be attached to handover documentation.

**7. What would make you reject it?**

If information is incomplete, if subcontractors do not use it, or if it creates another reporting process without improving accountability.

**Key insight:** A client-side stakeholder needs confidence that an item marked complete has evidence, a responsible person, and a clear connection to the original location.

**Product implication:** SiteProof should preserve before-and-after evidence, completion dates, authorship, and a clear distinction between internal verification and formal handover acceptance.

### S6 – Site supervisor / finishing works coordinator *(simulated interview)*

Persona: Site supervisor, ~34, works for a regional contractor and coordinates finishing trades on smaller apartment projects.

**Interview date:** Simulated; no real interview date.  
**Interviewer:** Simulated account; no real interviewer.  
**Company / project context:** Regional contractor coordinating finishing trades on smaller apartment projects.  
**Provenance:** Simulated interview for concept exploration.  
**Verified quote:** None; responses are invented hypotheses, not a real stakeholder quotation.

**1. How do you currently assign and follow up on defects?**

I take photos during inspections and send them to the relevant foreman, usually through WhatsApp. I keep a running list in my phone and try to check items again during the next site visit.

**2. What causes the most wasted time?**

Unclear locations and incomplete descriptions. If a photo does not show the apartment number or room, I often have to call several people to find out where the issue is.

**3. How often do subcontractors confirm that work is complete?**

Most confirm by message. Some send a photo, but usually only when I specifically ask for one.

**4. What happens when an item is marked complete but is still wrong?**

I reopen it and contact the trade again. This is frustrating because there is rarely a clear record of what was originally requested or who confirmed the repair.

**5. Would subcontractors use a link-based tool?**

Probably. They would be more likely to use a link than download an app, especially if they can open the task directly and upload one photo without creating an account.

**6. What would you want the tool to do?**

Create a defect in less than a minute, automatically record the location and date, notify the responsible trade, and let me mark the repair as verified separately from the trade’s completion confirmation.

**7. What would make you continue using it after a pilot?**

It would need to reduce phone calls and make handover preparation easier. If it became another list that I had to maintain manually, I would stop using it.

**Key insight:** The site supervisor loses time when defect locations are unclear and when completion messages are not connected to the original request.

**Product implication:** SiteProof should make location prominent, connect every update to the original defect, and keep the manager as the only person who changes deadlines or verifies closure.

## 5. How the evidence shaped SiteProof

| Insight | Product decision | Where |
|---|---|---|
| KI-1: one overview of tasks, priority and responsibility | Manager dashboard with status counts, overdue flags, filters, and one record per defect with full history | `product.md` FR-04, FR-08, FR-09 |
| KI-2: internal staff and external companies differ | Not built yet; recorded as the first validated gap for the next iteration | `product.md` §2.4, §2.7, §4.4 |
| KI-3: cost and quotes are missing | Kept out of the prototype scope on purpose; recorded as a validated next step | `product.md` §2.4, §2.7, §4.4 |
| KI-4: free-text comments capture escalations | Free-text description, explanation and progress notes on every defect | `product.md` FR-02, FR-07 |
| KI-5 (hypothesis): verification separate from "done" | "Ready for review" (repair submitted) is separate from "Closed" (manager verified) | `product.md` FR-06, FR-07 |
| KI-6 (hypothesis): precise tasks, no extra app | Browser-based demo, location and photo on every defect, completion note with date | `product.md` FR-02, FR-03, FR-07 |

## 6. Limitations

- **Small sample:** two real conversations (R1, R2), both from the owner/architect side. Site workers and subcontractors have not yet been interviewed directly; F1 is the next step.
- **Recruitment bias:** R2 came from the interviewer's personal network, so the reviewers may have been kinder than strangers would be.
- **Unmoderated, written feedback:** R2 was not a live interview, so we could not ask follow-up questions. The open questions are carried into F1.
- **Translation:** R2 was written in German; the quotes are the team's translations.
- **No measurements:** none of the sources measures time lost, cost of defects or willingness to pay. Statements about these in S1–S6 are hypotheses.
