var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-CkqiMQsv.js";import{u as j}from"./useProfileLayout-ClEFIi3D.js";import{u as g,B as x}from"./useBookmarks-D2p8fzbn.js";import{L as k}from"./Layout-DEjN0tsD.js";import{P as b}from"./PageBase-Cnz73VbH.js";import{H as m}from"./Heading-DwvmWq88.js";import{T as h}from"./Toolbar-Bi3joRsJ.js";import{B as I}from"./BookmarkModal-Cao629jA.js";import{u as C}from"./useInboxLayout-lXCWrMTi.js";import{u as y}from"./useAccountMenu-BWRS6KnI.js";import"./preload-helper-Cc2_yIPf.js";import"./Heart-BapdbkTe.js";import"./Bell-B5sYgFiE.js";import"./Bookmark-DLgBM-O5.js";import"./ClockDashed-WBip1EzS.js";import"./localeSwitcher-B8wvU9xC.js";import"./InboxFill-Dw2Lg_Oh.js";import"./PersonCircle-YyxtOc6c.js";import"./MenuGrid-Do_UXXV9.js";import"./MagnifyingGlass-Bshvr8IZ.js";import"./Buildings2-By0tVerA.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DnqC9zVk.js";import"./Trash-IWdnEFiH.js";import"./useLayout-GkH43isU.js";import"./useLocale-CBttvocc.js";import"./header-Cxd4UFbz.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-QWMPawDe.js";import"./BookmarkSettingsItem-DAo882j4.js";import"./QueryLabel-C9LTND8K.js";import"./Plus-D6nFeqgP.js";import"./SettingsItemBase-DgkyLGzr.js";import"./ItemMedia--1Jj_rai.js";import"./Avatar-DvNIU9bp.js";import"./AvatarGroup-Bhb4_dqz.js";import"./ChevronUp-DRst_cf3.js";import"./ChevronDown-do-xdBL7.js";import"./ChevronRight-Jp6UhnEM.js";import"./ItemBase-DOvT4Ny7.js";import"./ItemLink-vTMmuGYe.js";import"./ItemControls-CAAVfzkF.js";import"./Badge-Dbv9xWpo.js";import"./Tooltip-DsuQluvn.js";import"./Typography-7epzFWZS.js";import"./useHighlightedText-CF_je7cw.js";import"./ContextMenu-XUPKUaaO.js";import"./useDropdownMenuController-CaMtMQbm.js";import"./useIsDesktop-DVBb-A1H.js";import"./Dropdown-CsJi7u9B.js";import"./SearchField-DSYMQU3Q.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-pQV393xO.js";import"./MenuListDivider-BUodrDDz.js";import"./MenuItem-CXsZ53oR.js";import"./CheckboxUncheckedIcon-CtmeitPf.js";import"./RadioUncheckedIcon-BI-IHeMh.js";import"./ItemLabel-B4WFaZZx.js";import"./FieldBase-B7WAWfiy.js";import"./Field-jowCmO7C.js";import"./Label-CVdzzY85.js";import"./Input-DExISFx0.js";import"./InformationSquare-DQkLJ9QQ.js";import"./Pencil-CqA7NS-C.js";import"./SkipLink-BnZO355t.js";import"./CookieBanner-DMghVJwZ.js";import"./Link-Co_4jYrf.js";import"./Banner-y2F4wG8n.js";import"./GlobalHeader-B0eEMjsv.js";import"./GlobalAccountButton-IenBl6sO.js";import"./Enter-B-GUgg-G.js";import"./GlobalMenuButton-BAcRlvEz.js";import"./MenuHamburger-BDxXyer8.js";import"./AccountSelector-CSFtD3oP.js";import"./Switch-gUVlQRk8.js";import"./AccountMenu-4VF0d2Hf.js";import"./GlobalMenu-CNFFEuyT.js";import"./Checkmark-DjmCXQij.js";import"./ArrowUndo-D4hEP4LQ.js";import"./Globe-CswUHMd6.js";import"./BreadcrumbsLink-CfS0prpz.js";import"./ArrowRight-BGRxLMYg.js";import"./Footer-DVojsCro.js";import"./Flex-BPUfJbvq.js";import"./ButtonGroup-D3Pa3EBd.js";import"./ButtonGroupDivider-CHrSCbut.js";import"./ChevronUpDown-D_hQAh0X.js";import"./ToolbarMenu-COQMYq4e.js";import"./ToolbarSearch-BmDTVoRi.js";import"./SettingsModal-DYKX17f8.js";import"./ModalBody-wOoKBJui.js";import"./Section-D4ehU9d6.js";import"./ButtonLabel-DqYShlCq.js";import"./TextField-Blrs3hHZ.js";import"./inboxMenu-JPoHYS5j.js";import"./HeartFill-661mVyCj.js";const Ce={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Le=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
