var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-k5EFpjK1.js";import{B as a,u as d}from"./useBookmarks-BdrS7HGR.js";import{B as l}from"./BookmarkModal-Bfthc70K.js";import{L as u}from"./Layout-ByacNGrG.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-vNw-nrFK.js";import"./BookmarkSettingsItem-0Z_0Qa9J.js";import"./QueryLabel-v3pFVEQi.js";import"./Plus-ATCYMnCm.js";import"./Heading-jZpdfNY8.js";import"./useHighlightedText-BFCAckf1.js";import"./SettingsItemBase-8OvMs1zT.js";import"./ItemMedia-Cwj4zDK5.js";import"./Avatar-DKaGLKir.js";import"./AvatarGroup-C1Fyem9_.js";import"./ChevronUp-LGrxZgFV.js";import"./ChevronDown-DsXWHUeF.js";import"./ChevronRight-BfESjAU-.js";import"./ItemBase-D6a6uW6H.js";import"./ItemLink-CMnGpVco.js";import"./ItemControls-BJ0dn1B5.js";import"./Badge-DilXyUO9.js";import"./Tooltip-hAUsN-Z5.js";import"./Typography-BaJrv4Pd.js";import"./MagnifyingGlass-0aqtlrvP.js";import"./ContextMenu-BF6-amb6.js";import"./useIsDesktop-CWGo5r5H.js";import"./useDropdownMenuController-Bn5MR7oH.js";import"./SearchField-8REXsHxa.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BJlQ8eDm.js";import"./MenuListDivider-Di250V8h.js";import"./MenuItem-CuzxwhsI.js";import"./CheckboxUncheckedIcon-HRIgWtsd.js";import"./RadioUncheckedIcon-CATV5ZnJ.js";import"./ItemLabel-Bm1mqieS.js";import"./FieldBase-CE36pDHc.js";import"./Field-DeC8Naf-.js";import"./Label-CmmrZ1z_.js";import"./Input-Vc4fSVYy.js";import"./InformationSquare-4KOtyGJv.js";import"./Dropdown-J0FGP4XU.js";import"./Pencil-C9lMxDOk.js";import"./Trash-BelMXk3u.js";import"./SettingsModal-BOuIc-RF.js";import"./ModalBody-Co9YMSte.js";import"./Section-DuHFHZ3h.js";import"./Flex-B27rCANn.js";import"./ButtonGroup-AE_2UI7_.js";import"./ButtonLabel-zyX3JCJD.js";import"./TextField-BlDxF0Vx.js";import"./SkipLink-BOEQsfZx.js";import"./CookieBanner-DPHLPEa3.js";import"./Link-CHHPw_cs.js";import"./Banner-9GOCoee_.js";import"./GlobalHeader-DH939C0b.js";import"./GlobalAccountButton-D156KhwW.js";import"./Enter-By5l5mWX.js";import"./GlobalMenuButton-Bi_OCvmi.js";import"./MenuHamburger-C4rcicuH.js";import"./AccountSelector-B6-ESARw.js";import"./Switch-L2yhxao-.js";import"./AccountMenu-64LmvIIW.js";import"./GlobalMenu-BzYj5Y9G.js";import"./Checkmark-R5ILSOzo.js";import"./ArrowUndo-BTRfyz-p.js";import"./Globe-B9_KZf2r.js";import"./BreadcrumbsLink-OsLqGnZG.js";import"./ArrowRight-CCq5JtW2.js";import"./Footer-DQPteu4N.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
