import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./GlobalMenu-Cgfzw0ab.js";import{a as r,c as i,l as a,n as o,o as s,r as c,s as l,t as u}from"./localeSwitcher-B9X5HF6B.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{s(),u(),i(),t(),d={title:`Layout/GlobalMenu`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`Design reference for how the main menu should look across all Altinn 3 applications.`}}},args:{...r,localeSwitcher:o}},f=(e,t)=>{let n=(e=[])=>e.map(e=>({...e,selected:e.id===t,items:Array.isArray(e.items)?n(e.items):e.items}));return{...e,items:n(e.items)}},p={args:{menu:c}},m={args:{menu:f(l,`sent`)}},h={globals:{theme:`neutral`},args:{menu:f(a,`forms`),logoutButton:void 0}},g=[`Desktop`,`Mobile`,`LoggedOut`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    menu: desktopMenu
  }
}`,...p.parameters?.docs?.source},description:{story:`Desktop: inbox folders live in the sidebar, so only primary items are shown. A primary item is selected.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    menu: selectItem(mobileMenu, 'sent')
  }
}`,...m.parameters?.docs?.source},description:{story:`Mobile: the inbox is expanded with its folders, since there is no sidebar. A folder is selected.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'neutral'
  },
  args: {
    menu: selectItem(loggedOutMenu, 'forms'),
    logoutButton: undefined
  }
}`,...h.parameters?.docs?.source},description:{story:`Before login (grey). Same on desktop and mobile.`,...h.parameters?.docs?.description}}}})))()}_();export{p as Desktop,h as LoggedOut,m as Mobile,g as __namedExportsOrder,d as default};