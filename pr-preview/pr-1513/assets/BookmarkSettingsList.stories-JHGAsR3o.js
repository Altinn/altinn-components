var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-DIxE6sJN.js";import{B as a,u as d}from"./useBookmarks-gQq6KAqu.js";import{B as l}from"./BookmarkModal-CbnOmygb.js";import{L as u}from"./Layout-DHoznlcS.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-C2hva4q5.js";import"./BookmarkSettingsItem-C6GO7cCb.js";import"./QueryLabel-r0d2I3FA.js";import"./Plus-DMXURPUI.js";import"./Heading-JPO-6hug.js";import"./useHighlightedText-CHerhJRE.js";import"./SettingsItemBase-xqBkHHDb.js";import"./ItemMedia-PeuHYno7.js";import"./Avatar-C4R2Z1OO.js";import"./AvatarGroup-BZNX09N3.js";import"./ChevronUp-4A_vqTBa.js";import"./ChevronDown-B0FZ88-g.js";import"./ChevronRight-qfI7vi8E.js";import"./ItemBase-CjzNkKSg.js";import"./ItemLink-V7wUQzfa.js";import"./ItemControls-D0tQSuZO.js";import"./Badge-ZlMn5j51.js";import"./Tooltip-B3sX1IdE.js";import"./Typography-noJrwSoq.js";import"./MagnifyingGlass-B6lLl18c.js";import"./ContextMenu-CY1XZTTl.js";import"./useDropdownMenuController-D7Up5K9_.js";import"./useIsDesktop-CdH-T5yx.js";import"./Dropdown-CsdWNmun.js";import"./SearchField-CxfZ9jBc.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-KtEBAQWS.js";import"./MenuListDivider-D4X4aEwM.js";import"./MenuItem-XDy4eHAx.js";import"./CheckboxUncheckedIcon-CjIw9U-3.js";import"./RadioUncheckedIcon-DQrXauJv.js";import"./ItemLabel-Nes8ktrT.js";import"./FieldBase-CiIjOp4M.js";import"./Field-DniVPZ1n.js";import"./Label-CbZA5dIm.js";import"./Input-G8XgHgRJ.js";import"./InformationSquare-hgd4KLcH.js";import"./Pencil-CJtLnA-S.js";import"./Trash-50ADY9LI.js";import"./SettingsModal-DjM8iRID.js";import"./ModalBody-DaxS-pl-.js";import"./Section-CgF5zl0I.js";import"./Flex-B6lWoUZd.js";import"./ButtonGroup-We6ZulBQ.js";import"./ButtonLabel-V22ciRfd.js";import"./TextField-C4lLT7Fk.js";import"./SkipLink-BdzOiqKe.js";import"./CookieBanner-C9W3g5Ip.js";import"./Link-Dxo2XmWe.js";import"./Banner-Cz0l0Js8.js";import"./GlobalHeader-Dwu9y8rF.js";import"./GlobalAccountButton-DRVmPclO.js";import"./Enter-mWK2DrqP.js";import"./GlobalMenuButton-Bvw0H3Ps.js";import"./MenuHamburger-CQJdYaSF.js";import"./AccountSelector-BMod_trz.js";import"./Switch-6JegDBfI.js";import"./AccountMenu-CyUSGtIo.js";import"./GlobalMenu-CKEj37ED.js";import"./Checkmark-CWn922Yx.js";import"./ArrowUndo-B3LJqClj.js";import"./Globe-D0ROy911.js";import"./BreadcrumbsLink-B1NKlh9l.js";import"./ArrowRight-BhHizxF4.js";import"./Footer-B9cFO1HB.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
