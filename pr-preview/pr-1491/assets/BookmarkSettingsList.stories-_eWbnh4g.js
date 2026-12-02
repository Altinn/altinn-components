var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-DLfOOWTo.js";import{B as a,u as d}from"./useBookmarks-CUq_6evD.js";import{B as l}from"./BookmarkModal-BwcR6ABX.js";import{L as u}from"./Layout-BTzWXfLG.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-QnBq3Cxf.js";import"./BookmarkSettingsItem-CkcT1lz3.js";import"./QueryLabel-tpRR9kR4.js";import"./Plus-DxIkfJTn.js";import"./Heading-bAQlfKwH.js";import"./useHighlightedText-D_NoUF1q.js";import"./SettingsItemBase-757WBBfH.js";import"./ItemMedia-C-jCNWZs.js";import"./Avatar-D9eLnEF_.js";import"./AvatarGroup-BsZkzLry.js";import"./ChevronUp-Diaf7QXs.js";import"./ChevronDown-CuygqXBG.js";import"./ChevronRight-DmWnGY6n.js";import"./ItemBase-D-gZfrxW.js";import"./ItemLink-I9jdUoF3.js";import"./ItemControls-B-UEFAL4.js";import"./Badge-BwbemHH6.js";import"./Tooltip-CJyjWeyZ.js";import"./Typography-GQNxs2Vn.js";import"./MagnifyingGlass-D0rmuYAE.js";import"./ContextMenu-BXrWMzCb.js";import"./useDropdownMenuController-BlPS2ErQ.js";import"./useIsDesktop-DXa51utF.js";import"./Dropdown-CWqVBjVB.js";import"./SearchField-DGV22b5z.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BZTLUmfu.js";import"./MenuListDivider-sF-kGarB.js";import"./MenuItem-wuOZk8N2.js";import"./CheckboxUncheckedIcon-DyYULFBn.js";import"./RadioUncheckedIcon-D-OpABPE.js";import"./ItemLabel-DZ7lG8ES.js";import"./FieldBase-DToyecXt.js";import"./Field-Bz_pfbKc.js";import"./Label-CdxN8hgX.js";import"./Input-qvejBfuA.js";import"./InformationSquare-BYcAZg4a.js";import"./Pencil-DzNBllQu.js";import"./Trash-CnzACRv1.js";import"./SettingsModal-DGzBho8f.js";import"./ModalBody-DZDQZIwp.js";import"./Section-DwXamR-N.js";import"./Flex-BxVcQd-l.js";import"./ButtonGroup-DIsiDY8z.js";import"./ButtonLabel-BLu3cfR7.js";import"./TextField-BpYGPNne.js";import"./SkipLink-CXNHxaz7.js";import"./CookieBanner-CeozJPgh.js";import"./Link-Cd0OSgzx.js";import"./Banner-B3hYhzVD.js";import"./GlobalHeader-BbqM9V8r.js";import"./GlobalAccountButton-BldcOCAf.js";import"./Enter-qvSReCk4.js";import"./GlobalMenuButton-BC_jODi4.js";import"./MenuHamburger-BkPXG8ES.js";import"./AccountSelector-a5bTgaKg.js";import"./Switch-DOfQ4vKR.js";import"./AccountMenu-CEHYJ0L9.js";import"./GlobalMenu-C8h7LMTi.js";import"./Checkmark-BPPNTJfB.js";import"./ArrowUndo-D7D2pzp0.js";import"./Globe-C0al3WSP.js";import"./BreadcrumbsLink-Cs3x2lAM.js";import"./ArrowRight-9VIoA0iB.js";import"./Footer-Bbd-VJfD.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
