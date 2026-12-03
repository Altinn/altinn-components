var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-eMdO7q2L.js";import{u as j}from"./useProfileLayout-NrXjcEnw.js";import{u as g,B as x}from"./useBookmarks-CiGC-iOs.js";import{L as k}from"./Layout-BCcOkIvD.js";import{P as b}from"./PageBase-DyZDRHTd.js";import{H as m}from"./Heading-Bu7o2VlL.js";import{T as h}from"./Toolbar-CXCgiGxR.js";import{B as I}from"./BookmarkModal-B3ahJTa4.js";import{u as C}from"./useInboxLayout-Cm06Z7tA.js";import{u as y}from"./useAccountMenu-CADYSOCE.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-zVx5wt6d.js";import"./Bell-CdAPsTWz.js";import"./Bookmark-C4CVhDgn.js";import"./ClockDashed-BvjkDeRk.js";import"./globalMenu-_dBt5eDL.js";import"./PersonCircle-DSThO8uu.js";import"./Buildings2-Cg8egr7P.js";import"./InboxFill-BbdkpWq9.js";import"./MenuGrid-CEd9wloy.js";import"./MagnifyingGlass-HOuuZ2Z1.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BtBIT2mt.js";import"./Trash-DfzUjzGi.js";import"./useLayout-DNxHuP-i.js";import"./useLocale-7vkKl2iq.js";import"./header-B91U41ek.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-CmPGgMWR.js";import"./BookmarkSettingsItem-DjGUe1Rq.js";import"./QueryLabel-MZw9SZdR.js";import"./Plus-DimAiPNs.js";import"./SettingsItemBase-DX4V9Fu-.js";import"./ItemMedia-C23VFEjv.js";import"./Avatar-D6HtZi8H.js";import"./AvatarGroup-5HOYHqNp.js";import"./ChevronUp-CuF6LBLj.js";import"./ChevronDown-DP6F-MJe.js";import"./ChevronRight-wA4vwMx2.js";import"./ItemBase-DDcWvLMS.js";import"./ItemLink-Kt8gLC5N.js";import"./ItemControls-C0oIYWLn.js";import"./Badge-ClBwjEw0.js";import"./Tooltip-DeACC6ol.js";import"./Typography-C9CurScP.js";import"./useHighlightedText-CIfMeX9m.js";import"./ContextMenu-C4pV8ELe.js";import"./useDropdownMenuController-BvriUmkM.js";import"./useIsDesktop-zi8XLe0W.js";import"./Dropdown-BjhIhgjC.js";import"./SearchField-BLG2NwWf.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-D--s4h_0.js";import"./MenuListDivider-xophM9cF.js";import"./MenuItem-Cm9NGspS.js";import"./CheckboxUncheckedIcon-CRtI9506.js";import"./RadioUncheckedIcon-SsQdVO-6.js";import"./ItemLabel-DtyS_GKD.js";import"./FieldBase-HnVNMsq6.js";import"./Field-DtnnkD_f.js";import"./Label-CnoGwfxQ.js";import"./Input-D8EkDnlX.js";import"./InformationSquare-zzP_G_u6.js";import"./Pencil-DuzNtVvy.js";import"./SkipLink-CjJN_DYr.js";import"./CookieBanner-CfCbQifr.js";import"./Link-DKlO7-hY.js";import"./Banner-CkFvBKGI.js";import"./GlobalHeader-BCxO5bsg.js";import"./GlobalAccountButton-BKaDjRxZ.js";import"./Enter-C2hVchpr.js";import"./GlobalMenuButton-sY1mgJoA.js";import"./MenuHamburger-CLh0pJP7.js";import"./AccountSelector-DtY6eeOC.js";import"./Switch-DuPOFtyA.js";import"./AccountMenu-BEN1DWSp.js";import"./GlobalMenu-D-IV3DMi.js";import"./Checkmark-DBoysEhH.js";import"./ArrowUndo-DD93iX0S.js";import"./Globe-DzDqnuJb.js";import"./BreadcrumbsLink-CB0QJwWJ.js";import"./ArrowRight-BLqJ-RXe.js";import"./Footer-BSjYD0e0.js";import"./Flex-DiW2Rk-J.js";import"./ButtonGroup-DpLsyjUl.js";import"./ButtonGroupDivider-C2En8aTs.js";import"./ChevronUpDown-B7lq2kMX.js";import"./ToolbarMenu-BhZtwnDs.js";import"./ToolbarSearch-CFu03joA.js";import"./SettingsModal-C5DJ9OlG.js";import"./ModalBody-swxdqW55.js";import"./Section-CfBij336.js";import"./ButtonLabel-Cg2yk_UA.js";import"./TextField-dk35QXUE.js";import"./inboxMenu-BLRETA8y.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
}`,...c.parameters?.docs?.source}}};export{c as BookmarkSettings,u as InboxAllAccounts,d as InboxSingleAccount,Ce as __namedExportsOrder,Ie as default};
