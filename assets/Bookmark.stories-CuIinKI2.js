var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a6 as o}from"./iframe-CHrIw2La.js";import{u as j}from"./useProfileLayout-xqpofgxW.js";import{u as g,B as x}from"./useBookmarks-CZK9zHTB.js";import{L as k}from"./Layout-CGqnhMQw.js";import{P as b}from"./PageBase-NCXb4wX5.js";import{H as m}from"./Heading-CQfghn16.js";import{T as I}from"./Toolbar-ClGV75X9.js";import{B as h}from"./BookmarkModal-rstLclg_.js";import{u as C}from"./useInboxLayout-nizF20PQ.js";import{u as y}from"./useAccountMenu-BLk6zgn2.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-ym9X3Yho.js";import"./Bell-s4qqosuq.js";import"./Bookmark-Bhqx6IL5.js";import"./ClockDashed-DLuadqka.js";import"./globalMenu-DwwA9-x_.js";import"./PersonCircle-B7AfG5HJ.js";import"./Buildings2-jtpx-q0d.js";import"./InboxFill-DcoUzy17.js";import"./MenuGrid-G0GVneN4.js";import"./MagnifyingGlass-nwRtFTFk.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-ByX1YQa3.js";import"./Trash-I13srgRH.js";import"./useLayout-x7uOgrwi.js";import"./useLocale-CrBESJAn.js";import"./header-wLklAaPT.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-C8dV6tP7.js";import"./BookmarkSettingsItem-CqFFNNxn.js";import"./QueryLabel-B0S_s4uQ.js";import"./Plus-Dd7vCpZJ.js";import"./SettingsItemBase-BbB1Oj06.js";import"./ItemMedia-ChVL488S.js";import"./Avatar-OItirj4r.js";import"./AvatarGroup-C07UlIx1.js";import"./ChevronUp-D5u10vAr.js";import"./ChevronDown-LTyKGgxn.js";import"./ChevronRight-CR30_9Wu.js";import"./ItemBase-8JGDRUoN.js";import"./ItemLink-CGwrcvFy.js";import"./ItemControls-BDRo-FHD.js";import"./Badge-DszhADlS.js";import"./Tooltip-Csrn_JYi.js";import"./Typography-BaLs3PTx.js";import"./useHighlightedText-DRlhhBgP.js";import"./ContextMenu-xp7ByWmS.js";import"./useDropdownMenuController-C3VNAAow.js";import"./Dropdown-BoDvFAz7.js";import"./SearchField-DsfxNW9V.js";import"./MenuListItem-CoZ_26cf.js";import"./MenuListDivider-BN4NekVA.js";import"./MenuItem-CsrYzC_q.js";import"./CheckboxUncheckedIcon-DIURA0FV.js";import"./RadioUncheckedIcon-D4s0xYa3.js";import"./ItemLabel-wm5NzTU4.js";import"./FieldBase-P7yogLuD.js";import"./Field-D57s-_KJ.js";import"./Label-DKkWOr-F.js";import"./Input-DxWRXSmX.js";import"./InformationSquare-KW4NQtQO.js";import"./Pencil-C6MfKAjC.js";import"./SkipLink-ChysgerJ.js";import"./CookieBanner-weWlRYNz.js";import"./Link-CvliwsED.js";import"./Banner-CiptABPy.js";import"./GlobalHeader-BlA07TUI.js";import"./useIsDesktop-DmGvgLYb.js";import"./GlobalAccountButton-DvRPww56.js";import"./Enter-DMEV-nSl.js";import"./GlobalMenuButton-DjywUOp7.js";import"./MenuHamburger-Y7e4-7lS.js";import"./AccountSelector-C6xvUZkz.js";import"./Switch-CjkarhJ7.js";import"./AccountMenu-BSsZGBQj.js";import"./GlobalMenu-YWM0KdBs.js";import"./Checkmark-V7K3XRjr.js";import"./ArrowUndo-BNQqEwSO.js";import"./Globe-BQxDPeA3.js";import"./BreadcrumbsLink-Du0SojZ1.js";import"./ArrowRight-DNhGNBMa.js";import"./Footer-DeLjV7wZ.js";import"./Flex-D3C0HXvY.js";import"./ButtonGroup-CjG7aV2R.js";import"./ButtonGroupDivider-DHLV3PuI.js";import"./ChevronUpDown-Dj9OxQgA.js";import"./ToolbarMenu-Cm88S82O.js";import"./ToolbarSearch-CbkuftVP.js";import"./SettingsModal-CerljkBV.js";import"./ModalBody-CqORVamM.js";import"./Section-SCYS785P.js";import"./ButtonIcon-DXsumOzA.js";import"./ButtonLabel-DuLkcmJd.js";import"./TextField-C639-qzF.js";import"./inboxMenu-C3jaYPGP.js";const he={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",children:"Lagrede søk"}),o.jsx(I,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(h,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",children:"Lagrede søk"}),o.jsx(I,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(h,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",children:"Lagrede søk"}),o.jsx(I,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(h,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
        <Heading size="xl">Lagrede søk</Heading>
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
        <Heading size="xl">Lagrede søk</Heading>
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
        <Heading size="xl">Lagrede søk</Heading>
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
}`,...c.parameters?.docs?.source}}};export{c as BookmarkSettings,u as InboxAllAccounts,d as InboxSingleAccount,Ce as __namedExportsOrder,he as default};
