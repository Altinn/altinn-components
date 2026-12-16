var B=Object.defineProperty;var t=(s,e)=>B(s,"name",{value:e,configurable:!0});import{a8 as o}from"./iframe-BTWir5IU.js";import{u as S}from"./useProfileLayout-Tb5gkWyG.js";import{u as g,B as x}from"./useBookmarks-nW3zF2Yc.js";import{L as k}from"./Layout-BOUA2QbT.js";import{P as b}from"./PageBase-3DdxAMAV.js";import{H as m}from"./Heading-BYAitL4A.js";import{T as h}from"./Toolbar-CmP3AM-F.js";import{B as I}from"./BookmarkModal-LEVCglnV.js";import{u as C}from"./useInboxLayout-BVJa_5Ba.js";import{u as j}from"./useAccountMenu-Dy4qZsap.js";import"./preload-helper-Cc2_yIPf.js";import"./Heart-AXvBFDAN.js";import"./Bell-DCU8vCTk.js";import"./Bookmark-B3PXIp0Q.js";import"./ClockDashed-BDeOGgRZ.js";import"./localeSwitcher-gMWgNTMW.js";import"./InboxFill-Bo_X_JHg.js";import"./PersonCircle-Dnkzs0yo.js";import"./MenuGrid-Ces2mNTA.js";import"./MagnifyingGlass-CQYHff5R.js";import"./Buildings2-B76HL8z7.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DCyUcnBO.js";import"./Trash-BGCgGCNc.js";import"./useLayout-1amIf46t.js";import"./useLocale-C9Fj_TjC.js";import"./header-B0tb1ZEq.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-bhKsPFib.js";import"./BookmarkSettingsItem-DFJuX2Oz.js";import"./QueryLabel-DQo9vWFP.js";import"./Plus-CTQl04OC.js";import"./SettingsItemBase-D6bVzbTo.js";import"./ItemMedia-tzO42QIl.js";import"./Avatar-DPg1SabW.js";import"./AvatarGroup-DwNjxdz3.js";import"./ChevronUp-DHcNaLQA.js";import"./ChevronDown-DnhCE_5V.js";import"./ChevronRight-BTJafNW-.js";import"./ItemBase-C3JLc271.js";import"./ItemLink-C4ibmq7E.js";import"./ItemControls-3BsU5SL9.js";import"./Badge-z0xijDXB.js";import"./Tooltip-iMNIGniE.js";import"./Typography-D5YFZi7K.js";import"./useHighlightedText-Di8H32Nj.js";import"./ContextMenu-Cnq2-tjM.js";import"./useDropdownMenuController-bxLcQX5h.js";import"./useIsDesktop-BZbe81hB.js";import"./Dropdown-C51b3wBN.js";import"./SearchField-C11ztSZT.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-05w-OoJX.js";import"./MenuListDivider-DCf5Fx7c.js";import"./MenuItem-BDG3wSDi.js";import"./CheckboxUncheckedIcon-B52L1R46.js";import"./RadioUncheckedIcon-BtuCqLJr.js";import"./ItemLabel-CVFqvSsq.js";import"./FieldBase-tYeUXriI.js";import"./Field-BMnR9MT2.js";import"./Label-D_unGAQg.js";import"./Input-BrzBtY8k.js";import"./InformationSquare-D48Mi6zu.js";import"./Pencil-Yhe4hoEZ.js";import"./SkipLink-CQgypkjl.js";import"./CookieBanner-FNmgn8Ob.js";import"./Link-CJawrxqk.js";import"./Banner-DkmC0vno.js";import"./GlobalHeader-BroizwB5.js";import"./GlobalAccountButton-DqyeV0Qc.js";import"./Enter-DRkDv4rG.js";import"./GlobalMenuButton-Cr6-wn4v.js";import"./MenuHamburger-DWICWmJH.js";import"./AccountSelector-CoLhhAOq.js";import"./Switch-Cd_pYlOO.js";import"./AccountMenu-BD-ifgF_.js";import"./GlobalMenu-C9td7Gd7.js";import"./Checkmark-D4eVuuxE.js";import"./ArrowUndo-DVhlwO9l.js";import"./Globe-Dd61XiML.js";import"./BreadcrumbsLink-BIAkziKj.js";import"./ArrowRight-DTAjPZo7.js";import"./Footer-DJPCONYE.js";import"./Flex-BGE8J0yZ.js";import"./ButtonGroup-BL1QDkQZ.js";import"./ButtonGroupDivider-BzcRSCs6.js";import"./ChevronUpDown-BnLGel-K.js";import"./ToolbarMenu-Dz1r0P1W.js";import"./ToolbarSearch-BlohF_sW.js";import"./SettingsModal-DFcP1_P5.js";import"./ModalBody-D8bV1IlC.js";import"./Section-JigtI2pL.js";import"./ButtonLabel-IiCsrmmN.js";import"./TextField-C0dVxzvg.js";import"./inboxMenu-B5GA116W.js";import"./HeartFill-BXHoBiBz.js";const Ce={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=j({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),f=n&&p.find(y=>y.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...f,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),c=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),u=t(()=>{const s=S({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings");d.__docgenInfo={description:"",methods:[],displayName:"InboxSingleAccount"};c.__docgenInfo={description:"",methods:[],displayName:"InboxAllAccounts"};u.__docgenInfo={description:"",methods:[],displayName:"BookmarkSettings"};const Le=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
  const layout = useInboxLayout({
    pageId: 'bookmarks'
  });
  const {
    items: accountItems,
    groups: accountGroups,
    currentAccount
  } = useAccountMenu({
    includeGroups: true
  });
  const {
    expandedId,
    onClose,
    groups,
    items,
    search
  } = useBookmarks({
    grouped: false
  });
  const modalProps = expandedId && items.find(item => item.id === expandedId);
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          Lagrede søk
        </Heading>
        <Toolbar accountMenu={{
        label: currentAccount?.title,
        items: accountItems,
        groups: accountGroups,
        searchable: true
      }} search={search} />
        <BookmarkSettingsList items={items} groups={groups} />
        <Heading size="xs" weight="normal">
          Sist oppdatert 14. april 2025
        </Heading>
        {expandedId && <BookmarkModal {...modalProps} title="Rediger lagret søk" open={expandedId !== ''} onClose={onClose} buttons={[{
        label: 'Lagre',
        onClick: () => onClose()
      }, {
        label: 'Slett',
        variant: 'outline',
        onClick: () => onClose()
      }]} />}
      </PageBase>
    </Layout>;
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
  const layout = useInboxLayout({
    pageId: 'bookmarks'
  });
  const {
    expandedId,
    onClose,
    items,
    search,
    groups
  } = useBookmarks({
    grouped: true
  });
  const modalProps = expandedId && items.find(item => item.id === expandedId);
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          Lagrede søk
        </Heading>
        <Toolbar search={search} />
        <BookmarkSettingsList items={items} groups={groups} />
        <Heading size="xs" weight="normal">
          Sist oppdatert 14. april 2025
        </Heading>
        {expandedId && <BookmarkModal {...modalProps} title="Rediger lagret søk" open={expandedId !== ''} onClose={onClose} buttons={[{
        label: 'Lagre',
        onClick: () => onClose()
      }, {
        label: 'Slett',
        variant: 'outline',
        onClick: () => onClose()
      }]} />}
      </PageBase>
    </Layout>;
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => {
  const layout = useProfileLayout({
    pageId: 'bookmarks'
  });
  const {
    expandedId,
    onClose,
    items,
    search,
    groups
  } = useBookmarks({
    grouped: true
  });
  const modalProps = expandedId && items.find(item => item.id === expandedId);
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          Lagrede søk
        </Heading>
        <Toolbar search={search} />
        <BookmarkSettingsList items={items} groups={groups} />
        <Heading size="xs" weight="normal">
          Sist oppdatert 14. april 2025
        </Heading>
        {expandedId && <BookmarkModal {...modalProps} title="Rediger lagret søk" open={expandedId !== ''} onClose={onClose} buttons={[{
        label: 'Lagre',
        onClick: () => onClose()
      }, {
        label: 'Slett',
        variant: 'outline',
        onClick: () => onClose()
      }]} />}
      </PageBase>
    </Layout>;
}`,...u.parameters?.docs?.source}}};export{u as BookmarkSettings,c as InboxAllAccounts,d as InboxSingleAccount,Le as __namedExportsOrder,Ce as default};
