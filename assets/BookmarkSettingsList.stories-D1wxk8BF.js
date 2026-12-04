var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-D8hOO0dM.js";import{B as a,u as d}from"./useBookmarks-B8PX9p2y.js";import{B as l}from"./BookmarkModal-Dl2fOonJ.js";import{L as u}from"./Layout-CzuRVry-.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-L_7W9HDC.js";import"./BookmarkSettingsItem-02DUEHYS.js";import"./QueryLabel-C_yw1o5E.js";import"./Plus-B1XYmlzR.js";import"./Heading-DSlenZS3.js";import"./useHighlightedText-CvJWWShj.js";import"./SettingsItemBase-DehSxmrn.js";import"./ItemMedia-B2vHy052.js";import"./Avatar-288Ghe-k.js";import"./AvatarGroup-BNEz0P1g.js";import"./ChevronUp-BBawrnfq.js";import"./ChevronDown-nz_79_j9.js";import"./ChevronRight-CDKpWj79.js";import"./ItemBase-BqLxBgRZ.js";import"./ItemLink-DiP4YCOQ.js";import"./ItemControls-CnysG8hR.js";import"./Badge-C4UlujNp.js";import"./Tooltip-BqpqMCAr.js";import"./Typography-ShrJiowu.js";import"./MagnifyingGlass-CXQasNT1.js";import"./ContextMenu-wZv8c0bV.js";import"./useDropdownMenuController-BUeMZTIk.js";import"./useIsDesktop-CJU8wvIA.js";import"./Dropdown-BlGL5mdE.js";import"./SearchField-DnHWSxYO.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-Ce6ckdSA.js";import"./MenuListDivider-Czcr1oCp.js";import"./MenuItem-DT_tHNSg.js";import"./CheckboxUncheckedIcon-BE1FUHGX.js";import"./RadioUncheckedIcon-CllgaUm1.js";import"./ItemLabel-DTeXh9_m.js";import"./FieldBase--bai6zx2.js";import"./Field-B2dg-tvG.js";import"./Label-_S0zVM2n.js";import"./Input-o-jMmMi3.js";import"./InformationSquare-Vg6ogPBb.js";import"./Pencil-CSCluQyh.js";import"./Trash-qRu4gja3.js";import"./SettingsModal-Dp0lcfrr.js";import"./ModalBody-rqDes4zH.js";import"./Section-DzjSW4sl.js";import"./Flex-BCXfFWh6.js";import"./ButtonGroup-BPzZqfA9.js";import"./ButtonLabel-C_1rK1DL.js";import"./TextField-Co6f7PjL.js";import"./SkipLink-DG_RhjGN.js";import"./CookieBanner-IfWoFlA3.js";import"./Link-Cgst0iSC.js";import"./Banner-BNLSsCAL.js";import"./GlobalHeader-CSl4infR.js";import"./GlobalAccountButton-o7yxPtqW.js";import"./Enter-YbmaYad1.js";import"./GlobalMenuButton-C31xG8Og.js";import"./MenuHamburger-jTyNhzEv.js";import"./AccountSelector-DmPoYIHR.js";import"./Switch-D--OGg27.js";import"./AccountMenu-B2l9Du3r.js";import"./GlobalMenu-he1OUk_n.js";import"./Checkmark-CsWUz8Sk.js";import"./ArrowUndo-BCcLBmbm.js";import"./Globe-BPRAcKbn.js";import"./BreadcrumbsLink-CU0UUY6R.js";import"./ArrowRight-CS30Fzwf.js";import"./Footer-BEUDkAZP.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
