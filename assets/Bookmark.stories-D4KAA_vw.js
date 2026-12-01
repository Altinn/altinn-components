var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-CiHmYoI-.js";import{u as j}from"./useProfileLayout-BR16tgE5.js";import{u as g,B as x}from"./useBookmarks-DWjmQtgs.js";import{L as k}from"./Layout-B4zoDm8O.js";import{P as b}from"./PageBase-Cmw33wyj.js";import{H as m}from"./Heading-DYRub36O.js";import{T as h}from"./Toolbar-Dq0HjWfy.js";import{B as I}from"./BookmarkModal-D2HuiUn7.js";import{u as C}from"./useInboxLayout-CkY9Wk6K.js";import{u as y}from"./useAccountMenu-DVmFypZT.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-dPXHsqc7.js";import"./Bell-BI8Mm_c-.js";import"./Bookmark-DXAwOHcL.js";import"./ClockDashed-nb4w3gtg.js";import"./globalMenu-BYf7ZpYT.js";import"./PersonCircle-BvbhLl9h.js";import"./Buildings2-TyPGIL2G.js";import"./InboxFill-DTYK73uR.js";import"./MenuGrid-BwawOI3R.js";import"./MagnifyingGlass-BesfE14W.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BadLDZhV.js";import"./Trash-CCKdibWw.js";import"./useLayout-1DWHJc0A.js";import"./useLocale-BkdnhSm6.js";import"./header-CWu26OsD.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-Bra1UXap.js";import"./BookmarkSettingsItem-DgTZDZkr.js";import"./QueryLabel-Dfgd0Ulw.js";import"./Plus-B_wFutY8.js";import"./SettingsItemBase-CHuePTpX.js";import"./ItemMedia-DtCvslV5.js";import"./Avatar-KhiG13CX.js";import"./AvatarGroup-eSCLu2zl.js";import"./ChevronUp-Bx6SDRh9.js";import"./ChevronDown-GMPSc6id.js";import"./ChevronRight-DWDNQwlq.js";import"./ItemBase-DylaYegH.js";import"./ItemLink-ILoAJ2P-.js";import"./ItemControls-CNQf8Qi2.js";import"./Badge-CQtLM7vh.js";import"./Tooltip-DNmEeJbJ.js";import"./Typography-BTKmjXku.js";import"./useHighlightedText-4vWhVa8Z.js";import"./ContextMenu-Doqx3aC9.js";import"./useDropdownMenuController-DRmd9yoi.js";import"./useIsDesktop-DiCeHgAh.js";import"./Dropdown-BBNDO683.js";import"./SearchField-D5KseqGS.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-Drx4gAY3.js";import"./MenuListDivider-m0rPi5NK.js";import"./MenuItem-CgY217iL.js";import"./CheckboxUncheckedIcon-Mgn6vUqB.js";import"./RadioUncheckedIcon-BapdU1av.js";import"./ItemLabel-B19BTGbE.js";import"./FieldBase-CWeY4oDD.js";import"./Field-CQjlT9YQ.js";import"./Label-MUaBUHka.js";import"./Input-D0xCS8Lu.js";import"./InformationSquare-CiPvDF31.js";import"./Pencil-CSJQrtZH.js";import"./SkipLink-B3zn5lzK.js";import"./CookieBanner--I6dy73W.js";import"./Link-DXYHeJDI.js";import"./Banner-CeQcxUFh.js";import"./GlobalHeader-DDX_g_3Y.js";import"./GlobalAccountButton-n2sHxL7j.js";import"./Enter-DfEnkU24.js";import"./GlobalMenuButton-D9nhN-ES.js";import"./MenuHamburger-DkManzmv.js";import"./AccountSelector-BAJmHmcq.js";import"./Switch-D9UpTGa3.js";import"./AccountMenu-DR7Lg18j.js";import"./GlobalMenu-DdsDXu74.js";import"./Checkmark-BlY3Gpw6.js";import"./ArrowUndo-0gT9DLjg.js";import"./Globe-usik3iep.js";import"./BreadcrumbsLink-CB9g26WF.js";import"./ArrowRight-CBWkGvdX.js";import"./Footer-Bbua07d-.js";import"./Flex-VrON0342.js";import"./ButtonGroup-CT74ibgk.js";import"./ButtonGroupDivider-a0D3oaVo.js";import"./ChevronUpDown-DN8GXwuS.js";import"./ToolbarMenu-B8MpF3sU.js";import"./ToolbarSearch-DaS3ImZB.js";import"./SettingsModal-BghTDrRT.js";import"./ModalBody-Blse19Vz.js";import"./Section-CEvb4eO7.js";import"./ButtonLabel-Ds1MFE_r.js";import"./TextField-DfIlQY80.js";import"./inboxMenu-Cg-TWFQj.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
