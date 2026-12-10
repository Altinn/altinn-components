var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a8 as o}from"./iframe-4-R9Uchc.js";import{u as j}from"./useProfileLayout-bg_LlmyN.js";import{u as g,B as x}from"./useBookmarks-DXHVTmcf.js";import{L as k}from"./Layout-1VWwHSYw.js";import{P as b}from"./PageBase-DNTK19Tq.js";import{H as m}from"./Heading-2J_OT7ek.js";import{T as h}from"./Toolbar-CXtJ5l97.js";import{B as I}from"./BookmarkModal-D-foev_D.js";import{u as C}from"./useInboxLayout-EZ0TcrH3.js";import{u as y}from"./useAccountMenu-S-Ho3zxn.js";import"./preload-helper-Cc2_yIPf.js";import"./Heart-ClOneH9x.js";import"./Bell-BaAmBXYo.js";import"./Bookmark-BvUlG3Yk.js";import"./ClockDashed-BNWGyDEo.js";import"./localeSwitcher-Cbgj8_b0.js";import"./InboxFill-CJspsMeo.js";import"./PersonCircle-CSS1K69Z.js";import"./MenuGrid-MQaCUnjl.js";import"./MagnifyingGlass-sJL0GpTE.js";import"./Buildings2-C2bKFpve.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DjuxWNFg.js";import"./Trash-Cu13Svtt.js";import"./useLayout-DROM_8JA.js";import"./useLocale-BUmkIKYJ.js";import"./header-B83sQiZT.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-Bd5CGlE5.js";import"./BookmarkSettingsItem-SscHYNZe.js";import"./QueryLabel-ZLeMip9C.js";import"./Plus-DJEN562l.js";import"./SettingsItemBase-BHBSRZsu.js";import"./ItemMedia-C9pcVHNa.js";import"./Avatar-DTc2m-L-.js";import"./AvatarGroup-CSIX7Hq2.js";import"./ChevronUp-xumTmmV-.js";import"./ChevronDown-eTmEI2jd.js";import"./ChevronRight-PFHj0LpJ.js";import"./ItemBase-LdaU87o0.js";import"./ItemLink-DK6CEcQX.js";import"./ItemControls-CQdmyyKC.js";import"./Badge-DB6BSYpD.js";import"./Tooltip-CSapaPkU.js";import"./Typography-DERsI-Nh.js";import"./useHighlightedText-Dubxt6b6.js";import"./ContextMenu-cljBCzum.js";import"./useDropdownMenuController-CiczIT0Z.js";import"./useIsDesktop-Dez4UwX9.js";import"./Dropdown-tOuoUgip.js";import"./SearchField-CDtKptCg.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BdKSq-uF.js";import"./MenuListDivider-D3SIYYLM.js";import"./MenuItem-D7ip5vpv.js";import"./CheckboxUncheckedIcon-6Z7Pn0e4.js";import"./RadioUncheckedIcon-D4UnTj59.js";import"./ItemLabel-DIL21vQO.js";import"./FieldBase-EoyQcpHv.js";import"./Field-CcQSziIe.js";import"./Label-DVe5uzq5.js";import"./Input-5pdyh51B.js";import"./InformationSquare-DIZVbH8L.js";import"./Pencil-BkoB71x6.js";import"./SkipLink-B4_ljb_j.js";import"./CookieBanner-C4SevrMV.js";import"./Link-BaP1-hir.js";import"./Banner-DkgGUnhK.js";import"./GlobalHeader-BSIQKWST.js";import"./GlobalAccountButton-zV9UvqPT.js";import"./Enter-CYCAkqZq.js";import"./GlobalMenuButton-DhhepJJd.js";import"./MenuHamburger-C-4eCCat.js";import"./AccountSelector-ZCBW5cfz.js";import"./Switch-DvYuBKUN.js";import"./AccountMenu-CiqWrS-3.js";import"./GlobalMenu-BXzgH49U.js";import"./Checkmark-CUE9hiue.js";import"./ArrowUndo-DZyvTgHD.js";import"./Globe-C9bkbMEx.js";import"./BreadcrumbsLink-BreRdtSZ.js";import"./ArrowRight-QmDd_L8W.js";import"./Footer-Cb9kigM7.js";import"./Flex-DGtox-id.js";import"./ButtonGroup-DnWr-CVx.js";import"./ButtonGroupDivider-D24mJsUN.js";import"./ChevronUpDown-DJ9Nvt3n.js";import"./ToolbarMenu--XzuK37w.js";import"./ToolbarSearch-Dxtzz6kM.js";import"./SettingsModal-O21-ZMK8.js";import"./ModalBody-Bdgw6skE.js";import"./Section-BOM3xlIu.js";import"./ButtonLabel-BB_wa9pr.js";import"./TextField-DchHRa-I.js";import"./inboxMenu-BwIiDq3p.js";import"./HeartFill-bhsn82Xs.js";const Ce={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Le=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
