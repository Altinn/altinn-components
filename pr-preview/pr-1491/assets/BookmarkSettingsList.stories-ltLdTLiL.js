var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a7 as r}from"./iframe-Djj7nMx7.js";import{B as a,u as d}from"./useBookmarks-NEPL1Fq4.js";import{B as l}from"./BookmarkModal-Ca8gWn23.js";import{L as u}from"./Layout-3tBHZbk8.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-NpRCfHXE.js";import"./BookmarkSettingsItem--PfI7fyR.js";import"./QueryLabel-Fab3wk_G.js";import"./Plus-q8BAm1Kd.js";import"./Heading-BqR6wBtk.js";import"./useHighlightedText-C5bx2wc4.js";import"./SettingsItemBase-Bo5JUgjk.js";import"./ItemMedia-CjlqZw8f.js";import"./Avatar-CHE3z6tU.js";import"./AvatarGroup-Kr_9EF3d.js";import"./ChevronUp-tStyo-Bw.js";import"./ChevronDown-NFD35AUZ.js";import"./ChevronRight-cpcT8Hoz.js";import"./ItemBase-CydDVCgD.js";import"./ItemLink-CLOaZrAL.js";import"./ItemControls-BBwmii7W.js";import"./Badge-F8vg1oHu.js";import"./Tooltip-BrOTrN7O.js";import"./Typography-bbezlo5e.js";import"./MagnifyingGlass-bpT7swm4.js";import"./ContextMenu-CQzVrBsz.js";import"./useDropdownMenuController-Dzd-QCvW.js";import"./useIsDesktop-CkOHN_Or.js";import"./Dropdown-UMHy3Yb4.js";import"./SearchField-y34helrw.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-C3NjqRYA.js";import"./MenuListDivider-ByMudUDz.js";import"./MenuItem-D0NJuERd.js";import"./CheckboxUncheckedIcon-QU-pW8bZ.js";import"./RadioUncheckedIcon-B-jBTO-Q.js";import"./ItemLabel-BQ5U9KFr.js";import"./FieldBase-uHUJds5A.js";import"./Field-CP0FcgzQ.js";import"./Label-C5BDyr1L.js";import"./Input-C_cWayf2.js";import"./InformationSquare-Cp7IwSG-.js";import"./Pencil-yxKL0sGh.js";import"./Trash-Cktme3E3.js";import"./SettingsModal-C3OVD6n1.js";import"./ModalBody-CXSdSM6I.js";import"./Section-BaowqQPy.js";import"./Flex-DiQzZ4Y_.js";import"./ButtonGroup-CXWjcima.js";import"./ButtonLabel-BkV40JTg.js";import"./TextField-UfKDxjcp.js";import"./SkipLink-Q7dU03h4.js";import"./CookieBanner-Dt70ZQ3x.js";import"./Link-BkClupVK.js";import"./Banner-Czw7cbmA.js";import"./GlobalHeader-BWwgiY_1.js";import"./GlobalAccountButton-vixjyMXW.js";import"./Enter-CMmHQpsb.js";import"./GlobalMenuButton-BZcvXQRt.js";import"./MenuHamburger-CFeauwWw.js";import"./AccountSelector-C2cuQNNO.js";import"./Switch-PlpCJdrV.js";import"./AccountMenu-U72NZuD4.js";import"./GlobalMenu-DqgcdvIy.js";import"./Checkmark-XhjCJJZT.js";import"./ArrowUndo-CEhMigQe.js";import"./Globe-DrlTzLfy.js";import"./BreadcrumbsLink-CqKXNNr-.js";import"./ArrowRight-Du6LQQqF.js";import"./Footer-DZ5wSGb3.js";const Uo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),s=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),m=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),s=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...s,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList"),_o=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
