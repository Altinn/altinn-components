var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-DihyAqWX.js";import{u as j}from"./useProfileLayout-BRYOkIrm.js";import{u as g,B as x}from"./useBookmarks-CkN7yNEw.js";import{L as k}from"./Layout-B2u7mkTZ.js";import{P as b}from"./PageBase-BRZBYfGW.js";import{H as m}from"./Heading-D_1Tn1SN.js";import{T as h}from"./Toolbar-Bwkj_Iib.js";import{B as I}from"./BookmarkModal-CSz6lMpL.js";import{u as C}from"./useInboxLayout-CoZuYMrT.js";import{u as y}from"./useAccountMenu-Drg1HOoy.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-lWAgSXUn.js";import"./Bell-KYYBdbJj.js";import"./Bookmark-D5xac9pc.js";import"./ClockDashed-Cr0zJbHf.js";import"./localeSwitcher-Bt1Lehwe.js";import"./InboxFill-DI_wx3IQ.js";import"./PersonGroup-Z_ltJuOB.js";import"./MenuGrid-DKwwtpzC.js";import"./MagnifyingGlass-DHUD4Vo8.js";import"./Buildings2-BN6ogb9L.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-ClFujsZA.js";import"./Trash-BlzOilLP.js";import"./useLayout-CyLXDQ0f.js";import"./useLocale-BPaNrfXw.js";import"./header-yAITgAbc.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-4TzedGa1.js";import"./BookmarkSettingsItem-sney2nR4.js";import"./QueryLabel-CazDBJsK.js";import"./Plus-CQ-x7YfO.js";import"./SettingsItemBase-CPn-v-F4.js";import"./ItemMedia-sfZQjtmf.js";import"./Avatar-DB9DNQAt.js";import"./AvatarGroup-DckDfP1g.js";import"./ChevronUp-DgeEv4nK.js";import"./ChevronDown-D7xqfhqs.js";import"./ChevronRight-CiG2nsUe.js";import"./ItemBase-Be25waRn.js";import"./ItemLink-CIEg7DRx.js";import"./ItemControls-O-PahTe7.js";import"./Badge-yIh9SUDr.js";import"./Tooltip-Dkc2oL6s.js";import"./Typography-Bk23k_1J.js";import"./useHighlightedText-DID1XEzP.js";import"./ContextMenu-CXFr_amS.js";import"./useDropdownMenuController-CC3-2dU8.js";import"./useIsDesktop-LM_py2lr.js";import"./Dropdown-Y_xshAVR.js";import"./SearchField-Cuc7WkFD.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BE67jGEV.js";import"./MenuListDivider-BiwZMeKw.js";import"./MenuItem-D5DULfCz.js";import"./CheckboxUncheckedIcon-UPnnsFrZ.js";import"./RadioUncheckedIcon-B_ukpwze.js";import"./ItemLabel-Bx-AmqLg.js";import"./FieldBase-DIG_rA8b.js";import"./Field-CIF0_d9C.js";import"./Label-DRG2RCpC.js";import"./Input-C91v5KXB.js";import"./InformationSquare-DRLl7I6M.js";import"./Pencil-lpyj31NW.js";import"./SkipLink-DHugh9oV.js";import"./CookieBanner-BTT7kl-u.js";import"./Link-uC7vQigT.js";import"./Banner-BpT3SDKa.js";import"./GlobalHeader-BDwQIFaC.js";import"./GlobalAccountButton-CwgItehV.js";import"./Enter-Dw1sWy5C.js";import"./GlobalMenuButton-tTweWTfQ.js";import"./MenuHamburger-CB-V57CA.js";import"./AccountSelector-CNHmBcbW.js";import"./Switch-DCEr235h.js";import"./AccountMenu-2MECFbAd.js";import"./GlobalMenu-BPIT15H0.js";import"./Checkmark-B9iLR0nO.js";import"./ArrowUndo-DM9FjWSN.js";import"./Globe-k1nkd2-e.js";import"./BreadcrumbsLink-B5STu3wH.js";import"./ArrowRight-CqCoVgcD.js";import"./Footer-DzAG3PWy.js";import"./Flex-Wj_cjTuc.js";import"./ButtonGroup-C-bICK7_.js";import"./ButtonGroupDivider-CUtLIeFx.js";import"./ChevronUpDown-B0fwYeba.js";import"./ToolbarMenu-COTFZ1Ka.js";import"./ToolbarSearch-CZ1YFlkX.js";import"./SettingsModal-Czs-Ka5r.js";import"./ModalBody-DQ3Psk4W.js";import"./Section-CUivDdgJ.js";import"./ButtonLabel-CV62QMLF.js";import"./TextField-BL88JLdi.js";import"./inboxMenu-DON54GTD.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
