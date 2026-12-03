var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-Djj7nMx7.js";import{u as j}from"./useProfileLayout-D97frKP4.js";import{u as g,B as x}from"./useBookmarks-NEPL1Fq4.js";import{L as k}from"./Layout-3tBHZbk8.js";import{P as b}from"./PageBase-Bpfp1hMm.js";import{H as m}from"./Heading-BqR6wBtk.js";import{T as h}from"./Toolbar-Df3V2mdq.js";import{B as I}from"./BookmarkModal-Ca8gWn23.js";import{u as C}from"./useInboxLayout-KVR2z04k.js";import{u as y}from"./useAccountMenu-9D_8N-YO.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-Kg5LaKZs.js";import"./Bell-CjCR1JSf.js";import"./Bookmark-BNQoAJeo.js";import"./ClockDashed-BFPEXeBn.js";import"./localeSwitcher-BLNOVTxQ.js";import"./InboxFill-wvLN1sV5.js";import"./PersonGroup-CZ0WX5rz.js";import"./MenuGrid-9MgrhlJT.js";import"./MagnifyingGlass-bpT7swm4.js";import"./Buildings2-B533ZcJG.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CFd5tXxy.js";import"./Trash-Cktme3E3.js";import"./useLayout-D34jvG5e.js";import"./useLocale-CI3xJsLW.js";import"./header-Ckf0m8MA.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-NpRCfHXE.js";import"./BookmarkSettingsItem--PfI7fyR.js";import"./QueryLabel-Fab3wk_G.js";import"./Plus-q8BAm1Kd.js";import"./SettingsItemBase-Bo5JUgjk.js";import"./ItemMedia-CjlqZw8f.js";import"./Avatar-CHE3z6tU.js";import"./AvatarGroup-Kr_9EF3d.js";import"./ChevronUp-tStyo-Bw.js";import"./ChevronDown-NFD35AUZ.js";import"./ChevronRight-cpcT8Hoz.js";import"./ItemBase-CydDVCgD.js";import"./ItemLink-CLOaZrAL.js";import"./ItemControls-BBwmii7W.js";import"./Badge-F8vg1oHu.js";import"./Tooltip-BrOTrN7O.js";import"./Typography-bbezlo5e.js";import"./useHighlightedText-C5bx2wc4.js";import"./ContextMenu-CQzVrBsz.js";import"./useDropdownMenuController-Dzd-QCvW.js";import"./useIsDesktop-CkOHN_Or.js";import"./Dropdown-UMHy3Yb4.js";import"./SearchField-y34helrw.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-C3NjqRYA.js";import"./MenuListDivider-ByMudUDz.js";import"./MenuItem-D0NJuERd.js";import"./CheckboxUncheckedIcon-QU-pW8bZ.js";import"./RadioUncheckedIcon-B-jBTO-Q.js";import"./ItemLabel-BQ5U9KFr.js";import"./FieldBase-uHUJds5A.js";import"./Field-CP0FcgzQ.js";import"./Label-C5BDyr1L.js";import"./Input-C_cWayf2.js";import"./InformationSquare-Cp7IwSG-.js";import"./Pencil-yxKL0sGh.js";import"./SkipLink-Q7dU03h4.js";import"./CookieBanner-Dt70ZQ3x.js";import"./Link-BkClupVK.js";import"./Banner-Czw7cbmA.js";import"./GlobalHeader-BWwgiY_1.js";import"./GlobalAccountButton-vixjyMXW.js";import"./Enter-CMmHQpsb.js";import"./GlobalMenuButton-BZcvXQRt.js";import"./MenuHamburger-CFeauwWw.js";import"./AccountSelector-C2cuQNNO.js";import"./Switch-PlpCJdrV.js";import"./AccountMenu-U72NZuD4.js";import"./GlobalMenu-DqgcdvIy.js";import"./Checkmark-XhjCJJZT.js";import"./ArrowUndo-CEhMigQe.js";import"./Globe-DrlTzLfy.js";import"./BreadcrumbsLink-CqKXNNr-.js";import"./ArrowRight-Du6LQQqF.js";import"./Footer-DZ5wSGb3.js";import"./Flex-DiQzZ4Y_.js";import"./ButtonGroup-CXWjcima.js";import"./ButtonGroupDivider-C3FoaNg1.js";import"./ChevronUpDown-BWbFz0PS.js";import"./ToolbarMenu-D8mSaX7a.js";import"./ToolbarSearch-Dx0qpPiN.js";import"./SettingsModal-C3OVD6n1.js";import"./ModalBody-CXSdSM6I.js";import"./Section-BaowqQPy.js";import"./ButtonLabel-BkV40JTg.js";import"./TextField-UfKDxjcp.js";import"./inboxMenu-2ojmcsYA.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
