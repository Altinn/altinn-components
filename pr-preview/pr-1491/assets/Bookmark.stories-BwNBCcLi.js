var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-DLfOOWTo.js";import{u as j}from"./useProfileLayout-w0okmzyS.js";import{u as g,B as x}from"./useBookmarks-CUq_6evD.js";import{L as k}from"./Layout-BTzWXfLG.js";import{P as b}from"./PageBase--cOaQl4b.js";import{H as m}from"./Heading-bAQlfKwH.js";import{T as h}from"./Toolbar-D2ePb9Pt.js";import{B as I}from"./BookmarkModal-BwcR6ABX.js";import{u as C}from"./useInboxLayout-C2pe_Gim.js";import{u as y}from"./useAccountMenu-B2DiiqSN.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-DSPDsz2d.js";import"./Bell-CuiftHBe.js";import"./Bookmark-BNe68UCv.js";import"./ClockDashed-C-xV5Lua.js";import"./localeSwitcher-C4Vqrlxm.js";import"./InboxFill-CPveyGqm.js";import"./PersonGroup-BO0sH4Fa.js";import"./MenuGrid-DZHv46E0.js";import"./MagnifyingGlass-D0rmuYAE.js";import"./Buildings2-B8PNIsZY.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DGFtxfW5.js";import"./Trash-CnzACRv1.js";import"./useLayout-D2kaSzfp.js";import"./useLocale-CK_GgdQ6.js";import"./header-COqX0woz.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-QnBq3Cxf.js";import"./BookmarkSettingsItem-CkcT1lz3.js";import"./QueryLabel-tpRR9kR4.js";import"./Plus-DxIkfJTn.js";import"./SettingsItemBase-757WBBfH.js";import"./ItemMedia-C-jCNWZs.js";import"./Avatar-D9eLnEF_.js";import"./AvatarGroup-BsZkzLry.js";import"./ChevronUp-Diaf7QXs.js";import"./ChevronDown-CuygqXBG.js";import"./ChevronRight-DmWnGY6n.js";import"./ItemBase-D-gZfrxW.js";import"./ItemLink-I9jdUoF3.js";import"./ItemControls-B-UEFAL4.js";import"./Badge-BwbemHH6.js";import"./Tooltip-CJyjWeyZ.js";import"./Typography-GQNxs2Vn.js";import"./useHighlightedText-D_NoUF1q.js";import"./ContextMenu-BXrWMzCb.js";import"./useDropdownMenuController-BlPS2ErQ.js";import"./useIsDesktop-DXa51utF.js";import"./Dropdown-CWqVBjVB.js";import"./SearchField-DGV22b5z.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BZTLUmfu.js";import"./MenuListDivider-sF-kGarB.js";import"./MenuItem-wuOZk8N2.js";import"./CheckboxUncheckedIcon-DyYULFBn.js";import"./RadioUncheckedIcon-D-OpABPE.js";import"./ItemLabel-DZ7lG8ES.js";import"./FieldBase-DToyecXt.js";import"./Field-Bz_pfbKc.js";import"./Label-CdxN8hgX.js";import"./Input-qvejBfuA.js";import"./InformationSquare-BYcAZg4a.js";import"./Pencil-DzNBllQu.js";import"./SkipLink-CXNHxaz7.js";import"./CookieBanner-CeozJPgh.js";import"./Link-Cd0OSgzx.js";import"./Banner-B3hYhzVD.js";import"./GlobalHeader-BbqM9V8r.js";import"./GlobalAccountButton-BldcOCAf.js";import"./Enter-qvSReCk4.js";import"./GlobalMenuButton-BC_jODi4.js";import"./MenuHamburger-BkPXG8ES.js";import"./AccountSelector-a5bTgaKg.js";import"./Switch-DOfQ4vKR.js";import"./AccountMenu-CEHYJ0L9.js";import"./GlobalMenu-C8h7LMTi.js";import"./Checkmark-BPPNTJfB.js";import"./ArrowUndo-D7D2pzp0.js";import"./Globe-C0al3WSP.js";import"./BreadcrumbsLink-Cs3x2lAM.js";import"./ArrowRight-9VIoA0iB.js";import"./Footer-Bbd-VJfD.js";import"./Flex-BxVcQd-l.js";import"./ButtonGroup-DIsiDY8z.js";import"./ButtonGroupDivider-BEjTqTKj.js";import"./ChevronUpDown-BhcJR7jj.js";import"./ToolbarMenu-m3hEjhMT.js";import"./ToolbarSearch-Cgz_c8W0.js";import"./SettingsModal-DGzBho8f.js";import"./ModalBody-DZDQZIwp.js";import"./Section-DwXamR-N.js";import"./ButtonLabel-BLu3cfR7.js";import"./TextField-BpYGPNne.js";import"./inboxMenu-qbORmPRL.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
