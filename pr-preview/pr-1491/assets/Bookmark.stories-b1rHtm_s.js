var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-gBb7SvVZ.js";import{u as j}from"./useProfileLayout-IzHdF7sd.js";import{u as g,B as x}from"./useBookmarks-DAPxXVu_.js";import{L as k}from"./Layout-CYd9qTIt.js";import{P as b}from"./PageBase-SsXR66lv.js";import{H as m}from"./Heading-CfeHhzT8.js";import{T as h}from"./Toolbar-DEF9rYCb.js";import{B as I}from"./BookmarkModal-Dyz53-h7.js";import{u as C}from"./useInboxLayout-CVYa5UBd.js";import{u as y}from"./useAccountMenu-C82_JwhJ.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-BHbZjDK8.js";import"./Bell-D9qrkS7o.js";import"./Bookmark-BmDum9Vf.js";import"./ClockDashed-D7Q_kP1j.js";import"./localeSwitcher-CPOLw1Pe.js";import"./InboxFill-CKog4CWt.js";import"./PersonGroup-9Lf4Gtah.js";import"./MenuGrid-eXFw3XMr.js";import"./MagnifyingGlass-B4hoj0if.js";import"./Buildings2-BmZ1f6YN.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-Bf0F_KQi.js";import"./Trash-DxTpDjEn.js";import"./useLayout-CzrY0CTT.js";import"./useLocale-C7WnHKkP.js";import"./header-oHn2lyWS.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-CyKiI9VU.js";import"./BookmarkSettingsItem-DMAYlNN0.js";import"./QueryLabel-Bc5zsdlL.js";import"./Plus-CZ6jhnDu.js";import"./SettingsItemBase-CZP7vO1y.js";import"./ItemMedia-cuVCZBQu.js";import"./Avatar-DVZOBGWt.js";import"./AvatarGroup-BcBZegHS.js";import"./ChevronUp-7sJYnfVX.js";import"./ChevronDown-QK6vfRyn.js";import"./ChevronRight-DBjTZtqt.js";import"./ItemBase-Xf0dPM96.js";import"./ItemLink-CdmW6NV5.js";import"./ItemControls-CxBwRPmj.js";import"./Badge-BD5MkZEJ.js";import"./Tooltip-DU6waSLX.js";import"./Typography-B6OxEua6.js";import"./useHighlightedText-DVjhMGgU.js";import"./ContextMenu-DpgPrU9i.js";import"./useDropdownMenuController-CWCxiMYh.js";import"./useIsDesktop-C0DuHpd2.js";import"./Dropdown-NvlEZ_2n.js";import"./SearchField-1aQcExU6.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-2DKjYMLC.js";import"./MenuListDivider-Dk2dgDOr.js";import"./MenuItem-DgPQbBHK.js";import"./CheckboxUncheckedIcon-Chd0qL4I.js";import"./RadioUncheckedIcon-BoMxDrIb.js";import"./ItemLabel-rX6TMdca.js";import"./FieldBase-DH0e8zYg.js";import"./Field-Cir2Hjex.js";import"./Label-C14Hyjf1.js";import"./Input-Bi6jbGKN.js";import"./InformationSquare-BaYI_bPo.js";import"./Pencil-CuL6Tm90.js";import"./SkipLink-1Zgtb6K3.js";import"./CookieBanner-BTvlFwKf.js";import"./Link-BCuj4Ug2.js";import"./Banner-OMunViy8.js";import"./GlobalHeader-Bx-phkY6.js";import"./GlobalAccountButton-Ds2epvWn.js";import"./Enter-DmkzDZov.js";import"./GlobalMenuButton-CkEOwGaX.js";import"./MenuHamburger-CuC25vCH.js";import"./AccountSelector-BHW2Pzmj.js";import"./Switch-CEF1wAqA.js";import"./AccountMenu-DLTeBm_C.js";import"./GlobalMenu-DBrgQdy6.js";import"./Checkmark-BjcpOpRd.js";import"./ArrowUndo-DvgaaQwF.js";import"./Globe-CReHKETE.js";import"./BreadcrumbsLink-AYbfNG8n.js";import"./ArrowRight-XzJ4z0tL.js";import"./Footer-BivAgHa3.js";import"./Flex-KeFZ3m2G.js";import"./ButtonGroup-BhaIxi3x.js";import"./ButtonGroupDivider-DTKOO0El.js";import"./ChevronUpDown-JAbAXrXt.js";import"./ToolbarMenu-C5RA5QYv.js";import"./ToolbarSearch-BKpIgLeL.js";import"./SettingsModal-DE9chLpG.js";import"./ModalBody-7fCWGKHx.js";import"./Section-3lGM3SJh.js";import"./ButtonLabel-BB2f6plw.js";import"./TextField-BSHxzYSm.js";import"./inboxMenu-CfMSWT0x.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
