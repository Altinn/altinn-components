var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a6 as r}from"./iframe-BxWaoqj6.js";import{B as a,u as d}from"./useBookmarks-BtB4pAl8.js";import{B as l}from"./BookmarkModal-DsckXHyL.js";import{L as u}from"./Layout-BBCJe8bW.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-Dkf53BM9.js";import"./BookmarkSettingsItem-Aa1FYrUY.js";import"./QueryLabel-DWXFCo5j.js";import"./Plus-B3MDbgHw.js";import"./Heading-CVggwL1y.js";import"./useHighlightedText-Ce00kPv4.js";import"./SettingsItemBase-DsVBDFqz.js";import"./ItemMedia-D9ET2jDL.js";import"./Avatar-DLuAbd1f.js";import"./AvatarGroup-q3934wy9.js";import"./ChevronUp-qghFeEn-.js";import"./ChevronDown-CW1ecCvx.js";import"./ChevronRight-DCNaUSF-.js";import"./ItemBase-CBfYc54m.js";import"./ItemLink-BQaOdl6x.js";import"./ItemControls-Bq3MTIam.js";import"./Badge-D1--qa_C.js";import"./Tooltip-CK9GZcSm.js";import"./Typography-BzRcBAI3.js";import"./MagnifyingGlass-CL1CHdMD.js";import"./ContextMenu-BFzbyrmk.js";import"./useDropdownMenuController-Dxu8yeRc.js";import"./Dropdown-Ctr0zN8b.js";import"./SearchField-BTZ93L-V.js";import"./MenuListItem-nEGtZGGR.js";import"./MenuListDivider-Dag_T1yY.js";import"./MenuItem-Dt3PLlxK.js";import"./CheckboxUncheckedIcon-DAuabLrG.js";import"./RadioUncheckedIcon-ByRX_2LB.js";import"./ItemLabel-CuOZLQYJ.js";import"./FieldBase-Dqb8O7n0.js";import"./Field-DmH9AhID.js";import"./Label-8X40YOKl.js";import"./Input-D9lwScMC.js";import"./InformationSquare-vWE2_kYB.js";import"./Pencil-hF0yuKT0.js";import"./Trash-dpefkm4S.js";import"./SettingsModal-xxnCk9PD.js";import"./ModalBody-CCo1nqvc.js";import"./Section-D0OTs8ua.js";import"./Flex-Bp8rOj83.js";import"./ButtonGroup-CiA0jhgm.js";import"./ButtonIcon-DHH328cU.js";import"./ButtonLabel-BYbIZZ7a.js";import"./TextField-Bp0fdoq5.js";import"./SkipLink-BC4LOzqG.js";import"./CookieBanner-svRXL7vE.js";import"./Link-C8vizP64.js";import"./Banner-BiSkh7vk.js";import"./GlobalHeader-D1yd5orK.js";import"./useIsDesktop-seeiwdY3.js";import"./GlobalAccountButton-CFrLBb0-.js";import"./Enter-BYQGbGTZ.js";import"./GlobalMenuButton-CXKYZvUN.js";import"./MenuHamburger-CrTPYJHh.js";import"./AccountSelector-DsmKiHD4.js";import"./Switch-Cp7b7nl7.js";import"./AccountMenu-gb_oGxEw.js";import"./GlobalMenu-DhwPzeY1.js";import"./Checkmark-BesvHcxN.js";import"./ArrowUndo-Hhu4MjPg.js";import"./Globe-CueeHJsQ.js";import"./BreadcrumbsLink-CAzyXT5H.js";import"./ArrowRight-CJoMPM1G.js";import"./Footer-I5E1lQ-S.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
