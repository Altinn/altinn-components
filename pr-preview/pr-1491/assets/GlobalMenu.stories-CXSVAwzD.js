var l=Object.defineProperty;var m=(s,i)=>l(s,"name",{value:i,configurable:!0});import{G as d}from"./GlobalMenu-D9bSP-M1.js";import{l as a,d as u,g,m as b,b as h}from"./localeSwitcher-BSTkbeVh.js";import"./iframe-CegX3IH4.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-nMdzUVld.js";import"./SearchField-CGTpYoG7.js";import"./MagnifyingGlass-CeWGLMlG.js";import"./MenuListItem-D3rQK4c8.js";import"./MenuListDivider-DkzBPXl7.js";import"./MenuItem-DxBPJwsW.js";import"./CheckboxUncheckedIcon-16h6_YeW.js";import"./RadioUncheckedIcon-DnE1Xp4L.js";import"./ItemMedia-CA0v0FES.js";import"./Avatar-DvIRNtFD.js";import"./AvatarGroup-ZhbfQVbg.js";import"./ItemLabel-Bm3N4pYZ.js";import"./Heading-DbcoKLCF.js";import"./useHighlightedText-BRn3Y6eP.js";import"./ItemControls-qHfMuIc9.js";import"./Badge-BIDIVw4c.js";import"./Tooltip-BSOZPoWY.js";import"./ChevronRight-DBwq3XHL.js";import"./FieldBase-Ckblxxg8.js";import"./Typography-BpdVjn0E.js";import"./Field-isH0pNvY.js";import"./Label-Dd74I3m8.js";import"./Input-CY8QbEGH.js";import"./useMenu-CWGyHl6t.js";import"./InformationSquare-Dh_YsVEb.js";import"./ArrowUndo-CFuM19Sy.js";import"./Globe-Bu8bVqE-.js";import"./InboxFill-BGhQn-_D.js";import"./PersonGroup-BX887kaU.js";import"./MenuGrid-RyM3ZUbY.js";import"./Buildings2-emiLpB8-.js";import"./Bell-CyD4qqiA.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DdbCRe3c.js";import"./Trash-DUUyaNjQ.js";const ie={title:"Layout/GlobalMenu",component:d,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g}},p=m((s,i)=>{const n=m((c=[])=>c.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?n(e.items):e.items})),"select");return{...s,items:n(s.items)}},"selectItem"),o={args:{menu:u,localeSwitcher:a}},r={args:{menu:p(b,"sent"),localeSwitcher:a}},t={globals:{theme:"neutral"},args:{menu:p(h,"forms"),logoutButton:void 0,localeSwitcher:a}},me=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    menu: desktopMenu,
    localeSwitcher
  }
}`,...o.parameters?.docs?.source},description:{story:"Desktop: inbox folders live in the sidebar, so only primary items are shown. A primary item is selected.",...o.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    menu: selectItem(mobileMenu, 'sent'),
    localeSwitcher
  }
}`,...r.parameters?.docs?.source},description:{story:"Mobile: the inbox is expanded with its folders, since there is no sidebar. A folder is selected.",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'neutral'
  },
  args: {
    menu: selectItem(loggedOutMenu, 'forms'),
    logoutButton: undefined,
    localeSwitcher
  }
}`,...t.parameters?.docs?.source},description:{story:"Before login (grey). Same on desktop and mobile.",...t.parameters?.docs?.description}}};export{o as Desktop,t as LoggedOut,r as Mobile,me as __namedExportsOrder,ie as default};
