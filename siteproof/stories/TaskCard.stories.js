import { ui, users, issue, TODAY, narrow } from './sp.js';

/** Task cards as a given worker sees them on "My tasks". Data comes from the demo seed. */
const card = (id, uid) => {
  const i = issue(id);
  return narrow(`<div class="task-list">${ui.taskCard(i, { uid: uid || i.assigneeId, today: TODAY, users })}</div>`);
};

export default {
  title: 'Patterns/Task card',
  render: ({ issueId, viewer }) => card(issueId, viewer),
  argTypes: {
    issueId: { control: 'select', options: ['SP-1038', 'SP-1031', 'SP-1032', 'SP-1034', 'SP-1040', 'SP-1039', 'SP-1033', 'SP-1043', 'SP-1041'], description: 'Demo issue to show.' },
    viewer: { control: 'select', options: ['', 'w1', 'w2', 'w3', 'w4', 'w5', 'w6'], description: 'Signed-in worker (empty = the responsible worker).' }
  },
  args: { issueId: 'SP-1038', viewer: '' },
  parameters: { docs: { description: { component: 'The coloured left edge shows the status; red means overdue, yellow-black stripes mean a safety risk.' } } }
};

export const NewlyAssigned = { name: 'Assigned (new)', args: { issueId: 'SP-1038' } };
export const InProgress = { name: 'In progress, due today', args: { issueId: 'SP-1031' } };
export const SafetyRiskUrgent = { name: 'Safety risk, urgent', args: { issueId: 'SP-1032' } };
export const OverdueWithTimeRequest = { name: 'Overdue, more time asked', args: { issueId: 'SP-1034' } };
export const HelpRequested = { name: 'Help asked', args: { issueId: 'SP-1040' } };
export const ReworkNeeded = { name: 'Rework needed', args: { issueId: 'SP-1039' } };
export const ReadyForReview = { name: 'Ready for review', args: { issueId: 'SP-1033' } };
export const AsHelper = { name: 'Seen by a helper', args: { issueId: 'SP-1043', viewer: 'w3' } };
export const Closed = { args: { issueId: 'SP-1041' } };
