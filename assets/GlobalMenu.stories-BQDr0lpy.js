var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-DourtYT3.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-un4OfFM0.js";import"./iframe-DVBLGhVg.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-CKeZM4ek.js";import"./SearchField-dBcogpKr.js";import"./MagnifyingGlass-CuAP_JV3.js";import"./MenuListItem-Bwr8fGhS.js";import"./MenuListDivider-CUktSJI9.js";import"./MenuItem-DDukmFaA.js";import"./CheckboxUncheckedIcon-DYkBJe5J.js";import"./RadioUncheckedIcon-DDrMsK2Y.js";import"./ItemMedia-DxVxd9HS.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./ItemLabel-BBf_cMg6.js";import"./Heading-DLwC73bc.js";import"./useHighlightedText-BbmhtHPx.js";import"./ItemControls-1-bXc3d7.js";import"./Badge-F4doC2N_.js";import"./Tooltip--Ig9WEP_.js";import"./ChevronRight-BT-5UNSI.js";import"./FieldBase-oBa-b773.js";import"./Typography-CtIZlnsm.js";import"./Field-DyMYvhMQ.js";import"./Label-87-EbtfX.js";import"./Input-B8Ap1BuG.js";import"./useMenu-SbZoRi0y.js";import"./InformationSquare-hjlxqx6M.js";import"./ArrowUndo-Cq8tb7FQ.js";import"./Globe-D6-gh-iC.js";import"./InboxFill-b67XDziU.js";import"./PersonCircle-DemBQfVL.js";import"./MenuGrid-BwtVBzEj.js";import"./Buildings2-owkS-ly3.js";import"./Heart-BGpDXm4V.js";import"./Bell-D14_Cs2t.js";import"./Bookmark-CrIzr0Tq.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-B1Klpiu_.js";import"./Trash-B5cFuamu.js";const pe={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},ae=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
