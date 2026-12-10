var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-CkqiMQsv.js";import{B as a,u as d}from"./useBookmarks-D2p8fzbn.js";import{B as l}from"./BookmarkModal-Cao629jA.js";import{L as u}from"./Layout-DEjN0tsD.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-QWMPawDe.js";import"./BookmarkSettingsItem-DAo882j4.js";import"./QueryLabel-C9LTND8K.js";import"./Plus-D6nFeqgP.js";import"./Heading-DwvmWq88.js";import"./useHighlightedText-CF_je7cw.js";import"./SettingsItemBase-DgkyLGzr.js";import"./ItemMedia--1Jj_rai.js";import"./Avatar-DvNIU9bp.js";import"./AvatarGroup-Bhb4_dqz.js";import"./ChevronUp-DRst_cf3.js";import"./ChevronDown-do-xdBL7.js";import"./ChevronRight-Jp6UhnEM.js";import"./ItemBase-DOvT4Ny7.js";import"./ItemLink-vTMmuGYe.js";import"./ItemControls-CAAVfzkF.js";import"./Badge-Dbv9xWpo.js";import"./Tooltip-DsuQluvn.js";import"./Typography-7epzFWZS.js";import"./MagnifyingGlass-Bshvr8IZ.js";import"./ContextMenu-XUPKUaaO.js";import"./useDropdownMenuController-CaMtMQbm.js";import"./useIsDesktop-DVBb-A1H.js";import"./Dropdown-CsJi7u9B.js";import"./SearchField-DSYMQU3Q.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-pQV393xO.js";import"./MenuListDivider-BUodrDDz.js";import"./MenuItem-CXsZ53oR.js";import"./CheckboxUncheckedIcon-CtmeitPf.js";import"./RadioUncheckedIcon-BI-IHeMh.js";import"./ItemLabel-B4WFaZZx.js";import"./FieldBase-B7WAWfiy.js";import"./Field-jowCmO7C.js";import"./Label-CVdzzY85.js";import"./Input-DExISFx0.js";import"./InformationSquare-DQkLJ9QQ.js";import"./Pencil-CqA7NS-C.js";import"./Trash-IWdnEFiH.js";import"./SettingsModal-DYKX17f8.js";import"./ModalBody-wOoKBJui.js";import"./Section-D4ehU9d6.js";import"./Flex-BPUfJbvq.js";import"./ButtonGroup-D3Pa3EBd.js";import"./ButtonLabel-DqYShlCq.js";import"./TextField-Blrs3hHZ.js";import"./SkipLink-BnZO355t.js";import"./CookieBanner-DMghVJwZ.js";import"./Link-Co_4jYrf.js";import"./Banner-y2F4wG8n.js";import"./GlobalHeader-B0eEMjsv.js";import"./GlobalAccountButton-IenBl6sO.js";import"./Enter-B-GUgg-G.js";import"./GlobalMenuButton-BAcRlvEz.js";import"./MenuHamburger-BDxXyer8.js";import"./AccountSelector-CSFtD3oP.js";import"./Switch-gUVlQRk8.js";import"./AccountMenu-4VF0d2Hf.js";import"./GlobalMenu-CNFFEuyT.js";import"./Checkmark-DjmCXQij.js";import"./ArrowUndo-D4hEP4LQ.js";import"./Globe-CswUHMd6.js";import"./BreadcrumbsLink-CfS0prpz.js";import"./ArrowRight-BGRxLMYg.js";import"./Footer-DVojsCro.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
