var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-B6iwKedt.js";import{u as j}from"./useProfileLayout-BvayBa0i.js";import{u as g,B as x}from"./useBookmarks-Bzb80yiz.js";import{L as k}from"./Layout-Bpa11Nmr.js";import{P as b}from"./PageBase-DktBXNCt.js";import{H as m}from"./Heading-BebmQBgg.js";import{T as h}from"./Toolbar-C7D7SSHe.js";import{B as I}from"./BookmarkModal-CPgsCw3h.js";import{u as C}from"./useInboxLayout-BAjTtufj.js";import{u as y}from"./useAccountMenu-Di91G1MO.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-DkBsRG6Z.js";import"./Bell-BR23vDQj.js";import"./Bookmark-DPK4VMOX.js";import"./ClockDashed-Bbl6g8Pp.js";import"./globalMenu-ysUwDSv6.js";import"./PersonCircle-Ix0yht09.js";import"./Buildings2-CDYYocNU.js";import"./InboxFill-DVL-BwEG.js";import"./MenuGrid-OqbjgQMx.js";import"./MagnifyingGlass-BIlR2xci.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-eu862iXM.js";import"./Trash-El968SM3.js";import"./useLayout-Cbf3Fx6P.js";import"./useLocale-ClatqRGD.js";import"./header-Cr4woWq8.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-BQk-oRNT.js";import"./BookmarkSettingsItem-CX_4M9S5.js";import"./QueryLabel-Cz8rccqD.js";import"./Plus-CoTz8FZC.js";import"./SettingsItemBase-Mfhg9Cbm.js";import"./ItemMedia-BWEUuc1i.js";import"./Avatar-5ivDjl-K.js";import"./AvatarGroup-dqyCW4BS.js";import"./ChevronUp-BQ9DcBr2.js";import"./ChevronDown-BaHsEhD6.js";import"./ChevronRight-Cdc7z9z8.js";import"./ItemBase-CwFY-JgJ.js";import"./ItemLink-BDEqQp5s.js";import"./ItemControls-DH1Ow-iH.js";import"./Badge-CIk8bY_6.js";import"./Tooltip-DGGcDpA_.js";import"./Typography-BHUkz2b-.js";import"./useHighlightedText-BHdvJxgd.js";import"./ContextMenu-Dx72JB1z.js";import"./useDropdownMenuController-CZAYwR-D.js";import"./useIsDesktop-D7Cs0yoo.js";import"./Dropdown-BFfJqTmu.js";import"./SearchField-dRxBYohk.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-CMmRee70.js";import"./MenuListDivider-BsXKLt7q.js";import"./MenuItem-B-sB76nL.js";import"./CheckboxUncheckedIcon-Circa_tP.js";import"./RadioUncheckedIcon-DItC03dI.js";import"./ItemLabel-qWQOuqYj.js";import"./FieldBase-DMZKi0Lq.js";import"./Field-DfoZn5zL.js";import"./Label-CqCTJGli.js";import"./Input-bLCZsqVX.js";import"./InformationSquare-uNX7EDFk.js";import"./Pencil-DBaYswRm.js";import"./SkipLink-JJwGYzuR.js";import"./CookieBanner-SaGQ6J0i.js";import"./Link-KvPHahzh.js";import"./Banner-W9EY5kMJ.js";import"./GlobalHeader-CKDOVuQg.js";import"./GlobalAccountButton-DhJ-RBoF.js";import"./Enter-CWMD_-HT.js";import"./GlobalMenuButton-DVSobF7R.js";import"./MenuHamburger-X3XlPjFr.js";import"./AccountSelector-DR7gnYKo.js";import"./Switch-DDuKAw-P.js";import"./AccountMenu-CdLF_px2.js";import"./GlobalMenu-BsJOTM1z.js";import"./Checkmark-DVod6IiR.js";import"./ArrowUndo-CuQf8zo3.js";import"./Globe-CfOuLKi4.js";import"./BreadcrumbsLink-swE0O2Ba.js";import"./ArrowRight-CbG3UiBr.js";import"./Footer-CWYXlIa_.js";import"./Flex-y3-eMD-G.js";import"./ButtonGroup-n7dNRCUp.js";import"./ButtonGroupDivider-7XaE_PTg.js";import"./ChevronUpDown-uYvnZVVl.js";import"./ToolbarMenu-CMIZ8iiR.js";import"./ToolbarSearch-CDaLXPED.js";import"./SettingsModal-ZcI-Xae2.js";import"./ModalBody-DY09ZBl_.js";import"./Section-DoMk1D1b.js";import"./ButtonLabel-XeVB0QTT.js";import"./TextField-p8KrgaDJ.js";import"./inboxMenu-CAu1HSad.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
