var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-C0g3yyJY.js";import{u as j}from"./useProfileLayout-ByB0FYly.js";import{u as g,B as x}from"./useBookmarks-ee31WLeF.js";import{L as k}from"./Layout-DvOrl3YF.js";import{P as b}from"./PageBase-BMWSnSo-.js";import{H as m}from"./Heading-EmJHD7KZ.js";import{T as h}from"./Toolbar-DTmE5xzz.js";import{B as I}from"./BookmarkModal-c0UrKAEW.js";import{u as C}from"./useInboxLayout-BQGehnwH.js";import{u as y}from"./useAccountMenu-BJ_dP1gH.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-CDomjiER.js";import"./Bell-AfeYIfsL.js";import"./Bookmark-tAM6gocq.js";import"./ClockDashed-Du5Fs4pQ.js";import"./globalMenu-Bkcly1w9.js";import"./PersonCircle-Ce-0A8MJ.js";import"./Buildings2-BAeTM7ex.js";import"./InboxFill-BBuYHThB.js";import"./MenuGrid-BGEFYftv.js";import"./MagnifyingGlass-CznzZg91.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BOn5OZvx.js";import"./Trash--TM542JE.js";import"./useLayout-B6zvb939.js";import"./useLocale-CK7KH67-.js";import"./header-O0Hp1LR-.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-JEcjqG4d.js";import"./BookmarkSettingsItem-Dryt7cLB.js";import"./QueryLabel-H0cGUAR_.js";import"./Plus-p0qkybVb.js";import"./SettingsItemBase-C8nLaZ-3.js";import"./ItemMedia-y-JI1NF9.js";import"./Avatar-BZj6OKCf.js";import"./AvatarGroup-CQRpyszK.js";import"./ChevronUp-phTNh0VM.js";import"./ChevronDown-CfHysUkm.js";import"./ChevronRight-C5zDYvyu.js";import"./ItemBase-BPlUuOkk.js";import"./ItemLink--7oYjlFj.js";import"./ItemControls-Cy_VZib6.js";import"./Badge-t2XuBl6-.js";import"./Tooltip-BdLfWnHT.js";import"./Typography-CRCUaZsp.js";import"./useHighlightedText-DmV_LBN0.js";import"./ContextMenu-Ci-f6zlA.js";import"./useDropdownMenuController-CTLc2ApI.js";import"./useIsDesktop-indukYTH.js";import"./Dropdown-CZPNtmfq.js";import"./SearchField-C1H6kYAq.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DMIJgrAb.js";import"./MenuListDivider-xz8nhWVl.js";import"./MenuItem-DWCLT24n.js";import"./CheckboxUncheckedIcon-CFMrPv7l.js";import"./RadioUncheckedIcon-DLJrNRsI.js";import"./ItemLabel-ClCtqWpm.js";import"./FieldBase-DkPK7AH-.js";import"./Field-D3WaWWNI.js";import"./Label-CsI_ug-H.js";import"./Input-B-hdicoe.js";import"./InformationSquare-D6bptfw_.js";import"./Pencil-BNffWFQN.js";import"./SkipLink-BJj-41cR.js";import"./CookieBanner-D2sEmC8A.js";import"./Link-B_gpUf3J.js";import"./Banner-BtZurhDH.js";import"./GlobalHeader-Cmq-_rJG.js";import"./GlobalAccountButton-i-7h_1IT.js";import"./Enter-DPKo7E9J.js";import"./GlobalMenuButton-CfOQb8NS.js";import"./MenuHamburger-Qo_Qcf1W.js";import"./AccountSelector-Ch3DY-OH.js";import"./Switch-riAAWKpM.js";import"./AccountMenu-C2xBjoHK.js";import"./GlobalMenu-BlDmBp0r.js";import"./Checkmark-BrBcdidS.js";import"./ArrowUndo-BGvWqM_h.js";import"./Globe-BHuAinYk.js";import"./BreadcrumbsLink-Dh79TffF.js";import"./ArrowRight-CtQGU4Rw.js";import"./Footer-Exagqiqb.js";import"./Flex-4fr_bvzq.js";import"./ButtonGroup-BRnOBqHX.js";import"./ButtonGroupDivider-m301HKaM.js";import"./ChevronUpDown-CUnMxfdN.js";import"./ToolbarMenu-C4bSBAWH.js";import"./ToolbarSearch-DEpJwgWc.js";import"./SettingsModal-B7lkZMvw.js";import"./ModalBody-9SXvUCEb.js";import"./Section-8MYidCvG.js";import"./ButtonLabel-BMo1piK2.js";import"./TextField-DLhp2k1c.js";import"./inboxMenu-CbS19TIV.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
