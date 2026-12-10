var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-CI2DOTSa.js";import{B as a,u as d}from"./useBookmarks-BB0Bfo-e.js";import{B as l}from"./BookmarkModal-CM9m7V72.js";import{L as u}from"./Layout-CH88nXsf.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-xK80mrvP.js";import"./BookmarkSettingsItem-CGw49Gw1.js";import"./QueryLabel-DhizEEzk.js";import"./Plus-C7d3LPMj.js";import"./Heading-DXdw1r5U.js";import"./useHighlightedText-CbfmAxv-.js";import"./SettingsItemBase-CUepqQbl.js";import"./ItemMedia-B08rTNFu.js";import"./Avatar-B--3hL2w.js";import"./AvatarGroup-BKhrKcm9.js";import"./ChevronUp-BofmL045.js";import"./ChevronDown-Dr9FGYtM.js";import"./ChevronRight-CKWuyEpl.js";import"./ItemBase-DvGwMwZX.js";import"./ItemLink-DqlJj36F.js";import"./ItemControls-BiSDPHZj.js";import"./Badge-BvcYdZHl.js";import"./Tooltip-Bz9zpbxy.js";import"./Typography-BxEcaSQX.js";import"./MagnifyingGlass-mWsCKvsr.js";import"./ContextMenu-CuKFko5_.js";import"./useDropdownMenuController-pag6B5uI.js";import"./useIsDesktop-B40ZOq6X.js";import"./Dropdown-C6x-ubRs.js";import"./SearchField-CZYdsxKt.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DgKzHAJH.js";import"./MenuListDivider-B3qO0ECa.js";import"./MenuItem-oMkkpdVp.js";import"./CheckboxUncheckedIcon-J0MA2C9M.js";import"./RadioUncheckedIcon-DIRzNXB8.js";import"./ItemLabel-arNhUSiZ.js";import"./FieldBase-BcO4aKFU.js";import"./Field-VaLL_i6f.js";import"./Label-BzVDMx1f.js";import"./Input-DwENvugx.js";import"./InformationSquare-CY9vkcRG.js";import"./Pencil-D5lmRGE7.js";import"./Trash-pjsrf1QL.js";import"./SettingsModal-Bn4IsOtI.js";import"./ModalBody-DS9Al5Hk.js";import"./Section-CpYS8ejN.js";import"./Flex-BfAY-K5l.js";import"./ButtonGroup-DTpNS14N.js";import"./ButtonLabel-DShKcQOt.js";import"./TextField-DagkoRKl.js";import"./SkipLink-CwQfF_81.js";import"./CookieBanner-fbdxX8Iv.js";import"./Link-DE89xyYK.js";import"./Banner-CPQ7qH0-.js";import"./GlobalHeader-BZpqVwd2.js";import"./GlobalAccountButton-DR5hK5Vx.js";import"./Enter-U3oN2-x1.js";import"./GlobalMenuButton-BHh7zwd2.js";import"./MenuHamburger-ri3hvlWR.js";import"./AccountSelector-CKp0uuy5.js";import"./Switch-CSBvC306.js";import"./AccountMenu-93B4R70s.js";import"./GlobalMenu-DqH9vvsm.js";import"./Checkmark-DFtoIveK.js";import"./ArrowUndo-DBtzu1YP.js";import"./Globe-xo2CVnfx.js";import"./BreadcrumbsLink-zDYNWqrL.js";import"./ArrowRight-CfJlE1mE.js";import"./Footer-H6pg2qHz.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
