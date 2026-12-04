var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-BzcUUwto.js";import{u as j}from"./useProfileLayout-D7t0fu4s.js";import{u as g,B as x}from"./useBookmarks-DnsOZ6px.js";import{L as k}from"./Layout-DLaOt1k-.js";import{P as b}from"./PageBase-ByBWngip.js";import{H as m}from"./Heading-CXyqxiQZ.js";import{T as h}from"./Toolbar-CjGsLzu9.js";import{B as I}from"./BookmarkModal-mK6a4f-O.js";import{u as C}from"./useInboxLayout--vmsXMX8.js";import{u as y}from"./useAccountMenu-CJUalA80.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-CB8h8HYp.js";import"./Bell-DPobKO9V.js";import"./Bookmark-CG-Kwda9.js";import"./ClockDashed-CIvnbpDx.js";import"./globalMenu-Q1_qaUVP.js";import"./PersonCircle-Xllvx8LN.js";import"./Buildings2-CDULn_Bb.js";import"./InboxFill-D9gXF8Ek.js";import"./MenuGrid-Crk4G_LE.js";import"./MagnifyingGlass-C2GX0qeM.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-B9qnIp82.js";import"./Trash-BonSRoW6.js";import"./useLayout-Bs_T5gvW.js";import"./useLocale-DW5mFTtF.js";import"./header-D6M27Rsx.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-BNU9-_2e.js";import"./BookmarkSettingsItem-Cuu3-YUF.js";import"./QueryLabel-DSFit5CN.js";import"./Plus-_moDutbX.js";import"./SettingsItemBase-De2dawBJ.js";import"./ItemMedia-DA5PUXxx.js";import"./Avatar-UHxEqLrY.js";import"./AvatarGroup-BwF3AUIs.js";import"./ChevronUp-BoBTzbmv.js";import"./ChevronDown-Cet_AaC4.js";import"./ChevronRight-DVYoaSTg.js";import"./ItemBase-Bv0Bgu5d.js";import"./ItemLink-LEYlvZNU.js";import"./ItemControls-pIpdIdSL.js";import"./Badge-Di-LCXde.js";import"./Tooltip-BwsxdHcQ.js";import"./Typography-BM0wOCHE.js";import"./useHighlightedText-DwwRnJS3.js";import"./ContextMenu-DowKCQEn.js";import"./useDropdownMenuController-DX1iFbeW.js";import"./useIsDesktop-B9TMNZz0.js";import"./Dropdown-BS8fpJNG.js";import"./SearchField-X_fIncPy.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-3KQ-KaV-.js";import"./MenuListDivider-sHrTa_WY.js";import"./MenuItem-Cuk7Lsan.js";import"./CheckboxUncheckedIcon-BNT-KSXC.js";import"./RadioUncheckedIcon--pgnvfV7.js";import"./ItemLabel-B5qCtns1.js";import"./FieldBase-CDTU3pkl.js";import"./Field-BCp0eTi1.js";import"./Label-yvSeZzgv.js";import"./Input-BHKhPwjq.js";import"./InformationSquare-BfcgpWfS.js";import"./Pencil-CVipe4f6.js";import"./SkipLink-B53nXBGX.js";import"./CookieBanner-DECi8jzD.js";import"./Link-BGKAfp9n.js";import"./Banner-B3TcTBFI.js";import"./GlobalHeader-D4dcD8vZ.js";import"./GlobalAccountButton-BH5EtS0Y.js";import"./Enter-lQoiSxNp.js";import"./GlobalMenuButton-Bl7SPHzk.js";import"./MenuHamburger-DFnq3bLm.js";import"./AccountSelector-i-IWhdDw.js";import"./Switch-BiVQGpN3.js";import"./AccountMenu-Bfkzij9P.js";import"./GlobalMenu-D1GQCYWF.js";import"./Checkmark-C2fWu3cj.js";import"./ArrowUndo-DnR6aMQh.js";import"./Globe-C_890UU7.js";import"./BreadcrumbsLink-DwTn-0ym.js";import"./ArrowRight-DeOLXJ3g.js";import"./Footer-Zkjegxbc.js";import"./Flex-Bs_vm4Hn.js";import"./ButtonGroup-8FlY1Cwo.js";import"./ButtonGroupDivider-S1TJ49hI.js";import"./ChevronUpDown-CSQScU1F.js";import"./ToolbarMenu-B2S6KR8f.js";import"./ToolbarSearch-D9AEf2SV.js";import"./SettingsModal-D6GOZ654.js";import"./ModalBody-CdAgIbNk.js";import"./Section-B6G-lkEd.js";import"./ButtonLabel-DbO5vsVz.js";import"./TextField-DTXBPVYm.js";import"./inboxMenu-BNWBlnNR.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
