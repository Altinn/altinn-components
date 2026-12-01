var l=Object.defineProperty;var m=(s,i)=>l(s,"name",{value:i,configurable:!0});import{G as d}from"./GlobalMenu-DBrgQdy6.js";import{l as a,d as u,g,m as b,b as h}from"./localeSwitcher-CPOLw1Pe.js";import"./iframe-gBb7SvVZ.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-BjcpOpRd.js";import"./SearchField-1aQcExU6.js";import"./MagnifyingGlass-B4hoj0if.js";import"./MenuListItem-2DKjYMLC.js";import"./MenuListDivider-Dk2dgDOr.js";import"./MenuItem-DgPQbBHK.js";import"./CheckboxUncheckedIcon-Chd0qL4I.js";import"./RadioUncheckedIcon-BoMxDrIb.js";import"./ItemMedia-cuVCZBQu.js";import"./Avatar-DVZOBGWt.js";import"./AvatarGroup-BcBZegHS.js";import"./ItemLabel-rX6TMdca.js";import"./Heading-CfeHhzT8.js";import"./useHighlightedText-DVjhMGgU.js";import"./ItemControls-CxBwRPmj.js";import"./Badge-BD5MkZEJ.js";import"./Tooltip-DU6waSLX.js";import"./ChevronRight-DBjTZtqt.js";import"./FieldBase-DH0e8zYg.js";import"./Typography-B6OxEua6.js";import"./Field-Cir2Hjex.js";import"./Label-C14Hyjf1.js";import"./Input-Bi6jbGKN.js";import"./useMenu-CyKiI9VU.js";import"./InformationSquare-BaYI_bPo.js";import"./ArrowUndo-DvgaaQwF.js";import"./Globe-CReHKETE.js";import"./InboxFill-CKog4CWt.js";import"./PersonGroup-9Lf4Gtah.js";import"./MenuGrid-eXFw3XMr.js";import"./Buildings2-BmZ1f6YN.js";import"./Bell-D9qrkS7o.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-Bf0F_KQi.js";import"./Trash-DxTpDjEn.js";const ie={title:"Layout/GlobalMenu",component:d,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g}},p=m((s,i)=>{const n=m((c=[])=>c.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?n(e.items):e.items})),"select");return{...s,items:n(s.items)}},"selectItem"),o={args:{menu:u,localeSwitcher:a}},r={args:{menu:p(b,"sent"),localeSwitcher:a}},t={globals:{theme:"neutral"},args:{menu:p(h,"forms"),logoutButton:void 0,localeSwitcher:a}},me=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
