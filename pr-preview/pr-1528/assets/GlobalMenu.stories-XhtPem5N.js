var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-CfGFcnaP.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-BClqpPa7.js";import"./iframe-CcLz7zh4.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-BkUDC7gA.js";import"./SearchField-Rhah3bzo.js";import"./MagnifyingGlass-AN-l9U7P.js";import"./MenuListItem-D_REpQ5I.js";import"./MenuListDivider-DrZxnaQE.js";import"./MenuItem-B1imJQvG.js";import"./CheckboxUncheckedIcon-C-9o5Dd6.js";import"./RadioUncheckedIcon-CDmFUQLD.js";import"./ItemMedia-DugVfzmk.js";import"./Avatar-B9Q_6m0D.js";import"./AvatarGroup-BervR7MR.js";import"./ItemLabel-BfoOP4Wy.js";import"./Heading-W20scA0X.js";import"./useHighlightedText-BkpfoeSv.js";import"./ItemControls-CHXKCUxj.js";import"./Badge-GoIxUXVX.js";import"./Tooltip-DoemaGlC.js";import"./ChevronRight-DpwNIDq0.js";import"./FieldBase-CogQoM8T.js";import"./Typography-Bt_mcOPF.js";import"./Field-BRR7HN6p.js";import"./Label-934WXx_U.js";import"./Input-Bwdn0dDJ.js";import"./useMenu-DothR7_q.js";import"./InformationSquare-iA2jjxTV.js";import"./ArrowUndo-iMXLf2NH.js";import"./Globe-BvjebhSf.js";import"./InboxFill-BxR9Ta_9.js";import"./PersonCircle-d9EWeaE5.js";import"./MenuGrid-BXurrtYY.js";import"./Buildings2-DmE7-vx-.js";import"./Heart-ChIoYvab.js";import"./Bell-CepmnPNJ.js";import"./Bookmark-BDPWaECS.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-pmCba61_.js";import"./Trash-C90xfYAi.js";const pe={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},ae=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
