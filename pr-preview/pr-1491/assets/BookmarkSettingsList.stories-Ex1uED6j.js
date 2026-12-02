var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-CegX3IH4.js";import{B as a,u as d}from"./useBookmarks-CTerG8vM.js";import{B as l}from"./BookmarkModal-7lswgEUe.js";import{L as u}from"./Layout-mmG2b6uI.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-CWGyHl6t.js";import"./BookmarkSettingsItem-BJkNTn37.js";import"./QueryLabel-ChIHMFDD.js";import"./Plus-l8mOxnXD.js";import"./Heading-DbcoKLCF.js";import"./useHighlightedText-BRn3Y6eP.js";import"./SettingsItemBase-DjdXbfIv.js";import"./ItemMedia-CA0v0FES.js";import"./Avatar-DvIRNtFD.js";import"./AvatarGroup-ZhbfQVbg.js";import"./ChevronUp-BOl-4Zsf.js";import"./ChevronDown-BIZ_R_15.js";import"./ChevronRight-DBwq3XHL.js";import"./ItemBase-YbbMEE1p.js";import"./ItemLink-3TgclZm6.js";import"./ItemControls-qHfMuIc9.js";import"./Badge-BIDIVw4c.js";import"./Tooltip-BSOZPoWY.js";import"./Typography-BpdVjn0E.js";import"./MagnifyingGlass-CeWGLMlG.js";import"./ContextMenu-NCHqITIl.js";import"./useDropdownMenuController-Ce9h5tWo.js";import"./useIsDesktop-BXNj2FdF.js";import"./Dropdown-DbjmKNJD.js";import"./SearchField-CGTpYoG7.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-D3rQK4c8.js";import"./MenuListDivider-DkzBPXl7.js";import"./MenuItem-DxBPJwsW.js";import"./CheckboxUncheckedIcon-16h6_YeW.js";import"./RadioUncheckedIcon-DnE1Xp4L.js";import"./ItemLabel-Bm3N4pYZ.js";import"./FieldBase-Ckblxxg8.js";import"./Field-isH0pNvY.js";import"./Label-Dd74I3m8.js";import"./Input-CY8QbEGH.js";import"./InformationSquare-Dh_YsVEb.js";import"./Pencil-CHMurMeH.js";import"./Trash-DUUyaNjQ.js";import"./SettingsModal-BClu0B8j.js";import"./ModalBody-C4UjbUm6.js";import"./Section-BaIFrA_2.js";import"./Flex-BLK_vuJb.js";import"./ButtonGroup-CuHIy8Aq.js";import"./ButtonLabel-C7kOTRwN.js";import"./TextField-BVRR4WJv.js";import"./SkipLink-DnxHooHi.js";import"./CookieBanner-D0tM_S6L.js";import"./Link-J4n3G0j7.js";import"./Banner-B8oFO3ZZ.js";import"./GlobalHeader-GFUvAl6z.js";import"./GlobalAccountButton-RyZkn9JP.js";import"./Enter-BjhOw7Na.js";import"./GlobalMenuButton-jOf6mbEe.js";import"./MenuHamburger-FwLzAiJk.js";import"./AccountSelector-Cj8E6ScZ.js";import"./Switch-BM3HbWBQ.js";import"./AccountMenu-DQPUgdyq.js";import"./GlobalMenu-D9bSP-M1.js";import"./Checkmark-nMdzUVld.js";import"./ArrowUndo-CFuM19Sy.js";import"./Globe-Bu8bVqE-.js";import"./BreadcrumbsLink-BRWmlzfx.js";import"./ArrowRight-5LRaS-Jh.js";import"./Footer-CVUBFJEb.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
