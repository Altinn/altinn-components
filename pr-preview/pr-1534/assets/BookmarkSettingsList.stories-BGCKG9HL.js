var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-5yZXLsCU.js";import{B as a,u as d}from"./useBookmarks-CbuV08GX.js";import{B as l}from"./BookmarkModal-CyjMt6MB.js";import{L as u}from"./Layout-C2zQIU5i.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-HAaFAGy9.js";import"./BookmarkSettingsItem-Cl02YtvV.js";import"./QueryLabel-DUtJjN07.js";import"./Plus-BUSdf2kE.js";import"./Heading-Dn2N-Adq.js";import"./useHighlightedText-B44OQ3yR.js";import"./SettingsItemBase-UueuetE8.js";import"./ItemMedia-Cdo595oZ.js";import"./Avatar-NMm3MqV9.js";import"./AvatarGroup-CQjVLjEX.js";import"./ChevronUp-DNwqi_Ah.js";import"./ChevronDown-DLvSej3E.js";import"./ChevronRight-C4lcAH7c.js";import"./ItemBase-CONKZxyd.js";import"./ItemLink-BR5JtAxg.js";import"./ItemControls-CKgypSVU.js";import"./Badge-DEzNzXo_.js";import"./Tooltip-gglAaqp1.js";import"./Typography-biBoiuDU.js";import"./MagnifyingGlass-C1X3QZ4I.js";import"./ContextMenu-9ntdD3rM.js";import"./useIsDesktop-DXEW7t5u.js";import"./useDropdownMenuController-DIwAbigr.js";import"./SearchField-vNKW2N4-.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-I9czK1bA.js";import"./MenuListDivider-rsWtrxQK.js";import"./MenuItem-C6shhSTl.js";import"./CheckboxUncheckedIcon-CVXZl9zj.js";import"./RadioUncheckedIcon-D8tTBzt1.js";import"./ItemLabel-BiPW6C0I.js";import"./FieldBase-CZgeNdkP.js";import"./Field-BCofbOvq.js";import"./Label-C__9-rRv.js";import"./Input-DbnvT-KQ.js";import"./InformationSquare-ZM1GPCpz.js";import"./Dropdown-CQacEozE.js";import"./Pencil-DzSvZuMz.js";import"./Trash-BAS-m6nX.js";import"./SettingsModal-DsSqHOHh.js";import"./ModalBody-C80FUd2g.js";import"./Section-BymQuMuL.js";import"./Flex-BeCcJi57.js";import"./ButtonGroup-C7zQTMQe.js";import"./ButtonLabel-C5RzR53x.js";import"./TextField-B5yCfjcn.js";import"./SkipLink-6UBy1k1-.js";import"./CookieBanner-B_OLS9eu.js";import"./Link-3ERpVWit.js";import"./Banner-D_-TeF6b.js";import"./GlobalHeader-DJ-ksCm-.js";import"./GlobalAccountButton-DdCUVm03.js";import"./Enter-CxNBryhB.js";import"./GlobalMenuButton-CslaQ3xV.js";import"./MenuHamburger-LpaQuImc.js";import"./AccountSelector-C6zqopw5.js";import"./Switch-DMJhoRiZ.js";import"./AccountMenu--tVeAyDX.js";import"./GlobalMenu-CvF61Zly.js";import"./Checkmark-libKK391.js";import"./ArrowUndo-DCzsEqM4.js";import"./Globe-DOVgU20j.js";import"./BreadcrumbsLink-TfU7q6gv.js";import"./ArrowRight-CI6lo24a.js";import"./Footer-DNzoID66.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
