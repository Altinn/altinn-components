var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-DE3weNsq.js";import{u as j}from"./useProfileLayout-BibZKrUa.js";import{u as g,B as x}from"./useBookmarks-7m7KRnu8.js";import{L as k}from"./Layout-BHUHhoCm.js";import{P as b}from"./PageBase-DufkiSH0.js";import{H as m}from"./Heading-zLtUPi2J.js";import{T as h}from"./Toolbar-DN0-N8FA.js";import{B as I}from"./BookmarkModal-5nNECMDh.js";import{u as C}from"./useInboxLayout-DEP-f7O1.js";import{u as y}from"./useAccountMenu-BRnydF2j.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-B_sXYP3D.js";import"./Bell-HRf296ku.js";import"./Bookmark-D77739h9.js";import"./ClockDashed-BEan1ehN.js";import"./globalMenu-FAjMqqIl.js";import"./PersonCircle-CfQxzFbe.js";import"./Buildings2-DTJtkzVY.js";import"./InboxFill-DlZ7FrYF.js";import"./MenuGrid-D-gvcA9u.js";import"./MagnifyingGlass-C0zvfZgq.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BOfXA3mZ.js";import"./Trash-DnMN0oUL.js";import"./useLayout-S32HNyLK.js";import"./useLocale-o9Hf3VN5.js";import"./header-C8cnYqJp.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-CVt8vmOd.js";import"./BookmarkSettingsItem-DlQ4QvgX.js";import"./QueryLabel-DTBjUtyI.js";import"./Plus-Dt2DUbQi.js";import"./SettingsItemBase-Bz2BRNhS.js";import"./ItemMedia-S1C1-pF3.js";import"./Avatar-uDpqu9cc.js";import"./AvatarGroup-BuRR-Dp6.js";import"./ChevronUp-C4UOaxRZ.js";import"./ChevronDown-CvL1u-l_.js";import"./ChevronRight-CSIQk79Y.js";import"./ItemBase-CNNJQeku.js";import"./ItemLink-DbBlsqPk.js";import"./ItemControls-0DSDpvJA.js";import"./Badge-DY_rRxpo.js";import"./Tooltip-C7SBaYw0.js";import"./Typography-BkwdneDT.js";import"./useHighlightedText-qT0c7sgl.js";import"./ContextMenu-CqFejv4o.js";import"./useDropdownMenuController-3KXcoxqO.js";import"./useIsDesktop-BS8obDYG.js";import"./Dropdown-BprWOT_6.js";import"./SearchField-Dg7isE39.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-V0OKf2R2.js";import"./MenuListDivider-0ula68mm.js";import"./MenuItem-CLWIbR5R.js";import"./CheckboxUncheckedIcon-Eu9Jlwmt.js";import"./RadioUncheckedIcon-CuJ_ctOw.js";import"./ItemLabel-Bbca2Ii_.js";import"./FieldBase-DwH3rFVH.js";import"./Field-C7uxgCv-.js";import"./Label-DXLgP04D.js";import"./Input-fUqQbCkm.js";import"./InformationSquare-WRPWp7dH.js";import"./Pencil-IN7Phkvs.js";import"./SkipLink-BDtIIdh4.js";import"./CookieBanner-D3wORu-v.js";import"./Link-DRNSe2T4.js";import"./Banner-B03zitMT.js";import"./GlobalHeader-q-gJAIlN.js";import"./GlobalAccountButton-DYKN0BNt.js";import"./Enter-D1NPKwDU.js";import"./GlobalMenuButton-7EhX-Ndi.js";import"./MenuHamburger-CjAMKKTM.js";import"./AccountSelector-yqCpKYYH.js";import"./Switch-vL5xq_yz.js";import"./AccountMenu--KhY8ewH.js";import"./GlobalMenu-B3HqWE8V.js";import"./Checkmark-VIhMJz8h.js";import"./ArrowUndo-DuVZYU2l.js";import"./Globe-VfV8mpXE.js";import"./BreadcrumbsLink-D9jg5Nks.js";import"./ArrowRight--_M8on4Q.js";import"./Footer-I12P0J_g.js";import"./Flex-CkyGYmDm.js";import"./ButtonGroup-BNIdqlLQ.js";import"./ButtonGroupDivider-CmXTu_u4.js";import"./ChevronUpDown-T8JlnX_O.js";import"./ToolbarMenu-Bb5ww8co.js";import"./ToolbarSearch-BbliLRMO.js";import"./SettingsModal-CMbV7YZa.js";import"./ModalBody-CG9KvqNG.js";import"./Section-BCqd4nPP.js";import"./ButtonLabel-C78m1NGa.js";import"./TextField-Cqe8djv2.js";import"./inboxMenu-B1kVyTQi.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
