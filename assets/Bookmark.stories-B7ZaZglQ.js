var B=Object.defineProperty;var t=(s,e)=>B(s,"name",{value:e,configurable:!0});import{a8 as o}from"./iframe-k5EFpjK1.js";import{u as S}from"./useProfileLayout-9CPS8y0u.js";import{u as g,B as x}from"./useBookmarks-BdrS7HGR.js";import{L as k}from"./Layout-ByacNGrG.js";import{P as b}from"./PageBase-gXffCpJd.js";import{H as m}from"./Heading-jZpdfNY8.js";import{T as h}from"./Toolbar-B9nJ_Zax.js";import{B as I}from"./BookmarkModal-Bfthc70K.js";import{u as C}from"./useInboxLayout-D7ZYu5R7.js";import{u as j}from"./useAccountMenu-B0ApxJV2.js";import"./preload-helper-Cc2_yIPf.js";import"./Heart-DtKuCbq1.js";import"./Bell-CcZlMEEw.js";import"./Bookmark-C73hGvce.js";import"./ClockDashed-wkjmgHop.js";import"./localeSwitcher-BAJH5Qlj.js";import"./InboxFill-CAUO9YST.js";import"./PersonCircle-KOioSFjI.js";import"./MenuGrid-D9YkpP-6.js";import"./MagnifyingGlass-0aqtlrvP.js";import"./Buildings2-CmW7B6rx.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CVVP8urp.js";import"./Trash-BelMXk3u.js";import"./useLayout-Bq7Ln-SJ.js";import"./useLocale-DmezaXyx.js";import"./header-Ba7G3VBF.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-vNw-nrFK.js";import"./BookmarkSettingsItem-0Z_0Qa9J.js";import"./QueryLabel-v3pFVEQi.js";import"./Plus-ATCYMnCm.js";import"./SettingsItemBase-8OvMs1zT.js";import"./ItemMedia-Cwj4zDK5.js";import"./Avatar-DKaGLKir.js";import"./AvatarGroup-C1Fyem9_.js";import"./ChevronUp-LGrxZgFV.js";import"./ChevronDown-DsXWHUeF.js";import"./ChevronRight-BfESjAU-.js";import"./ItemBase-D6a6uW6H.js";import"./ItemLink-CMnGpVco.js";import"./ItemControls-BJ0dn1B5.js";import"./Badge-DilXyUO9.js";import"./Tooltip-hAUsN-Z5.js";import"./Typography-BaJrv4Pd.js";import"./useHighlightedText-BFCAckf1.js";import"./ContextMenu-BF6-amb6.js";import"./useIsDesktop-CWGo5r5H.js";import"./useDropdownMenuController-Bn5MR7oH.js";import"./SearchField-8REXsHxa.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BJlQ8eDm.js";import"./MenuListDivider-Di250V8h.js";import"./MenuItem-CuzxwhsI.js";import"./CheckboxUncheckedIcon-HRIgWtsd.js";import"./RadioUncheckedIcon-CATV5ZnJ.js";import"./ItemLabel-Bm1mqieS.js";import"./FieldBase-CE36pDHc.js";import"./Field-DeC8Naf-.js";import"./Label-CmmrZ1z_.js";import"./Input-Vc4fSVYy.js";import"./InformationSquare-4KOtyGJv.js";import"./Dropdown-J0FGP4XU.js";import"./Pencil-C9lMxDOk.js";import"./SkipLink-BOEQsfZx.js";import"./CookieBanner-DPHLPEa3.js";import"./Link-CHHPw_cs.js";import"./Banner-9GOCoee_.js";import"./GlobalHeader-DH939C0b.js";import"./GlobalAccountButton-D156KhwW.js";import"./Enter-By5l5mWX.js";import"./GlobalMenuButton-Bi_OCvmi.js";import"./MenuHamburger-C4rcicuH.js";import"./AccountSelector-B6-ESARw.js";import"./Switch-L2yhxao-.js";import"./AccountMenu-64LmvIIW.js";import"./GlobalMenu-BzYj5Y9G.js";import"./Checkmark-R5ILSOzo.js";import"./ArrowUndo-BTRfyz-p.js";import"./Globe-B9_KZf2r.js";import"./BreadcrumbsLink-OsLqGnZG.js";import"./ArrowRight-CCq5JtW2.js";import"./Footer-DQPteu4N.js";import"./Flex-B27rCANn.js";import"./ButtonGroup-AE_2UI7_.js";import"./ButtonGroupDivider-DTxUjFxm.js";import"./ChevronUpDown-idG6d0vb.js";import"./ToolbarMenu-CWX41zX8.js";import"./ToolbarSearch-CA9qxcVZ.js";import"./SettingsModal-BOuIc-RF.js";import"./ModalBody-Co9YMSte.js";import"./Section-DuHFHZ3h.js";import"./ButtonLabel-zyX3JCJD.js";import"./TextField-BlDxF0Vx.js";import"./inboxMenu-Bpx_yvsU.js";import"./HeartFill-CDjAQTqs.js";const Ce={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=j({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),f=n&&p.find(y=>y.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...f,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),c=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),u=t(()=>{const s=S({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings");d.__docgenInfo={description:"",methods:[],displayName:"InboxSingleAccount"};c.__docgenInfo={description:"",methods:[],displayName:"InboxAllAccounts"};u.__docgenInfo={description:"",methods:[],displayName:"BookmarkSettings"};const Le=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
