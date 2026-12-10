import { ui, users, narrow } from './sp.js';

export default {
  title: 'Components/Notices, tiles and inputs',
  render: (args) => narrow(ui.callout(args.kind, { title: args.title, text: args.text })),
  argTypes: {
    kind: { control: 'select', options: ['rework', 'review', 'closed', 'late', 'info'], description: 'Colour and icon of the notice.' },
    title: { control: 'text' },
    text: { control: 'text' }
  },
  args: { kind: 'rework', title: 'Sent back by Katrin', text: 'The scuff next to the lift door is still visible. Please repaint the whole panel.' }
};

export const Rework = {};
export const WaitingForReview = { name: 'Waiting for review', args: { kind: 'review', title: 'Waiting for the manager to check your work.', text: 'You’ll see here if it’s closed or sent back.' } };
export const ClosedNotice = { name: 'Closed', args: { kind: 'closed', title: 'Checked and closed on 5 Dec, 14:20.', text: '' } };
export const Overdue = { args: { kind: 'late', title: 'This task is past its deadline.', text: 'If you need more time, ask the manager below.' } };

export const EmptyState = {
  name: 'Empty state',
  render: () => narrow(ui.emptyState('Nothing due today. New tasks from the manager will show up here.'))
};

export const KpiTiles = {
  name: 'KPI tiles (dashboard filters)',
  render: () => `<div class="kpis">
    ${ui.kpiTile({ key: 'new', cls: 'k-new', n: 3, label: 'New reports' })}
    ${ui.kpiTile({ key: 'active', cls: 'k-active', n: 7, label: 'In progress', pressed: true })}
    ${ui.kpiTile({ key: 'review', cls: 'k-review', n: 1, label: 'Ready to check' })}
    ${ui.kpiTile({ key: 'late', cls: 'k-late', n: 1, label: 'Overdue' })}
    ${ui.kpiTile({ key: 'req', cls: 'k-req', n: 2, label: 'Open requests' })}
  </div>`
};

export const Avatars = {
  render: () => `<div class="badges" style="gap:12px">${users.map((u) => ui.avatar(u)).join('')}</div>
    <div class="badges" style="gap:12px;margin-top:12px">${ui.avatar(users[0], 'sm')}${ui.avatar(users[0])}${ui.avatar(users[0], 'lg')}</div>`
};

export const PhotoFieldEmpty = {
  name: 'Photo field · empty',
  render: () => narrow(`<div class="photo-field">${ui.photoField('demo-photo', null)}</div>`)
};

export const PhotoFieldWithPhoto = {
  name: 'Photo field · photo chosen',
  render: () => narrow(`<div class="photo-field">${ui.photoField('demo-photo', window.SP.scene('window'))}</div>`)
};
