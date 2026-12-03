var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-DIxE6sJN.js";import{u as j}from"./useProfileLayout-S72eYLQ8.js";import{u as g,B as x}from"./useBookmarks-gQq6KAqu.js";import{L as k}from"./Layout-DHoznlcS.js";import{P as b}from"./PageBase-BDCi8042.js";import{H as m}from"./Heading-JPO-6hug.js";import{T as h}from"./Toolbar-liJLkk2M.js";import{B as I}from"./BookmarkModal-CbnOmygb.js";import{u as C}from"./useInboxLayout-Bn1t0eJY.js";import{u as y}from"./useAccountMenu-BMeU_qgY.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-Dc_5Hyi7.js";import"./Bell-DQ-yU0ll.js";import"./Bookmark-BYLYMVBd.js";import"./ClockDashed-CxW07DIH.js";import"./globalMenu-BqMnasj9.js";import"./PersonCircle-CFJxMeWa.js";import"./Buildings2-DpmTEjct.js";import"./InboxFill-BjoP5SHb.js";import"./MenuGrid-CNlsgRCV.js";import"./MagnifyingGlass-B6lLl18c.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-vBDCQKiN.js";import"./Trash-50ADY9LI.js";import"./useLayout-CT5HAVLY.js";import"./useLocale-BJ3DONri.js";import"./header-CA8JB2_Z.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-C2hva4q5.js";import"./BookmarkSettingsItem-C6GO7cCb.js";import"./QueryLabel-r0d2I3FA.js";import"./Plus-DMXURPUI.js";import"./SettingsItemBase-xqBkHHDb.js";import"./ItemMedia-PeuHYno7.js";import"./Avatar-C4R2Z1OO.js";import"./AvatarGroup-BZNX09N3.js";import"./ChevronUp-4A_vqTBa.js";import"./ChevronDown-B0FZ88-g.js";import"./ChevronRight-qfI7vi8E.js";import"./ItemBase-CjzNkKSg.js";import"./ItemLink-V7wUQzfa.js";import"./ItemControls-D0tQSuZO.js";import"./Badge-ZlMn5j51.js";import"./Tooltip-B3sX1IdE.js";import"./Typography-noJrwSoq.js";import"./useHighlightedText-CHerhJRE.js";import"./ContextMenu-CY1XZTTl.js";import"./useDropdownMenuController-D7Up5K9_.js";import"./useIsDesktop-CdH-T5yx.js";import"./Dropdown-CsdWNmun.js";import"./SearchField-CxfZ9jBc.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-KtEBAQWS.js";import"./MenuListDivider-D4X4aEwM.js";import"./MenuItem-XDy4eHAx.js";import"./CheckboxUncheckedIcon-CjIw9U-3.js";import"./RadioUncheckedIcon-DQrXauJv.js";import"./ItemLabel-Nes8ktrT.js";import"./FieldBase-CiIjOp4M.js";import"./Field-DniVPZ1n.js";import"./Label-CbZA5dIm.js";import"./Input-G8XgHgRJ.js";import"./InformationSquare-hgd4KLcH.js";import"./Pencil-CJtLnA-S.js";import"./SkipLink-BdzOiqKe.js";import"./CookieBanner-C9W3g5Ip.js";import"./Link-Dxo2XmWe.js";import"./Banner-Cz0l0Js8.js";import"./GlobalHeader-Dwu9y8rF.js";import"./GlobalAccountButton-DRVmPclO.js";import"./Enter-mWK2DrqP.js";import"./GlobalMenuButton-Bvw0H3Ps.js";import"./MenuHamburger-CQJdYaSF.js";import"./AccountSelector-BMod_trz.js";import"./Switch-6JegDBfI.js";import"./AccountMenu-CyUSGtIo.js";import"./GlobalMenu-CKEj37ED.js";import"./Checkmark-CWn922Yx.js";import"./ArrowUndo-B3LJqClj.js";import"./Globe-D0ROy911.js";import"./BreadcrumbsLink-B1NKlh9l.js";import"./ArrowRight-BhHizxF4.js";import"./Footer-B9cFO1HB.js";import"./Flex-B6lWoUZd.js";import"./ButtonGroup-We6ZulBQ.js";import"./ButtonGroupDivider-mER39yl8.js";import"./ChevronUpDown-mY485Bfu.js";import"./ToolbarMenu-BOhzY0_i.js";import"./ToolbarSearch-Dpc14HpQ.js";import"./SettingsModal-DjM8iRID.js";import"./ModalBody-DaxS-pl-.js";import"./Section-CgF5zl0I.js";import"./ButtonLabel-V22ciRfd.js";import"./TextField-C4lLT7Fk.js";import"./inboxMenu-DGbgJZCY.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
