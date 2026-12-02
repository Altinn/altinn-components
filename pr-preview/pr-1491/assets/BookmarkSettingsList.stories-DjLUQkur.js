var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-C66-Y8Qg.js";import{B as a,u as d}from"./useBookmarks-0XVn3fQI.js";import{B as l}from"./BookmarkModal-CjNTjk7C.js";import{L as u}from"./Layout-BJPpjFX4.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-2AeoDgYq.js";import"./BookmarkSettingsItem-CtVjI7W_.js";import"./QueryLabel-B1KUMl6_.js";import"./Plus-BYDV72kR.js";import"./Heading-CyI0sZPN.js";import"./useHighlightedText-BeWjtLO_.js";import"./SettingsItemBase-Dhd4W7sQ.js";import"./ItemMedia-DT_lYFGx.js";import"./Avatar-BqbvlXcW.js";import"./AvatarGroup-CZANyuUw.js";import"./ChevronUp-BtgdC1sV.js";import"./ChevronDown-C1GJLmNO.js";import"./ChevronRight-BBpk_NGO.js";import"./ItemBase-9QXqnP0u.js";import"./ItemLink-x2mENNXm.js";import"./ItemControls-B5N4adFd.js";import"./Badge-CuQqBuVW.js";import"./Tooltip-DXxx8lTP.js";import"./Typography-akkBnW_9.js";import"./MagnifyingGlass-CWRulK8y.js";import"./ContextMenu-BS496JCC.js";import"./useDropdownMenuController-Cf51fQBZ.js";import"./useIsDesktop-DlFlwnlx.js";import"./Dropdown-BZtOx1v6.js";import"./SearchField-RoXeZFTG.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DT5RhXlh.js";import"./MenuListDivider-DLtj0r7I.js";import"./MenuItem-Bdt-GhdB.js";import"./CheckboxUncheckedIcon-CwvV0JGG.js";import"./RadioUncheckedIcon-G_itYChx.js";import"./ItemLabel-Cj1-Ixfo.js";import"./FieldBase-CXIeCdir.js";import"./Field-CCB_q6Y3.js";import"./Label-BLM_2o4a.js";import"./Input-CZ4-SwEF.js";import"./InformationSquare-DCt3N9jY.js";import"./Pencil-DPDtfzz2.js";import"./Trash-DHRpm39b.js";import"./SettingsModal-CRNVsz0O.js";import"./ModalBody-4wi78v0A.js";import"./Section-DQtnOhol.js";import"./Flex-BV_SHGZz.js";import"./ButtonGroup-ulJy_jBz.js";import"./ButtonLabel-DnwsBBGF.js";import"./TextField-C_lVKZYH.js";import"./SkipLink-DpFkpBij.js";import"./CookieBanner-DofFnSUU.js";import"./Link-B_1PPpgi.js";import"./Banner-DVPSxkUg.js";import"./GlobalHeader-tdsybYMr.js";import"./GlobalAccountButton-BGwLVnTp.js";import"./Enter-B_nmv8Tt.js";import"./GlobalMenuButton-CYEbRcCu.js";import"./MenuHamburger--qGe1G4C.js";import"./AccountSelector-DTY1BUwF.js";import"./Switch-BsmHYxRv.js";import"./AccountMenu-B_AWYjsd.js";import"./GlobalMenu-BscKANXq.js";import"./Checkmark-DZAB9K_a.js";import"./ArrowUndo-B2y0a0wC.js";import"./Globe-DF66kK_P.js";import"./BreadcrumbsLink-CDSAEw4s.js";import"./ArrowRight-Czmi334C.js";import"./Footer-GDqaTOm5.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
