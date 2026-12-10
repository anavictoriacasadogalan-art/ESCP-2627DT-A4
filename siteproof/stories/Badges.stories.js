import { ui, H, TODAY } from './sp.js';

export default {
  title: 'Components/Status badge',
  render: ({ status }) => ui.statusBadge(status),
  argTypes: {
    status: { control: 'select', options: Object.keys(H.STATUS), description: 'Workflow status (store key). The label comes from store.STATUS.' }
  },
  args: { status: 'reported' }
};

export const New = { args: { status: 'reported' } };
export const Assigned = { args: { status: 'assigned' } };
export const InProgress = { name: 'In progress', args: { status: 'in_progress' } };
export const ReworkNeeded = { name: 'Rework needed', args: { status: 'rework' } };
export const ReadyForReview = { name: 'Ready for review', args: { status: 'review' } };
export const Closed = { args: { status: 'closed' } };

export const AllStatusesAndFlags = {
  name: 'All statuses and flags',
  render: () => `<div class="badges">${Object.keys(H.STATUS).map(ui.statusBadge).join('')}${ui.overdueBadge()}${ui.hazardBadge()}</div>
    <p class="muted" style="margin-top:12px;font-size:.9rem">Overdue and Safety risk are flags shown next to (or, on cards, instead of) the status. They are not statuses.</p>`
};

export const PriorityAndDeadline = {
  name: 'Priority and deadline tags',
  render: () => {
    const open = (d) => ({ status: 'assigned', dueDate: H.addDays(TODAY, d) });
    return `<div style="display:flex;flex-direction:column;gap:10px">
      <div class="badges">${['low', 'normal', 'high', 'urgent'].map(ui.prioTag).join('')}</div>
      <div class="badges">${ui.dueTag(open(5), TODAY)}${ui.dueTag(open(1), TODAY)}${ui.dueTag(open(0), TODAY)}${ui.dueTag(open(-2), TODAY)}</div>
      <div class="badges">${ui.dueTag({ status: 'review', dueDate: H.addDays(TODAY, -1) }, TODAY)}<span class="faint" style="font-size:.85rem">Work waiting for review is not counted as overdue.</span></div>
    </div>`;
  }
};
