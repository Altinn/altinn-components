var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-CI2DOTSa.js";import{u as j}from"./useProfileLayout-DppbkcTb.js";import{u as g,B as x}from"./useBookmarks-BB0Bfo-e.js";import{L as k}from"./Layout-CH88nXsf.js";import{P as b}from"./PageBase-BQiP_d6g.js";import{H as m}from"./Heading-DXdw1r5U.js";import{T as h}from"./Toolbar-BQzx2O4q.js";import{B as I}from"./BookmarkModal-CM9m7V72.js";import{u as C}from"./useInboxLayout-BFF1oWOg.js";import{u as y}from"./useAccountMenu-DAeUYy4_.js";import"./preload-helper-Cc2_yIPf.js";import"./Heart-BnX8gaQF.js";import"./Bell-FIxAzRxw.js";import"./Bookmark-C9ZEoZX0.js";import"./ClockDashed-CCNlbBax.js";import"./localeSwitcher-BuKkEbKR.js";import"./InboxFill-Bv3Ehd0t.js";import"./PersonCircle-CIpMcfov.js";import"./MenuGrid-Ct8bITzx.js";import"./MagnifyingGlass-mWsCKvsr.js";import"./Buildings2-MvQ1ytvR.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DN2drLrw.js";import"./Trash-pjsrf1QL.js";import"./useLayout-BCWgvTmx.js";import"./useLocale-BWCHns6G.js";import"./header-Bg6eH_jR.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-xK80mrvP.js";import"./BookmarkSettingsItem-CGw49Gw1.js";import"./QueryLabel-DhizEEzk.js";import"./Plus-C7d3LPMj.js";import"./SettingsItemBase-CUepqQbl.js";import"./ItemMedia-B08rTNFu.js";import"./Avatar-B--3hL2w.js";import"./AvatarGroup-BKhrKcm9.js";import"./ChevronUp-BofmL045.js";import"./ChevronDown-Dr9FGYtM.js";import"./ChevronRight-CKWuyEpl.js";import"./ItemBase-DvGwMwZX.js";import"./ItemLink-DqlJj36F.js";import"./ItemControls-BiSDPHZj.js";import"./Badge-BvcYdZHl.js";import"./Tooltip-Bz9zpbxy.js";import"./Typography-BxEcaSQX.js";import"./useHighlightedText-CbfmAxv-.js";import"./ContextMenu-CuKFko5_.js";import"./useDropdownMenuController-pag6B5uI.js";import"./useIsDesktop-B40ZOq6X.js";import"./Dropdown-C6x-ubRs.js";import"./SearchField-CZYdsxKt.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DgKzHAJH.js";import"./MenuListDivider-B3qO0ECa.js";import"./MenuItem-oMkkpdVp.js";import"./CheckboxUncheckedIcon-J0MA2C9M.js";import"./RadioUncheckedIcon-DIRzNXB8.js";import"./ItemLabel-arNhUSiZ.js";import"./FieldBase-BcO4aKFU.js";import"./Field-VaLL_i6f.js";import"./Label-BzVDMx1f.js";import"./Input-DwENvugx.js";import"./InformationSquare-CY9vkcRG.js";import"./Pencil-D5lmRGE7.js";import"./SkipLink-CwQfF_81.js";import"./CookieBanner-fbdxX8Iv.js";import"./Link-DE89xyYK.js";import"./Banner-CPQ7qH0-.js";import"./GlobalHeader-BZpqVwd2.js";import"./GlobalAccountButton-DR5hK5Vx.js";import"./Enter-U3oN2-x1.js";import"./GlobalMenuButton-BHh7zwd2.js";import"./MenuHamburger-ri3hvlWR.js";import"./AccountSelector-CKp0uuy5.js";import"./Switch-CSBvC306.js";import"./AccountMenu-93B4R70s.js";import"./GlobalMenu-DqH9vvsm.js";import"./Checkmark-DFtoIveK.js";import"./ArrowUndo-DBtzu1YP.js";import"./Globe-xo2CVnfx.js";import"./BreadcrumbsLink-zDYNWqrL.js";import"./ArrowRight-CfJlE1mE.js";import"./Footer-H6pg2qHz.js";import"./Flex-BfAY-K5l.js";import"./ButtonGroup-DTpNS14N.js";import"./ButtonGroupDivider-CwX7DA8M.js";import"./ChevronUpDown-DA_Dynxo.js";import"./ToolbarMenu-Z-zAs27B.js";import"./ToolbarSearch-odXp29dF.js";import"./SettingsModal-Bn4IsOtI.js";import"./ModalBody-DS9Al5Hk.js";import"./Section-CpYS8ejN.js";import"./ButtonLabel-DShKcQOt.js";import"./TextField-DagkoRKl.js";import"./inboxMenu-ChOzPIv4.js";import"./HeartFill-CI-n76Qq.js";const Ce={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Le=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => {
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
}`,...u.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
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
}`,...c.parameters?.docs?.source}}};export{c as BookmarkSettings,u as InboxAllAccounts,d as InboxSingleAccount,Le as __namedExportsOrder,Ce as default};
