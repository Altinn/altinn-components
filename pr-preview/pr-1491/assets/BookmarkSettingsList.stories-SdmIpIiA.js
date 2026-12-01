var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-gBb7SvVZ.js";import{B as a,u as d}from"./useBookmarks-DAPxXVu_.js";import{B as l}from"./BookmarkModal-Dyz53-h7.js";import{L as u}from"./Layout-CYd9qTIt.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-CyKiI9VU.js";import"./BookmarkSettingsItem-DMAYlNN0.js";import"./QueryLabel-Bc5zsdlL.js";import"./Plus-CZ6jhnDu.js";import"./Heading-CfeHhzT8.js";import"./useHighlightedText-DVjhMGgU.js";import"./SettingsItemBase-CZP7vO1y.js";import"./ItemMedia-cuVCZBQu.js";import"./Avatar-DVZOBGWt.js";import"./AvatarGroup-BcBZegHS.js";import"./ChevronUp-7sJYnfVX.js";import"./ChevronDown-QK6vfRyn.js";import"./ChevronRight-DBjTZtqt.js";import"./ItemBase-Xf0dPM96.js";import"./ItemLink-CdmW6NV5.js";import"./ItemControls-CxBwRPmj.js";import"./Badge-BD5MkZEJ.js";import"./Tooltip-DU6waSLX.js";import"./Typography-B6OxEua6.js";import"./MagnifyingGlass-B4hoj0if.js";import"./ContextMenu-DpgPrU9i.js";import"./useDropdownMenuController-CWCxiMYh.js";import"./useIsDesktop-C0DuHpd2.js";import"./Dropdown-NvlEZ_2n.js";import"./SearchField-1aQcExU6.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-2DKjYMLC.js";import"./MenuListDivider-Dk2dgDOr.js";import"./MenuItem-DgPQbBHK.js";import"./CheckboxUncheckedIcon-Chd0qL4I.js";import"./RadioUncheckedIcon-BoMxDrIb.js";import"./ItemLabel-rX6TMdca.js";import"./FieldBase-DH0e8zYg.js";import"./Field-Cir2Hjex.js";import"./Label-C14Hyjf1.js";import"./Input-Bi6jbGKN.js";import"./InformationSquare-BaYI_bPo.js";import"./Pencil-CuL6Tm90.js";import"./Trash-DxTpDjEn.js";import"./SettingsModal-DE9chLpG.js";import"./ModalBody-7fCWGKHx.js";import"./Section-3lGM3SJh.js";import"./Flex-KeFZ3m2G.js";import"./ButtonGroup-BhaIxi3x.js";import"./ButtonLabel-BB2f6plw.js";import"./TextField-BSHxzYSm.js";import"./SkipLink-1Zgtb6K3.js";import"./CookieBanner-BTvlFwKf.js";import"./Link-BCuj4Ug2.js";import"./Banner-OMunViy8.js";import"./GlobalHeader-Bx-phkY6.js";import"./GlobalAccountButton-Ds2epvWn.js";import"./Enter-DmkzDZov.js";import"./GlobalMenuButton-CkEOwGaX.js";import"./MenuHamburger-CuC25vCH.js";import"./AccountSelector-BHW2Pzmj.js";import"./Switch-CEF1wAqA.js";import"./AccountMenu-DLTeBm_C.js";import"./GlobalMenu-DBrgQdy6.js";import"./Checkmark-BjcpOpRd.js";import"./ArrowUndo-DvgaaQwF.js";import"./Globe-CReHKETE.js";import"./BreadcrumbsLink-AYbfNG8n.js";import"./ArrowRight-XzJ4z0tL.js";import"./Footer-BivAgHa3.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
