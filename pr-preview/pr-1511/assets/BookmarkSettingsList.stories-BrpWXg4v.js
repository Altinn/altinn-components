var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-DzRRTq0i.js";import{B as a,u as d}from"./useBookmarks-CgiecCWM.js";import{B as l}from"./BookmarkModal-CqcATGmA.js";import{L as u}from"./Layout-BFylPxyK.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-IUSfmWsi.js";import"./BookmarkSettingsItem-BlXRiXW1.js";import"./QueryLabel-DOMUqrh2.js";import"./Plus-QQfzyRt3.js";import"./Heading-CnKTsUG7.js";import"./useHighlightedText-DWXfA_ot.js";import"./SettingsItemBase-B8yQYgk9.js";import"./ItemMedia-D-Ez0dkl.js";import"./Avatar-DvrbrSX0.js";import"./AvatarGroup-Da3UbA-i.js";import"./ChevronUp-DT2Nktyt.js";import"./ChevronDown-DowTcaXd.js";import"./ChevronRight-CzGiPgEL.js";import"./ItemBase-DJxSzelA.js";import"./ItemLink-Czthx_Ia.js";import"./ItemControls-L3k0D3do.js";import"./Badge-ByPdKZ3x.js";import"./Tooltip-BJhisGML.js";import"./Typography-CDdn8VOR.js";import"./MagnifyingGlass-DzfWzwD_.js";import"./ContextMenu-DVGqKIs1.js";import"./useDropdownMenuController-DAWHirXj.js";import"./useIsDesktop-D0yjZsp-.js";import"./Dropdown-D968cQK6.js";import"./SearchField-BFUTDN7C.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DCS17uRl.js";import"./MenuListDivider-C03NurjE.js";import"./MenuItem-C0ZXE34J.js";import"./CheckboxUncheckedIcon-CvGajXRg.js";import"./RadioUncheckedIcon-pHve9LQE.js";import"./ItemLabel-B2DrF1f7.js";import"./FieldBase-CYkUBVNX.js";import"./Field-ZxVr-1uU.js";import"./Label-BNSJaNna.js";import"./Input-BfReZFE_.js";import"./InformationSquare-5cBnm05k.js";import"./Pencil-CmnFr_ZK.js";import"./Trash-fDxeuac3.js";import"./SettingsModal-DTZRomgV.js";import"./ModalBody-CmfzEaCb.js";import"./Section-Qh6yW97k.js";import"./Flex-0KEHBv7Z.js";import"./ButtonGroup-B2tGH8wK.js";import"./ButtonLabel-MANDZvW2.js";import"./TextField-yx7yHQOh.js";import"./SkipLink-B4KJagAg.js";import"./CookieBanner-dVhiy5te.js";import"./Link-dBSHG3Ql.js";import"./Banner-BjIQ4_oQ.js";import"./GlobalHeader-G31oDtc5.js";import"./GlobalAccountButton-CzNiTlgv.js";import"./Enter-CcbMkxtW.js";import"./GlobalMenuButton-B_ze8i7p.js";import"./MenuHamburger-q12GAtxq.js";import"./AccountSelector-BH23HDu3.js";import"./Switch-BnSf0hYo.js";import"./AccountMenu-v-_oz47z.js";import"./GlobalMenu-DCHT0DNE.js";import"./Checkmark-Dx6J8VQz.js";import"./ArrowUndo-B8eQSrcE.js";import"./Globe-1vRcjLUn.js";import"./BreadcrumbsLink-BACj8F__.js";import"./ArrowRight-CDBfilDm.js";import"./Footer-_fryrni7.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
