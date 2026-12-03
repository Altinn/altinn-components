var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-CS2a31VR.js";import{u as j}from"./useProfileLayout-B7T1R7vU.js";import{u as g,B as x}from"./useBookmarks-DHcjpj6m.js";import{L as k}from"./Layout-dYNEF90t.js";import{P as b}from"./PageBase--gkyGPOh.js";import{H as m}from"./Heading-1pDV3dSx.js";import{T as h}from"./Toolbar-C8ocqr1V.js";import{B as I}from"./BookmarkModal-B36E7ALB.js";import{u as C}from"./useInboxLayout-BfkDCrzq.js";import{u as y}from"./useAccountMenu-Cj2HenWZ.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-Dbmg4M08.js";import"./Bell-DUbf8bF2.js";import"./Bookmark-DIcAjQ8N.js";import"./ClockDashed-DK0I8Hq2.js";import"./globalMenu-DOjW0MYA.js";import"./PersonCircle-FmCFCBx4.js";import"./Buildings2-DqobwE_E.js";import"./InboxFill-DekSYTeb.js";import"./MenuGrid-BdfyxmHl.js";import"./MagnifyingGlass-DyM0zQcd.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DS_A1Cz7.js";import"./Trash-DROnZ0ky.js";import"./useLayout-tsVjvQ99.js";import"./useLocale-DOxXmpo_.js";import"./header-CnrmZHYo.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-CCVX8wQh.js";import"./BookmarkSettingsItem-CuBWYpnW.js";import"./QueryLabel-D4kwFTh1.js";import"./Plus-ar2dVQ5X.js";import"./SettingsItemBase-CyW9DcNy.js";import"./ItemMedia-CXgNI3RQ.js";import"./Avatar-B7YTRPQT.js";import"./AvatarGroup-CtVgCRr4.js";import"./ChevronUp-BN3PlSJL.js";import"./ChevronDown-O2uTkpgu.js";import"./ChevronRight-QIAe1ayV.js";import"./ItemBase-Jq3hmsuI.js";import"./ItemLink-1SnQPWKs.js";import"./ItemControls-BruSQbB7.js";import"./Badge-CB_RsKFM.js";import"./Tooltip-D78uT3uj.js";import"./Typography-BLsyzTEk.js";import"./useHighlightedText-r3TdoBh6.js";import"./ContextMenu-oacGvjc-.js";import"./useDropdownMenuController-DDcLAPx4.js";import"./useIsDesktop-5jh3v3no.js";import"./Dropdown-B27qmHm4.js";import"./SearchField-D6ewJEq_.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-C--FMvvO.js";import"./MenuListDivider-C5vk67JO.js";import"./MenuItem-Da6o3Lh-.js";import"./CheckboxUncheckedIcon-Xn3Phoo5.js";import"./RadioUncheckedIcon-BOpcVtGN.js";import"./ItemLabel-DdXa5IgR.js";import"./FieldBase-B2bx557g.js";import"./Field-VQIQBcxE.js";import"./Label-CPnyaMWI.js";import"./Input-Dn9WGicS.js";import"./InformationSquare-CxRWPv8J.js";import"./Pencil-LWjAQCsQ.js";import"./SkipLink-CmT70oxX.js";import"./CookieBanner-b4gY-hzu.js";import"./Link-CPPBrRAh.js";import"./Banner-Cwr3L5Rp.js";import"./GlobalHeader-C-hdtY81.js";import"./GlobalAccountButton-CdZHjCWV.js";import"./Enter-CW-Un4KN.js";import"./GlobalMenuButton-t_UaxU8Z.js";import"./MenuHamburger-CdGd6NxF.js";import"./AccountSelector-DIHykwiH.js";import"./Switch-e_x4d85n.js";import"./AccountMenu-CDE1Hmri.js";import"./GlobalMenu-CqEv-iAW.js";import"./Checkmark-BAET6CfA.js";import"./ArrowUndo-tfdS1b9z.js";import"./Globe-DGUYFJIO.js";import"./BreadcrumbsLink-8voOgLGc.js";import"./ArrowRight-qKS9gwQK.js";import"./Footer-1oZ22Zbm.js";import"./Flex-ujql-u-R.js";import"./ButtonGroup-Dho5rxXI.js";import"./ButtonGroupDivider-BY81H6IH.js";import"./ChevronUpDown-ImwUv-If.js";import"./ToolbarMenu-BGHBDeXB.js";import"./ToolbarSearch-DZlH07Q9.js";import"./SettingsModal-BulgJXkE.js";import"./ModalBody-CBhu1EUU.js";import"./Section-BVrInjem.js";import"./ButtonLabel-C6qMJgSE.js";import"./TextField-BKtKNnrY.js";import"./inboxMenu-wmxgn8o1.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
