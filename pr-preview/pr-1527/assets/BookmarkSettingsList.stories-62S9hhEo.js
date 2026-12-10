var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-DVBLGhVg.js";import{B as a,u as d}from"./useBookmarks-BQalxRGh.js";import{B as l}from"./BookmarkModal-Cgdbxmi0.js";import{L as u}from"./Layout-CCGyx11w.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-SbZoRi0y.js";import"./BookmarkSettingsItem-W1xlJQdG.js";import"./QueryLabel-MvBBu9KQ.js";import"./Plus-DNNnSv8I.js";import"./Heading-DLwC73bc.js";import"./useHighlightedText-BbmhtHPx.js";import"./SettingsItemBase-DGbmnyEU.js";import"./ItemMedia-DxVxd9HS.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./ChevronUp-Ic43CuOE.js";import"./ChevronDown-CyfTuFae.js";import"./ChevronRight-BT-5UNSI.js";import"./ItemBase-Ds0qGCEK.js";import"./ItemLink-DUN99R0c.js";import"./ItemControls-1-bXc3d7.js";import"./Badge-F4doC2N_.js";import"./Tooltip--Ig9WEP_.js";import"./Typography-CtIZlnsm.js";import"./MagnifyingGlass-CuAP_JV3.js";import"./ContextMenu-C1m9iGRo.js";import"./useDropdownMenuController-HPvDN4nB.js";import"./useIsDesktop-Cz1w8BWm.js";import"./Dropdown-BpTZDa3f.js";import"./SearchField-dBcogpKr.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-Bwr8fGhS.js";import"./MenuListDivider-CUktSJI9.js";import"./MenuItem-DDukmFaA.js";import"./CheckboxUncheckedIcon-DYkBJe5J.js";import"./RadioUncheckedIcon-DDrMsK2Y.js";import"./ItemLabel-BBf_cMg6.js";import"./FieldBase-oBa-b773.js";import"./Field-DyMYvhMQ.js";import"./Label-87-EbtfX.js";import"./Input-B8Ap1BuG.js";import"./InformationSquare-hjlxqx6M.js";import"./Pencil-fLUTIay6.js";import"./Trash-B5cFuamu.js";import"./SettingsModal-C9-eMxIT.js";import"./ModalBody-BooX72m_.js";import"./Section-Ccqgc8bv.js";import"./Flex-CfIMh9Fh.js";import"./ButtonGroup-C3B7OOB6.js";import"./ButtonLabel-XtLazlSG.js";import"./TextField-BjqL7Nr9.js";import"./SkipLink-BQDgig2L.js";import"./CookieBanner-ptdKC5KC.js";import"./Link-BekDNBLM.js";import"./Banner-BwA8Nwxq.js";import"./GlobalHeader-BPq8p5Ys.js";import"./GlobalAccountButton-CXMRKIKY.js";import"./Enter-DppLFTJr.js";import"./GlobalMenuButton-2MpKx2G6.js";import"./MenuHamburger-CCISqoCL.js";import"./AccountSelector-Haxjm4d-.js";import"./Switch-frN7mjN7.js";import"./AccountMenu-CYFGQLTF.js";import"./GlobalMenu-DourtYT3.js";import"./Checkmark-CKeZM4ek.js";import"./ArrowUndo-Cq8tb7FQ.js";import"./Globe-D6-gh-iC.js";import"./BreadcrumbsLink-CCHR_61E.js";import"./ArrowRight-DDeLG5t6.js";import"./Footer-7iVWonPw.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
