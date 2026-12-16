var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-BTWir5IU.js";import{B as a,u as d}from"./useBookmarks-nW3zF2Yc.js";import{B as l}from"./BookmarkModal-LEVCglnV.js";import{L as u}from"./Layout-BOUA2QbT.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-bhKsPFib.js";import"./BookmarkSettingsItem-DFJuX2Oz.js";import"./QueryLabel-DQo9vWFP.js";import"./Plus-CTQl04OC.js";import"./Heading-BYAitL4A.js";import"./useHighlightedText-Di8H32Nj.js";import"./SettingsItemBase-D6bVzbTo.js";import"./ItemMedia-tzO42QIl.js";import"./Avatar-DPg1SabW.js";import"./AvatarGroup-DwNjxdz3.js";import"./ChevronUp-DHcNaLQA.js";import"./ChevronDown-DnhCE_5V.js";import"./ChevronRight-BTJafNW-.js";import"./ItemBase-C3JLc271.js";import"./ItemLink-C4ibmq7E.js";import"./ItemControls-3BsU5SL9.js";import"./Badge-z0xijDXB.js";import"./Tooltip-iMNIGniE.js";import"./Typography-D5YFZi7K.js";import"./MagnifyingGlass-CQYHff5R.js";import"./ContextMenu-Cnq2-tjM.js";import"./useDropdownMenuController-bxLcQX5h.js";import"./useIsDesktop-BZbe81hB.js";import"./Dropdown-C51b3wBN.js";import"./SearchField-C11ztSZT.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-05w-OoJX.js";import"./MenuListDivider-DCf5Fx7c.js";import"./MenuItem-BDG3wSDi.js";import"./CheckboxUncheckedIcon-B52L1R46.js";import"./RadioUncheckedIcon-BtuCqLJr.js";import"./ItemLabel-CVFqvSsq.js";import"./FieldBase-tYeUXriI.js";import"./Field-BMnR9MT2.js";import"./Label-D_unGAQg.js";import"./Input-BrzBtY8k.js";import"./InformationSquare-D48Mi6zu.js";import"./Pencil-Yhe4hoEZ.js";import"./Trash-BGCgGCNc.js";import"./SettingsModal-DFcP1_P5.js";import"./ModalBody-D8bV1IlC.js";import"./Section-JigtI2pL.js";import"./Flex-BGE8J0yZ.js";import"./ButtonGroup-BL1QDkQZ.js";import"./ButtonLabel-IiCsrmmN.js";import"./TextField-C0dVxzvg.js";import"./SkipLink-CQgypkjl.js";import"./CookieBanner-FNmgn8Ob.js";import"./Link-CJawrxqk.js";import"./Banner-DkmC0vno.js";import"./GlobalHeader-BroizwB5.js";import"./GlobalAccountButton-DqyeV0Qc.js";import"./Enter-DRkDv4rG.js";import"./GlobalMenuButton-Cr6-wn4v.js";import"./MenuHamburger-DWICWmJH.js";import"./AccountSelector-CoLhhAOq.js";import"./Switch-Cd_pYlOO.js";import"./AccountMenu-BD-ifgF_.js";import"./GlobalMenu-C9td7Gd7.js";import"./Checkmark-D4eVuuxE.js";import"./ArrowUndo-DVhlwO9l.js";import"./Globe-Dd61XiML.js";import"./BreadcrumbsLink-BIAkziKj.js";import"./ArrowRight-DTAjPZo7.js";import"./Footer-DJPCONYE.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
