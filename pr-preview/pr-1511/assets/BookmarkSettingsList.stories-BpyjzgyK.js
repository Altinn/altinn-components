var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-CS2a31VR.js";import{B as a,u as d}from"./useBookmarks-DHcjpj6m.js";import{B as l}from"./BookmarkModal-B36E7ALB.js";import{L as u}from"./Layout-dYNEF90t.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-CCVX8wQh.js";import"./BookmarkSettingsItem-CuBWYpnW.js";import"./QueryLabel-D4kwFTh1.js";import"./Plus-ar2dVQ5X.js";import"./Heading-1pDV3dSx.js";import"./useHighlightedText-r3TdoBh6.js";import"./SettingsItemBase-CyW9DcNy.js";import"./ItemMedia-CXgNI3RQ.js";import"./Avatar-B7YTRPQT.js";import"./AvatarGroup-CtVgCRr4.js";import"./ChevronUp-BN3PlSJL.js";import"./ChevronDown-O2uTkpgu.js";import"./ChevronRight-QIAe1ayV.js";import"./ItemBase-Jq3hmsuI.js";import"./ItemLink-1SnQPWKs.js";import"./ItemControls-BruSQbB7.js";import"./Badge-CB_RsKFM.js";import"./Tooltip-D78uT3uj.js";import"./Typography-BLsyzTEk.js";import"./MagnifyingGlass-DyM0zQcd.js";import"./ContextMenu-oacGvjc-.js";import"./useDropdownMenuController-DDcLAPx4.js";import"./useIsDesktop-5jh3v3no.js";import"./Dropdown-B27qmHm4.js";import"./SearchField-D6ewJEq_.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-C--FMvvO.js";import"./MenuListDivider-C5vk67JO.js";import"./MenuItem-Da6o3Lh-.js";import"./CheckboxUncheckedIcon-Xn3Phoo5.js";import"./RadioUncheckedIcon-BOpcVtGN.js";import"./ItemLabel-DdXa5IgR.js";import"./FieldBase-B2bx557g.js";import"./Field-VQIQBcxE.js";import"./Label-CPnyaMWI.js";import"./Input-Dn9WGicS.js";import"./InformationSquare-CxRWPv8J.js";import"./Pencil-LWjAQCsQ.js";import"./Trash-DROnZ0ky.js";import"./SettingsModal-BulgJXkE.js";import"./ModalBody-CBhu1EUU.js";import"./Section-BVrInjem.js";import"./Flex-ujql-u-R.js";import"./ButtonGroup-Dho5rxXI.js";import"./ButtonLabel-C6qMJgSE.js";import"./TextField-BKtKNnrY.js";import"./SkipLink-CmT70oxX.js";import"./CookieBanner-b4gY-hzu.js";import"./Link-CPPBrRAh.js";import"./Banner-Cwr3L5Rp.js";import"./GlobalHeader-C-hdtY81.js";import"./GlobalAccountButton-CdZHjCWV.js";import"./Enter-CW-Un4KN.js";import"./GlobalMenuButton-t_UaxU8Z.js";import"./MenuHamburger-CdGd6NxF.js";import"./AccountSelector-DIHykwiH.js";import"./Switch-e_x4d85n.js";import"./AccountMenu-CDE1Hmri.js";import"./GlobalMenu-CqEv-iAW.js";import"./Checkmark-BAET6CfA.js";import"./ArrowUndo-tfdS1b9z.js";import"./Globe-DGUYFJIO.js";import"./BreadcrumbsLink-8voOgLGc.js";import"./ArrowRight-qKS9gwQK.js";import"./Footer-1oZ22Zbm.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
