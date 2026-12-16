var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-CcLz7zh4.js";import{B as a,u as d}from"./useBookmarks-HFdvI_0c.js";import{B as l}from"./BookmarkModal-CHzZKaxm.js";import{L as u}from"./Layout-CHqz9Hzr.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-DothR7_q.js";import"./BookmarkSettingsItem-DzqMAkY1.js";import"./QueryLabel-BvuMNZBh.js";import"./Plus--NHeYPAE.js";import"./Heading-W20scA0X.js";import"./useHighlightedText-BkpfoeSv.js";import"./SettingsItemBase-gZbl42gz.js";import"./ItemMedia-DugVfzmk.js";import"./Avatar-B9Q_6m0D.js";import"./AvatarGroup-BervR7MR.js";import"./ChevronUp-BEMfF444.js";import"./ChevronDown-DZBxhdh_.js";import"./ChevronRight-DpwNIDq0.js";import"./ItemBase-CChTvHKI.js";import"./ItemLink-JeLOH2gh.js";import"./ItemControls-CHXKCUxj.js";import"./Badge-GoIxUXVX.js";import"./Tooltip-DoemaGlC.js";import"./Typography-Bt_mcOPF.js";import"./MagnifyingGlass-AN-l9U7P.js";import"./ContextMenu-Ca8ZKEkx.js";import"./useDropdownMenuController-Ct9H3C70.js";import"./useIsDesktop-BB1HbD6K.js";import"./Dropdown-CP7Z2Akm.js";import"./SearchField-Rhah3bzo.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-D_REpQ5I.js";import"./MenuListDivider-DrZxnaQE.js";import"./MenuItem-B1imJQvG.js";import"./CheckboxUncheckedIcon-C-9o5Dd6.js";import"./RadioUncheckedIcon-CDmFUQLD.js";import"./ItemLabel-BfoOP4Wy.js";import"./FieldBase-CogQoM8T.js";import"./Field-BRR7HN6p.js";import"./Label-934WXx_U.js";import"./Input-Bwdn0dDJ.js";import"./InformationSquare-iA2jjxTV.js";import"./Pencil-CLJ7NsHW.js";import"./Trash-C90xfYAi.js";import"./SettingsModal-BDiqonfw.js";import"./ModalBody-Bpb_TWyS.js";import"./Section-Dyso8U06.js";import"./Flex-BuxRmiXb.js";import"./ButtonGroup-DdVyUcjf.js";import"./ButtonLabel-nX0uiqLc.js";import"./TextField--7hhPXmI.js";import"./SkipLink-kIxWskKC.js";import"./CookieBanner-DtjTsLRB.js";import"./Link-CdKhc0QR.js";import"./Banner-Cslw5ZgE.js";import"./GlobalHeader-jexk61F9.js";import"./GlobalAccountButton-Sh2BYyI5.js";import"./Enter-DqI01K-O.js";import"./GlobalMenuButton-Brgza-ZK.js";import"./MenuHamburger-hwGsHZdl.js";import"./AccountSelector-D3jK4oZ8.js";import"./Switch-BsgTWQDo.js";import"./AccountMenu-B-MO6dNP.js";import"./GlobalMenu-CfGFcnaP.js";import"./Checkmark-BkUDC7gA.js";import"./ArrowUndo-iMXLf2NH.js";import"./Globe-BvjebhSf.js";import"./BreadcrumbsLink-BtnqlRUg.js";import"./ArrowRight-hcKWtfZA.js";import"./Footer-B_WKB2lT.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
