var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-C0g3yyJY.js";import{B as a,u as d}from"./useBookmarks-ee31WLeF.js";import{B as l}from"./BookmarkModal-c0UrKAEW.js";import{L as u}from"./Layout-DvOrl3YF.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-JEcjqG4d.js";import"./BookmarkSettingsItem-Dryt7cLB.js";import"./QueryLabel-H0cGUAR_.js";import"./Plus-p0qkybVb.js";import"./Heading-EmJHD7KZ.js";import"./useHighlightedText-DmV_LBN0.js";import"./SettingsItemBase-C8nLaZ-3.js";import"./ItemMedia-y-JI1NF9.js";import"./Avatar-BZj6OKCf.js";import"./AvatarGroup-CQRpyszK.js";import"./ChevronUp-phTNh0VM.js";import"./ChevronDown-CfHysUkm.js";import"./ChevronRight-C5zDYvyu.js";import"./ItemBase-BPlUuOkk.js";import"./ItemLink--7oYjlFj.js";import"./ItemControls-Cy_VZib6.js";import"./Badge-t2XuBl6-.js";import"./Tooltip-BdLfWnHT.js";import"./Typography-CRCUaZsp.js";import"./MagnifyingGlass-CznzZg91.js";import"./ContextMenu-Ci-f6zlA.js";import"./useDropdownMenuController-CTLc2ApI.js";import"./useIsDesktop-indukYTH.js";import"./Dropdown-CZPNtmfq.js";import"./SearchField-C1H6kYAq.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DMIJgrAb.js";import"./MenuListDivider-xz8nhWVl.js";import"./MenuItem-DWCLT24n.js";import"./CheckboxUncheckedIcon-CFMrPv7l.js";import"./RadioUncheckedIcon-DLJrNRsI.js";import"./ItemLabel-ClCtqWpm.js";import"./FieldBase-DkPK7AH-.js";import"./Field-D3WaWWNI.js";import"./Label-CsI_ug-H.js";import"./Input-B-hdicoe.js";import"./InformationSquare-D6bptfw_.js";import"./Pencil-BNffWFQN.js";import"./Trash--TM542JE.js";import"./SettingsModal-B7lkZMvw.js";import"./ModalBody-9SXvUCEb.js";import"./Section-8MYidCvG.js";import"./Flex-4fr_bvzq.js";import"./ButtonGroup-BRnOBqHX.js";import"./ButtonLabel-BMo1piK2.js";import"./TextField-DLhp2k1c.js";import"./SkipLink-BJj-41cR.js";import"./CookieBanner-D2sEmC8A.js";import"./Link-B_gpUf3J.js";import"./Banner-BtZurhDH.js";import"./GlobalHeader-Cmq-_rJG.js";import"./GlobalAccountButton-i-7h_1IT.js";import"./Enter-DPKo7E9J.js";import"./GlobalMenuButton-CfOQb8NS.js";import"./MenuHamburger-Qo_Qcf1W.js";import"./AccountSelector-Ch3DY-OH.js";import"./Switch-riAAWKpM.js";import"./AccountMenu-C2xBjoHK.js";import"./GlobalMenu-BlDmBp0r.js";import"./Checkmark-BrBcdidS.js";import"./ArrowUndo-BGvWqM_h.js";import"./Globe-BHuAinYk.js";import"./BreadcrumbsLink-Dh79TffF.js";import"./ArrowRight-CtQGU4Rw.js";import"./Footer-Exagqiqb.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
