var B=Object.defineProperty;var t=(s,e)=>B(s,"name",{value:e,configurable:!0});import{a8 as o}from"./iframe-BxCoyIs_.js";import{u as S}from"./useProfileLayout-yx07YNQR.js";import{u as g,B as x}from"./useBookmarks-C-1mtyo9.js";import{L as k}from"./Layout-BuExO0OH.js";import{P as b}from"./PageBase-GYjvKAav.js";import{H as m}from"./Heading-DfmWh6wM.js";import{T as h}from"./Toolbar-DC0jnzZu.js";import{B as I}from"./BookmarkModal-BIoclt6h.js";import{u as C}from"./useInboxLayout-DdC1yMoC.js";import{u as j}from"./useAccountMenu-BTTfrQzo.js";import"./preload-helper-Cc2_yIPf.js";import"./Heart-DM_h43ac.js";import"./Bell-Zmq5I3M_.js";import"./Bookmark-CXw1G0Ry.js";import"./ClockDashed-rF2lrQBN.js";import"./localeSwitcher-BcckrO6W.js";import"./InboxFill-CRKSViMP.js";import"./PersonCircle-CkqS9zv1.js";import"./MenuGrid-DcFg-CP6.js";import"./MagnifyingGlass-2-Zrn1Q1.js";import"./Buildings2-DmoAmu3Z.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DH5dOZ4A.js";import"./Trash-DUyzJppA.js";import"./useLayout-h84q_Y3l.js";import"./useLocale-BLO0LNUJ.js";import"./header-CbQ0glNv.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-CLc_5E8k.js";import"./BookmarkSettingsItem-C7miNOQE.js";import"./QueryLabel-DUYf6gn-.js";import"./Plus-Cn2wM7b-.js";import"./SettingsItemBase-BH8iKKKx.js";import"./ItemMedia-CKSKVAgQ.js";import"./Avatar-B9LY_EYt.js";import"./AvatarGroup-DGXCFp-b.js";import"./ChevronUp-CZOlLW5l.js";import"./ChevronDown-DQl_8smq.js";import"./ChevronRight-wZzul9rX.js";import"./ItemBase-UcD-FqNh.js";import"./ItemLink-DfLhK99d.js";import"./ItemControls-CaDfuafy.js";import"./Badge-CO6Ai-nU.js";import"./Tooltip-CpzW5bfS.js";import"./Typography-Bj0Txfqu.js";import"./useHighlightedText-Qh0BUsG-.js";import"./ContextMenu-Cp9W1lxn.js";import"./useIsDesktop-BFkgQPbY.js";import"./useDropdownMenuController-CKoWE0OF.js";import"./SearchField-Ds2uNgy9.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-CC3SIzxm.js";import"./MenuListDivider-DtyMISI_.js";import"./MenuItem-BbWwZaBH.js";import"./CheckboxUncheckedIcon-CjuPy8PH.js";import"./RadioUncheckedIcon-BqtOxfQS.js";import"./ItemLabel-BitCzs0t.js";import"./FieldBase-C0bAuMr5.js";import"./Field-Cwjek9b9.js";import"./Label-BqAjkkMF.js";import"./Input-DA5jXNk5.js";import"./InformationSquare-C8OVTauH.js";import"./Dropdown-CryxYq4e.js";import"./Pencil-BvTYvpvX.js";import"./SkipLink-PCQdnC6g.js";import"./CookieBanner-Ibir6Cxa.js";import"./Link-ByEJxg2t.js";import"./Banner-BWxTuGDU.js";import"./GlobalHeader-D2Aav4uy.js";import"./GlobalAccountButton-FW4aZUi1.js";import"./Enter-CASVeBNk.js";import"./GlobalMenuButton-HXOjNvL0.js";import"./MenuHamburger-B4krsPFd.js";import"./AccountSelector-CsiAjCiv.js";import"./Switch-DQg2_oCy.js";import"./AccountMenu-1eQP7J-B.js";import"./GlobalMenu-CK36loR-.js";import"./Checkmark-DrP3FXiG.js";import"./ArrowUndo-DPyhDz3z.js";import"./Globe-uMvCflxN.js";import"./BreadcrumbsLink-BVLM7fqu.js";import"./ArrowRight-D1ZtNrLx.js";import"./Footer-BRBy-8tD.js";import"./Flex-B5PwQ_Hx.js";import"./ButtonGroup-CJoG3ITf.js";import"./ButtonGroupDivider-B8QMdP5o.js";import"./ChevronUpDown-Bs4OQRf7.js";import"./ToolbarMenu-CHSzZctR.js";import"./ToolbarSearch-CG1DtDLL.js";import"./SettingsModal-B7mqXkJF.js";import"./ModalBody-C06MeJQQ.js";import"./Section-DQdsCZWC.js";import"./ButtonLabel-BA7p91q-.js";import"./TextField-Dsijvu6k.js";import"./inboxMenu-BpjWS_4M.js";import"./HeartFill-B1YgOM0Y.js";const Ce={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=j({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),f=n&&p.find(y=>y.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...f,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),c=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),u=t(()=>{const s=S({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings");d.__docgenInfo={description:"",methods:[],displayName:"InboxSingleAccount"};c.__docgenInfo={description:"",methods:[],displayName:"InboxAllAccounts"};u.__docgenInfo={description:"",methods:[],displayName:"BookmarkSettings"};const Le=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
