var B=Object.defineProperty;var t=(s,e)=>B(s,"name",{value:e,configurable:!0});import{a8 as o}from"./iframe-JXjuslO6.js";import{u as S}from"./useProfileLayout-B_5MmYqu.js";import{u as g,B as x}from"./useBookmarks-NQDcNsP6.js";import{L as k}from"./Layout-Bmg6fpul.js";import{P as b}from"./PageBase-CsBmP37r.js";import{H as m}from"./Heading-D3a_4i8V.js";import{T as h}from"./Toolbar-DSm4Fn7s.js";import{B as I}from"./BookmarkModal-BtYvy_EV.js";import{u as C}from"./useInboxLayout-DXZykQzF.js";import{u as j}from"./useAccountMenu-CFP7Z2FD.js";import"./preload-helper-Cc2_yIPf.js";import"./Heart-DROBoUpm.js";import"./Bell-CZSXRtEg.js";import"./Bookmark-D7_BBsvq.js";import"./ClockDashed-7syg_ZLi.js";import"./localeSwitcher-a7zKiJcG.js";import"./InboxFill-bMjWcETc.js";import"./PersonCircle-BcmGvCP5.js";import"./MenuGrid-ICqAEk_7.js";import"./MagnifyingGlass-DBle2dXn.js";import"./Buildings2-0YKYX0im.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-P4L_HFFX.js";import"./Trash-DXHPdOqO.js";import"./useLayout-k-7hmzBp.js";import"./useLocale-DGDmbnq0.js";import"./header-ChDB730D.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-BMMDuDj9.js";import"./BookmarkSettingsItem-BnZ0caPC.js";import"./QueryLabel-Bn9EqLQg.js";import"./Plus-ClLCNCPE.js";import"./SettingsItemBase-B6gRP1eE.js";import"./ItemMedia-DEvg5-Jn.js";import"./Avatar-C9p6tSQ6.js";import"./AvatarGroup-FW6nVCDc.js";import"./ChevronUp-CKJ6CasO.js";import"./ChevronDown-uEuwFtvR.js";import"./ChevronRight-DoLJ3KTI.js";import"./ItemBase-CAx6j_iz.js";import"./ItemLink-BGGle_zO.js";import"./ItemControls-DqFrv48F.js";import"./Badge-NuUoPkqU.js";import"./Tooltip-BgIsr9PA.js";import"./Typography-JGGV451W.js";import"./useHighlightedText-D6WNaydW.js";import"./ContextMenu-BTr3ucko.js";import"./useIsDesktop-Bce6JmOo.js";import"./useDropdownMenuController-BcmrWzF7.js";import"./SearchField-Xq5gtN97.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DA7uA8Ss.js";import"./MenuListDivider-V3rUubFg.js";import"./MenuItem-DKGeMo2I.js";import"./CheckboxUncheckedIcon-B5VU4pxW.js";import"./RadioUncheckedIcon-CcE5aUYM.js";import"./ItemLabel-9kK1hOeM.js";import"./FieldBase-B5Q1vyIU.js";import"./Field-BDczon56.js";import"./Label-D-P0z4oY.js";import"./Input-DeNiUCHa.js";import"./InformationSquare-D2dqly8P.js";import"./Dropdown-DR668DZI.js";import"./Pencil-BlBfE63_.js";import"./SkipLink-BA29U24H.js";import"./CookieBanner-DmxxukDb.js";import"./Link-DTCxgTyo.js";import"./Banner-CVh88kW1.js";import"./GlobalHeader-BS0sEb8S.js";import"./GlobalAccountButton-BkiOLyV3.js";import"./Enter-DBpeFFLe.js";import"./GlobalMenuButton-156kzifm.js";import"./MenuHamburger-CvW5YFXG.js";import"./AccountSelector-BGE2rRfg.js";import"./Switch-CuEPR-Qw.js";import"./AccountMenu-ynuETer9.js";import"./GlobalMenu-BqFY_5BU.js";import"./Checkmark-pxF418J8.js";import"./ArrowUndo-CfO72vUg.js";import"./Globe-BoW0p9EU.js";import"./BreadcrumbsLink-Cp6DS22e.js";import"./ArrowRight-CjSakjNN.js";import"./Footer-BpYQGrID.js";import"./Flex-C37N_O5k.js";import"./ButtonGroup-C94HiW8A.js";import"./ButtonGroupDivider-BbRE0oQU.js";import"./ChevronUpDown-C2HbbWsx.js";import"./ToolbarMenu-CZat_Dve.js";import"./ToolbarSearch-CcT8w_8D.js";import"./SettingsModal-ClQambk-.js";import"./ModalBody-G2QScI-h.js";import"./Section-BhxivztD.js";import"./ButtonLabel-y7CZm1Zn.js";import"./TextField-FHirz-Xn.js";import"./inboxMenu-CXLfdKo9.js";import"./HeartFill-LcDeCpYq.js";const Ce={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=j({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),f=n&&p.find(y=>y.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...f,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),c=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),u=t(()=>{const s=S({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings");d.__docgenInfo={description:"",methods:[],displayName:"InboxSingleAccount"};c.__docgenInfo={description:"",methods:[],displayName:"InboxAllAccounts"};u.__docgenInfo={description:"",methods:[],displayName:"BookmarkSettings"};const Le=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
