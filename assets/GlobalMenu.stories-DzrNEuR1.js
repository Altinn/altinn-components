var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-yquoLmux.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-BchSFRwE.js";import"./iframe-NUgjkEfS.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-Cy4k1I6v.js";import"./SearchField-N1D3Iu2r.js";import"./MagnifyingGlass-BC4jF4Uc.js";import"./MenuListItem-DpiwruIN.js";import"./MenuListDivider-DZl0tQTO.js";import"./MenuItem-DrCtN3b1.js";import"./CheckboxUncheckedIcon-DmFbE4M3.js";import"./RadioUncheckedIcon-D58afQv-.js";import"./ItemMedia-Bgabe5ON.js";import"./Avatar-C8SwabH6.js";import"./AvatarGroup-hrZLGGEc.js";import"./ItemLabel-WgSgMnLb.js";import"./Heading-d3RSuiX9.js";import"./useHighlightedText-ByNGSwkh.js";import"./ItemControls-B8MrLqtS.js";import"./Badge-DW7koyh7.js";import"./Tooltip-bKI3Umme.js";import"./ChevronRight-Cg1PahcP.js";import"./FieldBase-CzMX2mGZ.js";import"./Typography-CSSXHaNh.js";import"./Field-D7-sn36u.js";import"./Label-BJkq0EFz.js";import"./Input-Cg0dN_Xx.js";import"./useMenu-C7mSJ7lv.js";import"./InformationSquare-BCQfDW--.js";import"./ArrowUndo-CqLv9w3I.js";import"./Globe-DyIrMOeX.js";import"./InboxFill--qUFturv.js";import"./PersonCircle-BhMFsPyQ.js";import"./MenuGrid-D_dz7j0g.js";import"./Buildings2-DJouzgi2.js";import"./Heart-CaJSd1aV.js";import"./Bell-Bo_TnSUq.js";import"./Bookmark-BtuCAKcH.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BQT9-s8T.js";import"./Trash-BldQHMtN.js";const pe={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},ae=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
