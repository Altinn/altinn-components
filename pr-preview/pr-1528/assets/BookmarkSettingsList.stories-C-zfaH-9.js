var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-DqSyBMGT.js";import{B as a,u as d}from"./useBookmarks-TgI0M9sy.js";import{B as l}from"./BookmarkModal-HObXX5fS.js";import{L as u}from"./Layout-BHnz5V94.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-CjqaLzf9.js";import"./BookmarkSettingsItem-P8PMZur8.js";import"./QueryLabel-Bn_9K4xS.js";import"./Plus-BQWcMV7y.js";import"./Heading-HnyCx9kz.js";import"./useHighlightedText-qSgGyv2z.js";import"./SettingsItemBase-D1vuma_Q.js";import"./ItemMedia-BQvcgHPt.js";import"./Avatar-DTTJ-Bd5.js";import"./AvatarGroup-DhAAxXsb.js";import"./ChevronUp-BtJ2hLSr.js";import"./ChevronDown-D1-xfY59.js";import"./ChevronRight-Duyu8k4p.js";import"./ItemBase-C5Wpa5QP.js";import"./ItemLink-CKwCcyLM.js";import"./ItemControls-Eg0OR_Sx.js";import"./Badge-CIqwrVG2.js";import"./Tooltip-ClIXcbad.js";import"./Typography-DaLgICdB.js";import"./MagnifyingGlass-zOiRREI0.js";import"./ContextMenu-DS1PP0aQ.js";import"./useDropdownMenuController-B4F_QzsP.js";import"./useIsDesktop-BMxyWxNI.js";import"./Dropdown-CPhiQGv5.js";import"./SearchField-8f1qdIm9.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-C6vACQvb.js";import"./MenuListDivider-D2yAu7uk.js";import"./MenuItem-XHu9ctfe.js";import"./CheckboxUncheckedIcon-AiB3BezT.js";import"./RadioUncheckedIcon-CeWM9V9x.js";import"./ItemLabel-DoXNKUEy.js";import"./FieldBase-BtxgQ9_6.js";import"./Field-NEObCIEj.js";import"./Label-CVI4aP1N.js";import"./Input-BFZm6KaQ.js";import"./InformationSquare-5YUyjLX7.js";import"./Pencil-ChK4InA4.js";import"./Trash-DfUGjGp-.js";import"./SettingsModal-NLezgleI.js";import"./ModalBody-A6qlA8Au.js";import"./Section-D6H9ew_u.js";import"./Flex-CwAM5gie.js";import"./ButtonGroup-BndZKnha.js";import"./ButtonLabel-utMQcgKE.js";import"./TextField-CHQvCNmN.js";import"./SkipLink-C3fcczia.js";import"./CookieBanner-DSQJ6lyf.js";import"./Link-BLOFE-xc.js";import"./Banner-CpmDzd58.js";import"./GlobalHeader-Df9VeAgG.js";import"./GlobalAccountButton-DKEnyFyS.js";import"./Enter-anYTlkkC.js";import"./GlobalMenuButton-CsCjWwUK.js";import"./MenuHamburger-UNCke96s.js";import"./AccountSelector-DdFWh_Hx.js";import"./Switch-BYlHTs9B.js";import"./AccountMenu-CSqaDBlb.js";import"./GlobalMenu-CSkp7Tyi.js";import"./Checkmark-CGMVfdrZ.js";import"./ArrowUndo-Aw8z-0pQ.js";import"./Globe-C7spGRQP.js";import"./BreadcrumbsLink-cY2brEbv.js";import"./ArrowRight-CI2nehi-.js";import"./Footer-CdVE7W2l.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
