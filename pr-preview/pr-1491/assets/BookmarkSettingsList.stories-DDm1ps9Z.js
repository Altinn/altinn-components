var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-DZguErzD.js";import{B as a,u as d}from"./useBookmarks-BLSji2H0.js";import{B as l}from"./BookmarkModal-ClLkX26k.js";import{L as u}from"./Layout-iVoTZD4Y.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-CcCwYheo.js";import"./BookmarkSettingsItem-CYy91ZU8.js";import"./QueryLabel-l7RQkVJz.js";import"./Plus-BgYOBYLW.js";import"./Heading-CqOk9Q0G.js";import"./useHighlightedText-4Wp3wzqw.js";import"./SettingsItemBase-CgC9os8B.js";import"./ItemMedia-DVKRXqIX.js";import"./Avatar-CTkGL9bv.js";import"./AvatarGroup-mTr_Maj-.js";import"./ChevronUp-DM4Y-uuK.js";import"./ChevronDown-CD729TmQ.js";import"./ChevronRight-33lnCqNV.js";import"./ItemBase-DoZjdBsl.js";import"./ItemLink-7VXzay2B.js";import"./ItemControls-q_b_QMc2.js";import"./Badge-BX4fATgj.js";import"./Tooltip-Cn2i6NPo.js";import"./Typography-BlvnJhEr.js";import"./MagnifyingGlass-DOsZ6vwN.js";import"./ContextMenu-Dopi4-Z4.js";import"./useDropdownMenuController-5ZTfilfA.js";import"./useIsDesktop-B0z95R1z.js";import"./Dropdown-CB1VPJOx.js";import"./SearchField-CxlhZqqG.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-Dy8yEOL1.js";import"./MenuListDivider-DcNMbKhB.js";import"./MenuItem-DCVIeuA8.js";import"./CheckboxUncheckedIcon-TvKRWumn.js";import"./RadioUncheckedIcon-CdicKaWz.js";import"./ItemLabel-CpQFjx9b.js";import"./FieldBase-z1hWWkBS.js";import"./Field-DBn0narb.js";import"./Label-OeGlvs-L.js";import"./Input-DhDIWdtc.js";import"./InformationSquare-IxslmsM5.js";import"./Pencil-C4_2IArI.js";import"./Trash-B1QQEmkd.js";import"./SettingsModal-Av5UbGXo.js";import"./ModalBody-pKkWuRBA.js";import"./Section-CMGm8ohA.js";import"./Flex-CIxbI3JB.js";import"./ButtonGroup-BPdanUe3.js";import"./ButtonLabel-DgsyclnQ.js";import"./TextField-BrdhSn_o.js";import"./SkipLink-CgIDfFMo.js";import"./CookieBanner-BBYDJyA1.js";import"./Link-DP_ye8ek.js";import"./Banner-DRl-fgqS.js";import"./GlobalHeader-DVmmeLbF.js";import"./GlobalAccountButton-0EgSifLu.js";import"./Enter-BLYaM1O-.js";import"./GlobalMenuButton-BKEDBSJy.js";import"./MenuHamburger-DcBrbV37.js";import"./AccountSelector-Bc-REaDm.js";import"./Switch-Cs6OTGcE.js";import"./AccountMenu-C1yivdRC.js";import"./GlobalMenu-BhzNBHr8.js";import"./Checkmark-BzntYmD6.js";import"./ArrowUndo-B9VQW9Lt.js";import"./Globe-CKJBLM0D.js";import"./BreadcrumbsLink-DV0bGdsz.js";import"./ArrowRight-CCH0NMEO.js";import"./Footer-U6mxdNec.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
