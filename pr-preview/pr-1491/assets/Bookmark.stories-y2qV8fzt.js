var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a6 as o}from"./iframe-BxWaoqj6.js";import{u as j}from"./useProfileLayout-B4pBGxy5.js";import{u as g,B as x}from"./useBookmarks-BtB4pAl8.js";import{L as k}from"./Layout-BBCJe8bW.js";import{P as b}from"./PageBase-CMxNmXUT.js";import{H as m}from"./Heading-CVggwL1y.js";import{T as I}from"./Toolbar-CvbmGu8F.js";import{B as h}from"./BookmarkModal-DsckXHyL.js";import{u as C}from"./useInboxLayout-BDyBHzp_.js";import{u as y}from"./useAccountMenu-CydVJZeO.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-BISH4QnJ.js";import"./Bell-BBOk3BBU.js";import"./Bookmark-DHSEHzZ-.js";import"./ClockDashed-CdkdkkbS.js";import"./localeSwitcher-3IA8nDUO.js";import"./InboxFill-3I4PISJj.js";import"./PersonGroup-DpxuUYrj.js";import"./MenuGrid-Dh4yoAK4.js";import"./MagnifyingGlass-CL1CHdMD.js";import"./Buildings2-DAiJeIgN.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-D5OVS1z4.js";import"./Trash-dpefkm4S.js";import"./useLayout--ymyu1s9.js";import"./useLocale-CRYuv3I8.js";import"./header-uluu3zWe.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-Dkf53BM9.js";import"./BookmarkSettingsItem-Aa1FYrUY.js";import"./QueryLabel-DWXFCo5j.js";import"./Plus-B3MDbgHw.js";import"./SettingsItemBase-DsVBDFqz.js";import"./ItemMedia-D9ET2jDL.js";import"./Avatar-DLuAbd1f.js";import"./AvatarGroup-q3934wy9.js";import"./ChevronUp-qghFeEn-.js";import"./ChevronDown-CW1ecCvx.js";import"./ChevronRight-DCNaUSF-.js";import"./ItemBase-CBfYc54m.js";import"./ItemLink-BQaOdl6x.js";import"./ItemControls-Bq3MTIam.js";import"./Badge-D1--qa_C.js";import"./Tooltip-CK9GZcSm.js";import"./Typography-BzRcBAI3.js";import"./useHighlightedText-Ce00kPv4.js";import"./ContextMenu-BFzbyrmk.js";import"./useDropdownMenuController-Dxu8yeRc.js";import"./Dropdown-Ctr0zN8b.js";import"./SearchField-BTZ93L-V.js";import"./MenuListItem-nEGtZGGR.js";import"./MenuListDivider-Dag_T1yY.js";import"./MenuItem-Dt3PLlxK.js";import"./CheckboxUncheckedIcon-DAuabLrG.js";import"./RadioUncheckedIcon-ByRX_2LB.js";import"./ItemLabel-CuOZLQYJ.js";import"./FieldBase-Dqb8O7n0.js";import"./Field-DmH9AhID.js";import"./Label-8X40YOKl.js";import"./Input-D9lwScMC.js";import"./InformationSquare-vWE2_kYB.js";import"./Pencil-hF0yuKT0.js";import"./SkipLink-BC4LOzqG.js";import"./CookieBanner-svRXL7vE.js";import"./Link-C8vizP64.js";import"./Banner-BiSkh7vk.js";import"./GlobalHeader-D1yd5orK.js";import"./useIsDesktop-seeiwdY3.js";import"./GlobalAccountButton-CFrLBb0-.js";import"./Enter-BYQGbGTZ.js";import"./GlobalMenuButton-CXKYZvUN.js";import"./MenuHamburger-CrTPYJHh.js";import"./AccountSelector-DsmKiHD4.js";import"./Switch-Cp7b7nl7.js";import"./AccountMenu-gb_oGxEw.js";import"./GlobalMenu-DhwPzeY1.js";import"./Checkmark-BesvHcxN.js";import"./ArrowUndo-Hhu4MjPg.js";import"./Globe-CueeHJsQ.js";import"./BreadcrumbsLink-CAzyXT5H.js";import"./ArrowRight-CJoMPM1G.js";import"./Footer-I5E1lQ-S.js";import"./Flex-Bp8rOj83.js";import"./ButtonGroup-CiA0jhgm.js";import"./ButtonGroupDivider-DiKlXq_7.js";import"./ChevronUpDown-CWjGwi6U.js";import"./ToolbarMenu-CpxpnhI-.js";import"./ToolbarSearch-DtnXTPZH.js";import"./SettingsModal-xxnCk9PD.js";import"./ModalBody-CCo1nqvc.js";import"./Section-D0OTs8ua.js";import"./ButtonIcon-DHH328cU.js";import"./ButtonLabel-BYbIZZ7a.js";import"./TextField-Bp0fdoq5.js";import"./inboxMenu-28hgPzNT.js";const he={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",children:"Lagrede søk"}),o.jsx(I,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(h,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",children:"Lagrede søk"}),o.jsx(I,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(h,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",children:"Lagrede søk"}),o.jsx(I,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(h,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
        <Heading size="xl">Lagrede søk</Heading>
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
        <Heading size="xl">Lagrede søk</Heading>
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
        <Heading size="xl">Lagrede søk</Heading>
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
}`,...c.parameters?.docs?.source}}};export{c as BookmarkSettings,u as InboxAllAccounts,d as InboxSingleAccount,Ce as __namedExportsOrder,he as default};
