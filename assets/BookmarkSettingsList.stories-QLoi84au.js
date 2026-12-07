var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-B6iwKedt.js";import{B as a,u as d}from"./useBookmarks-Bzb80yiz.js";import{B as l}from"./BookmarkModal-CPgsCw3h.js";import{L as u}from"./Layout-Bpa11Nmr.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-BQk-oRNT.js";import"./BookmarkSettingsItem-CX_4M9S5.js";import"./QueryLabel-Cz8rccqD.js";import"./Plus-CoTz8FZC.js";import"./Heading-BebmQBgg.js";import"./useHighlightedText-BHdvJxgd.js";import"./SettingsItemBase-Mfhg9Cbm.js";import"./ItemMedia-BWEUuc1i.js";import"./Avatar-5ivDjl-K.js";import"./AvatarGroup-dqyCW4BS.js";import"./ChevronUp-BQ9DcBr2.js";import"./ChevronDown-BaHsEhD6.js";import"./ChevronRight-Cdc7z9z8.js";import"./ItemBase-CwFY-JgJ.js";import"./ItemLink-BDEqQp5s.js";import"./ItemControls-DH1Ow-iH.js";import"./Badge-CIk8bY_6.js";import"./Tooltip-DGGcDpA_.js";import"./Typography-BHUkz2b-.js";import"./MagnifyingGlass-BIlR2xci.js";import"./ContextMenu-Dx72JB1z.js";import"./useDropdownMenuController-CZAYwR-D.js";import"./useIsDesktop-D7Cs0yoo.js";import"./Dropdown-BFfJqTmu.js";import"./SearchField-dRxBYohk.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-CMmRee70.js";import"./MenuListDivider-BsXKLt7q.js";import"./MenuItem-B-sB76nL.js";import"./CheckboxUncheckedIcon-Circa_tP.js";import"./RadioUncheckedIcon-DItC03dI.js";import"./ItemLabel-qWQOuqYj.js";import"./FieldBase-DMZKi0Lq.js";import"./Field-DfoZn5zL.js";import"./Label-CqCTJGli.js";import"./Input-bLCZsqVX.js";import"./InformationSquare-uNX7EDFk.js";import"./Pencil-DBaYswRm.js";import"./Trash-El968SM3.js";import"./SettingsModal-ZcI-Xae2.js";import"./ModalBody-DY09ZBl_.js";import"./Section-DoMk1D1b.js";import"./Flex-y3-eMD-G.js";import"./ButtonGroup-n7dNRCUp.js";import"./ButtonLabel-XeVB0QTT.js";import"./TextField-p8KrgaDJ.js";import"./SkipLink-JJwGYzuR.js";import"./CookieBanner-SaGQ6J0i.js";import"./Link-KvPHahzh.js";import"./Banner-W9EY5kMJ.js";import"./GlobalHeader-CKDOVuQg.js";import"./GlobalAccountButton-DhJ-RBoF.js";import"./Enter-CWMD_-HT.js";import"./GlobalMenuButton-DVSobF7R.js";import"./MenuHamburger-X3XlPjFr.js";import"./AccountSelector-DR7gnYKo.js";import"./Switch-DDuKAw-P.js";import"./AccountMenu-CdLF_px2.js";import"./GlobalMenu-BsJOTM1z.js";import"./Checkmark-DVod6IiR.js";import"./ArrowUndo-CuQf8zo3.js";import"./Globe-CfOuLKi4.js";import"./BreadcrumbsLink-swE0O2Ba.js";import"./ArrowRight-CbG3UiBr.js";import"./Footer-CWYXlIa_.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
  const {
    expandedId,
    onClose,
    items
  } = useBookmarks({
    grouped: false
  });
  const modalProps = expandedId && items.find(item => item.id === expandedId);
  return <>
      <BookmarkSettingsList items={items} />
      {expandedId && <BookmarkModal {...modalProps} title="Rediger søk" open={expandedId !== ''} onClose={onClose} buttons={[{
      label: 'Lagre',
      onClick: () => onClose()
    }, {
      label: 'Slett',
      variant: 'outline',
      onClick: () => onClose()
    }]} />}
    </>;
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    expandedId,
    onClose,
    items
  } = useBookmarks({
    grouped: true
  });
  const modalProps = expandedId && items.find(item => item.id === expandedId);
  const groups = {
    '1': {
      title: 'Med tittel'
    },
    '2': {
      title: 'Uten tittel'
    }
  };
  return <>
      <BookmarkSettingsList items={items} groups={groups} />
      {expandedId && <BookmarkModal {...modalProps} title="Rediger søk" open={expandedId !== ''} onClose={onClose} buttons={[{
      label: 'Lagre',
      onClick: () => onClose()
    }, {
      label: 'Slett',
      variant: 'outline',
      onClick: () => onClose()
    }]} />}
    </>;
}`,...m.parameters?.docs?.source}}};export{n as BookmarksList,m as GroupedBookmarksList,_o as __namedExportsOrder,Uo as default};
