var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-NUgjkEfS.js";import{B as a,u as d}from"./useBookmarks-MReh3YuH.js";import{B as l}from"./BookmarkModal-DskbnbmL.js";import{L as u}from"./Layout-Dxh3XkP8.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-C7mSJ7lv.js";import"./BookmarkSettingsItem-D3JynE_q.js";import"./QueryLabel-Dj-I3Hws.js";import"./Plus-BYzZVr1U.js";import"./Heading-d3RSuiX9.js";import"./useHighlightedText-ByNGSwkh.js";import"./SettingsItemBase-HDY4S3EY.js";import"./ItemMedia-Bgabe5ON.js";import"./Avatar-C8SwabH6.js";import"./AvatarGroup-hrZLGGEc.js";import"./ChevronUp-Dn08ugOT.js";import"./ChevronDown-CEg4yjmw.js";import"./ChevronRight-Cg1PahcP.js";import"./ItemBase-eE6nsNLC.js";import"./ItemLink-CUn1Oz7J.js";import"./ItemControls-B8MrLqtS.js";import"./Badge-DW7koyh7.js";import"./Tooltip-bKI3Umme.js";import"./Typography-CSSXHaNh.js";import"./MagnifyingGlass-BC4jF4Uc.js";import"./ContextMenu-T4H8DVSx.js";import"./useDropdownMenuController-CBBPGkCB.js";import"./useIsDesktop-MlK0qqo3.js";import"./Dropdown-BJTSejfG.js";import"./SearchField-N1D3Iu2r.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DpiwruIN.js";import"./MenuListDivider-DZl0tQTO.js";import"./MenuItem-DrCtN3b1.js";import"./CheckboxUncheckedIcon-DmFbE4M3.js";import"./RadioUncheckedIcon-D58afQv-.js";import"./ItemLabel-WgSgMnLb.js";import"./FieldBase-CzMX2mGZ.js";import"./Field-D7-sn36u.js";import"./Label-BJkq0EFz.js";import"./Input-Cg0dN_Xx.js";import"./InformationSquare-BCQfDW--.js";import"./Pencil-FMvh9BpU.js";import"./Trash-BldQHMtN.js";import"./SettingsModal-Ck9o2c-C.js";import"./ModalBody-CLsYMzVF.js";import"./Section-BHP2dbef.js";import"./Flex-DqLYSz6W.js";import"./ButtonGroup-BfDfW5XL.js";import"./ButtonLabel-CQWHvF7g.js";import"./TextField-9ogVVyB0.js";import"./SkipLink-D02Q7Ka3.js";import"./CookieBanner-DBcBFyDF.js";import"./Link-Bez7RvHQ.js";import"./Banner-BjoKuOPt.js";import"./GlobalHeader-DZ4YznHp.js";import"./GlobalAccountButton-Z-LtGK_J.js";import"./Enter-CokcuBsr.js";import"./GlobalMenuButton-DOzbOno2.js";import"./MenuHamburger-BC5k5otd.js";import"./AccountSelector-Bq-1IGBV.js";import"./Switch-BlgXKCG5.js";import"./AccountMenu-D0X8Bh1G.js";import"./GlobalMenu-yquoLmux.js";import"./Checkmark-Cy4k1I6v.js";import"./ArrowUndo-CqLv9w3I.js";import"./Globe-DyIrMOeX.js";import"./BreadcrumbsLink-BXfUheq_.js";import"./ArrowRight-BnaPkrv3.js";import"./Footer-Cy_CtihW.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
