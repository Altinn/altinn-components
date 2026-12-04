var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-D8hOO0dM.js";import{u as j}from"./useProfileLayout-1EJIrGi4.js";import{u as g,B as x}from"./useBookmarks-B8PX9p2y.js";import{L as k}from"./Layout-CzuRVry-.js";import{P as b}from"./PageBase-ANilqcpG.js";import{H as m}from"./Heading-DSlenZS3.js";import{T as h}from"./Toolbar-BxLsESfZ.js";import{B as I}from"./BookmarkModal-Dl2fOonJ.js";import{u as C}from"./useInboxLayout-C6DqFP3H.js";import{u as y}from"./useAccountMenu-BrTSQuKj.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-BgxkwpOc.js";import"./Bell-Dgk_mPtQ.js";import"./Bookmark-DEtb4wx6.js";import"./ClockDashed-COS_Sr5T.js";import"./globalMenu-Bs2du4PF.js";import"./PersonCircle-D8SWMuSA.js";import"./Buildings2-B1OQXEkp.js";import"./InboxFill-ByHPrjoX.js";import"./MenuGrid-BMbTAnW4.js";import"./MagnifyingGlass-CXQasNT1.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-Bvlu4uMJ.js";import"./Trash-qRu4gja3.js";import"./useLayout-Cn7b1VD0.js";import"./useLocale-7PD4Bcz1.js";import"./header-CJhIv85p.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-L_7W9HDC.js";import"./BookmarkSettingsItem-02DUEHYS.js";import"./QueryLabel-C_yw1o5E.js";import"./Plus-B1XYmlzR.js";import"./SettingsItemBase-DehSxmrn.js";import"./ItemMedia-B2vHy052.js";import"./Avatar-288Ghe-k.js";import"./AvatarGroup-BNEz0P1g.js";import"./ChevronUp-BBawrnfq.js";import"./ChevronDown-nz_79_j9.js";import"./ChevronRight-CDKpWj79.js";import"./ItemBase-BqLxBgRZ.js";import"./ItemLink-DiP4YCOQ.js";import"./ItemControls-CnysG8hR.js";import"./Badge-C4UlujNp.js";import"./Tooltip-BqpqMCAr.js";import"./Typography-ShrJiowu.js";import"./useHighlightedText-CvJWWShj.js";import"./ContextMenu-wZv8c0bV.js";import"./useDropdownMenuController-BUeMZTIk.js";import"./useIsDesktop-CJU8wvIA.js";import"./Dropdown-BlGL5mdE.js";import"./SearchField-DnHWSxYO.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-Ce6ckdSA.js";import"./MenuListDivider-Czcr1oCp.js";import"./MenuItem-DT_tHNSg.js";import"./CheckboxUncheckedIcon-BE1FUHGX.js";import"./RadioUncheckedIcon-CllgaUm1.js";import"./ItemLabel-DTeXh9_m.js";import"./FieldBase--bai6zx2.js";import"./Field-B2dg-tvG.js";import"./Label-_S0zVM2n.js";import"./Input-o-jMmMi3.js";import"./InformationSquare-Vg6ogPBb.js";import"./Pencil-CSCluQyh.js";import"./SkipLink-DG_RhjGN.js";import"./CookieBanner-IfWoFlA3.js";import"./Link-Cgst0iSC.js";import"./Banner-BNLSsCAL.js";import"./GlobalHeader-CSl4infR.js";import"./GlobalAccountButton-o7yxPtqW.js";import"./Enter-YbmaYad1.js";import"./GlobalMenuButton-C31xG8Og.js";import"./MenuHamburger-jTyNhzEv.js";import"./AccountSelector-DmPoYIHR.js";import"./Switch-D--OGg27.js";import"./AccountMenu-B2l9Du3r.js";import"./GlobalMenu-he1OUk_n.js";import"./Checkmark-CsWUz8Sk.js";import"./ArrowUndo-BCcLBmbm.js";import"./Globe-BPRAcKbn.js";import"./BreadcrumbsLink-CU0UUY6R.js";import"./ArrowRight-CS30Fzwf.js";import"./Footer-BEUDkAZP.js";import"./Flex-BCXfFWh6.js";import"./ButtonGroup-BPzZqfA9.js";import"./ButtonGroupDivider-Bn9CCBjj.js";import"./ChevronUpDown-DA-Ymmb-.js";import"./ToolbarMenu-DaK5AUK9.js";import"./ToolbarSearch-ryxedepd.js";import"./SettingsModal-Dp0lcfrr.js";import"./ModalBody-rqDes4zH.js";import"./Section-DzjSW4sl.js";import"./ButtonLabel-C_1rK1DL.js";import"./TextField-Co6f7PjL.js";import"./inboxMenu-C4AerQG2.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
