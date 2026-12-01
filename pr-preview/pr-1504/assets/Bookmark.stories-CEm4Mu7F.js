var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-Dco0di1j.js";import{u as j}from"./useProfileLayout-iBcbDVov.js";import{u as g,B as x}from"./useBookmarks-P9LUJ0gP.js";import{L as k}from"./Layout-BJnrPbaf.js";import{P as b}from"./PageBase-BfyxzEOF.js";import{H as m}from"./Heading-B4iGsUnd.js";import{T as h}from"./Toolbar-CD6x6nhN.js";import{B as I}from"./BookmarkModal-C42ImIAH.js";import{u as C}from"./useInboxLayout-BGpjMUN7.js";import{u as y}from"./useAccountMenu-C7X1bNJF.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-Daw-wiev.js";import"./Bell-BrlILFrh.js";import"./Bookmark-2bMcYmf2.js";import"./ClockDashed-BQHoBtmK.js";import"./globalMenu-CbaDZA21.js";import"./PersonCircle-CehItmSl.js";import"./Buildings2-B08nF7ef.js";import"./InboxFill-CdiXVYkt.js";import"./MenuGrid-tMZUNGii.js";import"./MagnifyingGlass-CAQ62fkx.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DoGzDwRi.js";import"./Trash-cJmIrt6v.js";import"./useLayout-BzeiQK9V.js";import"./useLocale-Bx4yTFpv.js";import"./header-jNBzqVl2.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-DJbmm7ym.js";import"./BookmarkSettingsItem-CzAHQQQu.js";import"./QueryLabel-BWBq1XrN.js";import"./Plus-BupiRwJK.js";import"./SettingsItemBase-CBo6Vcw4.js";import"./ItemMedia-Dwmmd4DH.js";import"./Avatar-BaAkznwy.js";import"./AvatarGroup-BNEp9dZs.js";import"./ChevronUp-DciDSstV.js";import"./ChevronDown-Bqxr3HzE.js";import"./ChevronRight-ZMrYTcry.js";import"./ItemBase-DwdSz-HL.js";import"./ItemLink-U_Jy8ho_.js";import"./ItemControls-BNlFsRCI.js";import"./Badge-hVJTyXCt.js";import"./Tooltip-CLBX-XdA.js";import"./Typography-DA2g1LY9.js";import"./useHighlightedText-Dqx4j-wQ.js";import"./ContextMenu-Dz-cIUE4.js";import"./useDropdownMenuController-DDmAB5Xt.js";import"./useIsDesktop-DrXvhhH2.js";import"./Dropdown-BbAv445k.js";import"./SearchField-GFcZj_cK.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-Cx0h3iSu.js";import"./MenuListDivider-CJq5udc5.js";import"./MenuItem-C1LnkklH.js";import"./CheckboxUncheckedIcon-BFGR-mNA.js";import"./RadioUncheckedIcon-BR7qKZO8.js";import"./ItemLabel-CYYo2SKR.js";import"./FieldBase-D2mj6boJ.js";import"./Field-BOJQ2Tg0.js";import"./Label-BDdVlm45.js";import"./Input-zsGNk5_W.js";import"./InformationSquare-D06BZeVJ.js";import"./Pencil-DZX4fP55.js";import"./SkipLink-U4gp_gJ6.js";import"./CookieBanner-ChfJpvlc.js";import"./Link-CF5maJ3h.js";import"./Banner-ec1Ojee1.js";import"./GlobalHeader-DKp8M4uK.js";import"./GlobalAccountButton-Dx_ZER1w.js";import"./Enter-CrVtgg7S.js";import"./GlobalMenuButton-DGxYSieZ.js";import"./MenuHamburger-Dl2muLH_.js";import"./AccountSelector-DJ8uRGXj.js";import"./Switch-BawVjACs.js";import"./AccountMenu-euj6s7dv.js";import"./GlobalMenu-B1PuFHNM.js";import"./Checkmark-DsOGHkCi.js";import"./ArrowUndo-1ccb-Kh3.js";import"./Globe-DWkOD1Pq.js";import"./BreadcrumbsLink-Hz76DpLb.js";import"./ArrowRight-BjAj7ti7.js";import"./Footer-Ddkpauw4.js";import"./Flex--o8rF4Wy.js";import"./ButtonGroup-B8XGl0tX.js";import"./ButtonGroupDivider-B11lozuJ.js";import"./ChevronUpDown-76QUd5og.js";import"./ToolbarMenu-zLQrB0Ap.js";import"./ToolbarSearch-GZ3llMT9.js";import"./SettingsModal-BIgPr5HK.js";import"./ModalBody-B5lpp93Y.js";import"./Section-CAtzw-eF.js";import"./ButtonLabel-Cu-LgWsc.js";import"./TextField-xc5GYJRF.js";import"./inboxMenu-Bk458iHK.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
