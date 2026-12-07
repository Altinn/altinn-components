var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-YeRSlJ9A.js";import{B as a,u as d}from"./useBookmarks-DrbkmdP7.js";import{B as l}from"./BookmarkModal-nnzMc16V.js";import{L as u}from"./Layout-Bds3rOJs.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-D8X6PUBc.js";import"./BookmarkSettingsItem-X3fcf8X6.js";import"./QueryLabel-BBz3Ijx3.js";import"./Plus-DteR2Ei1.js";import"./Heading-T0wCuiQy.js";import"./useHighlightedText-bxHcTkKK.js";import"./SettingsItemBase-BvCDw8FL.js";import"./ItemMedia-CTjyT9Jw.js";import"./Avatar-BxK-zm77.js";import"./AvatarGroup-B_1cMmZx.js";import"./ChevronUp-BpmeXowt.js";import"./ChevronDown-Cqk_zww2.js";import"./ChevronRight-BBPQh7Fe.js";import"./ItemBase-D38hQ-v6.js";import"./ItemLink-CpFQw4BN.js";import"./ItemControls-DUH_2y6Y.js";import"./Badge-CkzM_APF.js";import"./Tooltip-6XoXwlTt.js";import"./Typography-u6q4tno2.js";import"./MagnifyingGlass-C0WU-JEj.js";import"./ContextMenu-iXfhtgnt.js";import"./useDropdownMenuController-B9lmHIFU.js";import"./useIsDesktop-DRzRPnnD.js";import"./Dropdown-CEbaaXpg.js";import"./SearchField-BGbrLakl.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BmypRwnJ.js";import"./MenuListDivider-CtsO-Oqv.js";import"./MenuItem-DeEUIZGO.js";import"./CheckboxUncheckedIcon-Dx04Q3vo.js";import"./RadioUncheckedIcon-DV2W8yZv.js";import"./ItemLabel-DIp1gcMl.js";import"./FieldBase-CD572keS.js";import"./Field-BcQxY2Pn.js";import"./Label-B23M88cu.js";import"./Input-CmzwgBJm.js";import"./InformationSquare-B1eVs0dJ.js";import"./Pencil-SUr_2sUN.js";import"./Trash-CHoE2Jub.js";import"./SettingsModal-fuIVNtVR.js";import"./ModalBody-DLB6MUY2.js";import"./Section-DIO8EMPZ.js";import"./Flex-UuIU89QQ.js";import"./ButtonGroup-BJ6zrPgx.js";import"./ButtonLabel-Nvy9Weh1.js";import"./TextField-C5UCVoIU.js";import"./SkipLink-BEWLS7yL.js";import"./CookieBanner-DPRbbz1s.js";import"./Link-ln41YzxP.js";import"./Banner-DeL_IlOD.js";import"./GlobalHeader-Be7BS4sw.js";import"./GlobalAccountButton-B63Pr3fB.js";import"./Enter-sjB7acI7.js";import"./GlobalMenuButton-B8ygIbjk.js";import"./MenuHamburger-BUV80TEa.js";import"./AccountSelector-DnD-ShiK.js";import"./Switch-qe0fFGo8.js";import"./AccountMenu-BoI4FVci.js";import"./GlobalMenu-BqHGrgS-.js";import"./Checkmark-CB9fCJL8.js";import"./ArrowUndo-Ck5r-1eL.js";import"./Globe-CPAO-lPk.js";import"./BreadcrumbsLink-DX6Gh1-u.js";import"./ArrowRight-BuafOCxP.js";import"./Footer-6FG-by--.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
