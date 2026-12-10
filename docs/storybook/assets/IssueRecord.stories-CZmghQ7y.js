import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,c as n,i as r,n as i,o as a,r as o,s}from"./sp-By_Qtw2i.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),c={title:`Patterns/Issue record`,tags:[`!autodocs`]},l={name:`Issue table (manager)`,render:()=>`<div class="panel table">${s.issueTable(o.issues,{users:n,today:i})}</div>`,parameters:{docs:{description:{story:`Below 760 px wide the table turns into a stacked list for phones.`}}}},u={name:`Issue table · no matches`,render:()=>`<div class="panel table">${s.issueTable([],{users:n,today:i})}</div>`},d={name:`Activity timeline`,render:()=>a(`<div class="panel panel-pad">${s.timeline(t(`SP-1043`),n)}</div>`)},f={name:`Activity timeline · sent back`,render:()=>a(`<div class="panel panel-pad">${s.timeline(t(`SP-1039`),n)}</div>`)},p={name:`Report facts · cause known`,render:()=>a(`<div class="panel panel-pad">${s.reportFacts(t(`SP-1031`),n)}</div>`)},m={name:`Report facts · cause unknown`,render:()=>a(`<div class="panel panel-pad">${s.reportFacts(t(`SP-1035`),n)}</div>`)},h={name:`Request · more time, waiting`,render:()=>a(s.requestBlock(t(`SP-1034`).requests[0],{users:n,forManager:!0}))},g={name:`Request · more people, approved`,render:()=>a(s.requestBlock(t(`SP-1043`).requests[0],{users:n,forManager:!1}))},_={name:`Request · declined`,render:()=>a(s.requestBlock(Object.assign({},t(`SP-1040`).requests[0],{status:`declined`,response:`Ask Emre to help after lunch instead.`}),{users:n,forManager:!0}))},v=[`IssueTable`,`IssueTableEmpty`,`Timeline`,`TimelineWithRework`,`ReportFacts`,`ReportFactsUnknown`,`RequestPending`,`RequestApproved`,`RequestDeclined`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Issue table (manager)',
  render: () => \`<div class="panel table">\${ui.issueTable(demo.issues, { users, today: TODAY })}</div>\`,
  parameters: { docs: { description: { story: 'Below 760 px wide the table turns into a stacked list for phones.' } } }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Issue table · no matches',
  render: () => \`<div class="panel table">\${ui.issueTable([], { users, today: TODAY })}</div>\`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Activity timeline',
  render: () => narrow(\`<div class="panel panel-pad">\${ui.timeline(issue('SP-1043'), users)}</div>\`)
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Activity timeline · sent back',
  render: () => narrow(\`<div class="panel panel-pad">\${ui.timeline(issue('SP-1039'), users)}</div>\`)
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Report facts · cause known',
  render: () => narrow(\`<div class="panel panel-pad">\${ui.reportFacts(issue('SP-1031'), users)}</div>\`)
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Report facts · cause unknown',
  render: () => narrow(\`<div class="panel panel-pad">\${ui.reportFacts(issue('SP-1035'), users)}</div>\`)
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Request · more time, waiting',
  render: () => narrow(ui.requestBlock(issue('SP-1034').requests[0], { users, forManager: true }))
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Request · more people, approved',
  render: () => narrow(ui.requestBlock(issue('SP-1043').requests[0], { users, forManager: false }))
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Request · declined',
  render: () => narrow(ui.requestBlock(Object.assign({}, issue('SP-1040').requests[0], { status: 'declined', response: 'Ask Emre to help after lunch instead.' }), { users, forManager: true }))
}`,..._.parameters?.docs?.source}}}})))()}y();export{l as IssueTable,u as IssueTableEmpty,p as ReportFacts,m as ReportFactsUnknown,g as RequestApproved,_ as RequestDeclined,h as RequestPending,d as Timeline,f as TimelineWithRework,v as __namedExportsOrder,c as default};