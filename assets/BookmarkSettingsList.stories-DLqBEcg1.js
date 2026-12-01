var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a6 as r}from"./iframe-CHrIw2La.js";import{B as a,u as d}from"./useBookmarks-CZK9zHTB.js";import{B as l}from"./BookmarkModal-rstLclg_.js";import{L as u}from"./Layout-CGqnhMQw.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-C8dV6tP7.js";import"./BookmarkSettingsItem-CqFFNNxn.js";import"./QueryLabel-B0S_s4uQ.js";import"./Plus-Dd7vCpZJ.js";import"./Heading-CQfghn16.js";import"./useHighlightedText-DRlhhBgP.js";import"./SettingsItemBase-BbB1Oj06.js";import"./ItemMedia-ChVL488S.js";import"./Avatar-OItirj4r.js";import"./AvatarGroup-C07UlIx1.js";import"./ChevronUp-D5u10vAr.js";import"./ChevronDown-LTyKGgxn.js";import"./ChevronRight-CR30_9Wu.js";import"./ItemBase-8JGDRUoN.js";import"./ItemLink-CGwrcvFy.js";import"./ItemControls-BDRo-FHD.js";import"./Badge-DszhADlS.js";import"./Tooltip-Csrn_JYi.js";import"./Typography-BaLs3PTx.js";import"./MagnifyingGlass-nwRtFTFk.js";import"./ContextMenu-xp7ByWmS.js";import"./useDropdownMenuController-C3VNAAow.js";import"./Dropdown-BoDvFAz7.js";import"./SearchField-DsfxNW9V.js";import"./MenuListItem-CoZ_26cf.js";import"./MenuListDivider-BN4NekVA.js";import"./MenuItem-CsrYzC_q.js";import"./CheckboxUncheckedIcon-DIURA0FV.js";import"./RadioUncheckedIcon-D4s0xYa3.js";import"./ItemLabel-wm5NzTU4.js";import"./FieldBase-P7yogLuD.js";import"./Field-D57s-_KJ.js";import"./Label-DKkWOr-F.js";import"./Input-DxWRXSmX.js";import"./InformationSquare-KW4NQtQO.js";import"./Pencil-C6MfKAjC.js";import"./Trash-I13srgRH.js";import"./SettingsModal-CerljkBV.js";import"./ModalBody-CqORVamM.js";import"./Section-SCYS785P.js";import"./Flex-D3C0HXvY.js";import"./ButtonGroup-CjG7aV2R.js";import"./ButtonIcon-DXsumOzA.js";import"./ButtonLabel-DuLkcmJd.js";import"./TextField-C639-qzF.js";import"./SkipLink-ChysgerJ.js";import"./CookieBanner-weWlRYNz.js";import"./Link-CvliwsED.js";import"./Banner-CiptABPy.js";import"./GlobalHeader-BlA07TUI.js";import"./useIsDesktop-DmGvgLYb.js";import"./GlobalAccountButton-DvRPww56.js";import"./Enter-DMEV-nSl.js";import"./GlobalMenuButton-DjywUOp7.js";import"./MenuHamburger-Y7e4-7lS.js";import"./AccountSelector-C6xvUZkz.js";import"./Switch-CjkarhJ7.js";import"./AccountMenu-BSsZGBQj.js";import"./GlobalMenu-YWM0KdBs.js";import"./Checkmark-V7K3XRjr.js";import"./ArrowUndo-BNQqEwSO.js";import"./Globe-BQxDPeA3.js";import"./BreadcrumbsLink-Du0SojZ1.js";import"./ArrowRight-DNhGNBMa.js";import"./Footer-DeLjV7wZ.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
