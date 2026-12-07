import { ui, users, issue, demo, TODAY, narrow } from './sp.js';

export default {
  title: 'Patterns/Issue record',
  tags: ['!autodocs']
};

export const IssueTable = {
  name: 'Issue table (manager)',
  render: () => `<div class="panel table">${ui.issueTable(demo.issues, { users, today: TODAY })}</div>`,
  parameters: { docs: { description: { story: 'Below 760 px wide the table turns into a stacked list for phones.' } } }
};

export const IssueTableEmpty = {
  name: 'Issue table · no matches',
  render: () => `<div class="panel table">${ui.issueTable([], { users, today: TODAY })}</div>`
};

export const Timeline = {
  name: 'Activity timeline',
  render: () => narrow(`<div class="panel panel-pad">${ui.timeline(issue('SP-1043'), users)}</div>`)
};

export const TimelineWithRework = {
  name: 'Activity timeline · sent back',
  render: () => narrow(`<div class="panel panel-pad">${ui.timeline(issue('SP-1039'), users)}</div>`)
};

export const ReportFacts = {
  name: 'Report facts · cause known',
  render: () => narrow(`<div class="panel panel-pad">${ui.reportFacts(issue('SP-1031'), users)}</div>`)
};

export const ReportFactsUnknown = {
  name: 'Report facts · cause unknown',
  render: () => narrow(`<div class="panel panel-pad">${ui.reportFacts(issue('SP-1035'), users)}</div>`)
};

export const RequestPending = {
  name: 'Request · more time, waiting',
  render: () => narrow(ui.requestBlock(issue('SP-1034').requests[0], { users, forManager: true }))
};

export const RequestApproved = {
  name: 'Request · more people, approved',
  render: () => narrow(ui.requestBlock(issue('SP-1043').requests[0], { users, forManager: false }))
};

export const RequestDeclined = {
  name: 'Request · declined',
  render: () => narrow(ui.requestBlock(Object.assign({}, issue('SP-1040').requests[0], { status: 'declined', response: 'Ask Emre to help after lunch instead.' }), { users, forManager: true }))
};
