var l=Object.defineProperty;var m=(s,i)=>l(s,"name",{value:i,configurable:!0});import{G as d}from"./GlobalMenu-DhwPzeY1.js";import{l as a,d as u,g,m as b,b as h}from"./localeSwitcher-3IA8nDUO.js";import"./iframe-BxWaoqj6.js";import"./preload-helper-Cc2_yIPf.js";import"./useMenu-Dkf53BM9.js";import"./Checkmark-BesvHcxN.js";import"./SearchField-BTZ93L-V.js";import"./MagnifyingGlass-CL1CHdMD.js";import"./MenuListItem-nEGtZGGR.js";import"./MenuListDivider-Dag_T1yY.js";import"./MenuItem-Dt3PLlxK.js";import"./CheckboxUncheckedIcon-DAuabLrG.js";import"./RadioUncheckedIcon-ByRX_2LB.js";import"./ItemMedia-D9ET2jDL.js";import"./Avatar-DLuAbd1f.js";import"./AvatarGroup-q3934wy9.js";import"./ItemLabel-CuOZLQYJ.js";import"./Heading-CVggwL1y.js";import"./useHighlightedText-Ce00kPv4.js";import"./ItemControls-Bq3MTIam.js";import"./Badge-D1--qa_C.js";import"./Tooltip-CK9GZcSm.js";import"./ChevronRight-DCNaUSF-.js";import"./FieldBase-Dqb8O7n0.js";import"./Typography-BzRcBAI3.js";import"./Field-DmH9AhID.js";import"./Label-8X40YOKl.js";import"./Input-D9lwScMC.js";import"./InformationSquare-vWE2_kYB.js";import"./ArrowUndo-Hhu4MjPg.js";import"./Globe-CueeHJsQ.js";import"./InboxFill-3I4PISJj.js";import"./PersonGroup-DpxuUYrj.js";import"./MenuGrid-Dh4yoAK4.js";import"./Buildings2-DAiJeIgN.js";import"./Bell-BBOk3BBU.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-D5OVS1z4.js";import"./Trash-dpefkm4S.js";const se={title:"Layout/GlobalMenu",component:d,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g}},p=m((s,i)=>{const n=m((c=[])=>c.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?n(e.items):e.items})),"select");return{...s,items:n(s.items)}},"selectItem"),o={args:{menu:u,localeSwitcher:a}},r={args:{menu:p(b,"sent"),localeSwitcher:a}},t={globals:{theme:"neutral"},args:{menu:p(h,"forms"),logoutButton:void 0,localeSwitcher:a}},ie=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source},description:{story:"Before login (grey). Same on desktop and mobile.",...t.parameters?.docs?.description}}};export{o as Desktop,t as LoggedOut,r as Mobile,ie as __namedExportsOrder,se as default};
