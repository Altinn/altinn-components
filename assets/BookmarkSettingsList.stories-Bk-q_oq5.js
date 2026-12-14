var k=Object.defineProperty;var i=(o,t)=>k(o,"name",{value:t,configurable:!0});import{a8 as r}from"./iframe-BzTadBdq.js";import{B as a,u as d}from"./useBookmarks-Cew2FyAH.js";import{B as l}from"./BookmarkModal-CjJ2Wfv6.js";import{L as u}from"./Layout-D9SI13wA.js";import"./preload-helper-Cc2_yIPf.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-BEgBWHZn.js";import"./BookmarkSettingsItem-BrXN3QWr.js";import"./QueryLabel-CExB0_j4.js";import"./Plus-CeEIA42K.js";import"./Heading-BITdvUGz.js";import"./useHighlightedText-BLLPlp4i.js";import"./SettingsItemBase-C6rEBX-w.js";import"./ItemMedia-KpN8XAMp.js";import"./Avatar-B1bjREnU.js";import"./AvatarGroup-Cvx3p0Il.js";import"./ChevronUp--cSDqQKb.js";import"./ChevronDown-CQTTc4jo.js";import"./ChevronRight-CX1ZbGgp.js";import"./ItemBase-79oCCgQQ.js";import"./ItemLink-CD4HYHGc.js";import"./ItemControls-DBUVt_su.js";import"./Badge-CcmRIB2k.js";import"./Tooltip-BZdShAYi.js";import"./Typography-BuGsEQwU.js";import"./MagnifyingGlass-C0b0fYnc.js";import"./ContextMenu-0sz373MH.js";import"./useDropdownMenuController-D3OpFsVF.js";import"./useIsDesktop-Deb3ax5o.js";import"./Dropdown-DHRmFiqW.js";import"./SearchField-nWw5PXzq.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-S9Ob5Z_V.js";import"./MenuListDivider-Ctffnw_r.js";import"./MenuItem-Dok3SMMS.js";import"./CheckboxUncheckedIcon-CaZ75IHu.js";import"./RadioUncheckedIcon-D2az9edA.js";import"./ItemLabel-BUzchRbU.js";import"./FieldBase-BESwz8DA.js";import"./Field-BdhKfOzO.js";import"./Label-JBktm_6N.js";import"./Input-BEaeByHB.js";import"./InformationSquare-BkO1UQvQ.js";import"./Pencil-Bjknpf1x.js";import"./Trash-BLOrMhGD.js";import"./SettingsModal-CFQQPe0J.js";import"./ModalBody-CkNsrklp.js";import"./Section-DakZot5m.js";import"./Flex-B7J249iH.js";import"./ButtonGroup-FoJ9ZU9J.js";import"./ButtonLabel-7vmG44jB.js";import"./TextField-BtkYztTy.js";import"./SkipLink-C2CsQ6tS.js";import"./CookieBanner-CEl3UjYQ.js";import"./Link-C8clj52M.js";import"./Banner-DE9_q0G2.js";import"./GlobalHeader-B7rvIb94.js";import"./GlobalAccountButton-BQ3gFY0c.js";import"./Enter-Df_H0HF6.js";import"./GlobalMenuButton-BEmfUxo2.js";import"./MenuHamburger-BV_fX_de.js";import"./AccountSelector-CuYFG4UD.js";import"./Switch-Ce1CAQ3n.js";import"./AccountMenu-DEURSQ1V.js";import"./GlobalMenu-C81RBog4.js";import"./Checkmark-BWELYfU0.js";import"./ArrowUndo-bmpp6L-2.js";import"./Globe-BrW_Xr8C.js";import"./BreadcrumbsLink-C_Uj9OXr.js";import"./ArrowRight-DMS12S8a.js";import"./Footer-BmmkeVO9.js";const Eo={component:a,title:"Bookmarks/BookmarkSettingsList",parameters:{layout:"fullscreen"},decorators:[(o,{args:t})=>{const e={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return r.jsx("div",{style:e,children:r.jsx(u,{children:r.jsx(o,{...t})})})}],args:{}},n=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!1}),m=o&&e.find(p=>p.id===o);return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"BookmarksList"),s=i(()=>{const{expandedId:o,onClose:t,items:e}=d({grouped:!0}),m=o&&e.find(c=>c.id===o),p={1:{title:"Med tittel"},2:{title:"Uten tittel"}};return r.jsxs(r.Fragment,{children:[r.jsx(a,{items:e,groups:p}),o&&r.jsx(l,{...m,title:"Rediger søk",open:o!=="",onClose:t,buttons:[{label:"Lagre",onClick:i(()=>t(),"onClick")},{label:"Slett",variant:"outline",onClick:i(()=>t(),"onClick")}]})]})},"GroupedBookmarksList");n.__docgenInfo={description:"",methods:[],displayName:"BookmarksList"};s.__docgenInfo={description:"",methods:[],displayName:"GroupedBookmarksList"};const No=["BookmarksList","GroupedBookmarksList"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
