var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-C8h7LMTi.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-C4Vqrlxm.js";import"./iframe-DLfOOWTo.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-BPPNTJfB.js";import"./SearchField-DGV22b5z.js";import"./MagnifyingGlass-D0rmuYAE.js";import"./MenuListItem-BZTLUmfu.js";import"./MenuListDivider-sF-kGarB.js";import"./MenuItem-wuOZk8N2.js";import"./CheckboxUncheckedIcon-DyYULFBn.js";import"./RadioUncheckedIcon-D-OpABPE.js";import"./ItemMedia-C-jCNWZs.js";import"./Avatar-D9eLnEF_.js";import"./AvatarGroup-BsZkzLry.js";import"./ItemLabel-DZ7lG8ES.js";import"./Heading-bAQlfKwH.js";import"./useHighlightedText-D_NoUF1q.js";import"./ItemControls-B-UEFAL4.js";import"./Badge-BwbemHH6.js";import"./Tooltip-CJyjWeyZ.js";import"./ChevronRight-DmWnGY6n.js";import"./FieldBase-DToyecXt.js";import"./Typography-GQNxs2Vn.js";import"./Field-Bz_pfbKc.js";import"./Label-CdxN8hgX.js";import"./Input-qvejBfuA.js";import"./useMenu-QnBq3Cxf.js";import"./InformationSquare-BYcAZg4a.js";import"./ArrowUndo-D7D2pzp0.js";import"./Globe-C0al3WSP.js";import"./InboxFill-CPveyGqm.js";import"./PersonGroup-BO0sH4Fa.js";import"./MenuGrid-DZHv46E0.js";import"./Buildings2-B8PNIsZY.js";import"./Bell-CuiftHBe.js";import"./Bookmark-BNe68UCv.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DGFtxfW5.js";import"./Trash-CnzACRv1.js";const me={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},pe=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source},description:{story:"Before login (grey). Same on desktop and mobile.",...t.parameters?.docs?.description}}};export{o as Desktop,t as LoggedOut,r as Mobile,pe as __namedExportsOrder,me as default};
