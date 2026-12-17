var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-CXSTY4GO.js";import{B as a,u as d}from"./useBookmarks-De_AkdLQ.js";import{B as l}from"./BookmarkModal-DzyC72Sp.js";import{L as u}from"./Layout-B3TxpLo4.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-BQEAYqG9.js";import"./BookmarkSettingsItem-Cq7PquRF.js";import"./QueryLabel-DyXAfF48.js";import"./Plus-CI68wbPt.js";import"./Heading-J3v0ddBB.js";import"./useHighlightedText-DnEQ-6Xk.js";import"./SettingsItemBase-Bccl9S2r.js";import"./ItemMedia-DZQpd6Zi.js";import"./Avatar-BsPasXAg.js";import"./AvatarGroup-BHUPgvzn.js";import"./ChevronUp-DzEnaFut.js";import"./ChevronDown-D_S8fS_S.js";import"./ChevronRight-DNV60ifM.js";import"./ItemBase-CTxwLC9L.js";import"./ItemLink-V23lxbNF.js";import"./ItemControls-C-u8W0D8.js";import"./Badge-BUHgBHff.js";import"./Tooltip-jIhXyOsp.js";import"./Typography-Domm4JoP.js";import"./MagnifyingGlass-FpbBNwO-.js";import"./ContextMenu-DvhN4mBz.js";import"./useIsDesktop-BwH1CXJ2.js";import"./useDropdownMenuController-BUYTvkVM.js";import"./SearchField-Bo-Fkifi.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-EMPSJ93W.js";import"./MenuListDivider-BTI4_pAi.js";import"./MenuItem-C-i-Xj0n.js";import"./CheckboxUncheckedIcon-J2Ngmh_Z.js";import"./RadioUncheckedIcon-o_FUBgxZ.js";import"./ItemLabel-DBXSYi53.js";import"./FieldBase-CVemBh0X.js";import"./Field-CSEXIIXk.js";import"./Label-Dm5t9MNB.js";import"./Input-D70xpeYy.js";import"./InformationSquare-B0wuiw1o.js";import"./Dropdown-Df5PcAFj.js";import"./Pencil-CDwy95cu.js";import"./Trash-_xrySjAw.js";import"./SettingsModal-Di0sJQ00.js";import"./ModalBody-Bzhgt0oD.js";import"./Section-UjCOGCi1.js";import"./Flex-SE6cyl0R.js";import"./ButtonGroup-D5c3OPgb.js";import"./ButtonLabel-Oikrs9cn.js";import"./TextField-DpZZ7b5C.js";import"./SkipLink-BwjX9ErZ.js";import"./CookieBanner-CS2_oBBV.js";import"./Link-BkNjH6la.js";import"./Banner-4JTZNeIQ.js";import"./GlobalHeader-DSEx4zm3.js";import"./GlobalAccountButton-CR14bE4a.js";import"./Enter-DLB5JLwj.js";import"./GlobalMenuButton-ZbPlhmE_.js";import"./MenuHamburger-dRP6MpHb.js";import"./AccountSelector-DkcKlGlm.js";import"./Switch-BSHkAB2m.js";import"./AccountMenu-7AbQZNL2.js";import"./GlobalMenu-CCkJZNKj.js";import"./Checkmark-CVQRgDtH.js";import"./ArrowUndo-D2T0lI2W.js";import"./Globe-Dz230vgs.js";import"./BreadcrumbsLink-D1GHIbBA.js";import"./ArrowRight-Cw1amM8g.js";import"./Footer-Dgg87wnt.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
