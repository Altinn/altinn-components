var f=Object.defineProperty;var t=(s,e)=>f(s,"name",{value:e,configurable:!0});import{a7 as o}from"./iframe-YeRSlJ9A.js";import{u as j}from"./useProfileLayout-CF4OXbrw.js";import{u as g,B as x}from"./useBookmarks-DrbkmdP7.js";import{L as k}from"./Layout-Bds3rOJs.js";import{P as b}from"./PageBase-CmVnH1M5.js";import{H as m}from"./Heading-T0wCuiQy.js";import{T as h}from"./Toolbar-dtgbaYSD.js";import{B as I}from"./BookmarkModal-nnzMc16V.js";import{u as C}from"./useInboxLayout-CoXqH09N.js";import{u as y}from"./useAccountMenu-B2X-CGvr.js";import"./preload-helper-Cc2_yIPf.js";import"./HeartFill-y573YwBw.js";import"./Bell-D4AaxBGq.js";import"./Bookmark-C7AkwaCk.js";import"./ClockDashed-BQ8y7H7i.js";import"./globalMenu-DTbLwTWP.js";import"./PersonCircle-Dv5IyB0N.js";import"./Buildings2-W78Bo0yj.js";import"./InboxFill-BQxeovhG.js";import"./MenuGrid-DoTth4k3.js";import"./MagnifyingGlass-C0WU-JEj.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CQW0ny1l.js";import"./Trash-CHoE2Jub.js";import"./useLayout-ClDGWRht.js";import"./useLocale-TG3jzGi8.js";import"./header-DcLkHoSD.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./settlingsList.module-DvhJJNuI.js";import"./useMenu-D8X6PUBc.js";import"./BookmarkSettingsItem-X3fcf8X6.js";import"./QueryLabel-BBz3Ijx3.js";import"./Plus-DteR2Ei1.js";import"./SettingsItemBase-BvCDw8FL.js";import"./ItemMedia-CTjyT9Jw.js";import"./Avatar-BxK-zm77.js";import"./AvatarGroup-B_1cMmZx.js";import"./ChevronUp-BpmeXowt.js";import"./ChevronDown-Cqk_zww2.js";import"./ChevronRight-BBPQh7Fe.js";import"./ItemBase-D38hQ-v6.js";import"./ItemLink-CpFQw4BN.js";import"./ItemControls-DUH_2y6Y.js";import"./Badge-CkzM_APF.js";import"./Tooltip-6XoXwlTt.js";import"./Typography-u6q4tno2.js";import"./useHighlightedText-bxHcTkKK.js";import"./ContextMenu-iXfhtgnt.js";import"./useDropdownMenuController-B9lmHIFU.js";import"./useIsDesktop-DRzRPnnD.js";import"./Dropdown-CEbaaXpg.js";import"./SearchField-BGbrLakl.js";import"./commonTexts-BUARaScG.js";import"./MenuListItem-BmypRwnJ.js";import"./MenuListDivider-CtsO-Oqv.js";import"./MenuItem-DeEUIZGO.js";import"./CheckboxUncheckedIcon-Dx04Q3vo.js";import"./RadioUncheckedIcon-DV2W8yZv.js";import"./ItemLabel-DIp1gcMl.js";import"./FieldBase-CD572keS.js";import"./Field-BcQxY2Pn.js";import"./Label-B23M88cu.js";import"./Input-CmzwgBJm.js";import"./InformationSquare-B1eVs0dJ.js";import"./Pencil-SUr_2sUN.js";import"./SkipLink-BEWLS7yL.js";import"./CookieBanner-DPRbbz1s.js";import"./Link-ln41YzxP.js";import"./Banner-DeL_IlOD.js";import"./GlobalHeader-Be7BS4sw.js";import"./GlobalAccountButton-B63Pr3fB.js";import"./Enter-sjB7acI7.js";import"./GlobalMenuButton-B8ygIbjk.js";import"./MenuHamburger-BUV80TEa.js";import"./AccountSelector-DnD-ShiK.js";import"./Switch-qe0fFGo8.js";import"./AccountMenu-BoI4FVci.js";import"./GlobalMenu-BqHGrgS-.js";import"./Checkmark-CB9fCJL8.js";import"./ArrowUndo-Ck5r-1eL.js";import"./Globe-CPAO-lPk.js";import"./BreadcrumbsLink-DX6Gh1-u.js";import"./ArrowRight-BuafOCxP.js";import"./Footer-6FG-by--.js";import"./Flex-UuIU89QQ.js";import"./ButtonGroup-BJ6zrPgx.js";import"./ButtonGroupDivider-BR5O6tqb.js";import"./ChevronUpDown-CorjIBh9.js";import"./ToolbarMenu-BfOdBePp.js";import"./ToolbarSearch-BZjye-Gr.js";import"./SettingsModal-fuIVNtVR.js";import"./ModalBody-DLB6MUY2.js";import"./Section-DIO8EMPZ.js";import"./ButtonLabel-Nvy9Weh1.js";import"./TextField-C5UCVoIU.js";import"./inboxMenu-C8Y6RspE.js";const Ie={title:"Bookmarks/Demo",parameters:{layout:"fullscreen"}},d=t(()=>{const s=C({pageId:"bookmarks"}),{items:e,groups:r,currentAccount:i}=y({includeGroups:!0}),{expandedId:n,onClose:a,groups:l,items:p,search:L}=g({grouped:!1}),B=n&&p.find(S=>S.id===n);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{accountMenu:{label:i?.title,items:e,groups:r,searchable:!0},search:L}),o.jsx(x,{items:p,groups:l}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),n&&o.jsx(I,{...B,title:"Rediger lagret søk",open:n!=="",onClose:a,buttons:[{label:"Lagre",onClick:t(()=>a(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>a(),"onClick")}]})]})})},"InboxSingleAccount"),u=t(()=>{const s=C({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"InboxAllAccounts"),c=t(()=>{const s=j({pageId:"bookmarks"}),{expandedId:e,onClose:r,items:i,search:n,groups:a}=g({grouped:!0}),l=e&&i.find(p=>p.id===e);return o.jsx(k,{...s,children:o.jsxs(b,{children:[o.jsx(m,{size:"xl",as:"h1",children:"Lagrede søk"}),o.jsx(h,{search:n}),o.jsx(x,{items:i,groups:a}),o.jsx(m,{size:"xs",weight:"normal",children:"Sist oppdatert 14. april 2025"}),e&&o.jsx(I,{...l,title:"Rediger lagret søk",open:e!=="",onClose:r,buttons:[{label:"Lagre",onClick:t(()=>r(),"onClick")},{label:"Slett",variant:"outline",onClick:t(()=>r(),"onClick")}]})]})})},"BookmarkSettings"),Ce=["InboxSingleAccount","InboxAllAccounts","BookmarkSettings"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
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
