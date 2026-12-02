var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-C66-Y8Qg.js";import{u as j}from"./useProfileLayout-DwSWo-Rf.js";import{u as g,B as x}from"./useBookmarks-0XVn3fQI.js";import{L as k}from"./Layout-BJPpjFX4.js";import{P as b}from"./PageBase-BJa_AIt4.js";import{H as m}from"./Heading-CyI0sZPN.js";import{T as h}from"./Toolbar-DbO5r9Ed.js";import{B as I}from"./BookmarkModal-CjNTjk7C.js";import{u as C}from"./useInboxLayout-BY1IyV60.js";import{u as y}from"./useAccountMenu-Ch3Rd73n.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-DPXBkNO9.js";import"./Bell-DBYGj2EF.js";import"./Bookmark-CFc-MB26.js";import"./ClockDashed-CNrlYO8-.js";import"./localeSwitcher-C5M83u-d.js";import"./InboxFill-DRUhdIEV.js";import"./PersonGroup-Ipq0IPwn.js";import"./MenuGrid-BQH_zv-l.js";import"./MagnifyingGlass-CWRulK8y.js";import"./Buildings2-BokqGWrz.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DFdqAbUQ.js";import"./Trash-DHRpm39b.js";import"./useLayout-sh3iJ28u.js";import"./useLocale-BHUGptlU.js";import"./header-B1ssh08l.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-2AeoDgYq.js";import"./BookmarkSettingsItem-CtVjI7W_.js";import"./QueryLabel-B1KUMl6_.js";import"./Plus-BYDV72kR.js";import"./SettingsItemBase-Dhd4W7sQ.js";import"./ItemMedia-DT_lYFGx.js";import"./Avatar-BqbvlXcW.js";import"./AvatarGroup-CZANyuUw.js";import"./ChevronUp-BtgdC1sV.js";import"./ChevronDown-C1GJLmNO.js";import"./ChevronRight-BBpk_NGO.js";import"./ItemBase-9QXqnP0u.js";import"./ItemLink-x2mENNXm.js";import"./ItemControls-B5N4adFd.js";import"./Badge-CuQqBuVW.js";import"./Tooltip-DXxx8lTP.js";import"./Typography-akkBnW_9.js";import"./useHighlightedText-BeWjtLO_.js";import"./ContextMenu-BS496JCC.js";import"./useDropdownMenuController-Cf51fQBZ.js";import"./useIsDesktop-DlFlwnlx.js";import"./Dropdown-BZtOx1v6.js";import"./SearchField-RoXeZFTG.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DT5RhXlh.js";import"./MenuListDivider-DLtj0r7I.js";import"./MenuItem-Bdt-GhdB.js";import"./CheckboxUncheckedIcon-CwvV0JGG.js";import"./RadioUncheckedIcon-G_itYChx.js";import"./ItemLabel-Cj1-Ixfo.js";import"./FieldBase-CXIeCdir.js";import"./Field-CCB_q6Y3.js";import"./Label-BLM_2o4a.js";import"./Input-CZ4-SwEF.js";import"./InformationSquare-DCt3N9jY.js";import"./Pencil-DPDtfzz2.js";import"./SkipLink-DpFkpBij.js";import"./CookieBanner-DofFnSUU.js";import"./Link-B_1PPpgi.js";import"./Banner-DVPSxkUg.js";import"./GlobalHeader-tdsybYMr.js";import"./GlobalAccountButton-BGwLVnTp.js";import"./Enter-B_nmv8Tt.js";import"./GlobalMenuButton-CYEbRcCu.js";import"./MenuHamburger--qGe1G4C.js";import"./AccountSelector-DTY1BUwF.js";import"./Switch-BsmHYxRv.js";import"./AccountMenu-B_AWYjsd.js";import"./GlobalMenu-BscKANXq.js";import"./Checkmark-DZAB9K_a.js";import"./ArrowUndo-B2y0a0wC.js";import"./Globe-DF66kK_P.js";import"./BreadcrumbsLink-CDSAEw4s.js";import"./ArrowRight-Czmi334C.js";import"./Footer-GDqaTOm5.js";import"./Flex-BV_SHGZz.js";import"./ButtonGroup-ulJy_jBz.js";import"./ButtonGroupDivider-BYvL2vbY.js";import"./ChevronUpDown-Dxz19kHc.js";import"./ToolbarMenu-DV_vSeRk.js";import"./ToolbarSearch-Kd6cJfPT.js";import"./SettingsModal-CRNVsz0O.js";import"./ModalBody-4wi78v0A.js";import"./Section-DQtnOhol.js";import"./ButtonLabel-DnwsBBGF.js";import"./TextField-C_lVKZYH.js";import"./inboxMenu-CtGKVipa.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
