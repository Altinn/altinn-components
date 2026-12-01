var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-X8MDJgdP.js";import{B as a,u as d}from"./useBookmarks-DYRiD0vD.js";import{B as l}from"./BookmarkModal-DdTP_OjK.js";import{L as u}from"./Layout-DP8xyLb-.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-dFakA9Bt.js";import"./BookmarkSettingsItem-CrHH8eoR.js";import"./QueryLabel-CSpyMfbH.js";import"./Plus-D_HGlOaV.js";import"./Heading-Di-_S6CK.js";import"./useHighlightedText-CChPacHo.js";import"./SettingsItemBase-BUYQkAze.js";import"./ItemMedia-B3s9dgYi.js";import"./Avatar-D8mJ0EyW.js";import"./AvatarGroup-AO7ZTHMV.js";import"./ChevronUp-zXQwZ-zb.js";import"./ChevronDown-CsyhxCi3.js";import"./ChevronRight-CUG81kIm.js";import"./ItemBase-Bx_lePhP.js";import"./ItemLink-CKOM9uzB.js";import"./ItemControls-OvPNRcoe.js";import"./Badge-DH3uT9NW.js";import"./Tooltip-RwQQBcDL.js";import"./Typography-XJ-i_00H.js";import"./MagnifyingGlass-xvd-AQNI.js";import"./ContextMenu-Da6unb2S.js";import"./useDropdownMenuController-DKDPBpRu.js";import"./useIsDesktop-CRxMKBLx.js";import"./Dropdown-BHqPDNxw.js";import"./SearchField-BvV1HwPB.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DjRGTmX5.js";import"./MenuListDivider-Bd4kG9gQ.js";import"./MenuItem-CpwZhRtM.js";import"./CheckboxUncheckedIcon-C2jsqPDQ.js";import"./RadioUncheckedIcon-vrROYxiL.js";import"./ItemLabel-BtkCvDaY.js";import"./FieldBase-BRs6UoTy.js";import"./Field-D-aeTecj.js";import"./Label-CukGX9Ts.js";import"./Input-Dhj8An05.js";import"./InformationSquare-KpKeSCGM.js";import"./Pencil-Gxzy7PYh.js";import"./Trash-C1HN6RyX.js";import"./SettingsModal-DVV8crJh.js";import"./ModalBody-BtltqjTI.js";import"./Section-UddZoUWs.js";import"./Flex-Bww53x6J.js";import"./ButtonGroup-CjLsgJyE.js";import"./ButtonLabel-CJnttSBo.js";import"./TextField-CLfvhKWF.js";import"./SkipLink-N8CknssC.js";import"./CookieBanner-BC3gwr1H.js";import"./Link-BPAX0wit.js";import"./Banner-BxMCh1zc.js";import"./GlobalHeader-6PRMa9Ew.js";import"./GlobalAccountButton-DDzBqNKm.js";import"./Enter-tga-MyJ9.js";import"./GlobalMenuButton-D3jSPrfE.js";import"./MenuHamburger-C8ov4Kpj.js";import"./AccountSelector-DhfkIQXd.js";import"./Switch-6PYFMwNV.js";import"./AccountMenu-ENtg6f_x.js";import"./GlobalMenu-qEB43_VQ.js";import"./Checkmark-ZA8bhFUm.js";import"./ArrowUndo-BU448E0y.js";import"./Globe-FGLOKWSB.js";import"./BreadcrumbsLink-DVqLCNZR.js";import"./ArrowRight-B87reNW9.js";import"./Footer-DhQ4RauD.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
