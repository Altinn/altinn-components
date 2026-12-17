var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-CAAaziJe.js";import{B as a,u as d}from"./useBookmarks-DbJJEmTR.js";import{B as l}from"./BookmarkModal-Dzdgr03s.js";import{L as u}from"./Layout-C5BDw6fu.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-Bub3arbl.js";import"./BookmarkSettingsItem-BupTLbR6.js";import"./QueryLabel-DeueAtLX.js";import"./Plus-Dzx8gj6F.js";import"./Heading-B6yUICpu.js";import"./useHighlightedText-D_pgxdaO.js";import"./SettingsItemBase-5N8KNw8n.js";import"./ItemMedia-BHQcFyS6.js";import"./Avatar-DcxqhCqt.js";import"./AvatarGroup-B4M1xFOS.js";import"./ChevronUp-DldFxaOh.js";import"./ChevronDown-CsEChLqM.js";import"./ChevronRight-BD6CsJFs.js";import"./ItemBase-buBbv1eB.js";import"./ItemLink-BZYn9iLs.js";import"./ItemControls-CxL0FHMI.js";import"./Badge-CgkfBtxH.js";import"./Tooltip-BodCEiSC.js";import"./Typography-LRbnna7P.js";import"./MagnifyingGlass-xW4qx__m.js";import"./ContextMenu-C_rsKeNp.js";import"./useIsDesktop-D3SRciC_.js";import"./useDropdownMenuController-hnRK2Z9i.js";import"./SearchField-DvcktV41.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BpPaYnXa.js";import"./MenuListDivider-BvNs-fgq.js";import"./MenuItem-DcmANMN0.js";import"./CheckboxUncheckedIcon-BQUgemmo.js";import"./RadioUncheckedIcon-ZVOQGOJ9.js";import"./ItemLabel-CgK4yhQs.js";import"./FieldBase-Df3ldyKe.js";import"./Field-BYw4vKO6.js";import"./Label-Bt85vxI4.js";import"./Input-dwLRjzZg.js";import"./InformationSquare-8hDusxul.js";import"./Dropdown-czOnSJbd.js";import"./Pencil-Bm6HdonZ.js";import"./Trash-CHNCdqQ-.js";import"./SettingsModal-Burpde0k.js";import"./ModalBody-Sv0HOMoR.js";import"./Section-ChOBpPNu.js";import"./Flex-D3V8aRtO.js";import"./ButtonGroup-D1JW3iB3.js";import"./ButtonLabel-C-l0iHZc.js";import"./TextField-sMm2ISJD.js";import"./SkipLink-bR3-xAdf.js";import"./CookieBanner-B7GPINYT.js";import"./Link-C-vu4GDn.js";import"./Banner-DUgrpfJH.js";import"./GlobalHeader-BOsRcUnH.js";import"./GlobalAccountButton-CQdOkbxI.js";import"./Enter-BZAbbfEW.js";import"./GlobalMenuButton-BOkINF4U.js";import"./MenuHamburger-mLXbQ_bp.js";import"./AccountSelector-B22c5nvX.js";import"./Switch-CZNWt5sq.js";import"./AccountMenu-CG_byMOq.js";import"./GlobalMenu-DuFrjGqD.js";import"./Checkmark-SKjaRZnH.js";import"./ArrowUndo-BkhdMw09.js";import"./Globe-DjqACdl9.js";import"./BreadcrumbsLink-CT9G7-iu.js";import"./ArrowRight-CuTyGej0.js";import"./Footer-Dn59xdv4.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
