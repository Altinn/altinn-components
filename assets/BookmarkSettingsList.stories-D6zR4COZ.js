var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-CKI-OX2s.js";import{B as a,u as d}from"./useBookmarks-DlcKuDyG.js";import{B as l}from"./BookmarkModal-BYPDS4K1.js";import{L as u}from"./Layout-Wv8nhEcY.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-C910i1Kj.js";import"./BookmarkSettingsItem-BngQ3cet.js";import"./QueryLabel-DmyamIzw.js";import"./Plus-_j5cjys7.js";import"./Heading-V6MiKGZq.js";import"./useHighlightedText-DF5ZKAxQ.js";import"./SettingsItemBase-BhMs3fgL.js";import"./ItemMedia-Al-3C92r.js";import"./Avatar-BqTjEelF.js";import"./AvatarGroup-BVfQcsJT.js";import"./ChevronUp-CC7IMpU8.js";import"./ChevronDown-_d1l42R-.js";import"./ChevronRight-DVH7aVaa.js";import"./ItemBase-C78q8dgr.js";import"./ItemLink-CGxwEfZ8.js";import"./ItemControls-DEFzT1Hd.js";import"./Badge-DbM_nK8I.js";import"./Tooltip-D1UOAZhd.js";import"./Typography-DRzNNwHe.js";import"./MagnifyingGlass-CtIKN9j2.js";import"./ContextMenu-DotZqqjT.js";import"./useDropdownMenuController-mUjSgD74.js";import"./useIsDesktop-BeECfYmu.js";import"./Dropdown-BiLHAYPa.js";import"./SearchField-BFppGNn9.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BX06yNfe.js";import"./MenuListDivider-Dd6lPlvj.js";import"./MenuItem-DPcZrOXB.js";import"./CheckboxUncheckedIcon-KnZ8oly4.js";import"./RadioUncheckedIcon-CN500Swl.js";import"./ItemLabel-ByTDXDYP.js";import"./FieldBase-DyV6g92Z.js";import"./Field-CAtpJ6Dd.js";import"./Label-BjuzHmaO.js";import"./Input-DHbXH0x7.js";import"./InformationSquare-aCo3-Nmq.js";import"./Pencil-NQ5uw0Jx.js";import"./Trash-D6vXwPhU.js";import"./SettingsModal-D03P24QK.js";import"./ModalBody-z-FrfCKW.js";import"./Section-D9xhBcz7.js";import"./Flex-BiYkMix8.js";import"./ButtonGroup-CdPSOuJj.js";import"./ButtonLabel-DTr-4Kyk.js";import"./TextField-BFg8EaeS.js";import"./SkipLink-DysbGyTI.js";import"./CookieBanner-ChLdpPi0.js";import"./Link-DefRQXwg.js";import"./Banner-CEaPYakR.js";import"./GlobalHeader-D4Tdh_Pp.js";import"./GlobalAccountButton-DDXfO9D4.js";import"./Enter-8tGvro5v.js";import"./GlobalMenuButton-BNmTrHDl.js";import"./MenuHamburger-S9ZpIF9R.js";import"./AccountSelector-B2BdEyRj.js";import"./Switch-ChdrClKn.js";import"./AccountMenu-DrcPpo1x.js";import"./GlobalMenu-Demz_QQr.js";import"./Checkmark-2_tF6AYj.js";import"./ArrowUndo-CS8vJmjb.js";import"./Globe-MC1q8nIH.js";import"./BreadcrumbsLink-8QR3yaO4.js";import"./ArrowRight-DxQ14R5E.js";import"./Footer-CC48Q_iL.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
