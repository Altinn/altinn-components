var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-vf5ixicp.js";import{B as a,u as d}from"./useBookmarks-Bq7Xd8kY.js";import{B as l}from"./BookmarkModal-DC3bSM0e.js";import{L as u}from"./Layout-DuOkS9I1.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-DOZ9EHkl.js";import"./BookmarkSettingsItem-CrLLeTft.js";import"./QueryLabel-CBpqNwY6.js";import"./Plus-CuzohUUf.js";import"./Heading-BHNG5YII.js";import"./useHighlightedText-C53LbO-a.js";import"./SettingsItemBase-CQCCnG2g.js";import"./ItemMedia-D4LlQINp.js";import"./Avatar-UlxDFEq5.js";import"./AvatarGroup-lXNRonnv.js";import"./ChevronUp-BJE1KEC0.js";import"./ChevronDown-B5QkuCoD.js";import"./ChevronRight-CkHSJA7N.js";import"./ItemBase-Dxpwrz6Q.js";import"./ItemLink-BecocPkl.js";import"./ItemControls-PrPzK3Yu.js";import"./Badge-CGwnorrt.js";import"./Tooltip-wLb_8Axd.js";import"./Typography-BISKs74B.js";import"./MagnifyingGlass-BVuRUbna.js";import"./ContextMenu-By5OZLvY.js";import"./useIsDesktop-DpJ1U1FR.js";import"./useDropdownMenuController-q8D_sibU.js";import"./SearchField-Bd0XDH26.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-CAEf1Ujo.js";import"./MenuListDivider-Dq2LUqXu.js";import"./MenuItem-Bq_zImYP.js";import"./CheckboxUncheckedIcon-DBhuC2gp.js";import"./RadioUncheckedIcon-DbGRisVu.js";import"./ItemLabel-ejbGYqwV.js";import"./FieldBase-DZXfv0yn.js";import"./Field-CWeGMxG4.js";import"./Label-B1ieeC55.js";import"./Input-AoWP1lt3.js";import"./InformationSquare-BJ5Bdc_P.js";import"./Dropdown-DKGCOdxm.js";import"./Pencil-W08KYwkR.js";import"./Trash-CZDlYxMK.js";import"./SettingsModal-C7fACyHY.js";import"./ModalBody-Ho9bcvkF.js";import"./Section-CR1yofhd.js";import"./Flex-0ngLpnct.js";import"./ButtonGroup-DgKdrCLj.js";import"./ButtonLabel-BdoTVvvP.js";import"./TextField-woNBTcnX.js";import"./SkipLink-BqKTYOpm.js";import"./CookieBanner-DoOXHSG_.js";import"./Link-DOs0fL31.js";import"./Banner-DF6rNWK9.js";import"./GlobalHeader-DzU9HC5b.js";import"./GlobalAccountButton-D3c0pOsd.js";import"./Enter-Dc3tjUDk.js";import"./GlobalMenuButton-5U7L254h.js";import"./MenuHamburger-J7vmUDBw.js";import"./AccountSelector-BNVQ_bI3.js";import"./Switch-DUgiT9TY.js";import"./AccountMenu-w7YDpUF6.js";import"./GlobalMenu-H9AgTV6-.js";import"./Checkmark-D1NG29dV.js";import"./ArrowUndo-C8ZNNBBU.js";import"./Globe-BpX0T04i.js";import"./BreadcrumbsLink-DwjLehyx.js";import"./ArrowRight-GA0CH-Eh.js";import"./Footer-4TClnkrO.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
