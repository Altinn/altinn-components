var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-4-R9Uchc.js";import{B as a,u as d}from"./useBookmarks-DXHVTmcf.js";import{B as l}from"./BookmarkModal-D-foev_D.js";import{L as u}from"./Layout-1VWwHSYw.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-Bd5CGlE5.js";import"./BookmarkSettingsItem-SscHYNZe.js";import"./QueryLabel-ZLeMip9C.js";import"./Plus-DJEN562l.js";import"./Heading-2J_OT7ek.js";import"./useHighlightedText-Dubxt6b6.js";import"./SettingsItemBase-BHBSRZsu.js";import"./ItemMedia-C9pcVHNa.js";import"./Avatar-DTc2m-L-.js";import"./AvatarGroup-CSIX7Hq2.js";import"./ChevronUp-xumTmmV-.js";import"./ChevronDown-eTmEI2jd.js";import"./ChevronRight-PFHj0LpJ.js";import"./ItemBase-LdaU87o0.js";import"./ItemLink-DK6CEcQX.js";import"./ItemControls-CQdmyyKC.js";import"./Badge-DB6BSYpD.js";import"./Tooltip-CSapaPkU.js";import"./Typography-DERsI-Nh.js";import"./MagnifyingGlass-sJL0GpTE.js";import"./ContextMenu-cljBCzum.js";import"./useDropdownMenuController-CiczIT0Z.js";import"./useIsDesktop-Dez4UwX9.js";import"./Dropdown-tOuoUgip.js";import"./SearchField-CDtKptCg.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BdKSq-uF.js";import"./MenuListDivider-D3SIYYLM.js";import"./MenuItem-D7ip5vpv.js";import"./CheckboxUncheckedIcon-6Z7Pn0e4.js";import"./RadioUncheckedIcon-D4UnTj59.js";import"./ItemLabel-DIL21vQO.js";import"./FieldBase-EoyQcpHv.js";import"./Field-CcQSziIe.js";import"./Label-DVe5uzq5.js";import"./Input-5pdyh51B.js";import"./InformationSquare-DIZVbH8L.js";import"./Pencil-BkoB71x6.js";import"./Trash-Cu13Svtt.js";import"./SettingsModal-O21-ZMK8.js";import"./ModalBody-Bdgw6skE.js";import"./Section-BOM3xlIu.js";import"./Flex-DGtox-id.js";import"./ButtonGroup-DnWr-CVx.js";import"./ButtonLabel-BB_wa9pr.js";import"./TextField-DchHRa-I.js";import"./SkipLink-B4_ljb_j.js";import"./CookieBanner-C4SevrMV.js";import"./Link-BaP1-hir.js";import"./Banner-DkgGUnhK.js";import"./GlobalHeader-BSIQKWST.js";import"./GlobalAccountButton-zV9UvqPT.js";import"./Enter-CYCAkqZq.js";import"./GlobalMenuButton-DhhepJJd.js";import"./MenuHamburger-C-4eCCat.js";import"./AccountSelector-ZCBW5cfz.js";import"./Switch-DvYuBKUN.js";import"./AccountMenu-CiqWrS-3.js";import"./GlobalMenu-BXzgH49U.js";import"./Checkmark-CUE9hiue.js";import"./ArrowUndo-DZyvTgHD.js";import"./Globe-C9bkbMEx.js";import"./BreadcrumbsLink-BreRdtSZ.js";import"./ArrowRight-QmDd_L8W.js";import"./Footer-Cb9kigM7.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
