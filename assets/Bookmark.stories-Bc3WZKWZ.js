var B=Object.defineProperty;var t=(s,e)=>B(s,"name",{value:e,configurable:!0});import{a8 as o}from"./iframe-BzTadBdq.js";import{u as S}from"./useProfileLayout-BzhIgqTf.js";import{u as g,B as x}from"./useBookmarks-Cew2FyAH.js";import{L as k}from"./Layout-D9SI13wA.js";import{P as b}from"./PageBase-CbU31YQ3.js";import{H as m}from"./Heading-BITdvUGz.js";import{T as h}from"./Toolbar-1g94Brma.js";import{B as I}from"./BookmarkModal-CjJ2Wfv6.js";import{u as C}from"./useInboxLayout-Da6NUNYl.js";import{u as j}from"./useAccountMenu-Z9ZdHd-O.js";import"./preload-helper-Cc2_yIPf.js";import"./Heart-P-ahVE2s.js";import"./Bell-UK_DaHxU.js";import"./Bookmark-Do37yB6F.js";import"./ClockDashed-DDiTluts.js";import"./localeSwitcher-DNAc7RbJ.js";import"./InboxFill-BbKu7Z3F.js";import"./PersonCircle-BL8PKgmc.js";import"./MenuGrid-5BnBDgi7.js";import"./MagnifyingGlass-C0b0fYnc.js";import"./Buildings2-BDJ97IiU.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BNQmnO5o.js";import"./Trash-BLOrMhGD.js";import"./useLayout-DyNqcbTw.js";import"./useLocale-HzZ4QX19.js";import"./header-gYIdWjsD.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-BEgBWHZn.js";import"./BookmarkSettingsItem-BrXN3QWr.js";import"./QueryLabel-CExB0_j4.js";import"./Plus-CeEIA42K.js";import"./SettingsItemBase-C6rEBX-w.js";import"./ItemMedia-KpN8XAMp.js";import"./Avatar-B1bjREnU.js";import"./AvatarGroup-Cvx3p0Il.js";import"./ChevronUp--cSDqQKb.js";import"./ChevronDown-CQTTc4jo.js";import"./ChevronRight-CX1ZbGgp.js";import"./ItemBase-79oCCgQQ.js";import"./ItemLink-CD4HYHGc.js";import"./ItemControls-DBUVt_su.js";import"./Badge-CcmRIB2k.js";import"./Tooltip-BZdShAYi.js";import"./Typography-BuGsEQwU.js";import"./useHighlightedText-BLLPlp4i.js";import"./ContextMenu-0sz373MH.js";import"./useDropdownMenuController-D3OpFsVF.js";import"./useIsDesktop-Deb3ax5o.js";import"./Dropdown-DHRmFiqW.js";import"./SearchField-nWw5PXzq.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-S9Ob5Z_V.js";import"./MenuListDivider-Ctffnw_r.js";import"./MenuItem-Dok3SMMS.js";import"./CheckboxUncheckedIcon-CaZ75IHu.js";import"./RadioUncheckedIcon-D2az9edA.js";import"./ItemLabel-BUzchRbU.js";import"./FieldBase-BESwz8DA.js";import"./Field-BdhKfOzO.js";import"./Label-JBktm_6N.js";import"./Input-BEaeByHB.js";import"./InformationSquare-BkO1UQvQ.js";import"./Pencil-Bjknpf1x.js";import"./SkipLink-C2CsQ6tS.js";import"./CookieBanner-CEl3UjYQ.js";import"./Link-C8clj52M.js";import"./Banner-DE9_q0G2.js";import"./GlobalHeader-B7rvIb94.js";import"./GlobalAccountButton-BQ3gFY0c.js";import"./Enter-Df_H0HF6.js";import"./GlobalMenuButton-BEmfUxo2.js";import"./MenuHamburger-BV_fX_de.js";import"./AccountSelector-CuYFG4UD.js";import"./Switch-Ce1CAQ3n.js";import"./AccountMenu-DEURSQ1V.js";import"./GlobalMenu-C81RBog4.js";import"./Checkmark-BWELYfU0.js";import"./ArrowUndo-bmpp6L-2.js";import"./Globe-BrW_Xr8C.js";import"./BreadcrumbsLink-C_Uj9OXr.js";import"./ArrowRight-DMS12S8a.js";import"./Footer-BmmkeVO9.js";import"./Flex-B7J249iH.js";import"./ButtonGroup-FoJ9ZU9J.js";import"./ButtonGroupDivider-DcV6WXeQ.js";import"./ChevronUpDown-B7MDAN0T.js";import"./ToolbarMenu-BMdfUpWH.js";import"./ToolbarSearch-BhQIxkdI.js";import"./SettingsModal-CFQQPe0J.js";import"./ModalBody-CkNsrklp.js";import"./Section-DakZot5m.js";import"./ButtonLabel-7vmG44jB.js";import"./TextField-BtkYztTy.js";import"./inboxMenu-DnrUk7HK.js";import"./HeartFill-DffLMbwG.js";const Ce={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=j({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),f=n&&p.find(y=>y.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...f,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),c=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),u=t(()=>{const s=S({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings");d.__docgenInfo={description:"",methods:[],displayName:"InboxSingleAccount"};c.__docgenInfo={description:"",methods:[],displayName:"InboxAllAccounts"};u.__docgenInfo={description:"",methods:[],displayName:"BookmarkSettings"};const Le=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
