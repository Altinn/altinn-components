var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-B8utoYo0.js";import{B as a,u as d}from"./useBookmarks-CI13U-gj.js";import{B as l}from"./BookmarkModal--fSNyMqg.js";import{L as u}from"./Layout-Dmc5Ftll.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-O9pm3ooH.js";import"./BookmarkSettingsItem-1exgVsle.js";import"./QueryLabel-WZffjq2n.js";import"./Plus-u-ZHEW5t.js";import"./Heading-Divs6mXS.js";import"./useHighlightedText-fDxSU65G.js";import"./SettingsItemBase-D8MToqSb.js";import"./ItemMedia-C56hfUO8.js";import"./Avatar-DXqPgzWI.js";import"./AvatarGroup-aK2KD3X_.js";import"./ChevronUp-C5pPCkgu.js";import"./ChevronDown-CRfMudYP.js";import"./ChevronRight-ByVeCvUn.js";import"./ItemBase-CdLe_kpC.js";import"./ItemLink-Hm4NQlka.js";import"./ItemControls-B_PbDs4h.js";import"./Badge-BsyWH5lJ.js";import"./Tooltip-CJoiVD-_.js";import"./Typography-BxPbgolM.js";import"./MagnifyingGlass-CgNhSjdO.js";import"./ContextMenu-L4qfMka0.js";import"./useDropdownMenuController-DSqjL8qc.js";import"./useIsDesktop-CXslUk8X.js";import"./Dropdown-tmzFdUs8.js";import"./SearchField-BObnmkmm.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BZLPucXN.js";import"./MenuListDivider-DJbTL-6H.js";import"./MenuItem-CxNLObb1.js";import"./CheckboxUncheckedIcon-D0GSZFo7.js";import"./RadioUncheckedIcon-x6IafrMt.js";import"./ItemLabel-DY5evclM.js";import"./FieldBase-mICxAFrZ.js";import"./Field-DbtwryVI.js";import"./Label-HdxKTN0T.js";import"./Input-B6uTckM8.js";import"./InformationSquare-Dr9TtyBw.js";import"./Pencil-DwkeRWKY.js";import"./Trash-BW51Y-sC.js";import"./SettingsModal-CJ78vtTV.js";import"./ModalBody-Bb3wYGlb.js";import"./Section-CbEUrWVH.js";import"./Flex-BmmdMY4O.js";import"./ButtonGroup-XTTCsTik.js";import"./ButtonLabel-DDyG1yeN.js";import"./TextField-CfxlvXAx.js";import"./SkipLink-C9s3gmwl.js";import"./CookieBanner-D3ogR2d6.js";import"./Link-D_9sRSt8.js";import"./Banner-k7Ja9stm.js";import"./GlobalHeader-DHtCjglQ.js";import"./GlobalAccountButton-DHz0LWDV.js";import"./Enter-C5iWuB-n.js";import"./GlobalMenuButton-DD-4qn4U.js";import"./MenuHamburger--8sI_rok.js";import"./AccountSelector-DSUdQp_j.js";import"./Switch-BGm2peNJ.js";import"./AccountMenu-gUGgFaK_.js";import"./GlobalMenu-BNtd8FDG.js";import"./Checkmark-BQQzSGGl.js";import"./ArrowUndo-CMUUibaN.js";import"./Globe-DY5os9vi.js";import"./BreadcrumbsLink-C4BbW2LQ.js";import"./ArrowRight-DdyKIw1s.js";import"./Footer-BllJZ19V.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
