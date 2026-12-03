var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-C46QQvZW.js";import{B as a,u as d}from"./useBookmarks-CuPfj0_E.js";import{B as l}from"./BookmarkModal--UKe3iAZ.js";import{L as u}from"./Layout-DR5d_SNu.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-B8w0UiGS.js";import"./BookmarkSettingsItem-_m63NRk2.js";import"./QueryLabel-DzOjMTO0.js";import"./Plus-gVBmmShN.js";import"./Heading-DfsSFnmA.js";import"./useHighlightedText-DWZLfV81.js";import"./SettingsItemBase-r_sq0rtO.js";import"./ItemMedia-CYdVPzO3.js";import"./Avatar-Db2ed2uU.js";import"./AvatarGroup-B4ld7SaB.js";import"./ChevronUp-CRgr8MA5.js";import"./ChevronDown-CqkHxWPV.js";import"./ChevronRight-q1S9DEAI.js";import"./ItemBase-Bth31gad.js";import"./ItemLink-DJ5Yy1W2.js";import"./ItemControls-BtLX3MUI.js";import"./Badge-DeRvBitZ.js";import"./Tooltip-B2JRNLJb.js";import"./Typography-DH91-W4s.js";import"./MagnifyingGlass-DDNGxOIZ.js";import"./ContextMenu-AwJRmX2Y.js";import"./useDropdownMenuController-D3mAr8Pa.js";import"./useIsDesktop-i5Kf3Izq.js";import"./Dropdown-N7SOoGhZ.js";import"./SearchField-ChcqUgz-.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-HZo4-9tQ.js";import"./MenuListDivider-DD849hWs.js";import"./MenuItem-BbhjaW6_.js";import"./CheckboxUncheckedIcon-6PpIzf7z.js";import"./RadioUncheckedIcon-DQsB3Wmm.js";import"./ItemLabel-flXe__Nc.js";import"./FieldBase-4mwEUztj.js";import"./Field-BlB_EjT-.js";import"./Label-Ck_yDBKf.js";import"./Input-BCVIyxsJ.js";import"./InformationSquare-DqNocXis.js";import"./Pencil-Bu0bUQRG.js";import"./Trash-B0vwmCp0.js";import"./SettingsModal-BHyqNVFz.js";import"./ModalBody-C5beNsP6.js";import"./Section-BdO1JzAc.js";import"./Flex-DTdLgBtO.js";import"./ButtonGroup-B2HuyIlH.js";import"./ButtonLabel-DXL-35iG.js";import"./TextField-D8Odm3WO.js";import"./SkipLink-BjavHnLz.js";import"./CookieBanner-DaHcUonB.js";import"./Link-CMLQmBlW.js";import"./Banner-CrTnNDxz.js";import"./GlobalHeader-DW-FZJ60.js";import"./GlobalAccountButton-Dtp0xOY2.js";import"./Enter-BuBOl-3t.js";import"./GlobalMenuButton-DV4uSz-o.js";import"./MenuHamburger-Du3Par1p.js";import"./AccountSelector-Ca_-JwlI.js";import"./Switch-PT0K6du0.js";import"./AccountMenu-3X8KDaBo.js";import"./GlobalMenu-DFAXfJDT.js";import"./Checkmark-BXSRWwq-.js";import"./ArrowUndo-Dv21T9Sn.js";import"./Globe-BJ6nDEX9.js";import"./BreadcrumbsLink-CtrE5Iaf.js";import"./ArrowRight-_HyypbW7.js";import"./Footer-D1z9rL7_.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
