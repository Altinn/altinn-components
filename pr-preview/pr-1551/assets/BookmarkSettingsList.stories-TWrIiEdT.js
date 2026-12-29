var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-JXjuslO6.js";import{B as a,u as d}from"./useBookmarks-NQDcNsP6.js";import{B as l}from"./BookmarkModal-BtYvy_EV.js";import{L as u}from"./Layout-Bmg6fpul.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-BMMDuDj9.js";import"./BookmarkSettingsItem-BnZ0caPC.js";import"./QueryLabel-Bn9EqLQg.js";import"./Plus-ClLCNCPE.js";import"./Heading-D3a_4i8V.js";import"./useHighlightedText-D6WNaydW.js";import"./SettingsItemBase-B6gRP1eE.js";import"./ItemMedia-DEvg5-Jn.js";import"./Avatar-C9p6tSQ6.js";import"./AvatarGroup-FW6nVCDc.js";import"./ChevronUp-CKJ6CasO.js";import"./ChevronDown-uEuwFtvR.js";import"./ChevronRight-DoLJ3KTI.js";import"./ItemBase-CAx6j_iz.js";import"./ItemLink-BGGle_zO.js";import"./ItemControls-DqFrv48F.js";import"./Badge-NuUoPkqU.js";import"./Tooltip-BgIsr9PA.js";import"./Typography-JGGV451W.js";import"./MagnifyingGlass-DBle2dXn.js";import"./ContextMenu-BTr3ucko.js";import"./useIsDesktop-Bce6JmOo.js";import"./useDropdownMenuController-BcmrWzF7.js";import"./SearchField-Xq5gtN97.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DA7uA8Ss.js";import"./MenuListDivider-V3rUubFg.js";import"./MenuItem-DKGeMo2I.js";import"./CheckboxUncheckedIcon-B5VU4pxW.js";import"./RadioUncheckedIcon-CcE5aUYM.js";import"./ItemLabel-9kK1hOeM.js";import"./FieldBase-B5Q1vyIU.js";import"./Field-BDczon56.js";import"./Label-D-P0z4oY.js";import"./Input-DeNiUCHa.js";import"./InformationSquare-D2dqly8P.js";import"./Dropdown-DR668DZI.js";import"./Pencil-BlBfE63_.js";import"./Trash-DXHPdOqO.js";import"./SettingsModal-ClQambk-.js";import"./ModalBody-G2QScI-h.js";import"./Section-BhxivztD.js";import"./Flex-C37N_O5k.js";import"./ButtonGroup-C94HiW8A.js";import"./ButtonLabel-y7CZm1Zn.js";import"./TextField-FHirz-Xn.js";import"./SkipLink-BA29U24H.js";import"./CookieBanner-DmxxukDb.js";import"./Link-DTCxgTyo.js";import"./Banner-CVh88kW1.js";import"./GlobalHeader-BS0sEb8S.js";import"./GlobalAccountButton-BkiOLyV3.js";import"./Enter-DBpeFFLe.js";import"./GlobalMenuButton-156kzifm.js";import"./MenuHamburger-CvW5YFXG.js";import"./AccountSelector-BGE2rRfg.js";import"./Switch-CuEPR-Qw.js";import"./AccountMenu-ynuETer9.js";import"./GlobalMenu-BqFY_5BU.js";import"./Checkmark-pxF418J8.js";import"./ArrowUndo-CfO72vUg.js";import"./Globe-BoW0p9EU.js";import"./BreadcrumbsLink-Cp6DS22e.js";import"./ArrowRight-CjSakjNN.js";import"./Footer-BpYQGrID.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
