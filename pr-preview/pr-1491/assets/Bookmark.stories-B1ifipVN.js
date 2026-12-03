var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-D0AVSsIM.js";import{u as j}from"./useProfileLayout-BjIuGKcF.js";import{u as g,B as x}from"./useBookmarks-D8EqYpTO.js";import{L as k}from"./Layout-Bhl1JQVX.js";import{P as b}from"./PageBase-DyDFeXLq.js";import{H as m}from"./Heading-DzNY6hRR.js";import{T as h}from"./Toolbar-n_IEPLJq.js";import{B as I}from"./BookmarkModal-JA6QJjpx.js";import{u as C}from"./useInboxLayout-CGEOWdp8.js";import{u as y}from"./useAccountMenu-Ba08AJrR.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-YTit9dbP.js";import"./Bell-TyI_wn4s.js";import"./Bookmark-CaznkVWt.js";import"./ClockDashed-DvBuZnAW.js";import"./localeSwitcher-kgbhMKGJ.js";import"./InboxFill-CCxeGR73.js";import"./PersonGroup-DG8K0qnB.js";import"./MenuGrid-F5PoGjTY.js";import"./MagnifyingGlass-CPc5kIN1.js";import"./Buildings2-C1O-yBhq.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CxoYTapv.js";import"./Trash-B_BgNJxp.js";import"./useLayout-F9pb0wNS.js";import"./useLocale-DR8--olg.js";import"./header-DAlu4hHJ.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-B7wf7qUu.js";import"./BookmarkSettingsItem-g1vyEtfK.js";import"./QueryLabel-BmAfWQEO.js";import"./Plus-DhMS5JCw.js";import"./SettingsItemBase-Cn0K-quC.js";import"./ItemMedia-2Ju-ye6a.js";import"./Avatar-BrHKixfg.js";import"./AvatarGroup-DBXe_5a3.js";import"./ChevronUp-D7cQ_jlS.js";import"./ChevronDown-B4wtr0Bl.js";import"./ChevronRight-Bsq0_UBG.js";import"./ItemBase-DdQYQrcN.js";import"./ItemLink-BWBcY0QC.js";import"./ItemControls-Ce5s5cuG.js";import"./Badge-BfMQ_pNZ.js";import"./Tooltip-1CbRJbcx.js";import"./Typography-Bg4MfwXH.js";import"./useHighlightedText-S41AchPC.js";import"./ContextMenu-BPGD0HdM.js";import"./useDropdownMenuController-DdCk2Foo.js";import"./useIsDesktop-BgH5MKYX.js";import"./Dropdown-B5z3crhq.js";import"./SearchField-D3uBw2oe.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BtapDzdC.js";import"./MenuListDivider-CzJLhTWM.js";import"./MenuItem-COEIlTu4.js";import"./CheckboxUncheckedIcon-Cm90Hh4s.js";import"./RadioUncheckedIcon-BmOe51uF.js";import"./ItemLabel-DlyOcro8.js";import"./FieldBase-DYdly_pT.js";import"./Field-CDKd5Nzp.js";import"./Label-BBv5ubHY.js";import"./Input-CYXNDAge.js";import"./InformationSquare-6ro7vjFy.js";import"./Pencil-D4G9ciNU.js";import"./SkipLink-D4AX_q2k.js";import"./CookieBanner-DHmwbsB8.js";import"./Link-B2vmwxD0.js";import"./Banner-CEWaHPhL.js";import"./GlobalHeader-DZlYEVmJ.js";import"./GlobalAccountButton-BHNfmgrM.js";import"./Enter-BMGMIOTK.js";import"./GlobalMenuButton-n1pUXdk8.js";import"./MenuHamburger-6iY_TySp.js";import"./AccountSelector-Dc2LdUMY.js";import"./Switch-BsREQKdF.js";import"./AccountMenu-C6hBUrhX.js";import"./GlobalMenu-BbeTMXwg.js";import"./Checkmark-D8PsyQlE.js";import"./ArrowUndo-DDYOT0Zw.js";import"./Globe-BORuI1QP.js";import"./BreadcrumbsLink-CrF354hp.js";import"./ArrowRight-DXei6--s.js";import"./Footer-DZ8WSNFq.js";import"./Flex-UNZ9vlnh.js";import"./ButtonGroup-CmuOQBqc.js";import"./ButtonGroupDivider-B5RWgZWC.js";import"./ChevronUpDown-Bae5cZmT.js";import"./ToolbarMenu-CcRD50C1.js";import"./ToolbarSearch-BUbRDWjo.js";import"./SettingsModal-BX4wUlgq.js";import"./ModalBody-BR5nPH8C.js";import"./Section-B_Hrbem9.js";import"./ButtonLabel-C8A0haf0.js";import"./TextField-d0zszkAk.js";import"./inboxMenu-BRIEBcKi.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
