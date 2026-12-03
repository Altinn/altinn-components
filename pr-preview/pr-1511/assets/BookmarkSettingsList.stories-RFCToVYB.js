var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-BhAxpwwN.js";import{B as a,u as d}from"./useBookmarks-BxwLPcvi.js";import{B as l}from"./BookmarkModal-BQdySU7P.js";import{L as u}from"./Layout-uu51vwgF.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-RlBuyGAx.js";import"./BookmarkSettingsItem-z5YUSzVP.js";import"./QueryLabel-Bas8O-x6.js";import"./Plus-CaNnYrpo.js";import"./Heading-DBYMcYob.js";import"./useHighlightedText-xGC5TId5.js";import"./SettingsItemBase-CgwErddq.js";import"./ItemMedia-CKxaYzQI.js";import"./Avatar-D1tediEs.js";import"./AvatarGroup-zgDfX9Aa.js";import"./ChevronUp-DFsfhgtd.js";import"./ChevronDown-B6bH2viv.js";import"./ChevronRight-BvjCdpjH.js";import"./ItemBase-Dsrk9gmI.js";import"./ItemLink-DR22Skwg.js";import"./ItemControls-BgBj9WEp.js";import"./Badge-fCjihXpC.js";import"./Tooltip-DrQTouNH.js";import"./Typography-Dxw402H9.js";import"./MagnifyingGlass-Cm583tfe.js";import"./ContextMenu-DzO1NjkI.js";import"./useDropdownMenuController-Dl-FnX5z.js";import"./useIsDesktop-D1tvvB2c.js";import"./Dropdown-lhnDSgFn.js";import"./SearchField-DJvIzKXl.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DtlGHvbM.js";import"./MenuListDivider-1oY0_8YY.js";import"./MenuItem-BS4adxBC.js";import"./CheckboxUncheckedIcon-Bg1jMx-3.js";import"./RadioUncheckedIcon-D1LxSpMT.js";import"./ItemLabel-BsdUlbvs.js";import"./FieldBase-Ce54exsC.js";import"./Field-NTx34InA.js";import"./Label-EZYoT7Nx.js";import"./Input-DTP9R3Ef.js";import"./InformationSquare-BSi_Tl5E.js";import"./Pencil-Dj5Ptmeb.js";import"./Trash-uzN9XgeS.js";import"./SettingsModal-CgwlIpO8.js";import"./ModalBody-CE3ntHGy.js";import"./Section-Dm7XHRzb.js";import"./Flex-ygVVEuiF.js";import"./ButtonGroup-CqBFTh8e.js";import"./ButtonLabel-Cn5g93v5.js";import"./TextField-3mlAcsqY.js";import"./SkipLink-DZEDkh-v.js";import"./CookieBanner-CGKE61en.js";import"./Link-B7XLgrDN.js";import"./Banner-CU5XQCO2.js";import"./GlobalHeader-BH4ku91k.js";import"./GlobalAccountButton-B9KzloWf.js";import"./Enter-5lzaMMuX.js";import"./GlobalMenuButton-B6cjfyOM.js";import"./MenuHamburger--RXqtayy.js";import"./AccountSelector-_CPJuK0O.js";import"./Switch-BOt6kIuz.js";import"./AccountMenu-B64haJsa.js";import"./GlobalMenu-ByN3OtKT.js";import"./Checkmark--tiVqM0D.js";import"./ArrowUndo-kkHfDyOp.js";import"./Globe-B_jhAkqY.js";import"./BreadcrumbsLink-B0tHUWg4.js";import"./ArrowRight-Bg-cwEzP.js";import"./Footer-CpXVQe-E.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
