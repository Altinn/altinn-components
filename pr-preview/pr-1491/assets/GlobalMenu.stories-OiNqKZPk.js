var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-BPIT15H0.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-Bt1Lehwe.js";import"./iframe-DihyAqWX.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-B9iLR0nO.js";import"./SearchField-Cuc7WkFD.js";import"./MagnifyingGlass-DHUD4Vo8.js";import"./MenuListItem-BE67jGEV.js";import"./MenuListDivider-BiwZMeKw.js";import"./MenuItem-D5DULfCz.js";import"./CheckboxUncheckedIcon-UPnnsFrZ.js";import"./RadioUncheckedIcon-B_ukpwze.js";import"./ItemMedia-sfZQjtmf.js";import"./Avatar-DB9DNQAt.js";import"./AvatarGroup-DckDfP1g.js";import"./ItemLabel-Bx-AmqLg.js";import"./Heading-D_1Tn1SN.js";import"./useHighlightedText-DID1XEzP.js";import"./ItemControls-O-PahTe7.js";import"./Badge-yIh9SUDr.js";import"./Tooltip-Dkc2oL6s.js";import"./ChevronRight-CiG2nsUe.js";import"./FieldBase-DIG_rA8b.js";import"./Typography-Bk23k_1J.js";import"./Field-CIF0_d9C.js";import"./Label-DRG2RCpC.js";import"./Input-C91v5KXB.js";import"./useMenu-4TzedGa1.js";import"./InformationSquare-DRLl7I6M.js";import"./ArrowUndo-DM9FjWSN.js";import"./Globe-k1nkd2-e.js";import"./InboxFill-DI_wx3IQ.js";import"./PersonGroup-Z_ltJuOB.js";import"./MenuGrid-DKwwtpzC.js";import"./Buildings2-BN6ogb9L.js";import"./Bell-KYYBdbJj.js";import"./Bookmark-D5xac9pc.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-ClFujsZA.js";import"./Trash-BlzOilLP.js";const me={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},pe=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
