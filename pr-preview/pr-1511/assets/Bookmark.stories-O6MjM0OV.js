var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-BhAxpwwN.js";import{u as j}from"./useProfileLayout-BqMtfSKo.js";import{u as g,B as x}from"./useBookmarks-BxwLPcvi.js";import{L as k}from"./Layout-uu51vwgF.js";import{P as b}from"./PageBase-f9t4se1g.js";import{H as m}from"./Heading-DBYMcYob.js";import{T as h}from"./Toolbar-D7m1Y47X.js";import{B as I}from"./BookmarkModal-BQdySU7P.js";import{u as C}from"./useInboxLayout-ZUGn2ObE.js";import{u as y}from"./useAccountMenu-BL_lTCHa.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-CmTLVZga.js";import"./Bell-D-UVJHpE.js";import"./Bookmark-D5JwWs5U.js";import"./ClockDashed-Bh-Vzfvp.js";import"./globalMenu-DYCFH3ks.js";import"./PersonCircle-DdGcP8ae.js";import"./Buildings2-G22MCKPS.js";import"./InboxFill-BbDn4x5X.js";import"./MenuGrid-CnZY2qFe.js";import"./MagnifyingGlass-Cm583tfe.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-D2ztmKNi.js";import"./Trash-uzN9XgeS.js";import"./useLayout-C9NfxyQQ.js";import"./useLocale-CSBgNC9g.js";import"./header-DEU9ZM5l.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-RlBuyGAx.js";import"./BookmarkSettingsItem-z5YUSzVP.js";import"./QueryLabel-Bas8O-x6.js";import"./Plus-CaNnYrpo.js";import"./SettingsItemBase-CgwErddq.js";import"./ItemMedia-CKxaYzQI.js";import"./Avatar-D1tediEs.js";import"./AvatarGroup-zgDfX9Aa.js";import"./ChevronUp-DFsfhgtd.js";import"./ChevronDown-B6bH2viv.js";import"./ChevronRight-BvjCdpjH.js";import"./ItemBase-Dsrk9gmI.js";import"./ItemLink-DR22Skwg.js";import"./ItemControls-BgBj9WEp.js";import"./Badge-fCjihXpC.js";import"./Tooltip-DrQTouNH.js";import"./Typography-Dxw402H9.js";import"./useHighlightedText-xGC5TId5.js";import"./ContextMenu-DzO1NjkI.js";import"./useDropdownMenuController-Dl-FnX5z.js";import"./useIsDesktop-D1tvvB2c.js";import"./Dropdown-lhnDSgFn.js";import"./SearchField-DJvIzKXl.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DtlGHvbM.js";import"./MenuListDivider-1oY0_8YY.js";import"./MenuItem-BS4adxBC.js";import"./CheckboxUncheckedIcon-Bg1jMx-3.js";import"./RadioUncheckedIcon-D1LxSpMT.js";import"./ItemLabel-BsdUlbvs.js";import"./FieldBase-Ce54exsC.js";import"./Field-NTx34InA.js";import"./Label-EZYoT7Nx.js";import"./Input-DTP9R3Ef.js";import"./InformationSquare-BSi_Tl5E.js";import"./Pencil-Dj5Ptmeb.js";import"./SkipLink-DZEDkh-v.js";import"./CookieBanner-CGKE61en.js";import"./Link-B7XLgrDN.js";import"./Banner-CU5XQCO2.js";import"./GlobalHeader-BH4ku91k.js";import"./GlobalAccountButton-B9KzloWf.js";import"./Enter-5lzaMMuX.js";import"./GlobalMenuButton-B6cjfyOM.js";import"./MenuHamburger--RXqtayy.js";import"./AccountSelector-_CPJuK0O.js";import"./Switch-BOt6kIuz.js";import"./AccountMenu-B64haJsa.js";import"./GlobalMenu-ByN3OtKT.js";import"./Checkmark--tiVqM0D.js";import"./ArrowUndo-kkHfDyOp.js";import"./Globe-B_jhAkqY.js";import"./BreadcrumbsLink-B0tHUWg4.js";import"./ArrowRight-Bg-cwEzP.js";import"./Footer-CpXVQe-E.js";import"./Flex-ygVVEuiF.js";import"./ButtonGroup-CqBFTh8e.js";import"./ButtonGroupDivider-B1IYZI5e.js";import"./ChevronUpDown-CwKJd7SV.js";import"./ToolbarMenu-CMBt0IzD.js";import"./ToolbarSearch-BDgI-fZ6.js";import"./SettingsModal-CgwlIpO8.js";import"./ModalBody-CE3ntHGy.js";import"./Section-Dm7XHRzb.js";import"./ButtonLabel-Cn5g93v5.js";import"./TextField-3mlAcsqY.js";import"./inboxMenu-CthO5GE5.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
