var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-BNOeOh78.js";import{B as a,u as d}from"./useBookmarks-DQpfhvJh.js";import{B as l}from"./BookmarkModal-B0SNrqVR.js";import{L as u}from"./Layout-D-lzEV2z.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-Dl9kYrtG.js";import"./BookmarkSettingsItem-BB3I4-TW.js";import"./QueryLabel-CY-t9oti.js";import"./Plus-pL7jnNEo.js";import"./Heading-BErIlZmX.js";import"./useHighlightedText-CsaUQIH0.js";import"./SettingsItemBase-d2dhZoiN.js";import"./ItemMedia-S1NQe1f5.js";import"./Avatar-BPO6N3F-.js";import"./AvatarGroup-DNmjudL0.js";import"./ChevronUp-CtUsy1Od.js";import"./ChevronDown-zL1wx2Nt.js";import"./ChevronRight-BCM_Z1ra.js";import"./ItemBase-Cw1k7C0r.js";import"./ItemLink-D7hiCXhF.js";import"./ItemControls-Dx3dH7IQ.js";import"./Badge-hfPD6Vnd.js";import"./Tooltip-BlAwg2U9.js";import"./Typography-BLs5c8nR.js";import"./MagnifyingGlass-B9ROce7O.js";import"./ContextMenu-CLZyCpz4.js";import"./useDropdownMenuController-B8Vf-kDw.js";import"./useIsDesktop-xfr2oU5D.js";import"./Dropdown-CZ81h98v.js";import"./SearchField-BEiaQISt.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-Cff8NVPi.js";import"./MenuListDivider-D03-Eqs2.js";import"./MenuItem-DInoaT8d.js";import"./CheckboxUncheckedIcon-D-aCxmxL.js";import"./RadioUncheckedIcon-DHMxbvQQ.js";import"./ItemLabel-B7pdxep6.js";import"./FieldBase-BIsakKL-.js";import"./Field-CM0Dczib.js";import"./Label-CwC2S4wO.js";import"./Input-CSo2fHRf.js";import"./InformationSquare-Ca04FoCH.js";import"./Pencil-DuOtoSJX.js";import"./Trash-CHAUBo2s.js";import"./SettingsModal-Du9L-79c.js";import"./ModalBody-D3JsUT3Y.js";import"./Section-CbSifW_U.js";import"./Flex-CL8_e7DT.js";import"./ButtonGroup-D2gCAdmZ.js";import"./ButtonLabel-zFWMLVEb.js";import"./TextField-Dk-bjCOe.js";import"./SkipLink-CXMXoC49.js";import"./CookieBanner-fPIwNqD2.js";import"./Link-D_6DCMDk.js";import"./Banner-DrR_pL8Q.js";import"./GlobalHeader-1fBySME6.js";import"./GlobalAccountButton-CqK6BwCi.js";import"./Enter-C5WBQ_M6.js";import"./GlobalMenuButton-Cu7v_HvH.js";import"./MenuHamburger-Bnu-_vmX.js";import"./AccountSelector-CdVywCMg.js";import"./Switch-cLwQQ6no.js";import"./AccountMenu-eguA7SrS.js";import"./GlobalMenu-DUcvY2Qi.js";import"./Checkmark-D9ri0wos.js";import"./ArrowUndo-BorxTMM7.js";import"./Globe-M8GEbKVB.js";import"./BreadcrumbsLink-DxLcUjYY.js";import"./ArrowRight-BuQErtRv.js";import"./Footer-DWg7o9Sj.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
