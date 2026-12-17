var B=Object.defineProperty;var t=(s,e)=>B(s,"name",{value:e,configurable:!0});import{a8 as o}from"./iframe-CAAaziJe.js";import{u as S}from"./useProfileLayout-CH0Z-v8J.js";import{u as g,B as x}from"./useBookmarks-DbJJEmTR.js";import{L as k}from"./Layout-C5BDw6fu.js";import{P as b}from"./PageBase-hVf-Ouq5.js";import{H as m}from"./Heading-B6yUICpu.js";import{T as h}from"./Toolbar-Co7gCwuO.js";import{B as I}from"./BookmarkModal-Dzdgr03s.js";import{u as C}from"./useInboxLayout-CR4AkDsm.js";import{u as j}from"./useAccountMenu-CJX740DT.js";import"./preload-helper-Cc2_yIPf.js";import"./Heart-DyJ-z-cp.js";import"./Bell-Bejwj_Ta.js";import"./Bookmark-CfpliSFm.js";import"./ClockDashed-DCDVpFk_.js";import"./localeSwitcher-Whmz-jjL.js";import"./InboxFill-D0gZEM4V.js";import"./PersonCircle-hPibDKd4.js";import"./MenuGrid-D6kKs8jb.js";import"./MagnifyingGlass-xW4qx__m.js";import"./Buildings2-BOVRtpYe.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CglQomeG.js";import"./Trash-CHNCdqQ-.js";import"./useLayout-Ddg1NDoU.js";import"./useLocale-CWnSlaJX.js";import"./header-BZYXKiB2.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-Bub3arbl.js";import"./BookmarkSettingsItem-BupTLbR6.js";import"./QueryLabel-DeueAtLX.js";import"./Plus-Dzx8gj6F.js";import"./SettingsItemBase-5N8KNw8n.js";import"./ItemMedia-BHQcFyS6.js";import"./Avatar-DcxqhCqt.js";import"./AvatarGroup-B4M1xFOS.js";import"./ChevronUp-DldFxaOh.js";import"./ChevronDown-CsEChLqM.js";import"./ChevronRight-BD6CsJFs.js";import"./ItemBase-buBbv1eB.js";import"./ItemLink-BZYn9iLs.js";import"./ItemControls-CxL0FHMI.js";import"./Badge-CgkfBtxH.js";import"./Tooltip-BodCEiSC.js";import"./Typography-LRbnna7P.js";import"./useHighlightedText-D_pgxdaO.js";import"./ContextMenu-C_rsKeNp.js";import"./useIsDesktop-D3SRciC_.js";import"./useDropdownMenuController-hnRK2Z9i.js";import"./SearchField-DvcktV41.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BpPaYnXa.js";import"./MenuListDivider-BvNs-fgq.js";import"./MenuItem-DcmANMN0.js";import"./CheckboxUncheckedIcon-BQUgemmo.js";import"./RadioUncheckedIcon-ZVOQGOJ9.js";import"./ItemLabel-CgK4yhQs.js";import"./FieldBase-Df3ldyKe.js";import"./Field-BYw4vKO6.js";import"./Label-Bt85vxI4.js";import"./Input-dwLRjzZg.js";import"./InformationSquare-8hDusxul.js";import"./Dropdown-czOnSJbd.js";import"./Pencil-Bm6HdonZ.js";import"./SkipLink-bR3-xAdf.js";import"./CookieBanner-B7GPINYT.js";import"./Link-C-vu4GDn.js";import"./Banner-DUgrpfJH.js";import"./GlobalHeader-BOsRcUnH.js";import"./GlobalAccountButton-CQdOkbxI.js";import"./Enter-BZAbbfEW.js";import"./GlobalMenuButton-BOkINF4U.js";import"./MenuHamburger-mLXbQ_bp.js";import"./AccountSelector-B22c5nvX.js";import"./Switch-CZNWt5sq.js";import"./AccountMenu-CG_byMOq.js";import"./GlobalMenu-DuFrjGqD.js";import"./Checkmark-SKjaRZnH.js";import"./ArrowUndo-BkhdMw09.js";import"./Globe-DjqACdl9.js";import"./BreadcrumbsLink-CT9G7-iu.js";import"./ArrowRight-CuTyGej0.js";import"./Footer-Dn59xdv4.js";import"./Flex-D3V8aRtO.js";import"./ButtonGroup-D1JW3iB3.js";import"./ButtonGroupDivider-BbRoEitj.js";import"./ChevronUpDown-BDHbFg9l.js";import"./ToolbarMenu-Cx_OElAF.js";import"./ToolbarSearch-CQJOUG9Y.js";import"./SettingsModal-Burpde0k.js";import"./ModalBody-Sv0HOMoR.js";import"./Section-ChOBpPNu.js";import"./ButtonLabel-C-l0iHZc.js";import"./TextField-sMm2ISJD.js";import"./inboxMenu-DcZf34NK.js";import"./HeartFill-C2KC06N2.js";const Ce={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=j({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),f=n&&p.find(y=>y.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...f,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),c=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),u=t(()=>{const s=S({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings");d.__docgenInfo={description:"",methods:[],displayName:"InboxSingleAccount"};c.__docgenInfo={description:"",methods:[],displayName:"InboxAllAccounts"};u.__docgenInfo={description:"",methods:[],displayName:"BookmarkSettings"};const Le=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
