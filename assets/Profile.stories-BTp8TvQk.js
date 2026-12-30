import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{on as n}from"./iframe-DOKdghws.js";import{n as r,t as i}from"./Bell-Buo9FUNs.js";import{n as a,t as o}from"./useSettings-Lo0sMT-A.js";import{i as s,r as c}from"./useAdmin-dJBxr_MP.js";import{n as l,t as u}from"./Heart-c3wLB-_8.js";import{a as d,n as f,s as p,t as m}from"./SettingsList.stories-BRKfmkjw.js";import{n as h,t as g}from"./Layout-DPJ_nd9F.js";import{n as _,t as v}from"./PageBase-BeiHCcS9.js";import{n as y,t as b}from"./DashboardHeader-Dg-Bv_wT.js";import{i as x,r as S}from"./useAccountMenu-GDG6sfRa.js";import{n as C,t as w}from"./useProfile-BlGy4gNM.js";import{n as T,r as E}from"./AccountList.stories-DjcqCJ_X.js";import{i as D,r as O}from"./ActivityLog.stories-CfZwkR9e.js";var k=t({AccountsPage:()=>P,ActivityLogPage:()=>L,DashboardPage:()=>N,Notifications:()=>F,ProfilePage:()=>M,SavedSearches:()=>I,__namedExportsOrder:()=>R,default:()=>j}),A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{r(),l(),E(),D(),p(),S(),w(),o(),y(),h(),_(),s(),A=n(),j={title:`Demo/Profile`,parameters:{layout:`fullscreen`},args:{}},M=()=>(0,A.jsx)(d,{}),N=()=>{let{layout:e}=C({}),{defaultAccount:t}=x({}),{items:n}=a({}),r=[{icon:u,title:`Mine aktører`,description:`Administrer aktører, favoritter og grupper.`,href:`/iframe.html?id=demo-profile--accounts-page`,groupId:`1`,badge:{label:`20 aktører`}},{icon:i,title:`Mine varslinger`,description:`Varslinger og varslingsprofiler.`,href:`/iframe.html?id=demo-profile--notifications`,groupId:`1`,badge:{label:`3 profiler`}}].map(e=>({...e,variant:`link`,as:`a`,groupId:`1`,linkIcon:!0})),o=[...n?.filter(e=>e.groupId===`contact`)?.map(e=>({...e,groupId:`0`}))||[],...r].map((e,t)=>({...e,id:`s`+t})),s={1:{title:`Min profil`},0:{title:``}};return(0,A.jsx)(g,{...e,children:(0,A.jsxs)(v,{children:[(0,A.jsx)(b,{...t}),(0,A.jsx)(c,{groups:s,items:o})]})})},P=()=>{let{layout:e}=C({pageId:`accounts`});return(0,A.jsx)(T,{layout:e,title:`Aktørinnstillinger`,collapsible:!0,contextMenu:!0,virtualized:!0})},F=()=>(0,A.jsx)(m,{}),I=()=>(0,A.jsx)(f,{}),L=()=>(0,A.jsx)(O,{}),M.__docgenInfo={description:``,methods:[],displayName:`ProfilePage`},N.__docgenInfo={description:``,methods:[],displayName:`DashboardPage`},P.__docgenInfo={description:``,methods:[],displayName:`AccountsPage`},F.__docgenInfo={description:``,methods:[],displayName:`Notifications`},I.__docgenInfo={description:``,methods:[],displayName:`SavedSearches`},L.__docgenInfo={description:``,methods:[],displayName:`ActivityLogPage`},R=[`ProfilePage`,`DashboardPage`,`AccountsPage`,`Notifications`,`SavedSearches`,`ActivityLogPage`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`() => {
  return <SettingsStories.PersonSettings />;
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`() => {
  const {
    layout
  } = useProfile({});
  const {
    defaultAccount
  } = useAccounts({});
  const {
    items
  } = useSettings({});
  const linkSettings = [{
    icon: HeartIcon,
    title: 'Mine aktører',
    description: 'Administrer aktører, favoritter og grupper.',
    href: '/iframe.html?id=demo-profile--accounts-page',
    groupId: '1',
    badge: {
      label: '20 aktører'
    }
  }, {
    icon: BellIcon,
    title: 'Mine varslinger',
    description: 'Varslinger og varslingsprofiler.',
    href: '/iframe.html?id=demo-profile--notifications',
    groupId: '1',
    badge: {
      label: '3 profiler'
    }
  }].map(item => ({
    ...item,
    variant: 'link',
    as: 'a',
    groupId: '1',
    linkIcon: true
  }));
  const contactSettings = items?.filter(item => item.groupId === 'contact')?.map(item => ({
    ...item,
    groupId: '0'
  })) || [];
  const dashboardItems = [...contactSettings, ...linkSettings]?.map((item, index) => {
    return {
      ...item,
      id: 's' + index
    };
  });
  const groups = {
    '1': {
      title: 'Min profil'
    },
    '0': {
      title: ''
    }
  };
  return <Layout {...layout}>
      <PageBase>
        <DashboardHeader {...defaultAccount as DashboardHeaderProps} />
        <SettingsList groups={groups} items={dashboardItems as SettingsItemProps[]} />
      </PageBase>
    </Layout>;
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`() => {
  const {
    layout
  } = useProfile({
    pageId: 'accounts'
  });
  return <AccountListStories.ControlledPage layout={layout} title="Aktørinnstillinger" collapsible={true} contextMenu={true} virtualized={true} />;
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`() => {
  return <SettingsStories.AlertSettings />;
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`() => {
  return <SettingsStories.BookmarkSettings />;
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`() => {
  return <ActivityLogStories.ProfileActivityLog />;
}`,...L.parameters?.docs?.source}}}})))()}export{k as a,M as i,L as n,I as o,F as r,z as s,P as t};