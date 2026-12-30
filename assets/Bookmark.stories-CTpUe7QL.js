import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{on as t}from"./iframe-DOKdghws.js";import{n,t as r}from"./Heading-CnKffSVk.js";import{i,n as a,r as o,t as s}from"./useBookmarks-jFfi8_S4.js";import{n as c,t as l}from"./BookmarkModal-BO6IOgOP.js";import{n as u,t as d}from"./Layout-DPJ_nd9F.js";import{n as f,t as p}from"./Toolbar-BkKOjE8C.js";import{n as m,t as h}from"./PageBase-BeiHCcS9.js";import{n as g,t as _}from"./useAccountMenu-GDG6sfRa.js";import{n as v,t as y}from"./useInboxLayout-D92yqjUT.js";import{n as b,t as x}from"./useProfileLayout-J0CR4IA6.js";var S,C,w,T,E,D;function O(){return(O=e((()=>{c(),i(),n(),u(),m(),f(),_(),s(),y(),x(),S=t(),C={title:`Bookmarks/Demo`,parameters:{layout:`fullscreen`}},w=()=>{let e=v({pageId:`bookmarks`}),{items:t,groups:n,currentAccount:i}=g({includeGroups:!0}),{expandedId:s,onClose:c,groups:u,items:f,search:m}=a({grouped:!1}),_=s&&f.find(e=>e.id===s);return(0,S.jsx)(d,{...e,children:(0,S.jsxs)(h,{children:[(0,S.jsx)(r,{size:`xl`,as:`h1`,children:`Lagrede søk`}),(0,S.jsx)(p,{accountMenu:{label:i?.title,items:t,groups:n,searchable:!0},search:m}),(0,S.jsx)(o,{items:f,groups:u}),(0,S.jsx)(r,{size:`xs`,weight:`normal`,children:`Sist oppdatert 14. april 2025`}),s&&(0,S.jsx)(l,{..._,title:`Rediger lagret søk`,open:s!==``,onClose:c,buttons:[{label:`Lagre`,onClick:()=>c()},{label:`Slett`,variant:`outline`,onClick:()=>c()}]})]})})},T=()=>{let e=v({pageId:`bookmarks`}),{expandedId:t,onClose:n,items:i,search:s,groups:c}=a({grouped:!0}),u=t&&i.find(e=>e.id===t);return(0,S.jsx)(d,{...e,children:(0,S.jsxs)(h,{children:[(0,S.jsx)(r,{size:`xl`,as:`h1`,children:`Lagrede søk`}),(0,S.jsx)(p,{search:s}),(0,S.jsx)(o,{items:i,groups:c}),(0,S.jsx)(r,{size:`xs`,weight:`normal`,children:`Sist oppdatert 14. april 2025`}),t&&(0,S.jsx)(l,{...u,title:`Rediger lagret søk`,open:t!==``,onClose:n,buttons:[{label:`Lagre`,onClick:()=>n()},{label:`Slett`,variant:`outline`,onClick:()=>n()}]})]})})},E=()=>{let e=b({pageId:`bookmarks`}),{expandedId:t,onClose:n,items:i,search:s,groups:c}=a({grouped:!0}),u=t&&i.find(e=>e.id===t);return(0,S.jsx)(d,{...e,children:(0,S.jsxs)(h,{children:[(0,S.jsx)(r,{size:`xl`,as:`h1`,children:`Lagrede søk`}),(0,S.jsx)(p,{search:s}),(0,S.jsx)(o,{items:i,groups:c}),(0,S.jsx)(r,{size:`xs`,weight:`normal`,children:`Sist oppdatert 14. april 2025`}),t&&(0,S.jsx)(l,{...u,title:`Rediger lagret søk`,open:t!==``,onClose:n,buttons:[{label:`Lagre`,onClick:()=>n()},{label:`Slett`,variant:`outline`,onClick:()=>n()}]})]})})},w.__docgenInfo={description:``,methods:[],displayName:`InboxSingleAccount`},T.__docgenInfo={description:``,methods:[],displayName:`InboxAllAccounts`},E.__docgenInfo={description:``,methods:[],displayName:`BookmarkSettings`},D=[`InboxSingleAccount`,`InboxAllAccounts`,`BookmarkSettings`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`() => {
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
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`() => {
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
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`() => {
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
}`,...E.parameters?.docs?.source}}}})))()}O();export{E as BookmarkSettings,T as InboxAllAccounts,w as InboxSingleAccount,D as __namedExportsOrder,C as default};