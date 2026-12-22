var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-BxCoyIs_.js";import{B as a,u as d}from"./useBookmarks-C-1mtyo9.js";import{B as l}from"./BookmarkModal-BIoclt6h.js";import{L as u}from"./Layout-BuExO0OH.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-CLc_5E8k.js";import"./BookmarkSettingsItem-C7miNOQE.js";import"./QueryLabel-DUYf6gn-.js";import"./Plus-Cn2wM7b-.js";import"./Heading-DfmWh6wM.js";import"./useHighlightedText-Qh0BUsG-.js";import"./SettingsItemBase-BH8iKKKx.js";import"./ItemMedia-CKSKVAgQ.js";import"./Avatar-B9LY_EYt.js";import"./AvatarGroup-DGXCFp-b.js";import"./ChevronUp-CZOlLW5l.js";import"./ChevronDown-DQl_8smq.js";import"./ChevronRight-wZzul9rX.js";import"./ItemBase-UcD-FqNh.js";import"./ItemLink-DfLhK99d.js";import"./ItemControls-CaDfuafy.js";import"./Badge-CO6Ai-nU.js";import"./Tooltip-CpzW5bfS.js";import"./Typography-Bj0Txfqu.js";import"./MagnifyingGlass-2-Zrn1Q1.js";import"./ContextMenu-Cp9W1lxn.js";import"./useIsDesktop-BFkgQPbY.js";import"./useDropdownMenuController-CKoWE0OF.js";import"./SearchField-Ds2uNgy9.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-CC3SIzxm.js";import"./MenuListDivider-DtyMISI_.js";import"./MenuItem-BbWwZaBH.js";import"./CheckboxUncheckedIcon-CjuPy8PH.js";import"./RadioUncheckedIcon-BqtOxfQS.js";import"./ItemLabel-BitCzs0t.js";import"./FieldBase-C0bAuMr5.js";import"./Field-Cwjek9b9.js";import"./Label-BqAjkkMF.js";import"./Input-DA5jXNk5.js";import"./InformationSquare-C8OVTauH.js";import"./Dropdown-CryxYq4e.js";import"./Pencil-BvTYvpvX.js";import"./Trash-DUyzJppA.js";import"./SettingsModal-B7mqXkJF.js";import"./ModalBody-C06MeJQQ.js";import"./Section-DQdsCZWC.js";import"./Flex-B5PwQ_Hx.js";import"./ButtonGroup-CJoG3ITf.js";import"./ButtonLabel-BA7p91q-.js";import"./TextField-Dsijvu6k.js";import"./SkipLink-PCQdnC6g.js";import"./CookieBanner-Ibir6Cxa.js";import"./Link-ByEJxg2t.js";import"./Banner-BWxTuGDU.js";import"./GlobalHeader-D2Aav4uy.js";import"./GlobalAccountButton-FW4aZUi1.js";import"./Enter-CASVeBNk.js";import"./GlobalMenuButton-HXOjNvL0.js";import"./MenuHamburger-B4krsPFd.js";import"./AccountSelector-CsiAjCiv.js";import"./Switch-DQg2_oCy.js";import"./AccountMenu-1eQP7J-B.js";import"./GlobalMenu-CK36loR-.js";import"./Checkmark-DrP3FXiG.js";import"./ArrowUndo-DPyhDz3z.js";import"./Globe-uMvCflxN.js";import"./BreadcrumbsLink-BVLM7fqu.js";import"./ArrowRight-D1ZtNrLx.js";import"./Footer-BRBy-8tD.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
