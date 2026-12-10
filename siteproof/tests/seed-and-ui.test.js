/*
 * Checks that the fictional demo data is consistent, and that the shared
 * interface components (src/ui.js) render safe, correct HTML.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { H, seed, NOW } = require('./helpers.js');
const ui = require('../src/ui.js');

const data = seed(NOW, { localDate: H.localDate, addDays: H.addDays });
const TODAY = H.localDate(NOW);

test('demo data: every issue has a valid status and refers to existing people', () => {
  const ids = new Set(data.users.map((u) => u.id));
  for (const i of data.issues) {
    assert.ok(H.STATUS[i.status], `${i.id} has a known status`);
    assert.ok(ids.has(i.reporterId), `${i.id} reporter exists`);
    if (i.assigneeId) assert.ok(ids.has(i.assigneeId), `${i.id} assignee exists`);
    for (const h of i.helperIds) assert.ok(ids.has(h), `${i.id} helper exists`);
    for (const e of i.events) assert.ok(ids.has(e.by), `${i.id} event author exists`);
  }
});

test('demo data: issue numbers are unique and new reports get a fresh number', () => {
  const nums = data.issues.map((i) => Number(i.id.slice(3)));
  assert.equal(new Set(nums).size, nums.length);
  assert.ok(data.nextIssueNo > Math.max(...nums));
});

test('demo data: covers every status, an overdue task and open requests', () => {
  const statuses = new Set(data.issues.map((i) => i.status));
  for (const s of Object.keys(H.STATUS)) assert.ok(statuses.has(s), `status ${s} is shown in the demo`);
  assert.ok(data.issues.some((i) => H.isOverdue(i, TODAY)));
  assert.ok(data.issues.some((i) => H.pendingRequests(i).length > 0));
});

test('demo data: only fictional people and a fictional site', () => {
  assert.match(data.project.address, /Fictional/);
  assert.equal(data.users.filter((u) => u.role === 'manager').length, 2);
});

test('ui.esc neutralises HTML typed into a report', () => {
  assert.equal(ui.esc('<img src=x onerror=alert(1)>'), '&lt;img src=x onerror=alert(1)&gt;');
  assert.equal(ui.esc(null), '');
});

test('ui.taskCard escapes the title and shows Overdue instead of the status', () => {
  const late = data.issues.find((i) => H.isOverdue(i, TODAY));
  const html = ui.taskCard(Object.assign({}, late, { title: '<script>x</script>' }), { uid: late.assigneeId, today: TODAY, users: data.users, now: NOW.getTime() });
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('&lt;script&gt;'));
  assert.match(html, /badge overdue/);
});

test('ui.statusBadge uses the product status names', () => {
  const labels = Object.keys(H.STATUS).map((s) => ui.statusBadge(s).replace(/<[^>]+>/g, ''));
  assert.deepEqual(labels, ['New', 'Assigned', 'In progress', 'Rework needed', 'Ready for review', 'Closed']);
});

test('ui.dueInfo describes deadlines relative to today', () => {
  const base = { status: 'assigned' };
  assert.equal(ui.dueInfo({ ...base, dueDate: TODAY }, TODAY).text, 'Due today');
  assert.equal(ui.dueInfo({ ...base, dueDate: H.addDays(TODAY, 1) }, TODAY).text, 'Due tomorrow');
  assert.equal(ui.dueInfo({ ...base, dueDate: H.addDays(TODAY, -2) }, TODAY).text, '2 days overdue');
  assert.equal(ui.dueInfo({ status: 'closed', dueDate: TODAY }, TODAY), null);
});

test('ui.issueTable shows an empty state when nothing matches', () => {
  assert.match(ui.issueTable([], { users: data.users, today: TODAY }), /No issues match/);
  const html = ui.issueTable(data.issues, { users: data.users, today: TODAY, now: NOW.getTime() });
  assert.equal((html.match(/class="trow"/g) || []).length, data.issues.length);
});

test('ui.button renders variants, icons and the disabled state', () => {
  const html = ui.button({ label: 'Send', variant: 'primary', icon: 'send', disabled: true, action: 'go' });
  assert.match(html, /class="btn primary"/);
  assert.match(html, /data-action="go"/);
  assert.match(html, /disabled/);
  assert.match(html, /<svg/);
});
