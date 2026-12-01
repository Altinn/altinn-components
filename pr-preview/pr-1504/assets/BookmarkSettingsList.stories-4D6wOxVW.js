var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-Dco0di1j.js";import{B as a,u as d}from"./useBookmarks-P9LUJ0gP.js";import{B as l}from"./BookmarkModal-C42ImIAH.js";import{L as u}from"./Layout-BJnrPbaf.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-DJbmm7ym.js";import"./BookmarkSettingsItem-CzAHQQQu.js";import"./QueryLabel-BWBq1XrN.js";import"./Plus-BupiRwJK.js";import"./Heading-B4iGsUnd.js";import"./useHighlightedText-Dqx4j-wQ.js";import"./SettingsItemBase-CBo6Vcw4.js";import"./ItemMedia-Dwmmd4DH.js";import"./Avatar-BaAkznwy.js";import"./AvatarGroup-BNEp9dZs.js";import"./ChevronUp-DciDSstV.js";import"./ChevronDown-Bqxr3HzE.js";import"./ChevronRight-ZMrYTcry.js";import"./ItemBase-DwdSz-HL.js";import"./ItemLink-U_Jy8ho_.js";import"./ItemControls-BNlFsRCI.js";import"./Badge-hVJTyXCt.js";import"./Tooltip-CLBX-XdA.js";import"./Typography-DA2g1LY9.js";import"./MagnifyingGlass-CAQ62fkx.js";import"./ContextMenu-Dz-cIUE4.js";import"./useDropdownMenuController-DDmAB5Xt.js";import"./useIsDesktop-DrXvhhH2.js";import"./Dropdown-BbAv445k.js";import"./SearchField-GFcZj_cK.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-Cx0h3iSu.js";import"./MenuListDivider-CJq5udc5.js";import"./MenuItem-C1LnkklH.js";import"./CheckboxUncheckedIcon-BFGR-mNA.js";import"./RadioUncheckedIcon-BR7qKZO8.js";import"./ItemLabel-CYYo2SKR.js";import"./FieldBase-D2mj6boJ.js";import"./Field-BOJQ2Tg0.js";import"./Label-BDdVlm45.js";import"./Input-zsGNk5_W.js";import"./InformationSquare-D06BZeVJ.js";import"./Pencil-DZX4fP55.js";import"./Trash-cJmIrt6v.js";import"./SettingsModal-BIgPr5HK.js";import"./ModalBody-B5lpp93Y.js";import"./Section-CAtzw-eF.js";import"./Flex--o8rF4Wy.js";import"./ButtonGroup-B8XGl0tX.js";import"./ButtonLabel-Cu-LgWsc.js";import"./TextField-xc5GYJRF.js";import"./SkipLink-U4gp_gJ6.js";import"./CookieBanner-ChfJpvlc.js";import"./Link-CF5maJ3h.js";import"./Banner-ec1Ojee1.js";import"./GlobalHeader-DKp8M4uK.js";import"./GlobalAccountButton-Dx_ZER1w.js";import"./Enter-CrVtgg7S.js";import"./GlobalMenuButton-DGxYSieZ.js";import"./MenuHamburger-Dl2muLH_.js";import"./AccountSelector-DJ8uRGXj.js";import"./Switch-BawVjACs.js";import"./AccountMenu-euj6s7dv.js";import"./GlobalMenu-B1PuFHNM.js";import"./Checkmark-DsOGHkCi.js";import"./ArrowUndo-1ccb-Kh3.js";import"./Globe-DWkOD1Pq.js";import"./BreadcrumbsLink-Hz76DpLb.js";import"./ArrowRight-BjAj7ti7.js";import"./Footer-Ddkpauw4.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
