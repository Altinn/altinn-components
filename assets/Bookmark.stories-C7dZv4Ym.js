var B=Object.defineProperty;var t=(s,e)=>B(s,"name",{value:e,configurable:!0});import{a8 as o}from"./iframe-NUgjkEfS.js";import{u as S}from"./useProfileLayout-DXAezqJB.js";import{u as g,B as x}from"./useBookmarks-MReh3YuH.js";import{L as k}from"./Layout-Dxh3XkP8.js";import{P as b}from"./PageBase-BYmpm4Uu.js";import{H as m}from"./Heading-d3RSuiX9.js";import{T as h}from"./Toolbar-CGpBgpkP.js";import{B as I}from"./BookmarkModal-DskbnbmL.js";import{u as C}from"./useInboxLayout-BUa21aog.js";import{u as j}from"./useAccountMenu-CFgyV6gC.js";import"./preload-helper-Cc2_yIPf.js";import"./Heart-CaJSd1aV.js";import"./Bell-Bo_TnSUq.js";import"./Bookmark-BtuCAKcH.js";import"./ClockDashed-D6tnqDWs.js";import"./localeSwitcher-BchSFRwE.js";import"./InboxFill--qUFturv.js";import"./PersonCircle-BhMFsPyQ.js";import"./MenuGrid-D_dz7j0g.js";import"./MagnifyingGlass-BC4jF4Uc.js";import"./Buildings2-DJouzgi2.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BQT9-s8T.js";import"./Trash-BldQHMtN.js";import"./useLayout-D7Tt1jIJ.js";import"./useLocale-JlLX36gl.js";import"./header-CeyVrWSz.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-C7mSJ7lv.js";import"./BookmarkSettingsItem-D3JynE_q.js";import"./QueryLabel-Dj-I3Hws.js";import"./Plus-BYzZVr1U.js";import"./SettingsItemBase-HDY4S3EY.js";import"./ItemMedia-Bgabe5ON.js";import"./Avatar-C8SwabH6.js";import"./AvatarGroup-hrZLGGEc.js";import"./ChevronUp-Dn08ugOT.js";import"./ChevronDown-CEg4yjmw.js";import"./ChevronRight-Cg1PahcP.js";import"./ItemBase-eE6nsNLC.js";import"./ItemLink-CUn1Oz7J.js";import"./ItemControls-B8MrLqtS.js";import"./Badge-DW7koyh7.js";import"./Tooltip-bKI3Umme.js";import"./Typography-CSSXHaNh.js";import"./useHighlightedText-ByNGSwkh.js";import"./ContextMenu-T4H8DVSx.js";import"./useDropdownMenuController-CBBPGkCB.js";import"./useIsDesktop-MlK0qqo3.js";import"./Dropdown-BJTSejfG.js";import"./SearchField-N1D3Iu2r.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DpiwruIN.js";import"./MenuListDivider-DZl0tQTO.js";import"./MenuItem-DrCtN3b1.js";import"./CheckboxUncheckedIcon-DmFbE4M3.js";import"./RadioUncheckedIcon-D58afQv-.js";import"./ItemLabel-WgSgMnLb.js";import"./FieldBase-CzMX2mGZ.js";import"./Field-D7-sn36u.js";import"./Label-BJkq0EFz.js";import"./Input-Cg0dN_Xx.js";import"./InformationSquare-BCQfDW--.js";import"./Pencil-FMvh9BpU.js";import"./SkipLink-D02Q7Ka3.js";import"./CookieBanner-DBcBFyDF.js";import"./Link-Bez7RvHQ.js";import"./Banner-BjoKuOPt.js";import"./GlobalHeader-DZ4YznHp.js";import"./GlobalAccountButton-Z-LtGK_J.js";import"./Enter-CokcuBsr.js";import"./GlobalMenuButton-DOzbOno2.js";import"./MenuHamburger-BC5k5otd.js";import"./AccountSelector-Bq-1IGBV.js";import"./Switch-BlgXKCG5.js";import"./AccountMenu-D0X8Bh1G.js";import"./GlobalMenu-yquoLmux.js";import"./Checkmark-Cy4k1I6v.js";import"./ArrowUndo-CqLv9w3I.js";import"./Globe-DyIrMOeX.js";import"./BreadcrumbsLink-BXfUheq_.js";import"./ArrowRight-BnaPkrv3.js";import"./Footer-Cy_CtihW.js";import"./Flex-DqLYSz6W.js";import"./ButtonGroup-BfDfW5XL.js";import"./ButtonGroupDivider-IseHpXSa.js";import"./ChevronUpDown-DBQzMJqp.js";import"./ToolbarMenu-BTI3gZW7.js";import"./ToolbarSearch-DCV6rRwy.js";import"./SettingsModal-Ck9o2c-C.js";import"./ModalBody-CLsYMzVF.js";import"./Section-BHP2dbef.js";import"./ButtonLabel-CQWHvF7g.js";import"./TextField-9ogVVyB0.js";import"./inboxMenu-DwoB5TbN.js";import"./HeartFill-DJU-Qvdg.js";const Ce={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=j({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),f=n&&p.find(y=>y.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...f,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),c=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),u=t(()=>{const s=S({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings");d.__docgenInfo={description:"",methods:[],displayName:"InboxSingleAccount"};c.__docgenInfo={description:"",methods:[],displayName:"InboxAllAccounts"};u.__docgenInfo={description:"",methods:[],displayName:"BookmarkSettings"};const Le=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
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
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => {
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
}`,...u.parameters?.docs?.source}}};export{u as BookmarkSettings,c as InboxAllAccounts,d as InboxSingleAccount,Le as __namedExportsOrder,Ce as default};
