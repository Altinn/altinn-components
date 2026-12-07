var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-DihyAqWX.js";import{B as a,u as d}from"./useBookmarks-CkN7yNEw.js";import{B as l}from"./BookmarkModal-CSz6lMpL.js";import{L as u}from"./Layout-B2u7mkTZ.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-4TzedGa1.js";import"./BookmarkSettingsItem-sney2nR4.js";import"./QueryLabel-CazDBJsK.js";import"./Plus-CQ-x7YfO.js";import"./Heading-D_1Tn1SN.js";import"./useHighlightedText-DID1XEzP.js";import"./SettingsItemBase-CPn-v-F4.js";import"./ItemMedia-sfZQjtmf.js";import"./Avatar-DB9DNQAt.js";import"./AvatarGroup-DckDfP1g.js";import"./ChevronUp-DgeEv4nK.js";import"./ChevronDown-D7xqfhqs.js";import"./ChevronRight-CiG2nsUe.js";import"./ItemBase-Be25waRn.js";import"./ItemLink-CIEg7DRx.js";import"./ItemControls-O-PahTe7.js";import"./Badge-yIh9SUDr.js";import"./Tooltip-Dkc2oL6s.js";import"./Typography-Bk23k_1J.js";import"./MagnifyingGlass-DHUD4Vo8.js";import"./ContextMenu-CXFr_amS.js";import"./useDropdownMenuController-CC3-2dU8.js";import"./useIsDesktop-LM_py2lr.js";import"./Dropdown-Y_xshAVR.js";import"./SearchField-Cuc7WkFD.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BE67jGEV.js";import"./MenuListDivider-BiwZMeKw.js";import"./MenuItem-D5DULfCz.js";import"./CheckboxUncheckedIcon-UPnnsFrZ.js";import"./RadioUncheckedIcon-B_ukpwze.js";import"./ItemLabel-Bx-AmqLg.js";import"./FieldBase-DIG_rA8b.js";import"./Field-CIF0_d9C.js";import"./Label-DRG2RCpC.js";import"./Input-C91v5KXB.js";import"./InformationSquare-DRLl7I6M.js";import"./Pencil-lpyj31NW.js";import"./Trash-BlzOilLP.js";import"./SettingsModal-Czs-Ka5r.js";import"./ModalBody-DQ3Psk4W.js";import"./Section-CUivDdgJ.js";import"./Flex-Wj_cjTuc.js";import"./ButtonGroup-C-bICK7_.js";import"./ButtonLabel-CV62QMLF.js";import"./TextField-BL88JLdi.js";import"./SkipLink-DHugh9oV.js";import"./CookieBanner-BTT7kl-u.js";import"./Link-uC7vQigT.js";import"./Banner-BpT3SDKa.js";import"./GlobalHeader-BDwQIFaC.js";import"./GlobalAccountButton-CwgItehV.js";import"./Enter-Dw1sWy5C.js";import"./GlobalMenuButton-tTweWTfQ.js";import"./MenuHamburger-CB-V57CA.js";import"./AccountSelector-CNHmBcbW.js";import"./Switch-DCEr235h.js";import"./AccountMenu-2MECFbAd.js";import"./GlobalMenu-BPIT15H0.js";import"./Checkmark-B9iLR0nO.js";import"./ArrowUndo-DM9FjWSN.js";import"./Globe-k1nkd2-e.js";import"./BreadcrumbsLink-B5STu3wH.js";import"./ArrowRight-CqCoVgcD.js";import"./Footer-DzAG3PWy.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
