var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-ECh6I65M.js";import{B as a,u as d}from"./useBookmarks-y5gvWuvd.js";import{B as l}from"./BookmarkModal-BrNmH48h.js";import{L as u}from"./Layout-B32pxloS.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-C6fE-NuO.js";import"./BookmarkSettingsItem-BwoSGJhT.js";import"./QueryLabel-DVvl5NTv.js";import"./Plus-k1MPPpWE.js";import"./Heading-lWNBrLrt.js";import"./useHighlightedText-Cj1dfOiZ.js";import"./SettingsItemBase-mrATix_h.js";import"./ItemMedia-5BF0NOYS.js";import"./Avatar-Lpn5cNSv.js";import"./AvatarGroup-ROrb_UQN.js";import"./ChevronUp-DQmK1GAk.js";import"./ChevronDown-XO8U9x7M.js";import"./ChevronRight-CJJwH2do.js";import"./ItemBase-C1Nqcpp5.js";import"./ItemLink-Pmpi5VVa.js";import"./ItemControls-CFTXq8QA.js";import"./Badge-B8D6Ty8C.js";import"./Tooltip-BfUi6ubS.js";import"./Typography-B5fIEvsu.js";import"./MagnifyingGlass-Cb-jR0gY.js";import"./ContextMenu-BryKL7T1.js";import"./useDropdownMenuController-8zO2mhaY.js";import"./useIsDesktop-C0ADKRyu.js";import"./Dropdown-BisUZhJB.js";import"./SearchField-qwcJV716.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-Bvt3xHGD.js";import"./MenuListDivider-Ds28Qy3C.js";import"./MenuItem-CKTrW2Xp.js";import"./CheckboxUncheckedIcon-l7DBa43o.js";import"./RadioUncheckedIcon-kDxYPAps.js";import"./ItemLabel-B6_-4FO9.js";import"./FieldBase-B5WtmU8r.js";import"./Field-C7eCcFzP.js";import"./Label-B5mqGHVC.js";import"./Input-DOv10o5l.js";import"./InformationSquare-x_Jk96M-.js";import"./Pencil-k12u5jrY.js";import"./Trash-CqiiQaqC.js";import"./SettingsModal-DIAwXFyN.js";import"./ModalBody-BrMstPzf.js";import"./Section-CwZw6SXP.js";import"./Flex-Bi05-Rf6.js";import"./ButtonGroup-kSBwwl0f.js";import"./ButtonLabel-Ble24Igz.js";import"./TextField-BnCiDkrA.js";import"./SkipLink-BPHuCWQt.js";import"./CookieBanner-Cp-_dQId.js";import"./Link-v7aVlIGm.js";import"./Banner-CCt6FRoH.js";import"./GlobalHeader-CNtLQl3v.js";import"./GlobalAccountButton-BD87ubt0.js";import"./Enter-Bfw42iaB.js";import"./GlobalMenuButton-DTMooA0e.js";import"./MenuHamburger-eJcBkGmU.js";import"./AccountSelector-DooWmuGS.js";import"./Switch-n60vmCfG.js";import"./AccountMenu-CE12UGWe.js";import"./GlobalMenu-D4kzLcrJ.js";import"./Checkmark-Db2eR7N5.js";import"./ArrowUndo-BVO1NfPB.js";import"./Globe-LXXpkIQE.js";import"./BreadcrumbsLink-BuNXWVtu.js";import"./ArrowRight-B-juwkjh.js";import"./Footer-CQkICZbm.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
