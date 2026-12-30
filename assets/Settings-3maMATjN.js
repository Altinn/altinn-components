import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as t,Kt as n,Ut as r,Vt as i,on as a,qt as o}from"./iframe-DOKdghws.js";import{i as s,r as c,t as l}from"./SettingsItem.stories-BNyb-J8E.js";import{i as u,s as d,t as f}from"./SettingsList.stories-BRKfmkjw.js";function p(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...o(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(r,{title:`Settings`}),`
`,(0,h.jsx)(t.h1,{id:`settings`,children:`Settings`}),`
`,(0,h.jsx)(t.p,{children:`Settings represents pieces of data that might be changed by the user, typically via a modal or a new page.`}),`
`,(0,h.jsx)(t.h2,{id:`settingsitem`,children:`SettingsItem`}),`
`,(0,h.jsx)(t.p,{children:`Settings without value is identified by a title. Use a text badge to indicate action.`}),`
`,(0,h.jsx)(i,{of:l}),`
`,(0,h.jsx)(t.p,{children:`Adding a value pushes the title up, focusing on the data. Badge can be used to summarize:`}),`
`,(0,h.jsx)(i,{of:c}),`
`,(0,h.jsx)(t.h2,{id:`settingslist`,children:`SettingsList`}),`
`,(0,h.jsxs)(t.p,{children:[`Use `,(0,h.jsx)(t.code,{children:`SettingsList`}),` to create a list of settings panels.`]}),`
`,(0,h.jsx)(i,{of:u}),`
`,(0,h.jsx)(t.h2,{id:`grouped-searchable-settings`,children:`Grouped, searchable settings`}),`
`,(0,h.jsxs)(t.p,{children:[(0,h.jsx)(t.code,{children:`SettingsList`}),` combined with a `,(0,h.jsx)(t.code,{children:`Toolbar`}),` to make it searchable.`]}),`
`,(0,h.jsx)(i,{of:f}),`
`,(0,h.jsx)(t.h2,{id:`composition`,children:`Composition`}),`
`,(0,h.jsxs)(t.p,{children:[`Settings are built using `,(0,h.jsx)(t.code,{children:`SettingsItem`}),`, `,(0,h.jsx)(t.code,{children:`List`}),` and `,(0,h.jsx)(t.code,{children:`Divider`}),`.`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-tsx`,children:`return (
    <List>
      <SettingsItem />
      <Divider as="li" />
      <SettingsItem />
      <Divider as="li">
      <SettingsItem />
    </List>
);
`})})]})}function m(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=a(),n(),t(),d(),s()})))()}g();export{m as default};