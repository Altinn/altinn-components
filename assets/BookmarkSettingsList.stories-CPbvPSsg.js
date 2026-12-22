var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-CPORVPK8.js";import{B as a,u as d}from"./useBookmarks-CibjBfdH.js";import{B as l}from"./BookmarkModal-DWnXBkvf.js";import{L as u}from"./Layout-CftlcqUD.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-ClkFUWOv.js";import"./BookmarkSettingsItem-DdCGb7KG.js";import"./QueryLabel-Cyu3C8Tw.js";import"./Plus-C7xCcN6D.js";import"./Heading-BaVk7fgW.js";import"./useHighlightedText-DZMnP7Ga.js";import"./SettingsItemBase-CxqAyZRN.js";import"./ItemMedia-QEOLLv-5.js";import"./Avatar-CuXKntJT.js";import"./AvatarGroup-Dpo0ySmB.js";import"./ChevronUp-BZhjovCI.js";import"./ChevronDown-Dmo-TVIB.js";import"./ChevronRight-B3aTFaX6.js";import"./ItemBase-CpvaZRfu.js";import"./ItemLink-COH6PAN3.js";import"./ItemControls-B_hKk4pk.js";import"./Badge-CCBGlzcP.js";import"./Tooltip-CViOXVIl.js";import"./Typography-Br8UBFzc.js";import"./MagnifyingGlass-DYrOsvRO.js";import"./ContextMenu-C6CvI1wF.js";import"./useIsDesktop-CMDeFUCI.js";import"./useDropdownMenuController-C8jVEN-m.js";import"./SearchField-BJ1FRK4R.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-CCxAdjBk.js";import"./MenuListDivider-HYp2ZsUB.js";import"./MenuItem-xZUqruUB.js";import"./CheckboxUncheckedIcon-CAfYvaqf.js";import"./RadioUncheckedIcon-VQ154gOV.js";import"./ItemLabel-Bt-oP6Lw.js";import"./FieldBase-BTuCbr1j.js";import"./Field-BNuI9Ygy.js";import"./Label-CbefJ57X.js";import"./Input-TVY7jdwj.js";import"./InformationSquare-wr03nNe7.js";import"./Dropdown-DjL3XHdx.js";import"./Pencil-DtoTS8dP.js";import"./Trash-BLT6MnZP.js";import"./SettingsModal-oUlYjnUl.js";import"./ModalBody-Bgvm6HvE.js";import"./Section-BAGs8RBS.js";import"./Flex-DNtsvorA.js";import"./ButtonGroup-B6VmL4b1.js";import"./ButtonLabel-DS0ysHOZ.js";import"./TextField-OmHgPWh8.js";import"./SkipLink-srzH28jC.js";import"./CookieBanner-BblUCVwl.js";import"./Link-Ch00TbwZ.js";import"./Banner-jNL5PeJq.js";import"./GlobalHeader-DfVGoa9X.js";import"./GlobalAccountButton-BcTM-cNk.js";import"./Enter-HHyDzvX7.js";import"./GlobalMenuButton-BTt5qiwg.js";import"./MenuHamburger-BzVKTcOf.js";import"./AccountSelector-CZsg5ArE.js";import"./Switch-D7QECCrZ.js";import"./AccountMenu-Br4uLvqU.js";import"./GlobalMenu-B1GXEvuU.js";import"./Checkmark-e9igUTJy.js";import"./ArrowUndo-D8SJ2HIv.js";import"./Globe-Dy2D5JpD.js";import"./BreadcrumbsLink-CtZ3u4w0.js";import"./ArrowRight-xj10A-PX.js";import"./Footer-CPzxy9t8.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
