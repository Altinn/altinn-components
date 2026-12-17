var B=Object.defineProperty;var t=(s,e)=>B(s,"name",{value:e,configurable:!0});import{a8 as o}from"./iframe-5yZXLsCU.js";import{u as S}from"./useProfileLayout-Ck4t0wCO.js";import{u as g,B as x}from"./useBookmarks-CbuV08GX.js";import{L as k}from"./Layout-C2zQIU5i.js";import{P as b}from"./PageBase-C0gIJXd_.js";import{H as m}from"./Heading-Dn2N-Adq.js";import{T as h}from"./Toolbar-B3NuzCRx.js";import{B as I}from"./BookmarkModal-CyjMt6MB.js";import{u as C}from"./useInboxLayout-DnZ0OrLP.js";import{u as j}from"./useAccountMenu-DLcOizfs.js";import"./preload-helper-Cc2_yIPf.js";import"./Heart-Di3JBQZ2.js";import"./Bell-CFZyfK1S.js";import"./Bookmark-DJt3OTDL.js";import"./ClockDashed-DmoJbrTD.js";import"./localeSwitcher-CW3j5K58.js";import"./InboxFill-DC01zKRR.js";import"./PersonCircle-C-UPAEeg.js";import"./MenuGrid-BtwtKtb5.js";import"./MagnifyingGlass-C1X3QZ4I.js";import"./Buildings2-Ds79e1Yp.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DIKYk-aR.js";import"./Trash-BAS-m6nX.js";import"./useLayout-PY9H6x7p.js";import"./useLocale-CBm6L_js.js";import"./header-BZTY_2Yi.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-HAaFAGy9.js";import"./BookmarkSettingsItem-Cl02YtvV.js";import"./QueryLabel-DUtJjN07.js";import"./Plus-BUSdf2kE.js";import"./SettingsItemBase-UueuetE8.js";import"./ItemMedia-Cdo595oZ.js";import"./Avatar-NMm3MqV9.js";import"./AvatarGroup-CQjVLjEX.js";import"./ChevronUp-DNwqi_Ah.js";import"./ChevronDown-DLvSej3E.js";import"./ChevronRight-C4lcAH7c.js";import"./ItemBase-CONKZxyd.js";import"./ItemLink-BR5JtAxg.js";import"./ItemControls-CKgypSVU.js";import"./Badge-DEzNzXo_.js";import"./Tooltip-gglAaqp1.js";import"./Typography-biBoiuDU.js";import"./useHighlightedText-B44OQ3yR.js";import"./ContextMenu-9ntdD3rM.js";import"./useIsDesktop-DXEW7t5u.js";import"./useDropdownMenuController-DIwAbigr.js";import"./SearchField-vNKW2N4-.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-I9czK1bA.js";import"./MenuListDivider-rsWtrxQK.js";import"./MenuItem-C6shhSTl.js";import"./CheckboxUncheckedIcon-CVXZl9zj.js";import"./RadioUncheckedIcon-D8tTBzt1.js";import"./ItemLabel-BiPW6C0I.js";import"./FieldBase-CZgeNdkP.js";import"./Field-BCofbOvq.js";import"./Label-C__9-rRv.js";import"./Input-DbnvT-KQ.js";import"./InformationSquare-ZM1GPCpz.js";import"./Dropdown-CQacEozE.js";import"./Pencil-DzSvZuMz.js";import"./SkipLink-6UBy1k1-.js";import"./CookieBanner-B_OLS9eu.js";import"./Link-3ERpVWit.js";import"./Banner-D_-TeF6b.js";import"./GlobalHeader-DJ-ksCm-.js";import"./GlobalAccountButton-DdCUVm03.js";import"./Enter-CxNBryhB.js";import"./GlobalMenuButton-CslaQ3xV.js";import"./MenuHamburger-LpaQuImc.js";import"./AccountSelector-C6zqopw5.js";import"./Switch-DMJhoRiZ.js";import"./AccountMenu--tVeAyDX.js";import"./GlobalMenu-CvF61Zly.js";import"./Checkmark-libKK391.js";import"./ArrowUndo-DCzsEqM4.js";import"./Globe-DOVgU20j.js";import"./BreadcrumbsLink-TfU7q6gv.js";import"./ArrowRight-CI6lo24a.js";import"./Footer-DNzoID66.js";import"./Flex-BeCcJi57.js";import"./ButtonGroup-C7zQTMQe.js";import"./ButtonGroupDivider-JTXkeUTQ.js";import"./ChevronUpDown-DakZx1ER.js";import"./ToolbarMenu-CSIiY8oc.js";import"./ToolbarSearch-CMzTuuXP.js";import"./SettingsModal-DsSqHOHh.js";import"./ModalBody-C80FUd2g.js";import"./Section-BymQuMuL.js";import"./ButtonLabel-C5RzR53x.js";import"./TextField-B5yCfjcn.js";import"./inboxMenu-CBB-i9qI.js";import"./HeartFill-BGVm6nPY.js";const Ce={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=j({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),f=n&&p.find(y=>y.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...f,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),c=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),u=t(()=>{const s=S({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings");d.__docgenInfo={description:"",methods:[],displayName:"InboxSingleAccount"};c.__docgenInfo={description:"",methods:[],displayName:"InboxAllAccounts"};u.__docgenInfo={description:"",methods:[],displayName:"BookmarkSettings"};const Le=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
