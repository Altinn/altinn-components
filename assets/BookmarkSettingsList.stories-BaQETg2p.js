var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-CiHmYoI-.js";import{B as a,u as d}from"./useBookmarks-DWjmQtgs.js";import{B as l}from"./BookmarkModal-D2HuiUn7.js";import{L as u}from"./Layout-B4zoDm8O.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-Bra1UXap.js";import"./BookmarkSettingsItem-DgTZDZkr.js";import"./QueryLabel-Dfgd0Ulw.js";import"./Plus-B_wFutY8.js";import"./Heading-DYRub36O.js";import"./useHighlightedText-4vWhVa8Z.js";import"./SettingsItemBase-CHuePTpX.js";import"./ItemMedia-DtCvslV5.js";import"./Avatar-KhiG13CX.js";import"./AvatarGroup-eSCLu2zl.js";import"./ChevronUp-Bx6SDRh9.js";import"./ChevronDown-GMPSc6id.js";import"./ChevronRight-DWDNQwlq.js";import"./ItemBase-DylaYegH.js";import"./ItemLink-ILoAJ2P-.js";import"./ItemControls-CNQf8Qi2.js";import"./Badge-CQtLM7vh.js";import"./Tooltip-DNmEeJbJ.js";import"./Typography-BTKmjXku.js";import"./MagnifyingGlass-BesfE14W.js";import"./ContextMenu-Doqx3aC9.js";import"./useDropdownMenuController-DRmd9yoi.js";import"./useIsDesktop-DiCeHgAh.js";import"./Dropdown-BBNDO683.js";import"./SearchField-D5KseqGS.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-Drx4gAY3.js";import"./MenuListDivider-m0rPi5NK.js";import"./MenuItem-CgY217iL.js";import"./CheckboxUncheckedIcon-Mgn6vUqB.js";import"./RadioUncheckedIcon-BapdU1av.js";import"./ItemLabel-B19BTGbE.js";import"./FieldBase-CWeY4oDD.js";import"./Field-CQjlT9YQ.js";import"./Label-MUaBUHka.js";import"./Input-D0xCS8Lu.js";import"./InformationSquare-CiPvDF31.js";import"./Pencil-CSJQrtZH.js";import"./Trash-CCKdibWw.js";import"./SettingsModal-BghTDrRT.js";import"./ModalBody-Blse19Vz.js";import"./Section-CEvb4eO7.js";import"./Flex-VrON0342.js";import"./ButtonGroup-CT74ibgk.js";import"./ButtonLabel-Ds1MFE_r.js";import"./TextField-DfIlQY80.js";import"./SkipLink-B3zn5lzK.js";import"./CookieBanner--I6dy73W.js";import"./Link-DXYHeJDI.js";import"./Banner-CeQcxUFh.js";import"./GlobalHeader-DDX_g_3Y.js";import"./GlobalAccountButton-n2sHxL7j.js";import"./Enter-DfEnkU24.js";import"./GlobalMenuButton-D9nhN-ES.js";import"./MenuHamburger-DkManzmv.js";import"./AccountSelector-BAJmHmcq.js";import"./Switch-D9UpTGa3.js";import"./AccountMenu-DR7Lg18j.js";import"./GlobalMenu-DdsDXu74.js";import"./Checkmark-BlY3Gpw6.js";import"./ArrowUndo-0gT9DLjg.js";import"./Globe-usik3iep.js";import"./BreadcrumbsLink-CB9g26WF.js";import"./ArrowRight-CBWkGvdX.js";import"./Footer-Bbua07d-.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
