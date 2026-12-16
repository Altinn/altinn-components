var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-C2Q_LPYE.js";import{B as a,u as d}from"./useBookmarks-Lv7-5TLb.js";import{B as l}from"./BookmarkModal-oVCLsbZo.js";import{L as u}from"./Layout-pOO4VZWf.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-C_wwKOmU.js";import"./BookmarkSettingsItem-wP-nwkHD.js";import"./QueryLabel-DDjZpUwL.js";import"./Plus-DD_wLgfd.js";import"./Heading-BDUMQEC5.js";import"./useHighlightedText-ByuTSiup.js";import"./SettingsItemBase-CE4yoRkP.js";import"./ItemMedia-CuHxQThG.js";import"./Avatar-BYZtQsms.js";import"./AvatarGroup-B1Ncu5np.js";import"./ChevronUp-bzlUQkg2.js";import"./ChevronDown-rBlSH3ld.js";import"./ChevronRight-DYTi8OSu.js";import"./ItemBase-D5oWTTZf.js";import"./ItemLink-BskJ6wCr.js";import"./ItemControls-T0Bic9HU.js";import"./Badge-Cf97-GMa.js";import"./Tooltip-CrV-juEC.js";import"./Typography-DsqxghWf.js";import"./MagnifyingGlass-DKc3cXeZ.js";import"./ContextMenu-D5nxrQd0.js";import"./useDropdownMenuController-Dpe8Tluq.js";import"./useIsDesktop-DTBTz6bQ.js";import"./Dropdown-CDHmSCAm.js";import"./SearchField-BR1d-ZAt.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-CfxghX8W.js";import"./MenuListDivider-HcAqsnL5.js";import"./MenuItem-BLxol1_t.js";import"./CheckboxUncheckedIcon-pdzJSB-x.js";import"./RadioUncheckedIcon-BPAV7j2w.js";import"./ItemLabel-Dgfu3sdN.js";import"./FieldBase-CsDqjFV-.js";import"./Field-B4n1d1Le.js";import"./Label-mCY3HHH5.js";import"./Input-DSYzzJrp.js";import"./InformationSquare-Cg9-DvHn.js";import"./Pencil-CD5uR1xQ.js";import"./Trash-QP_GSeRk.js";import"./SettingsModal-vrscdXJ6.js";import"./ModalBody-CAbDsqrH.js";import"./Section-DWpB2xV3.js";import"./Flex-Bza4r2_t.js";import"./ButtonGroup-pk9klUdd.js";import"./ButtonLabel-COITfaso.js";import"./TextField-lhHdhkd6.js";import"./SkipLink-mSajy5rD.js";import"./CookieBanner-DPjFfW47.js";import"./Link-6bP3uWE-.js";import"./Banner-mPCkl10_.js";import"./GlobalHeader-C88Fytbw.js";import"./GlobalAccountButton-DhvbwXo5.js";import"./Enter-BZE7H6F7.js";import"./GlobalMenuButton-Dediw0b-.js";import"./MenuHamburger-B2KLB_ky.js";import"./AccountSelector-Cq_5_muo.js";import"./Switch-esQSAM--.js";import"./AccountMenu-DNSxkdYa.js";import"./GlobalMenu-BuKKV35i.js";import"./Checkmark-DOGDN15V.js";import"./ArrowUndo-E6vDR9mo.js";import"./Globe-DjLu2tn9.js";import"./BreadcrumbsLink-DumQ1u2C.js";import"./ArrowRight-BbziqHoB.js";import"./Footer-9gVC6_bE.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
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
}`,...s.parameters?.docs?.source}}};export{n as BookmarksList,s as GroupedBookmarksList,No as __namedExportsOrder,Eo as default};
