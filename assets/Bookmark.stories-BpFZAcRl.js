var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-B8utoYo0.js";import{u as j}from"./useProfileLayout-C3gRGkHY.js";import{u as g,B as x}from"./useBookmarks-CI13U-gj.js";import{L as k}from"./Layout-Dmc5Ftll.js";import{P as b}from"./PageBase-DQ39rGbO.js";import{H as m}from"./Heading-Divs6mXS.js";import{T as h}from"./Toolbar-BZYY9Nii.js";import{B as I}from"./BookmarkModal--fSNyMqg.js";import{u as C}from"./useInboxLayout-Cf6HwaG0.js";import{u as y}from"./useAccountMenu-C27OPl1W.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-BsehH2yY.js";import"./Bell-DdeySvuH.js";import"./Bookmark-BoEv4y-B.js";import"./ClockDashed-CBAgHI7V.js";import"./globalMenu-ml6Sk76E.js";import"./PersonCircle-Al7MM8ig.js";import"./Buildings2-CivdCMR-.js";import"./InboxFill-B_4z_s87.js";import"./MenuGrid-Cekf-Soj.js";import"./MagnifyingGlass-CgNhSjdO.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BR4WnAj9.js";import"./Trash-BW51Y-sC.js";import"./useLayout-DV8aNx45.js";import"./useLocale-CFlELEve.js";import"./header-2EG_cRmr.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-O9pm3ooH.js";import"./BookmarkSettingsItem-1exgVsle.js";import"./QueryLabel-WZffjq2n.js";import"./Plus-u-ZHEW5t.js";import"./SettingsItemBase-D8MToqSb.js";import"./ItemMedia-C56hfUO8.js";import"./Avatar-DXqPgzWI.js";import"./AvatarGroup-aK2KD3X_.js";import"./ChevronUp-C5pPCkgu.js";import"./ChevronDown-CRfMudYP.js";import"./ChevronRight-ByVeCvUn.js";import"./ItemBase-CdLe_kpC.js";import"./ItemLink-Hm4NQlka.js";import"./ItemControls-B_PbDs4h.js";import"./Badge-BsyWH5lJ.js";import"./Tooltip-CJoiVD-_.js";import"./Typography-BxPbgolM.js";import"./useHighlightedText-fDxSU65G.js";import"./ContextMenu-L4qfMka0.js";import"./useDropdownMenuController-DSqjL8qc.js";import"./useIsDesktop-CXslUk8X.js";import"./Dropdown-tmzFdUs8.js";import"./SearchField-BObnmkmm.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BZLPucXN.js";import"./MenuListDivider-DJbTL-6H.js";import"./MenuItem-CxNLObb1.js";import"./CheckboxUncheckedIcon-D0GSZFo7.js";import"./RadioUncheckedIcon-x6IafrMt.js";import"./ItemLabel-DY5evclM.js";import"./FieldBase-mICxAFrZ.js";import"./Field-DbtwryVI.js";import"./Label-HdxKTN0T.js";import"./Input-B6uTckM8.js";import"./InformationSquare-Dr9TtyBw.js";import"./Pencil-DwkeRWKY.js";import"./SkipLink-C9s3gmwl.js";import"./CookieBanner-D3ogR2d6.js";import"./Link-D_9sRSt8.js";import"./Banner-k7Ja9stm.js";import"./GlobalHeader-DHtCjglQ.js";import"./GlobalAccountButton-DHz0LWDV.js";import"./Enter-C5iWuB-n.js";import"./GlobalMenuButton-DD-4qn4U.js";import"./MenuHamburger--8sI_rok.js";import"./AccountSelector-DSUdQp_j.js";import"./Switch-BGm2peNJ.js";import"./AccountMenu-gUGgFaK_.js";import"./GlobalMenu-BNtd8FDG.js";import"./Checkmark-BQQzSGGl.js";import"./ArrowUndo-CMUUibaN.js";import"./Globe-DY5os9vi.js";import"./BreadcrumbsLink-C4BbW2LQ.js";import"./ArrowRight-DdyKIw1s.js";import"./Footer-BllJZ19V.js";import"./Flex-BmmdMY4O.js";import"./ButtonGroup-XTTCsTik.js";import"./ButtonGroupDivider-CmKksdVz.js";import"./ChevronUpDown-DstHTLxq.js";import"./ToolbarMenu-KRrUhs-c.js";import"./ToolbarSearch-_TRjSkvr.js";import"./SettingsModal-CJ78vtTV.js";import"./ModalBody-Bb3wYGlb.js";import"./Section-CbEUrWVH.js";import"./ButtonLabel-DDyG1yeN.js";import"./TextField-CfxlvXAx.js";import"./inboxMenu-C92oQWnd.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
