/*
 * SiteProof — reusable interface components.
 *
 * Every function here takes plain data and returns an HTML string. They
 * contain no state and no event handling, so the same functions render the
 * app (app.js) and the Storybook component catalogue (stories/).
 *
 * All text that comes from people (titles, notes, names) goes through esc()
 * before it is placed in HTML.
 *
 * Works in the browser (window.SP.ui) and in Node (require) for tests.
 */
(function (root, factory) {
  const asModule = typeof module === 'object' && module.exports;
  const api = factory(asModule ? require('./store.js') : root.SP.store, root);
  if (asModule) module.exports = api;
  // Also register in the browser when a bundler (Storybook) wraps this file as a module.
  if (root && typeof self !== 'undefined') { root.SP = root.SP || {}; root.SP.ui = api; }
})(typeof self !== 'undefined' ? self : this, function (H, root) {
  'use strict';

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const pad = (n) => String(n).padStart(2, '0');

  /* ---------- text and formatting ---------- */
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtDT = (iso) => { const d = new Date(iso); return `${d.getDate()} ${MONTHS[d.getMonth()]}, ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  function ago(iso, nowMs) {
    const mins = Math.round(((nowMs == null ? Date.now() : nowMs) - new Date(iso).getTime()) / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins} min ago`;
    const h = Math.round(mins / 60);
    if (h < 24) return `${h} h ago`;
    const d = Math.round(h / 24);
    return d === 1 ? 'yesterday' : `${d} days ago`;
  }
  const userById = (users, id) => (users || []).find((u) => u.id === id);
  const initials = (u) => (u ? u.name.split(' ').map((p) => p[0]).slice(0, 2).join('') : '?');
  const first = (u) => (u ? u.name.split(' ')[0] : '—');
  const locText = (l) => [`Bldg ${l.building}`, l.floor, l.room].filter(Boolean).join(' · ');
  const locLine = (l) => esc(locText(l));
  function photoSrc(p) {
    if (!p) return null;
    if (p.type === 'scene') return root && root.SP && root.SP.scene ? root.SP.scene(p.scene) : null;
    return p.src;
  }

  /* ---------- icons (24px line icons, drawn inline so nothing is loaded from the internet) ---------- */
  const ICONS = {
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.8"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    chev: '<path d="M9 18l6-6-6-6"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    alert: '<path d="M12 3.5L2.8 19.5h18.4L12 3.5z"/><path d="M12 10v4.2M12 17.2v.1"/>',
    users: '<circle cx="9" cy="8.5" r="3.3"/><path d="M3 19.5c.6-3.3 3-5 6-5s5.4 1.7 6 5"/><path d="M16 5.6a3.2 3.2 0 0 1 0 6M17.5 14.6c1.8.6 3 2.2 3.5 4.9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    note: '<path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4M8.5 12.5h7M8.5 16h5"/>',
    logout: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>',
    reset: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 16l-5-5-8 8.5"/>',
    send: '<path d="M4 12l16-8-6 17-3-7-7-2z"/>',
    helmet: '<path d="M3 17h18M5 17v-2a7 7 0 0 1 14 0v2"/><path d="M10 8.2V5.5h4v2.7"/>',
    board: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    inbox: '<path d="M3.5 13.5l2.8-8h11.4l2.8 8v5a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1z"/><path d="M3.5 13.5h5l1.2 2.2h4.6l1.2-2.2h5"/>',
    play: '<path d="M7 5l12 7-12 7z"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.5-3.3 8-7.5 9.5-4.2-1.5-7.5-5-7.5-9.5V6z"/>'
  };
  const icon = (n, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  /* ---------- basic components ---------- */

  /** Button. variant: '' (default), 'primary', 'dark', 'danger', 'ghost'. */
  function button({ label, variant = '', icon: ic = '', size = '', block = false, disabled = false, action = '', id = '', type = 'button' } = {}) {
    const cls = ['btn', variant, size, block ? 'block' : ''].filter(Boolean).join(' ');
    const attrs = [`class="${cls}"`, `type="${type}"`];
    if (action) attrs.push(`data-action="${esc(action)}"`);
    if (id) attrs.push(`data-id="${esc(id)}"`);
    if (disabled) attrs.push('disabled');
    return `<button ${attrs.join(' ')}>${ic ? icon(ic) : ''}${esc(label)}</button>`;
  }

  const avatar = (u, size = '') => `<span class="avatar ${size}" style="background:${esc(u ? u.color : '#777')}" aria-hidden="true">${esc(initials(u))}</span>`;

  /** Status badge for one of the six workflow statuses (store.STATUS keys). */
  const statusBadge = (status) => `<span class="badge st-${status}">${esc(H.STATUS[status].label)}</span>`;
  const overdueBadge = () => '<span class="badge overdue">Overdue</span>';
  const hazardBadge = (label = 'Safety risk') => `<span class="badge hazard">${esc(label)}</span>`;

  /** Deadline text for an open task, or null when no deadline applies. */
  function dueInfo(i, today) {
    if (!i.dueDate || i.status === 'closed') return null;
    const n = H.daysBetween(today, i.dueDate);
    if (i.status === 'review') return { text: `Due ${H.fmtDay(i.dueDate)}`, cls: '' };
    if (n < 0) return { text: `${-n} day${n === -1 ? '' : 's'} overdue`, cls: 'late' };
    if (n === 0) return { text: 'Due today', cls: 'today' };
    if (n === 1) return { text: 'Due tomorrow', cls: '' };
    return { text: `Due ${H.fmtDay(i.dueDate)}`, cls: '' };
  }
  const dueTag = (i, today) => { const d = dueInfo(i, today); return d ? `<span class="due ${d.cls}">${icon('clock')}${esc(d.text)}</span>` : ''; };
  const prioTag = (p) => (p ? `<span class="prio prio-${p}">${esc(H.PRIORITY[p])} priority</span>` : '');

  const emptyState = (text) => `<div class="empty">${esc(text)}</div>`;

  /** Coloured notice. kind: 'rework', 'review', 'closed', 'late' or 'info'. */
  function callout(kind, { title, text = '', icon: ic, muted = false }) {
    const defaultIcon = { rework: 'alert', review: 'clock', closed: 'check', late: 'alert', info: 'note' }[kind] || 'note';
    return `<div class="callout ${kind}">${icon(ic || defaultIcon)}<div><b>${esc(title)}</b>${text ? `<p${muted ? ' class="muted"' : ''}>${esc(text)}</p>` : ''}</div></div>`;
  }

  /** Dashboard number tile that doubles as a filter button. */
  const kpiTile = ({ key, cls = '', n, label, pressed = false }) =>
    `<button class="kpi ${cls}" data-action="filter" data-f="${esc(key)}" aria-pressed="${pressed}"><b>${esc(n)}</b><span>${esc(label)}</span></button>`;

  /** Photo picker contents: a camera prompt, or a preview with Retake/Remove. */
  function photoField(name, src, label = 'Take or upload a photo') {
    if (src) {
      return `<div class="photo-preview"><img src="${esc(src)}" alt="Selected photo">
        <div class="btn-row"><label class="btn sm" for="${name}">${icon('camera')}Retake</label>
        <button type="button" class="btn sm ghost" data-action="remove-photo" data-target="${name}">${icon('x')}Remove</button></div></div>`;
    }
    return `<label class="photo-pick" for="${name}"><span class="cam">${icon('camera')}</span>
      <b>${esc(label)}</b><span>Opens the camera on your phone. JPG or PNG.</span></label>`;
  }

  /* ---------- task and issue components ---------- */

  /**
   * Task card on the worker dashboard.
   * ctx: { uid, today, users, now } — uid is the signed-in worker.
   */
  function taskCard(i, ctx) {
    const { uid, today, users } = ctx;
    const now = ctx.now == null ? Date.now() : ctx.now;
    const late = H.isOverdue(i, today);
    const reqs = H.pendingRequests(i);
    const isNew = i.status === 'assigned' && i.assignedAt && (now - new Date(i.assignedAt)) < 36 * 3600000;
    const helper = i.assigneeId !== uid;
    const lead = userById(users, i.assigneeId);
    const others = (i.helperIds || []).filter((h) => h !== uid).map((h) => userById(users, h));
    return `<button class="task s-${i.status} ${late ? 'is-late' : ''} ${i.hazard ? 'is-hazard' : ''}" data-action="open-task" data-id="${esc(i.id)}">
      <span class="task-top"><span class="mono faint">${esc(i.id)}${isNew ? ' <span class="new-dot">New</span>' : ''}</span>${late ? overdueBadge() : statusBadge(i.status)}</span>
      <span class="task-title">${esc(i.title)}</span>
      <span class="loc">${icon('pin')}${locLine(i.location)}</span>
      <span class="task-foot">${dueTag(i, today)}${prioTag(i.priority)}
        ${i.hazard ? hazardBadge('Safety') : ''}
        ${helper ? `<span class="chip">${icon('users')}Helping ${esc(first(lead))}</span>` : ''}
        ${!helper && others.length ? `<span class="chip">${icon('users')}With ${others.map((o) => esc(first(o))).join(', ')}</span>` : ''}
        ${reqs.map((r) => `<span class="chip asked">${icon('clock')}${r.type === 'time' ? 'More time asked' : 'Help asked'}</span>`).join('')}
      </span></button>`;
  }

  /** A worker's request for more time or more people. ctx: { users, forManager, now } */
  function requestBlock(r, ctx) {
    const by = userById(ctx.users, r.by);
    const title = r.type === 'time' ? `More time · until ${H.fmtDay(r.proposedDate)}` : `${r.count} more ${r.count === 1 ? 'person' : 'people'}${r.trade ? ` · ${esc(r.trade)}` : ''}`;
    const stateLabel = { pending: 'Waiting for answer', approved: 'Approved', declined: 'Declined', withdrawn: 'Closed with issue' }[r.status];
    return `<div class="req ${r.status}">
      <div class="req-head"><b>${icon(r.type === 'time' ? 'calendar' : 'users')} ${title}</b><span class="req-state ${r.status}">${stateLabel}</span></div>
      <p class="quote">${esc(r.reason)}</p>
      <span class="faint" style="font-size:.82rem">${ctx.forManager ? `${esc(by ? by.name : '')} · ` : ''}asked ${esc(ago(r.at, ctx.now))}</span>
      ${r.status !== 'pending' && r.response ? `<p style="font-size:.92rem"><b>Manager:</b> ${esc(r.response)}</p>` : ''}
    </div>`;
  }

  /** Activity history of one issue, newest first. */
  function timeline(i, users) {
    const ev = [...i.events].reverse();
    return `<ol class="timeline">${ev.map((e) => {
      const u = userById(users, e.by);
      return `<li class="t-${e.type}"><span class="dot"></span><div class="what">${esc(e.text)}</div>
        ${e.note ? `<p class="quote">${esc(e.note)}</p>` : ''}
        <div class="meta">${esc(u ? u.name : '')} · ${esc(fmtDT(e.at))}</div></li>`;
    }).join('')}</ol>`;
  }

  /** The reporter's facts about an issue: where, when, likely cause, type, who. */
  function reportFacts(i, users) {
    const rep = userById(users, i.reporterId);
    return `<dl class="facts">
      <dt>Where</dt><dd>${locLine(i.location)}${i.location.detail ? `<br><span class="muted">${esc(i.location.detail)}</span>` : ''}</dd>
      <dt>Noticed</dt><dd>${i.observedAt ? esc(fmtDT(i.observedAt)) : '<span class="muted">Not sure</span>'}</dd>
      <dt>Likely cause</dt><dd>${i.cause ? esc(i.cause) : '<span class="muted">Unknown</span>'}</dd>
      <dt>Type</dt><dd>${esc(i.category)}</dd>
      <dt>Reported by</dt><dd><span class="person">${avatar(rep, 'sm')}${esc(rep ? rep.name : '')}</span> <span class="faint">· ${esc(fmtDT(i.createdAt))}</span></dd>
    </dl>`;
  }

  /** Manager's issue table. ctx: { users, today, now } */
  function issueTable(list, ctx) {
    const { users, today } = ctx;
    if (!list.length) return '<div class="empty" style="border:0">No issues match this filter.</div>';
    return `<div class="trow head"><span>ID</span><span></span><span>Issue</span><span>Reported</span><span>Assigned to</span><span>Deadline</span><span>Status</span></div>
      ${list.map((i) => {
        const a = userById(users, i.assigneeId); const r = userById(users, i.reporterId); const src = photoSrc(i.photo); const reqs = H.pendingRequests(i).length;
        const st = `${H.isOverdue(i, today) ? overdueBadge() : statusBadge(i.status)}`;
        return `<button class="trow" data-action="open-issue" data-id="${esc(i.id)}">
          <span class="cell mono c-id">${esc(i.id)}</span>
          <span class="c-img">${src ? `<img class="thumb" src="${esc(src)}" alt="">` : `<span class="thumb" style="display:grid;place-items:center;color:var(--ink-3)">${icon('image')}</span>`}</span>
          <span class="ttl"><b>${i.hazard ? `${icon('alert')} ` : ''}${esc(i.title)}</b><span>${locLine(i.location)}</span></span>
          <span class="cell small c-rep">${esc(r ? r.name : '')}<br>${esc(ago(i.createdAt, ctx.now))}</span>
          <span class="cell c-asg">${a ? `<span class="person">${avatar(a, 'sm')}${esc(a.name)}</span>` : '<span class="faint">Not assigned</span>'}</span>
          <span class="cell c-due">${i.dueDate ? `${dueTag(i, today) || esc(H.fmtDay(i.dueDate))}` : '<span class="faint">—</span>'}</span>
          <span class="cell c-st">${st}${reqs ? `<span class="chip asked">${reqs} request${reqs > 1 ? 's' : ''}</span>` : ''}</span>
          <span class="c-mob" style="display:none"><span class="mono faint">${esc(i.id)}</span>${st}${a ? `<span class="faint">${esc(first(a))}</span>` : ''}${dueTag(i, today)}${reqs ? `<span class="chip asked">${reqs} request</span>` : ''}</span>
        </button>`;
      }).join('')}`;
  }

  return {
    ICONS, esc, fmtDT, ago, initials, first, locText, locLine, photoSrc,
    icon, button, avatar, statusBadge, overdueBadge, hazardBadge, dueInfo, dueTag, prioTag,
    emptyState, callout, kpiTile, photoField,
    taskCard, requestBlock, timeline, reportFacts, issueTable
  };
});
