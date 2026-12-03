var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-DE3weNsq.js";import{B as a,u as d}from"./useBookmarks-7m7KRnu8.js";import{B as l}from"./BookmarkModal-5nNECMDh.js";import{L as u}from"./Layout-BHUHhoCm.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-CVt8vmOd.js";import"./BookmarkSettingsItem-DlQ4QvgX.js";import"./QueryLabel-DTBjUtyI.js";import"./Plus-Dt2DUbQi.js";import"./Heading-zLtUPi2J.js";import"./useHighlightedText-qT0c7sgl.js";import"./SettingsItemBase-Bz2BRNhS.js";import"./ItemMedia-S1C1-pF3.js";import"./Avatar-uDpqu9cc.js";import"./AvatarGroup-BuRR-Dp6.js";import"./ChevronUp-C4UOaxRZ.js";import"./ChevronDown-CvL1u-l_.js";import"./ChevronRight-CSIQk79Y.js";import"./ItemBase-CNNJQeku.js";import"./ItemLink-DbBlsqPk.js";import"./ItemControls-0DSDpvJA.js";import"./Badge-DY_rRxpo.js";import"./Tooltip-C7SBaYw0.js";import"./Typography-BkwdneDT.js";import"./MagnifyingGlass-C0zvfZgq.js";import"./ContextMenu-CqFejv4o.js";import"./useDropdownMenuController-3KXcoxqO.js";import"./useIsDesktop-BS8obDYG.js";import"./Dropdown-BprWOT_6.js";import"./SearchField-Dg7isE39.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-V0OKf2R2.js";import"./MenuListDivider-0ula68mm.js";import"./MenuItem-CLWIbR5R.js";import"./CheckboxUncheckedIcon-Eu9Jlwmt.js";import"./RadioUncheckedIcon-CuJ_ctOw.js";import"./ItemLabel-Bbca2Ii_.js";import"./FieldBase-DwH3rFVH.js";import"./Field-C7uxgCv-.js";import"./Label-DXLgP04D.js";import"./Input-fUqQbCkm.js";import"./InformationSquare-WRPWp7dH.js";import"./Pencil-IN7Phkvs.js";import"./Trash-DnMN0oUL.js";import"./SettingsModal-CMbV7YZa.js";import"./ModalBody-CG9KvqNG.js";import"./Section-BCqd4nPP.js";import"./Flex-CkyGYmDm.js";import"./ButtonGroup-BNIdqlLQ.js";import"./ButtonLabel-C78m1NGa.js";import"./TextField-Cqe8djv2.js";import"./SkipLink-BDtIIdh4.js";import"./CookieBanner-D3wORu-v.js";import"./Link-DRNSe2T4.js";import"./Banner-B03zitMT.js";import"./GlobalHeader-q-gJAIlN.js";import"./GlobalAccountButton-DYKN0BNt.js";import"./Enter-D1NPKwDU.js";import"./GlobalMenuButton-7EhX-Ndi.js";import"./MenuHamburger-CjAMKKTM.js";import"./AccountSelector-yqCpKYYH.js";import"./Switch-vL5xq_yz.js";import"./AccountMenu--KhY8ewH.js";import"./GlobalMenu-B3HqWE8V.js";import"./Checkmark-VIhMJz8h.js";import"./ArrowUndo-DuVZYU2l.js";import"./Globe-VfV8mpXE.js";import"./BreadcrumbsLink-D9jg5Nks.js";import"./ArrowRight--_M8on4Q.js";import"./Footer-I12P0J_g.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
