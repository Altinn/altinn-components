var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-CSkp7Tyi.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-GJ6ktnM9.js";import"./iframe-DqSyBMGT.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-CGMVfdrZ.js";import"./SearchField-8f1qdIm9.js";import"./MagnifyingGlass-zOiRREI0.js";import"./MenuListItem-C6vACQvb.js";import"./MenuListDivider-D2yAu7uk.js";import"./MenuItem-XHu9ctfe.js";import"./CheckboxUncheckedIcon-AiB3BezT.js";import"./RadioUncheckedIcon-CeWM9V9x.js";import"./ItemMedia-BQvcgHPt.js";import"./Avatar-DTTJ-Bd5.js";import"./AvatarGroup-DhAAxXsb.js";import"./ItemLabel-DoXNKUEy.js";import"./Heading-HnyCx9kz.js";import"./useHighlightedText-qSgGyv2z.js";import"./ItemControls-Eg0OR_Sx.js";import"./Badge-CIqwrVG2.js";import"./Tooltip-ClIXcbad.js";import"./ChevronRight-Duyu8k4p.js";import"./FieldBase-BtxgQ9_6.js";import"./Typography-DaLgICdB.js";import"./Field-NEObCIEj.js";import"./Label-CVI4aP1N.js";import"./Input-BFZm6KaQ.js";import"./useMenu-CjqaLzf9.js";import"./InformationSquare-5YUyjLX7.js";import"./ArrowUndo-Aw8z-0pQ.js";import"./Globe-C7spGRQP.js";import"./InboxFill-MUJQDhtX.js";import"./PersonCircle-CA-PYSL0.js";import"./MenuGrid-CnGdyPn7.js";import"./Buildings2-DNLPm5Nf.js";import"./Heart-CE8_vc2z.js";import"./Bell-D2RHpPEx.js";import"./Bookmark-BEcA53AO.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CnnZ5wCU.js";import"./Trash-DfUGjGp-.js";const pe={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},ae=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
