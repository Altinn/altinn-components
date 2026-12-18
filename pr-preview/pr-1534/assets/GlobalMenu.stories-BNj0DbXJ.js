var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-H9AgTV6-.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-BH9FxVj7.js";import"./iframe-vf5ixicp.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-D1NG29dV.js";import"./SearchField-Bd0XDH26.js";import"./MagnifyingGlass-BVuRUbna.js";import"./MenuListItem-CAEf1Ujo.js";import"./MenuListDivider-Dq2LUqXu.js";import"./MenuItem-Bq_zImYP.js";import"./CheckboxUncheckedIcon-DBhuC2gp.js";import"./RadioUncheckedIcon-DbGRisVu.js";import"./ItemMedia-D4LlQINp.js";import"./Avatar-UlxDFEq5.js";import"./AvatarGroup-lXNRonnv.js";import"./ItemLabel-ejbGYqwV.js";import"./Heading-BHNG5YII.js";import"./useHighlightedText-C53LbO-a.js";import"./ItemControls-PrPzK3Yu.js";import"./Badge-CGwnorrt.js";import"./Tooltip-wLb_8Axd.js";import"./ChevronRight-CkHSJA7N.js";import"./FieldBase-DZXfv0yn.js";import"./Typography-BISKs74B.js";import"./Field-CWeGMxG4.js";import"./Label-B1ieeC55.js";import"./Input-AoWP1lt3.js";import"./useMenu-DOZ9EHkl.js";import"./InformationSquare-BJ5Bdc_P.js";import"./ArrowUndo-C8ZNNBBU.js";import"./Globe-BpX0T04i.js";import"./InboxFill-CYLfVKje.js";import"./PersonCircle-BCwyRNz8.js";import"./MenuGrid-lwMJt0Oe.js";import"./Buildings2-B6uHNjH6.js";import"./Heart-De4T8hM_.js";import"./Bell-ChCRL-WJ.js";import"./Bookmark-BKTXAXP-.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DbcxdYNi.js";import"./Trash-CZDlYxMK.js";const pe={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},ae=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
