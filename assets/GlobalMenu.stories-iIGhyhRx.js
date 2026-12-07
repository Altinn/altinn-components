var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-D4kzLcrJ.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-BKCFPkxQ.js";import"./iframe-ECh6I65M.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-Db2eR7N5.js";import"./SearchField-qwcJV716.js";import"./MagnifyingGlass-Cb-jR0gY.js";import"./MenuListItem-Bvt3xHGD.js";import"./MenuListDivider-Ds28Qy3C.js";import"./MenuItem-CKTrW2Xp.js";import"./CheckboxUncheckedIcon-l7DBa43o.js";import"./RadioUncheckedIcon-kDxYPAps.js";import"./ItemMedia-5BF0NOYS.js";import"./Avatar-Lpn5cNSv.js";import"./AvatarGroup-ROrb_UQN.js";import"./ItemLabel-B6_-4FO9.js";import"./Heading-lWNBrLrt.js";import"./useHighlightedText-Cj1dfOiZ.js";import"./ItemControls-CFTXq8QA.js";import"./Badge-B8D6Ty8C.js";import"./Tooltip-BfUi6ubS.js";import"./ChevronRight-CJJwH2do.js";import"./FieldBase-B5WtmU8r.js";import"./Typography-B5fIEvsu.js";import"./Field-C7eCcFzP.js";import"./Label-B5mqGHVC.js";import"./Input-DOv10o5l.js";import"./useMenu-C6fE-NuO.js";import"./InformationSquare-x_Jk96M-.js";import"./ArrowUndo-BVO1NfPB.js";import"./Globe-LXXpkIQE.js";import"./InboxFill-Dnh1NSKH.js";import"./PersonGroup-DCCNsqLC.js";import"./MenuGrid-DAngnliv.js";import"./Buildings2-BajXO9B_.js";import"./Bell-DYTP1GV1.js";import"./Bookmark-CIcB3RxV.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-D9nrJusy.js";import"./Trash-CqiiQaqC.js";const me={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},pe=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
