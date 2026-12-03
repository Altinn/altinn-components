var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-D0AVSsIM.js";import{B as a,u as d}from"./useBookmarks-D8EqYpTO.js";import{B as l}from"./BookmarkModal-JA6QJjpx.js";import{L as u}from"./Layout-Bhl1JQVX.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-B7wf7qUu.js";import"./BookmarkSettingsItem-g1vyEtfK.js";import"./QueryLabel-BmAfWQEO.js";import"./Plus-DhMS5JCw.js";import"./Heading-DzNY6hRR.js";import"./useHighlightedText-S41AchPC.js";import"./SettingsItemBase-Cn0K-quC.js";import"./ItemMedia-2Ju-ye6a.js";import"./Avatar-BrHKixfg.js";import"./AvatarGroup-DBXe_5a3.js";import"./ChevronUp-D7cQ_jlS.js";import"./ChevronDown-B4wtr0Bl.js";import"./ChevronRight-Bsq0_UBG.js";import"./ItemBase-DdQYQrcN.js";import"./ItemLink-BWBcY0QC.js";import"./ItemControls-Ce5s5cuG.js";import"./Badge-BfMQ_pNZ.js";import"./Tooltip-1CbRJbcx.js";import"./Typography-Bg4MfwXH.js";import"./MagnifyingGlass-CPc5kIN1.js";import"./ContextMenu-BPGD0HdM.js";import"./useDropdownMenuController-DdCk2Foo.js";import"./useIsDesktop-BgH5MKYX.js";import"./Dropdown-B5z3crhq.js";import"./SearchField-D3uBw2oe.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BtapDzdC.js";import"./MenuListDivider-CzJLhTWM.js";import"./MenuItem-COEIlTu4.js";import"./CheckboxUncheckedIcon-Cm90Hh4s.js";import"./RadioUncheckedIcon-BmOe51uF.js";import"./ItemLabel-DlyOcro8.js";import"./FieldBase-DYdly_pT.js";import"./Field-CDKd5Nzp.js";import"./Label-BBv5ubHY.js";import"./Input-CYXNDAge.js";import"./InformationSquare-6ro7vjFy.js";import"./Pencil-D4G9ciNU.js";import"./Trash-B_BgNJxp.js";import"./SettingsModal-BX4wUlgq.js";import"./ModalBody-BR5nPH8C.js";import"./Section-B_Hrbem9.js";import"./Flex-UNZ9vlnh.js";import"./ButtonGroup-CmuOQBqc.js";import"./ButtonLabel-C8A0haf0.js";import"./TextField-d0zszkAk.js";import"./SkipLink-D4AX_q2k.js";import"./CookieBanner-DHmwbsB8.js";import"./Link-B2vmwxD0.js";import"./Banner-CEWaHPhL.js";import"./GlobalHeader-DZlYEVmJ.js";import"./GlobalAccountButton-BHNfmgrM.js";import"./Enter-BMGMIOTK.js";import"./GlobalMenuButton-n1pUXdk8.js";import"./MenuHamburger-6iY_TySp.js";import"./AccountSelector-Dc2LdUMY.js";import"./Switch-BsREQKdF.js";import"./AccountMenu-C6hBUrhX.js";import"./GlobalMenu-BbeTMXwg.js";import"./Checkmark-D8PsyQlE.js";import"./ArrowUndo-DDYOT0Zw.js";import"./Globe-BORuI1QP.js";import"./BreadcrumbsLink-CrF354hp.js";import"./ArrowRight-DXei6--s.js";import"./Footer-DZ8WSNFq.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
