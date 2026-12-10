import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,i as n,o as r,s as i}from"./sp-By_Qtw2i.js";var a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),a={title:`Components/Notices, tiles and inputs`,render:e=>r(i.callout(e.kind,{title:e.title,text:e.text})),argTypes:{kind:{control:`select`,options:[`rework`,`review`,`closed`,`late`,`info`],description:`Colour and icon of the notice.`},title:{control:`text`},text:{control:`text`}},args:{kind:`rework`,title:`Sent back by Katrin`,text:`The scuff next to the lift door is still visible. Please repaint the whole panel.`}},o={},s={name:`Waiting for review`,args:{kind:`review`,title:`Waiting for the manager to check your work.`,text:`You’ll see here if it’s closed or sent back.`}},c={name:`Closed`,args:{kind:`closed`,title:`Checked and closed on 5 Dec, 14:20.`,text:``}},l={args:{kind:`late`,title:`This task is past its deadline.`,text:`If you need more time, ask the manager below.`}},u={name:`Empty state`,render:()=>r(i.emptyState(`Nothing due today. New tasks from the manager will show up here.`))},d={name:`KPI tiles (dashboard filters)`,render:()=>`<div class="kpis">
    ${i.kpiTile({key:`new`,cls:`k-new`,n:3,label:`New reports`})}
    ${i.kpiTile({key:`active`,cls:`k-active`,n:7,label:`In progress`,pressed:!0})}
    ${i.kpiTile({key:`review`,cls:`k-review`,n:1,label:`Ready to check`})}
    ${i.kpiTile({key:`late`,cls:`k-late`,n:1,label:`Overdue`})}
    ${i.kpiTile({key:`req`,cls:`k-req`,n:2,label:`Open requests`})}
  </div>`},f={render:()=>`<div class="badges" style="gap:12px">${t.map(e=>i.avatar(e)).join(``)}</div>
    <div class="badges" style="gap:12px;margin-top:12px">${i.avatar(t[0],`sm`)}${i.avatar(t[0])}${i.avatar(t[0],`lg`)}</div>`},p={name:`Photo field · empty`,render:()=>r(`<div class="photo-field">${i.photoField(`demo-photo`,null)}</div>`)},m={name:`Photo field · photo chosen`,render:()=>r(`<div class="photo-field">${i.photoField(`demo-photo`,window.SP.scene(`window`))}</div>`)},h=[`Rework`,`WaitingForReview`,`ClosedNotice`,`Overdue`,`EmptyState`,`KpiTiles`,`Avatars`,`PhotoFieldEmpty`,`PhotoFieldWithPhoto`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ name: 'Waiting for review', args: { kind: 'review', title: 'Waiting for the manager to check your work.', text: 'You’ll see here if it’s closed or sent back.' } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ name: 'Closed', args: { kind: 'closed', title: 'Checked and closed on 5 Dec, 14:20.', text: '' } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ args: { kind: 'late', title: 'This task is past its deadline.', text: 'If you need more time, ask the manager below.' } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Empty state',
  render: () => narrow(ui.emptyState('Nothing due today. New tasks from the manager will show up here.'))
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'KPI tiles (dashboard filters)',
  render: () => \`<div class="kpis">
    \${ui.kpiTile({ key: 'new', cls: 'k-new', n: 3, label: 'New reports' })}
    \${ui.kpiTile({ key: 'active', cls: 'k-active', n: 7, label: 'In progress', pressed: true })}
    \${ui.kpiTile({ key: 'review', cls: 'k-review', n: 1, label: 'Ready to check' })}
    \${ui.kpiTile({ key: 'late', cls: 'k-late', n: 1, label: 'Overdue' })}
    \${ui.kpiTile({ key: 'req', cls: 'k-req', n: 2, label: 'Open requests' })}
  </div>\`
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => \`<div class="badges" style="gap:12px">\${users.map((u) => ui.avatar(u)).join('')}</div>
    <div class="badges" style="gap:12px;margin-top:12px">\${ui.avatar(users[0], 'sm')}\${ui.avatar(users[0])}\${ui.avatar(users[0], 'lg')}</div>\`
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Photo field · empty',
  render: () => narrow(\`<div class="photo-field">\${ui.photoField('demo-photo', null)}</div>\`)
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Photo field · photo chosen',
  render: () => narrow(\`<div class="photo-field">\${ui.photoField('demo-photo', window.SP.scene('window'))}</div>\`)
}`,...m.parameters?.docs?.source}}}})))()}g();export{f as Avatars,c as ClosedNotice,u as EmptyState,d as KpiTiles,l as Overdue,p as PhotoFieldEmpty,m as PhotoFieldWithPhoto,o as Rework,s as WaitingForReview,h as __namedExportsOrder,a as default};