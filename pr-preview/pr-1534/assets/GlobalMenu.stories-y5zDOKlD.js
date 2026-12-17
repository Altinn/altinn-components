var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-CCkJZNKj.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-C7Wf7_LH.js";import"./iframe-CXSTY4GO.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-CVQRgDtH.js";import"./SearchField-Bo-Fkifi.js";import"./MagnifyingGlass-FpbBNwO-.js";import"./MenuListItem-EMPSJ93W.js";import"./MenuListDivider-BTI4_pAi.js";import"./MenuItem-C-i-Xj0n.js";import"./CheckboxUncheckedIcon-J2Ngmh_Z.js";import"./RadioUncheckedIcon-o_FUBgxZ.js";import"./ItemMedia-DZQpd6Zi.js";import"./Avatar-BsPasXAg.js";import"./AvatarGroup-BHUPgvzn.js";import"./ItemLabel-DBXSYi53.js";import"./Heading-J3v0ddBB.js";import"./useHighlightedText-DnEQ-6Xk.js";import"./ItemControls-C-u8W0D8.js";import"./Badge-BUHgBHff.js";import"./Tooltip-jIhXyOsp.js";import"./ChevronRight-DNV60ifM.js";import"./FieldBase-CVemBh0X.js";import"./Typography-Domm4JoP.js";import"./Field-CSEXIIXk.js";import"./Label-Dm5t9MNB.js";import"./Input-D70xpeYy.js";import"./useMenu-BQEAYqG9.js";import"./InformationSquare-B0wuiw1o.js";import"./ArrowUndo-D2T0lI2W.js";import"./Globe-Dz230vgs.js";import"./InboxFill-CPaJ9qpe.js";import"./PersonCircle-4oWarHjN.js";import"./MenuGrid-DY52ug9g.js";import"./Buildings2-CREFkXGd.js";import"./Heart-F2uQBcc_.js";import"./Bell-BncMgsOR.js";import"./Bookmark-DX-54YbO.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DYnTIrWq.js";import"./Trash-_xrySjAw.js";const pe={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},ae=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
