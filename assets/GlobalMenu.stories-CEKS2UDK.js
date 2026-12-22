var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-B1GXEvuU.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-DRMGqRF0.js";import"./iframe-CPORVPK8.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-e9igUTJy.js";import"./SearchField-BJ1FRK4R.js";import"./MagnifyingGlass-DYrOsvRO.js";import"./MenuListItem-CCxAdjBk.js";import"./MenuListDivider-HYp2ZsUB.js";import"./MenuItem-xZUqruUB.js";import"./CheckboxUncheckedIcon-CAfYvaqf.js";import"./RadioUncheckedIcon-VQ154gOV.js";import"./ItemMedia-QEOLLv-5.js";import"./Avatar-CuXKntJT.js";import"./AvatarGroup-Dpo0ySmB.js";import"./ItemLabel-Bt-oP6Lw.js";import"./Heading-BaVk7fgW.js";import"./useHighlightedText-DZMnP7Ga.js";import"./ItemControls-B_hKk4pk.js";import"./Badge-CCBGlzcP.js";import"./Tooltip-CViOXVIl.js";import"./ChevronRight-B3aTFaX6.js";import"./FieldBase-BTuCbr1j.js";import"./Typography-Br8UBFzc.js";import"./Field-BNuI9Ygy.js";import"./Label-CbefJ57X.js";import"./Input-TVY7jdwj.js";import"./useMenu-ClkFUWOv.js";import"./InformationSquare-wr03nNe7.js";import"./ArrowUndo-D8SJ2HIv.js";import"./Globe-Dy2D5JpD.js";import"./InboxFill-CsSy5gDm.js";import"./PersonCircle-BWG58qie.js";import"./MenuGrid-DnzRra0M.js";import"./Buildings2-2MjPB9GA.js";import"./Heart-5BA35BHV.js";import"./Bell-DRV3Dvb9.js";import"./Bookmark-BW1hKknd.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CNBbeuRx.js";import"./Trash-BLT6MnZP.js";const pe={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},ae=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
