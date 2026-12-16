var B=Object.defineProperty;var t=(s,e)=>B(s,"name",{value:e,configurable:!0});import{a8 as o}from"./iframe-CcLz7zh4.js";import{u as S}from"./useProfileLayout-Bk42-K_E.js";import{u as g,B as x}from"./useBookmarks-HFdvI_0c.js";import{L as k}from"./Layout-CHqz9Hzr.js";import{P as b}from"./PageBase-CWRegqgi.js";import{H as m}from"./Heading-W20scA0X.js";import{T as h}from"./Toolbar-D0Rdh6ej.js";import{B as I}from"./BookmarkModal-CHzZKaxm.js";import{u as C}from"./useInboxLayout--BQ0nm9K.js";import{u as j}from"./useAccountMenu-hQvYp_2N.js";import"./preload-helper-Cc2_yIPf.js";import"./Heart-ChIoYvab.js";import"./Bell-CepmnPNJ.js";import"./Bookmark-BDPWaECS.js";import"./ClockDashed-B4Y5VwZo.js";import"./localeSwitcher-BClqpPa7.js";import"./InboxFill-BxR9Ta_9.js";import"./PersonCircle-d9EWeaE5.js";import"./MenuGrid-BXurrtYY.js";import"./MagnifyingGlass-AN-l9U7P.js";import"./Buildings2-DmE7-vx-.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-pmCba61_.js";import"./Trash-C90xfYAi.js";import"./useLayout-CuSt2rka.js";import"./useLocale-Davyw_06.js";import"./header-CCYxrt41.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-DothR7_q.js";import"./BookmarkSettingsItem-DzqMAkY1.js";import"./QueryLabel-BvuMNZBh.js";import"./Plus--NHeYPAE.js";import"./SettingsItemBase-gZbl42gz.js";import"./ItemMedia-DugVfzmk.js";import"./Avatar-B9Q_6m0D.js";import"./AvatarGroup-BervR7MR.js";import"./ChevronUp-BEMfF444.js";import"./ChevronDown-DZBxhdh_.js";import"./ChevronRight-DpwNIDq0.js";import"./ItemBase-CChTvHKI.js";import"./ItemLink-JeLOH2gh.js";import"./ItemControls-CHXKCUxj.js";import"./Badge-GoIxUXVX.js";import"./Tooltip-DoemaGlC.js";import"./Typography-Bt_mcOPF.js";import"./useHighlightedText-BkpfoeSv.js";import"./ContextMenu-Ca8ZKEkx.js";import"./useDropdownMenuController-Ct9H3C70.js";import"./useIsDesktop-BB1HbD6K.js";import"./Dropdown-CP7Z2Akm.js";import"./SearchField-Rhah3bzo.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-D_REpQ5I.js";import"./MenuListDivider-DrZxnaQE.js";import"./MenuItem-B1imJQvG.js";import"./CheckboxUncheckedIcon-C-9o5Dd6.js";import"./RadioUncheckedIcon-CDmFUQLD.js";import"./ItemLabel-BfoOP4Wy.js";import"./FieldBase-CogQoM8T.js";import"./Field-BRR7HN6p.js";import"./Label-934WXx_U.js";import"./Input-Bwdn0dDJ.js";import"./InformationSquare-iA2jjxTV.js";import"./Pencil-CLJ7NsHW.js";import"./SkipLink-kIxWskKC.js";import"./CookieBanner-DtjTsLRB.js";import"./Link-CdKhc0QR.js";import"./Banner-Cslw5ZgE.js";import"./GlobalHeader-jexk61F9.js";import"./GlobalAccountButton-Sh2BYyI5.js";import"./Enter-DqI01K-O.js";import"./GlobalMenuButton-Brgza-ZK.js";import"./MenuHamburger-hwGsHZdl.js";import"./AccountSelector-D3jK4oZ8.js";import"./Switch-BsgTWQDo.js";import"./AccountMenu-B-MO6dNP.js";import"./GlobalMenu-CfGFcnaP.js";import"./Checkmark-BkUDC7gA.js";import"./ArrowUndo-iMXLf2NH.js";import"./Globe-BvjebhSf.js";import"./BreadcrumbsLink-BtnqlRUg.js";import"./ArrowRight-hcKWtfZA.js";import"./Footer-B_WKB2lT.js";import"./Flex-BuxRmiXb.js";import"./ButtonGroup-DdVyUcjf.js";import"./ButtonGroupDivider-CztJ2oiD.js";import"./ChevronUpDown-tXtR22Dv.js";import"./ToolbarMenu-bLYmFtc6.js";import"./ToolbarSearch-BZgf6TLY.js";import"./SettingsModal-BDiqonfw.js";import"./ModalBody-Bpb_TWyS.js";import"./Section-Dyso8U06.js";import"./ButtonLabel-nX0uiqLc.js";import"./TextField--7hhPXmI.js";import"./inboxMenu-Dz3XECdl.js";import"./HeartFill-CbteVT6p.js";const Ce={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=j({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),f=n&&p.find(y=>y.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...f,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),c=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),u=t(()=>{const s=S({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings");d.__docgenInfo={description:"",methods:[],displayName:"InboxSingleAccount"};c.__docgenInfo={description:"",methods:[],displayName:"InboxAllAccounts"};u.__docgenInfo={description:"",methods:[],displayName:"BookmarkSettings"};const Le=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
