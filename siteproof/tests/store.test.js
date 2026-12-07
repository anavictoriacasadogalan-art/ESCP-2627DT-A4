/*
 * Workflow, permission, validation and storage tests for src/store.js.
 * Run with: npm test   (uses Node's built-in test runner, no installation needed)
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { H, NOW, memoryStorage, brokenStorage, makeStore, report } = require('./helpers.js');

const MANAGER = 'm1';   // Katrin Vogel, site manager
const WORKER = 'w1';    // Lukas Becker
const OTHER = 'w2';     // Ayşe Demir
const TOMORROW = H.addDays(H.localDate(NOW), 1);
const issueOf = (store, id) => store.get().issues.find((i) => i.id === id);

function reportAndAssign(store) {
  const { issue } = store.createIssue('w5', report());
  store.assignIssue(MANAGER, issue.id, { assigneeId: WORKER, priority: 'high', dueDate: TOMORROW, instructions: 'Replace the tile.' });
  return issue.id;
}

test('a new report starts as "New" and appears first in the list', () => {
  const { store } = makeStore();
  const { issue, persisted } = store.createIssue('w5', report());
  assert.equal(persisted, true);
  assert.equal(issue.status, 'reported');
  assert.equal(H.STATUS[issue.status].label, 'New');
  assert.equal(store.get().issues[0].id, issue.id);
  assert.equal(issue.reporterId, 'w5');
  assert.deepEqual(issue.events.map((e) => e.type), ['reported']);
});

test('the full workflow: report, assign, start, done, send back, rework, done, close', () => {
  const { store } = makeStore();
  const id = reportAndAssign(store);
  assert.equal(issueOf(store, id).status, 'assigned');

  store.startWork(WORKER, id);
  assert.equal(issueOf(store, id).status, 'in_progress');

  store.submitForReview(WORKER, id, { note: 'Tile replaced.' });
  assert.equal(issueOf(store, id).status, 'review');
  assert.equal(H.STATUS.review.label, 'Ready for review');

  store.returnIssue(MANAGER, id, 'Grout colour does not match.');
  assert.equal(issueOf(store, id).status, 'rework');
  assert.equal(issueOf(store, id).reworkReason, 'Grout colour does not match.');

  store.startWork(WORKER, id);
  store.submitForReview(WORKER, id, { note: 'Regrouted.' });
  store.closeIssue(MANAGER, id, 'Checked on site.');
  const done = issueOf(store, id);
  assert.equal(done.status, 'closed');
  assert.ok(done.closedAt);
  assert.deepEqual(done.events.map((e) => e.type),
    ['reported', 'assigned', 'started', 'review', 'returned', 'started', 'review', 'closed']);
});

test('roles: only workers report, only managers assign, review and close', () => {
  const { store } = makeStore();
  assert.throws(() => store.createIssue(MANAGER, report()), /Only site staff/);
  const { issue } = store.createIssue('w5', report());
  assert.throws(() => store.assignIssue(WORKER, issue.id, { assigneeId: WORKER, dueDate: TOMORROW, instructions: 'Do it.' }), /Only a site manager/);
  store.assignIssue(MANAGER, issue.id, { assigneeId: WORKER, dueDate: TOMORROW, instructions: 'Do it.' });
  store.startWork(WORKER, issue.id);
  store.submitForReview(WORKER, issue.id, { note: 'Done.' });
  assert.throws(() => store.closeIssue(WORKER, issue.id), /Only a site manager/);
  assert.throws(() => store.returnIssue(WORKER, issue.id, 'Not good'), /Only a site manager/);
});

test('only the responsible worker can start work or mark it as done', () => {
  const { store } = makeStore();
  const id = reportAndAssign(store);
  assert.throws(() => store.startWork(OTHER, id), /Only the person responsible/);
  store.startWork(WORKER, id);
  assert.throws(() => store.submitForReview(OTHER, id, { note: 'Done.' }), /Only the person responsible/);
});

test('status rules: no skipping steps', () => {
  const { store } = makeStore();
  const id = reportAndAssign(store);
  assert.throws(() => store.submitForReview(WORKER, id, { note: 'Done.' }), /Start the work/);
  assert.throws(() => store.closeIssue(MANAGER, id), /ready for review/);
  assert.throws(() => store.assignIssue(MANAGER, id, { assigneeId: OTHER, dueDate: TOMORROW, instructions: 'Again.' }), /already been assigned/);
  store.startWork(WORKER, id);
  assert.throws(() => store.startWork(WORKER, id), /already been started/);
});

test('report validation: title, place and description are required; unknowns are allowed', () => {
  const { store } = makeStore();
  assert.throws(() => store.createIssue('w5', report({ title: 'ab' })), /short title/);
  assert.throws(() => store.createIssue('w5', report({ title: 'x'.repeat(81) })), /under 80/);
  assert.throws(() => store.createIssue('w5', report({ floor: '' })), /building and floor/);
  assert.throws(() => store.createIssue('w5', report({ description: 'bad' })), /Describe what you saw/);
  assert.throws(() => store.createIssue('w5', report({ observedAt: '' })), /Not sure/);
  const future = new Date(NOW.getTime() + 3600000).toISOString();
  assert.throws(() => store.createIssue('w5', report({ observedAt: future })), /future/);

  const { issue } = store.createIssue('w5', report({ observedAt: '', observedUnknown: true, cause: '', causeUnknown: true }));
  assert.equal(issue.observedAt, null);
  assert.equal(issue.causeUnknown, true);
});

test('text is stored as typed (trimmed), not interpreted', () => {
  const { store } = makeStore();
  const { issue } = store.createIssue('w5', report({ title: '  <b>Tile</b>  ' }));
  assert.equal(issue.title, '<b>Tile</b>');
});

test('assignment validation: worker, future deadline and instructions are required', () => {
  const { store } = makeStore();
  const { issue } = store.createIssue('w5', report());
  const yesterday = H.addDays(H.localDate(NOW), -1);
  assert.throws(() => store.assignIssue(MANAGER, issue.id, { assigneeId: MANAGER, dueDate: TOMORROW, instructions: 'Do it.' }), /Choose who will fix/);
  assert.throws(() => store.assignIssue(MANAGER, issue.id, { assigneeId: WORKER, dueDate: '', instructions: 'Do it.' }), /Choose a deadline/);
  assert.throws(() => store.assignIssue(MANAGER, issue.id, { assigneeId: WORKER, dueDate: yesterday, instructions: 'Do it.' }), /past/);
  assert.throws(() => store.assignIssue(MANAGER, issue.id, { assigneeId: WORKER, dueDate: TOMORROW, instructions: '' }), /instructions/);
});

test('sending work back needs a reason', () => {
  const { store } = makeStore();
  const id = reportAndAssign(store);
  store.startWork(WORKER, id);
  store.submitForReview(WORKER, id, { note: 'Done.' });
  assert.throws(() => store.returnIssue(MANAGER, id, ''), /what still needs fixing/);
});

test('overdue is a flag on open work, not a status', () => {
  const { store, setNow } = makeStore();
  const id = reportAndAssign(store);
  const issue = issueOf(store, id);
  assert.equal(H.isOverdue(issue, H.localDate(NOW)), false);
  const twoDaysLater = H.addDays(H.localDate(NOW), 2);
  assert.equal(H.isOverdue(issue, twoDaysLater), true);
  assert.equal(issue.status, 'assigned');
  setNow(new Date(2026, 11, 7, 11));
  store.startWork(WORKER, id);
  store.submitForReview(WORKER, id, { note: 'Done.' });
  assert.equal(H.isOverdue(issueOf(store, id), twoDaysLater), false, 'work waiting for review is not counted as overdue');
});

test('asking for more time: one open request at a time, approval moves the deadline', () => {
  const { store } = makeStore();
  const id = reportAndAssign(store);
  const later = H.addDays(TOMORROW, 3);
  assert.throws(() => store.requestTime(WORKER, id, { proposedDate: TOMORROW, reason: 'Parts late.' }), /after the current deadline/);
  store.requestTime(WORKER, id, { proposedDate: later, reason: 'Parts arrive on Friday.' });
  assert.throws(() => store.requestTime(WORKER, id, { proposedDate: later, reason: 'Again.' }), /already asked/);
  const req = issueOf(store, id).requests[0];
  store.resolveRequest(MANAGER, id, req.id, { decision: 'approve', newDate: later, response: 'OK.' });
  assert.equal(issueOf(store, id).dueDate, later);
  assert.equal(issueOf(store, id).requests[0].status, 'approved');
  assert.throws(() => store.resolveRequest(MANAGER, id, req.id, { decision: 'decline' }), /already been answered/);
});

test('asking for more workers: approval adds helpers, who can then post updates', () => {
  const { store } = makeStore();
  const id = reportAndAssign(store);
  assert.throws(() => store.addNote(OTHER, id, 'Hello'), /Only people on this task/);
  store.requestWorkers(WORKER, id, { count: 1, trade: 'Electrician', reason: 'Need a second pair of hands.' });
  const req = issueOf(store, id).requests[0];
  assert.throws(() => store.resolveRequest(MANAGER, id, req.id, { decision: 'approve', helperIds: [] }), /at least one person/);
  store.resolveRequest(MANAGER, id, req.id, { decision: 'approve', helperIds: [OTHER] });
  assert.deepEqual(issueOf(store, id).helperIds, [OTHER]);
  store.addNote(OTHER, id, 'Joined the task.');
  assert.equal(issueOf(store, id).events.at(-1).note, 'Joined the task.');
});

test('closing an issue withdraws requests that are still open', () => {
  const { store } = makeStore();
  const id = reportAndAssign(store);
  store.startWork(WORKER, id);
  store.requestWorkers(WORKER, id, { count: 1, reason: 'Heavy part.' });
  store.submitForReview(WORKER, id, { note: 'Managed alone.' });
  store.closeIssue(MANAGER, id);
  assert.equal(issueOf(store, id).requests[0].status, 'withdrawn');
});

test('changing worker or deadline is logged; changing nothing is refused', () => {
  const { store } = makeStore();
  const id = reportAndAssign(store);
  assert.throws(() => store.updateAssignment(MANAGER, id, {}), /Nothing has changed/);
  store.updateAssignment(MANAGER, id, { assigneeId: OTHER, dueDate: H.addDays(TOMORROW, 1) });
  const issue = issueOf(store, id);
  assert.equal(issue.assigneeId, OTHER);
  assert.match(issue.events.at(-1).text, /Reassigned to Ayşe Demir, deadline moved/);
});

test('data survives a reload; the signed-in person stays with the tab', () => {
  const storage = memoryStorage();
  const tabA = memoryStorage();
  const tabB = memoryStorage();
  const a = makeStore({ storage, session: tabA }).store;
  a.login('w5');
  const { issue } = a.createIssue('w5', report({ title: 'Persisted issue' }));

  const shared = JSON.parse(storage.getItem(H.STORAGE_KEY));
  assert.equal('session' in shared, false, 'the shared data does not contain who is signed in');

  const b = makeStore({ storage, session: tabB }).store;
  assert.equal(b.get().session.userId, null, 'a new tab starts signed out');
  assert.equal(b.get().issues[0].id, issue.id, 'but sees the same issues');
  b.login('m1');
  assert.equal(a.get().session.userId, 'w5', 'signing in elsewhere does not change this tab');

  const aAgain = makeStore({ storage, session: tabA }).store;
  assert.equal(aAgain.get().session.userId, 'w5', 'refreshing a tab keeps its sign-in');
});

test('reload() picks up changes saved by another tab', () => {
  const storage = memoryStorage();
  const a = makeStore({ storage }).store;
  const b = makeStore({ storage }).store;
  const { issue } = a.createIssue('w5', report({ title: 'From tab A' }));
  assert.notEqual(b.get().issues[0].id, issue.id);
  b.reload();
  assert.equal(b.get().issues[0].id, issue.id);
});

test('reset brings back the demo data but keeps the person signed in', () => {
  const { store } = makeStore();
  store.login('m1');
  store.createIssue('w5', report());
  const before = store.get().issues.length;
  store.reset();
  assert.equal(store.get().issues.length, before - 1);
  assert.equal(store.get().session.userId, 'm1');
});

test('corrupted or outdated saved data falls back to the demo data', () => {
  const storage = memoryStorage({ [H.STORAGE_KEY]: '{not json' });
  assert.ok(makeStore({ storage }).store.get().issues.length > 0);
  const old = memoryStorage({ [H.STORAGE_KEY]: JSON.stringify({ version: 0, issues: [] }) });
  assert.ok(makeStore({ storage: old }).store.get().issues.length > 0);
});

test('if the browser refuses to save, the action still works and reports persisted: false', () => {
  const { store } = makeStore({ storage: brokenStorage() });
  assert.equal(store.isPersisted(), false);
  const r = store.createIssue('w5', report());
  assert.equal(r.persisted, false);
  assert.equal(store.get().issues[0].id, r.issue.id);
});
