var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-BzcUUwto.js";import{B as a,u as d}from"./useBookmarks-DnsOZ6px.js";import{B as l}from"./BookmarkModal-mK6a4f-O.js";import{L as u}from"./Layout-DLaOt1k-.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-BNU9-_2e.js";import"./BookmarkSettingsItem-Cuu3-YUF.js";import"./QueryLabel-DSFit5CN.js";import"./Plus-_moDutbX.js";import"./Heading-CXyqxiQZ.js";import"./useHighlightedText-DwwRnJS3.js";import"./SettingsItemBase-De2dawBJ.js";import"./ItemMedia-DA5PUXxx.js";import"./Avatar-UHxEqLrY.js";import"./AvatarGroup-BwF3AUIs.js";import"./ChevronUp-BoBTzbmv.js";import"./ChevronDown-Cet_AaC4.js";import"./ChevronRight-DVYoaSTg.js";import"./ItemBase-Bv0Bgu5d.js";import"./ItemLink-LEYlvZNU.js";import"./ItemControls-pIpdIdSL.js";import"./Badge-Di-LCXde.js";import"./Tooltip-BwsxdHcQ.js";import"./Typography-BM0wOCHE.js";import"./MagnifyingGlass-C2GX0qeM.js";import"./ContextMenu-DowKCQEn.js";import"./useDropdownMenuController-DX1iFbeW.js";import"./useIsDesktop-B9TMNZz0.js";import"./Dropdown-BS8fpJNG.js";import"./SearchField-X_fIncPy.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-3KQ-KaV-.js";import"./MenuListDivider-sHrTa_WY.js";import"./MenuItem-Cuk7Lsan.js";import"./CheckboxUncheckedIcon-BNT-KSXC.js";import"./RadioUncheckedIcon--pgnvfV7.js";import"./ItemLabel-B5qCtns1.js";import"./FieldBase-CDTU3pkl.js";import"./Field-BCp0eTi1.js";import"./Label-yvSeZzgv.js";import"./Input-BHKhPwjq.js";import"./InformationSquare-BfcgpWfS.js";import"./Pencil-CVipe4f6.js";import"./Trash-BonSRoW6.js";import"./SettingsModal-D6GOZ654.js";import"./ModalBody-CdAgIbNk.js";import"./Section-B6G-lkEd.js";import"./Flex-Bs_vm4Hn.js";import"./ButtonGroup-8FlY1Cwo.js";import"./ButtonLabel-DbO5vsVz.js";import"./TextField-DTXBPVYm.js";import"./SkipLink-B53nXBGX.js";import"./CookieBanner-DECi8jzD.js";import"./Link-BGKAfp9n.js";import"./Banner-B3TcTBFI.js";import"./GlobalHeader-D4dcD8vZ.js";import"./GlobalAccountButton-BH5EtS0Y.js";import"./Enter-lQoiSxNp.js";import"./GlobalMenuButton-Bl7SPHzk.js";import"./MenuHamburger-DFnq3bLm.js";import"./AccountSelector-i-IWhdDw.js";import"./Switch-BiVQGpN3.js";import"./AccountMenu-Bfkzij9P.js";import"./GlobalMenu-D1GQCYWF.js";import"./Checkmark-C2fWu3cj.js";import"./ArrowUndo-DnR6aMQh.js";import"./Globe-C_890UU7.js";import"./BreadcrumbsLink-DwTn-0ym.js";import"./ArrowRight-DeOLXJ3g.js";import"./Footer-Zkjegxbc.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
