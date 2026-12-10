import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,s as n}from"./sp-By_Qtw2i.js";var r,i,a,o,s,c,l;function u(){return(u=e((()=>{t(),r={title:`Foundations/Design tokens`,tags:[`!autodocs`]},i=(e,t)=>`
  <div style="display:flex;flex-direction:column;gap:6px;min-width:150px">
    <div style="height:56px;border-radius:8px;border:1px solid var(--line);background:var(${e})"></div>
    <b class="mono">${e}</b><span class="faint" style="font-size:.85rem">${t}</span>
  </div>`,a=e=>`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:16px">${e.join(``)}</div>`,o={render:()=>a([i(`--band`,`Header bands, sign-in panel`),i(`--accent`,`Safety yellow: main actions, report button`),i(`--accent-soft`,`Instructions, open requests`),i(`--bg`,`Page background`),i(`--surface`,`Cards and panels`),i(`--ink`,`Main text`),i(`--ink-2`,`Secondary text`),i(`--line`,`Borders`),i(`--focus`,`Keyboard focus outline`),i(`--danger`,`Overdue, errors, destructive actions`)])},s={name:`Status colours`,render:()=>a([`reported`,`assigned`,`in_progress`,`rework`,`review`,`closed`].map(e=>`<div style="display:flex;flex-direction:column;gap:8px">${i(`--st-${e}`,`Text and dot of ${e.replace(`_`,` `)}`)}${n.statusBadge(e)}</div>`))},c={render:()=>`
    <div style="display:flex;flex-direction:column;gap:14px;max-width:640px">
      <h1 style="font-size:2.1rem">Site overview <span class="faint mono" style="font-size:.8rem">display · 2.1rem</span></h1>
      <h2 style="font-size:1.5rem">Report an issue <span class="faint mono" style="font-size:.8rem">display · 1.5rem</span></h2>
      <div class="section-head"><h2>Today’s tasks</h2><span class="count">3</span></div>
      <p class="report-text">The left window sash does not close fully. There is a gap of about 1 cm at the top corner. <span class="faint mono" style="font-size:.8rem">body · 16px</span></p>
      <p class="muted">Secondary text for hints and dates.</p>
      <span class="mono">SP-1031 · IDs and counts in monospace</span>
    </div>`},l=[`Colours`,`StatusColours`,`Typography`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{\n  name: 'Status colours',\n  render: () => grid(['reported', 'assigned', 'in_progress', 'rework', 'review', 'closed'].map((s) =>\n    `<div style=\"display:flex;flex-direction:column;gap:8px\">${swatch(`--st-${s}`, `Text and dot of ${s.replace('_', ' ')}`)}${ui.statusBadge(s)}</div>`))\n}",...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => \`
    <div style="display:flex;flex-direction:column;gap:14px;max-width:640px">
      <h1 style="font-size:2.1rem">Site overview <span class="faint mono" style="font-size:.8rem">display · 2.1rem</span></h1>
      <h2 style="font-size:1.5rem">Report an issue <span class="faint mono" style="font-size:.8rem">display · 1.5rem</span></h2>
      <div class="section-head"><h2>Today’s tasks</h2><span class="count">3</span></div>
      <p class="report-text">The left window sash does not close fully. There is a gap of about 1 cm at the top corner. <span class="faint mono" style="font-size:.8rem">body · 16px</span></p>
      <p class="muted">Secondary text for hints and dates.</p>
      <span class="mono">SP-1031 · IDs and counts in monospace</span>
    </div>\`
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Colours,s as StatusColours,c as Typography,l as __namedExportsOrder,r as default};