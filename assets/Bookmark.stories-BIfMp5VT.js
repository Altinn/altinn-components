var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-BNOeOh78.js";import{u as j}from"./useProfileLayout-Bn-su5RI.js";import{u as g,B as x}from"./useBookmarks-DQpfhvJh.js";import{L as k}from"./Layout-D-lzEV2z.js";import{P as b}from"./PageBase-xernk2D0.js";import{H as m}from"./Heading-BErIlZmX.js";import{T as h}from"./Toolbar-Ct1GeDiF.js";import{B as I}from"./BookmarkModal-B0SNrqVR.js";import{u as C}from"./useInboxLayout-aTMhN7Fo.js";import{u as y}from"./useAccountMenu-DH_uDlvw.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-BuyqF7N7.js";import"./Bell-tSxvv-DT.js";import"./Bookmark-iyvTLRn1.js";import"./ClockDashed-BwEwvzxz.js";import"./globalMenu-CJVtaHYf.js";import"./PersonCircle-D1N_Zkll.js";import"./Buildings2-CiElihRQ.js";import"./InboxFill-DdQzQf3V.js";import"./MenuGrid-BBaBRPnl.js";import"./MagnifyingGlass-B9ROce7O.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CehpgkJt.js";import"./Trash-CHAUBo2s.js";import"./useLayout-UHkRtp7j.js";import"./useLocale-C3N3Z8dH.js";import"./header-DbU6MXHE.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-Dl9kYrtG.js";import"./BookmarkSettingsItem-BB3I4-TW.js";import"./QueryLabel-CY-t9oti.js";import"./Plus-pL7jnNEo.js";import"./SettingsItemBase-d2dhZoiN.js";import"./ItemMedia-S1NQe1f5.js";import"./Avatar-BPO6N3F-.js";import"./AvatarGroup-DNmjudL0.js";import"./ChevronUp-CtUsy1Od.js";import"./ChevronDown-zL1wx2Nt.js";import"./ChevronRight-BCM_Z1ra.js";import"./ItemBase-Cw1k7C0r.js";import"./ItemLink-D7hiCXhF.js";import"./ItemControls-Dx3dH7IQ.js";import"./Badge-hfPD6Vnd.js";import"./Tooltip-BlAwg2U9.js";import"./Typography-BLs5c8nR.js";import"./useHighlightedText-CsaUQIH0.js";import"./ContextMenu-CLZyCpz4.js";import"./useDropdownMenuController-B8Vf-kDw.js";import"./useIsDesktop-xfr2oU5D.js";import"./Dropdown-CZ81h98v.js";import"./SearchField-BEiaQISt.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-Cff8NVPi.js";import"./MenuListDivider-D03-Eqs2.js";import"./MenuItem-DInoaT8d.js";import"./CheckboxUncheckedIcon-D-aCxmxL.js";import"./RadioUncheckedIcon-DHMxbvQQ.js";import"./ItemLabel-B7pdxep6.js";import"./FieldBase-BIsakKL-.js";import"./Field-CM0Dczib.js";import"./Label-CwC2S4wO.js";import"./Input-CSo2fHRf.js";import"./InformationSquare-Ca04FoCH.js";import"./Pencil-DuOtoSJX.js";import"./SkipLink-CXMXoC49.js";import"./CookieBanner-fPIwNqD2.js";import"./Link-D_6DCMDk.js";import"./Banner-DrR_pL8Q.js";import"./GlobalHeader-1fBySME6.js";import"./GlobalAccountButton-CqK6BwCi.js";import"./Enter-C5WBQ_M6.js";import"./GlobalMenuButton-Cu7v_HvH.js";import"./MenuHamburger-Bnu-_vmX.js";import"./AccountSelector-CdVywCMg.js";import"./Switch-cLwQQ6no.js";import"./AccountMenu-eguA7SrS.js";import"./GlobalMenu-DUcvY2Qi.js";import"./Checkmark-D9ri0wos.js";import"./ArrowUndo-BorxTMM7.js";import"./Globe-M8GEbKVB.js";import"./BreadcrumbsLink-DxLcUjYY.js";import"./ArrowRight-BuQErtRv.js";import"./Footer-DWg7o9Sj.js";import"./Flex-CL8_e7DT.js";import"./ButtonGroup-D2gCAdmZ.js";import"./ButtonGroupDivider-BA8Y9QUh.js";import"./ChevronUpDown-HWLvja21.js";import"./ToolbarMenu-BVnWgOsr.js";import"./ToolbarSearch-DRqWOw0I.js";import"./SettingsModal-Du9L-79c.js";import"./ModalBody-D3JsUT3Y.js";import"./Section-CbSifW_U.js";import"./ButtonLabel-zFWMLVEb.js";import"./TextField-Dk-bjCOe.js";import"./inboxMenu-CaMWrlu1.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
