var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-C9td7Gd7.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-gMWgNTMW.js";import"./iframe-BTWir5IU.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-D4eVuuxE.js";import"./SearchField-C11ztSZT.js";import"./MagnifyingGlass-CQYHff5R.js";import"./MenuListItem-05w-OoJX.js";import"./MenuListDivider-DCf5Fx7c.js";import"./MenuItem-BDG3wSDi.js";import"./CheckboxUncheckedIcon-B52L1R46.js";import"./RadioUncheckedIcon-BtuCqLJr.js";import"./ItemMedia-tzO42QIl.js";import"./Avatar-DPg1SabW.js";import"./AvatarGroup-DwNjxdz3.js";import"./ItemLabel-CVFqvSsq.js";import"./Heading-BYAitL4A.js";import"./useHighlightedText-Di8H32Nj.js";import"./ItemControls-3BsU5SL9.js";import"./Badge-z0xijDXB.js";import"./Tooltip-iMNIGniE.js";import"./ChevronRight-BTJafNW-.js";import"./FieldBase-tYeUXriI.js";import"./Typography-D5YFZi7K.js";import"./Field-BMnR9MT2.js";import"./Label-D_unGAQg.js";import"./Input-BrzBtY8k.js";import"./useMenu-bhKsPFib.js";import"./InformationSquare-D48Mi6zu.js";import"./ArrowUndo-DVhlwO9l.js";import"./Globe-Dd61XiML.js";import"./InboxFill-Bo_X_JHg.js";import"./PersonCircle-Dnkzs0yo.js";import"./MenuGrid-Ces2mNTA.js";import"./Buildings2-B76HL8z7.js";import"./Heart-AXvBFDAN.js";import"./Bell-DCU8vCTk.js";import"./Bookmark-B3PXIp0Q.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DCyUcnBO.js";import"./Trash-BGCgGCNc.js";const pe={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},ae=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    menu: desktopMenu
  }
}`,...o.parameters?.docs?.source},description:{story:"Desktop: inbox folders live in the sidebar, so only primary items are shown. A primary item is selected.",...o.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    menu: selectItem(mobileMenu, 'sent')
  }
}`,...r.parameters?.docs?.source},description:{story:"Mobile: the inbox is expanded with its folders, since there is no sidebar. A folder is selected.",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'neutral'
  },
  args: {
    menu: selectItem(loggedOutMenu, 'forms'),
    logoutButton: undefined
  }
}`,...t.parameters?.docs?.source},description:{story:"Before login (grey). Same on desktop and mobile.",...t.parameters?.docs?.description}}};export{o as Desktop,t as LoggedOut,r as Mobile,ae as __namedExportsOrder,pe as default};
