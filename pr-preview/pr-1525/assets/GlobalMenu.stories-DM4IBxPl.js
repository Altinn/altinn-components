var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-Demz_QQr.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-C_Pwpdo0.js";import"./iframe-CKI-OX2s.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-2_tF6AYj.js";import"./SearchField-BFppGNn9.js";import"./MagnifyingGlass-CtIKN9j2.js";import"./MenuListItem-BX06yNfe.js";import"./MenuListDivider-Dd6lPlvj.js";import"./MenuItem-DPcZrOXB.js";import"./CheckboxUncheckedIcon-KnZ8oly4.js";import"./RadioUncheckedIcon-CN500Swl.js";import"./ItemMedia-Al-3C92r.js";import"./Avatar-BqTjEelF.js";import"./AvatarGroup-BVfQcsJT.js";import"./ItemLabel-ByTDXDYP.js";import"./Heading-V6MiKGZq.js";import"./useHighlightedText-DF5ZKAxQ.js";import"./ItemControls-DEFzT1Hd.js";import"./Badge-DbM_nK8I.js";import"./Tooltip-D1UOAZhd.js";import"./ChevronRight-DVH7aVaa.js";import"./FieldBase-DyV6g92Z.js";import"./Typography-DRzNNwHe.js";import"./Field-CAtpJ6Dd.js";import"./Label-BjuzHmaO.js";import"./Input-DHbXH0x7.js";import"./useMenu-C910i1Kj.js";import"./InformationSquare-aCo3-Nmq.js";import"./ArrowUndo-CS8vJmjb.js";import"./Globe-MC1q8nIH.js";import"./InboxFill-CtaSjt54.js";import"./PersonCircle-BzrkS53C.js";import"./MenuGrid-B7q8iq9l.js";import"./Buildings2-CLc2pPlf.js";import"./Heart-CvsNClum.js";import"./Bell-BcJcj0wC.js";import"./Bookmark-DnfKaKhf.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CuSCxJrm.js";import"./Trash-D6vXwPhU.js";const pe={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},ae=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
