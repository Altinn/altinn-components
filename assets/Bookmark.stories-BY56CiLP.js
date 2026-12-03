var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-DzRRTq0i.js";import{u as j}from"./useProfileLayout-h6CD6Uvv.js";import{u as g,B as x}from"./useBookmarks-CgiecCWM.js";import{L as k}from"./Layout-BFylPxyK.js";import{P as b}from"./PageBase-Bptb1qk2.js";import{H as m}from"./Heading-CnKTsUG7.js";import{T as h}from"./Toolbar-C-65Uacf.js";import{B as I}from"./BookmarkModal-CqcATGmA.js";import{u as C}from"./useInboxLayout-xiKqQk49.js";import{u as y}from"./useAccountMenu-DXs3B_Xi.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-NDDeES6Z.js";import"./Bell-BoF9v_Zx.js";import"./Bookmark-BjM8l2eG.js";import"./ClockDashed-osR3Kjwv.js";import"./globalMenu-C4z0B8rQ.js";import"./PersonCircle-zQlYPwtQ.js";import"./Buildings2-u8F5dS_f.js";import"./InboxFill-ChQq33g2.js";import"./MenuGrid-DV-v7Tqh.js";import"./MagnifyingGlass-DzfWzwD_.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CipZfudZ.js";import"./Trash-fDxeuac3.js";import"./useLayout-D3WPzl2f.js";import"./useLocale-B0vwtyfM.js";import"./header-Bzg7TBmO.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-IUSfmWsi.js";import"./BookmarkSettingsItem-BlXRiXW1.js";import"./QueryLabel-DOMUqrh2.js";import"./Plus-QQfzyRt3.js";import"./SettingsItemBase-B8yQYgk9.js";import"./ItemMedia-D-Ez0dkl.js";import"./Avatar-DvrbrSX0.js";import"./AvatarGroup-Da3UbA-i.js";import"./ChevronUp-DT2Nktyt.js";import"./ChevronDown-DowTcaXd.js";import"./ChevronRight-CzGiPgEL.js";import"./ItemBase-DJxSzelA.js";import"./ItemLink-Czthx_Ia.js";import"./ItemControls-L3k0D3do.js";import"./Badge-ByPdKZ3x.js";import"./Tooltip-BJhisGML.js";import"./Typography-CDdn8VOR.js";import"./useHighlightedText-DWXfA_ot.js";import"./ContextMenu-DVGqKIs1.js";import"./useDropdownMenuController-DAWHirXj.js";import"./useIsDesktop-D0yjZsp-.js";import"./Dropdown-D968cQK6.js";import"./SearchField-BFUTDN7C.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-DCS17uRl.js";import"./MenuListDivider-C03NurjE.js";import"./MenuItem-C0ZXE34J.js";import"./CheckboxUncheckedIcon-CvGajXRg.js";import"./RadioUncheckedIcon-pHve9LQE.js";import"./ItemLabel-B2DrF1f7.js";import"./FieldBase-CYkUBVNX.js";import"./Field-ZxVr-1uU.js";import"./Label-BNSJaNna.js";import"./Input-BfReZFE_.js";import"./InformationSquare-5cBnm05k.js";import"./Pencil-CmnFr_ZK.js";import"./SkipLink-B4KJagAg.js";import"./CookieBanner-dVhiy5te.js";import"./Link-dBSHG3Ql.js";import"./Banner-BjIQ4_oQ.js";import"./GlobalHeader-G31oDtc5.js";import"./GlobalAccountButton-CzNiTlgv.js";import"./Enter-CcbMkxtW.js";import"./GlobalMenuButton-B_ze8i7p.js";import"./MenuHamburger-q12GAtxq.js";import"./AccountSelector-BH23HDu3.js";import"./Switch-BnSf0hYo.js";import"./AccountMenu-v-_oz47z.js";import"./GlobalMenu-DCHT0DNE.js";import"./Checkmark-Dx6J8VQz.js";import"./ArrowUndo-B8eQSrcE.js";import"./Globe-1vRcjLUn.js";import"./BreadcrumbsLink-BACj8F__.js";import"./ArrowRight-CDBfilDm.js";import"./Footer-_fryrni7.js";import"./Flex-0KEHBv7Z.js";import"./ButtonGroup-B2tGH8wK.js";import"./ButtonGroupDivider-Vep9_JHF.js";import"./ChevronUpDown-DOQlJML3.js";import"./ToolbarMenu-D9ynZAfU.js";import"./ToolbarSearch-Dk9RPsck.js";import"./SettingsModal-DTZRomgV.js";import"./ModalBody-CmfzEaCb.js";import"./Section-Qh6yW97k.js";import"./ButtonLabel-MANDZvW2.js";import"./TextField-yx7yHQOh.js";import"./inboxMenu-4XWXsT-o.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
