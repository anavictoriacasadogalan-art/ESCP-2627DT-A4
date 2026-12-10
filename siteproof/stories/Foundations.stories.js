import { ui } from './sp.js';

export default {
  title: 'Foundations/Design tokens',
  tags: ['!autodocs']
};

const swatch = (name, note) => `
  <div style="display:flex;flex-direction:column;gap:6px;min-width:150px">
    <div style="height:56px;border-radius:8px;border:1px solid var(--line);background:var(${name})"></div>
    <b class="mono">${name}</b><span class="faint" style="font-size:.85rem">${note}</span>
  </div>`;
const grid = (items) => `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:16px">${items.join('')}</div>`;

export const Colours = {
  render: () => grid([
    swatch('--band', 'Header bands, sign-in panel'),
    swatch('--accent', 'Safety yellow: main actions, report button'),
    swatch('--accent-soft', 'Instructions, open requests'),
    swatch('--bg', 'Page background'),
    swatch('--surface', 'Cards and panels'),
    swatch('--ink', 'Main text'),
    swatch('--ink-2', 'Secondary text'),
    swatch('--line', 'Borders'),
    swatch('--focus', 'Keyboard focus outline'),
    swatch('--danger', 'Overdue, errors, destructive actions')
  ])
};

export const StatusColours = {
  name: 'Status colours',
  render: () => grid(['reported', 'assigned', 'in_progress', 'rework', 'review', 'closed'].map((s) =>
    `<div style="display:flex;flex-direction:column;gap:8px">${swatch(`--st-${s}`, `Text and dot of ${s.replace('_', ' ')}`)}${ui.statusBadge(s)}</div>`))
};

export const Typography = {
  render: () => `
    <div style="display:flex;flex-direction:column;gap:14px;max-width:640px">
      <h1 style="font-size:2.1rem">Site overview <span class="faint mono" style="font-size:.8rem">display · 2.1rem</span></h1>
      <h2 style="font-size:1.5rem">Report an issue <span class="faint mono" style="font-size:.8rem">display · 1.5rem</span></h2>
      <div class="section-head"><h2>Today’s tasks</h2><span class="count">3</span></div>
      <p class="report-text">The left window sash does not close fully. There is a gap of about 1 cm at the top corner. <span class="faint mono" style="font-size:.8rem">body · 16px</span></p>
      <p class="muted">Secondary text for hints and dates.</p>
      <span class="mono">SP-1031 · IDs and counts in monospace</span>
    </div>`
};
