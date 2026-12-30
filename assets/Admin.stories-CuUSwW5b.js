import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{on as t}from"./iframe-DOKdghws.js";import{n,t as r}from"./useAdmin-dJBxr_MP.js";import{r as i,s as a}from"./SettingsList.stories-BRKfmkjw.js";import{n as o,t as s}from"./Heading-CnKffSVk.js";import{n as c,t as l}from"./BreadcrumbsLink-BsRA6mEe.js";import{n as u,t as d}from"./Layout-DPJ_nd9F.js";import{n as f,t as p}from"./Toolbar-BkKOjE8C.js";import{n as m,t as h}from"./PageBase-BeiHCcS9.js";import{i as g,r as _,t as v}from"./Dashboard.stories-B3utnOjm.js";import{i as y,n as b}from"./ActivityLog.stories-CfZwkR9e.js";var x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{y(),g(),a(),r(),c(),o(),u(),m(),f(),x=t(),S={title:`Demo/Admin`,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{}},C=()=>{let{currentAccount:e,layout:t}=n({});return(0,x.jsx)(d,{...t,children:e?.type===`company`?(0,x.jsx)(v,{}):(0,x.jsx)(_,{})})},w=()=>{let{currentAccount:e,breadcrumbs:t,color:r,layout:i,toolbar:a}=n({pageId:`users`});return(0,x.jsx)(d,{...i,children:(0,x.jsxs)(h,{color:r,children:[(0,x.jsx)(l,{items:t}),(0,x.jsxs)(s,{size:`xl`,as:`h1`,children:[`Brukere med fullmakt til `,e?.name]}),(0,x.jsx)(p,{...a})]})})},T=()=>{let{currentAccount:e,breadcrumbs:t,color:r,layout:i,toolbar:a}=n({pageId:`access`});return(0,x.jsx)(d,{...i,children:(0,x.jsxs)(h,{color:r,children:[(0,x.jsx)(l,{items:t}),(0,x.jsxs)(s,{size:`xl`,as:`h1`,children:[`Tilganger til `,e?.name]}),(0,x.jsx)(p,{...a})]})})},E=()=>{let{breadcrumbs:e,color:t,layout:r,toolbar:i}=n({pageId:`requests`});return(0,x.jsx)(d,{...r,children:(0,x.jsxs)(h,{color:t,children:[(0,x.jsx)(l,{items:e}),(0,x.jsx)(s,{size:`xl`,as:`h1`,children:`Tittel`}),(0,x.jsx)(p,{...i})]})})},D=()=>{let{breadcrumbs:e,color:t,layout:r,toolbar:i}=n({pageId:`api-settings`});return(0,x.jsx)(d,{...r,children:(0,x.jsxs)(h,{color:t,children:[(0,x.jsx)(l,{items:e}),(0,x.jsx)(s,{size:`xl`,as:`h1`,children:`Tittel`}),(0,x.jsx)(p,{...i})]})})},O=()=>{let{breadcrumbs:e,color:t,layout:r,toolbar:i}=n({pageId:`reverse-access`});return(0,x.jsx)(d,{...r,children:(0,x.jsxs)(h,{color:t,children:[(0,x.jsx)(l,{items:e}),(0,x.jsx)(s,{size:`xl`,as:`h1`,children:`Tittel`}),(0,x.jsx)(p,{...i})]})})},k=()=>{let{breadcrumbs:e,color:t,layout:r,toolbar:i}=n({pageId:`client-admin`});return(0,x.jsx)(d,{...r,children:(0,x.jsxs)(h,{color:t,children:[(0,x.jsx)(l,{items:e}),(0,x.jsx)(s,{size:`xl`,as:`h1`,children:`Tittel`}),(0,x.jsx)(p,{...i})]})})},A=()=>(0,x.jsx)(i,{}),j=()=>{let{breadcrumbs:e,color:t,layout:r}=n({pageId:`activity-log`});return(0,x.jsx)(d,{...r,children:(0,x.jsxs)(h,{color:t,children:[(0,x.jsx)(l,{items:e}),(0,x.jsx)(s,{size:`xl`,as:`h1`,children:`Aktivitetslogg`}),(0,x.jsx)(b,{})]})})},C.__docgenInfo={description:``,methods:[],displayName:`DashboardPage`},w.__docgenInfo={description:``,methods:[],displayName:`UsersPage`},T.__docgenInfo={description:``,methods:[],displayName:`AccessPage`},E.__docgenInfo={description:``,methods:[],displayName:`RequestsPage`},D.__docgenInfo={description:``,methods:[],displayName:`ApiSettingsPage`},O.__docgenInfo={description:``,methods:[],displayName:`ReverseAccessPage`},k.__docgenInfo={description:``,methods:[],displayName:`ClientAdminPage`},A.__docgenInfo={description:``,methods:[],displayName:`SettingsPage`},j.__docgenInfo={description:``,methods:[],displayName:`ActivityLogPage`},M=[`DashboardPage`,`UsersPage`,`AccessPage`,`RequestsPage`,`ApiSettingsPage`,`ReverseAccessPage`,`ClientAdminPage`,`SettingsPage`,`ActivityLogPage`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount,
    layout
  } = useAdmin({});
  return <Layout {...layout}>
      {currentAccount?.type === 'company' ? <DashboardStories.CompanyDashboard /> : <DashboardStories.PersonDashboard />}
    </Layout>;
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount,
    breadcrumbs,
    color,
    layout,
    toolbar
  } = useAdmin({
    pageId: 'users'
  });
  return <Layout {...layout}>
      <PageBase color={color}>
        <Breadcrumbs items={breadcrumbs} />
        <Heading size="xl" as="h1">
          Brukere med fullmakt til {currentAccount?.name}
        </Heading>
        <Toolbar {...toolbar} />
      </PageBase>
    </Layout>;
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount,
    breadcrumbs,
    color,
    layout,
    toolbar
  } = useAdmin({
    pageId: 'access'
  });
  return <Layout {...layout}>
      <PageBase color={color}>
        <Breadcrumbs items={breadcrumbs} />
        <Heading size="xl" as="h1">
          Tilganger til {currentAccount?.name}
        </Heading>
        <Toolbar {...toolbar} />
      </PageBase>
    </Layout>;
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`() => {
  const {
    breadcrumbs,
    color,
    layout,
    toolbar
  } = useAdmin({
    pageId: 'requests'
  });
  return <Layout {...layout}>
      <PageBase color={color}>
        <Breadcrumbs items={breadcrumbs} />
        <Heading size="xl" as="h1">
          Tittel
        </Heading>
        <Toolbar {...toolbar} />
      </PageBase>
    </Layout>;
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`() => {
  const {
    breadcrumbs,
    color,
    layout,
    toolbar
  } = useAdmin({
    pageId: 'api-settings'
  });
  return <Layout {...layout}>
      <PageBase color={color}>
        <Breadcrumbs items={breadcrumbs} />
        <Heading size="xl" as="h1">
          Tittel
        </Heading>
        <Toolbar {...toolbar} />
      </PageBase>
    </Layout>;
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`() => {
  const {
    breadcrumbs,
    color,
    layout,
    toolbar
  } = useAdmin({
    pageId: 'reverse-access'
  });
  return <Layout {...layout}>
      <PageBase color={color}>
        <Breadcrumbs items={breadcrumbs} />
        <Heading size="xl" as="h1">
          Tittel
        </Heading>
        <Toolbar {...toolbar} />
      </PageBase>
    </Layout>;
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`() => {
  const {
    breadcrumbs,
    color,
    layout,
    toolbar
  } = useAdmin({
    pageId: 'client-admin'
  });
  return <Layout {...layout}>
      <PageBase color={color}>
        <Breadcrumbs items={breadcrumbs} />
        <Heading size="xl" as="h1">
          Tittel
        </Heading>
        <Toolbar {...toolbar} />
      </PageBase>
    </Layout>;
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`() => {
  return <SettingsStories.CompanySettings />;
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`() => {
  const {
    breadcrumbs,
    color,
    layout
  } = useAdmin({
    pageId: 'activity-log'
  });
  return <Layout {...layout}>
      <PageBase color={color}>
        <Breadcrumbs items={breadcrumbs} />
        <Heading size="xl" as="h1">
          Aktivitetslogg
        </Heading>
        <ActivityLogStories.Default />
      </PageBase>
    </Layout>;
}`,...j.parameters?.docs?.source}}}})))()}N();export{T as AccessPage,j as ActivityLogPage,D as ApiSettingsPage,k as ClientAdminPage,C as DashboardPage,E as RequestsPage,O as ReverseAccessPage,A as SettingsPage,w as UsersPage,M as __namedExportsOrder,S as default};