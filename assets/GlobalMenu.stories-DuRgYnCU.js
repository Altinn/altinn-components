var c=Object.defineProperty;var m=(s,i)=>c(s,"name",{value:i,configurable:!0});import{G as l}from"./GlobalMenu-BzYj5Y9G.js";import{d,l as u,g,m as b,b as f}from"./localeSwitcher-BAJH5Qlj.js";import"./iframe-k5EFpjK1.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./Checkmark-R5ILSOzo.js";import"./SearchField-8REXsHxa.js";import"./MagnifyingGlass-0aqtlrvP.js";import"./MenuListItem-BJlQ8eDm.js";import"./MenuListDivider-Di250V8h.js";import"./MenuItem-CuzxwhsI.js";import"./CheckboxUncheckedIcon-HRIgWtsd.js";import"./RadioUncheckedIcon-CATV5ZnJ.js";import"./ItemMedia-Cwj4zDK5.js";import"./Avatar-DKaGLKir.js";import"./AvatarGroup-C1Fyem9_.js";import"./ItemLabel-Bm1mqieS.js";import"./Heading-jZpdfNY8.js";import"./useHighlightedText-BFCAckf1.js";import"./ItemControls-BJ0dn1B5.js";import"./Badge-DilXyUO9.js";import"./Tooltip-hAUsN-Z5.js";import"./ChevronRight-BfESjAU-.js";import"./FieldBase-CE36pDHc.js";import"./Typography-BaJrv4Pd.js";import"./Field-DeC8Naf-.js";import"./Label-CmmrZ1z_.js";import"./Input-Vc4fSVYy.js";import"./useMenu-vNw-nrFK.js";import"./InformationSquare-4KOtyGJv.js";import"./ArrowUndo-BTRfyz-p.js";import"./Globe-B9_KZf2r.js";import"./InboxFill-CAUO9YST.js";import"./PersonCircle-KOioSFjI.js";import"./MenuGrid-D9YkpP-6.js";import"./Buildings2-CmW7B6rx.js";import"./Heart-DtKuCbq1.js";import"./Bell-CcZlMEEw.js";import"./Bookmark-C73hGvce.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CVVP8urp.js";import"./Trash-BelMXk3u.js";const pe={title:"Layout/GlobalMenu",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Design reference for how the main menu should look across all Altinn 3 applications."}}},args:{...g,localeSwitcher:u}},a=m((s,i)=>{const p=m((n=[])=>n.map(e=>({...e,selected:e.id===i,items:Array.isArray(e.items)?p(e.items):e.items})),"select");return{...s,items:p(s.items)}},"selectItem"),o={args:{menu:d}},r={args:{menu:a(b,"sent")}},t={globals:{theme:"neutral"},args:{menu:a(f,"forms"),logoutButton:void 0}},ae=["Desktop","Mobile","LoggedOut"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
