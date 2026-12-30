import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{on as n,rt as r,v as i}from"./iframe-DOKdghws.js";import{n as a,t as o}from"./Bell-Buo9FUNs.js";import{n as s,t as c}from"./useSettings-Lo0sMT-A.js";import{i as l,n as u,r as d,t as f}from"./useAdmin-dJBxr_MP.js";import{n as p,t as m}from"./Cog-CWr3u4N2.js";import{n as h,t as g}from"./Heart-c3wLB-_8.js";import{n as _,t as v}from"./ItemMedia-PdXP6ASO.js";import{n as y,t as b}from"./Typography-C2iqQGsh.js";import{n as x,t as S}from"./Heading-CnKffSVk.js";import{n as C,t as w}from"./PageBase-BeiHCcS9.js";import{n as T,t as E}from"./Grid-B-VnxBmp.js";import{n as D,t as O}from"./DashboardHeader-Dg-Bv_wT.js";import{i as k,r as A}from"./useAccountMenu-GDG6sfRa.js";var j,M,N,P;function F(){return(F=e((()=>{j=`_icon_112og_1`,M=`_avatarGroup_112og_29`,N=`_badge_112og_33`,P={icon:j,avatarGroup:M,badge:N}})))()}function I({color:e,theme:t=`tinted`,icon:n,title:i,href:a,children:o,loading:s,className:c}){return(0,L.jsxs)(r,{"data-color":e,variant:t,className:c,children:[(0,L.jsxs)(`header`,{style:{display:`flex`,flexDirection:`column`,alignItems:`flex-start`,rowGap:`1rem`},children:[n&&(0,L.jsx)(v,{loading:s,icon:n,className:P.icon}),(0,L.jsx)(S,{size:`lg`,loading:s,children:a?(0,L.jsx)(`a`,{href:a,children:i}):i})]}),(0,L.jsx)(b,{size:`sm`,loading:s,children:o})]})}var L;function R(){return(R=e((()=>{i(),x(),y(),_(),F(),L=n(),I.__docgenInfo={description:``,methods:[],displayName:`DashboardCard`,props:{color:{required:!1,tsType:{name:`union`,raw:`'company' | 'person'`,elements:[{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'tinted'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'tinted'`}]},description:``,defaultValue:{value:`'tinted'`,computed:!1}},icon:{required:!1,tsType:{name:`ItemMediaProps['icon']`,raw:`ItemMediaProps['icon']`},description:``},href:{required:!1,tsType:{name:`string`},description:``},title:{required:!1,tsType:{name:`ReactNode`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},className:{required:!1,tsType:{name:`string`},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``}}}})))()}var z=t({CompanyDashboard:()=>H,PersonDashboard:()=>U,UserDashboard:()=>W,__namedExportsOrder:()=>G,default:()=>V}),B,V,H,U,W,G;function K(){return(K=e((()=>{a(),p(),h(),A(),f(),c(),R(),D(),T(),C(),l(),B=n(),V={title:`Page/Dashboard/Dashboard`,tags:[`autodocs`],parameters:{},args:{}},H=()=>{let{currentAccount:e}=u({defaultAccountId:`diaspora`}),{items:t}=s({}),n=t?.filter(e=>e.groupId===`companyInfo`);return(0,B.jsxs)(w,{color:`company`,children:[(0,B.jsx)(O,{icon:e?.icon,title:e?.name||`Company`,description:e?.description}),(0,B.jsxs)(E,{cols:3,children:[(0,B.jsx)(I,{href:`/iframe.html?id=demo-admin--users-page`,icon:g,title:`Brukere`,children:(0,B.jsx)(`p`,{children:`Hvem har tilgang til virksomheten?`})}),(0,B.jsx)(I,{href:`/iframe.html?id=demo-admin--access-page`,icon:o,title:`Tilganger`,children:(0,B.jsx)(`p`,{children:`Hvilke tilganger har virksomheten?`})}),(0,B.jsx)(I,{href:`/iframe.html?id=demo-admin--settings-page`,icon:m,title:`Innstillinger`,children:(0,B.jsx)(`p`,{children:`Varslinger og andre innstillinger.`})})]}),(0,B.jsx)(d,{items:n})]})},U=()=>{let{currentAccount:e}=u({defaultAccountId:`freyr`}),{items:t}=s({}),n=t?.filter(e=>e.groupId===`contact`);return(0,B.jsxs)(w,{color:`person`,children:[(0,B.jsx)(O,{icon:e?.icon,title:e?.name||`Company`,description:e?.description}),(0,B.jsxs)(E,{cols:3,children:[(0,B.jsx)(I,{href:`/iframe.html?id=demo-admin--users-page`,icon:g,title:`Brukere`,children:(0,B.jsx)(`p`,{children:`Hvem har tilgang til virksomheten?`})}),(0,B.jsx)(I,{href:`/iframe.html?id=demo-admin--access-page`,icon:o,title:`Tilganger`,children:(0,B.jsx)(`p`,{children:`Hvilke tilganger har virksomheten?`})}),(0,B.jsx)(I,{href:`/iframe.html?id=demo-admin--settings-page`,icon:m,title:`Innstillinger`,children:(0,B.jsx)(`p`,{children:`Varslinger og andre innstillinger.`})})]}),(0,B.jsx)(d,{items:n})]})},W=()=>{let{defaultAccount:e}=k({}),{items:t}=s({}),n=t?.filter(e=>e.groupId===`contact`);return(0,B.jsxs)(w,{color:`person`,children:[(0,B.jsx)(O,{icon:e?.icon,title:e?.name,description:e?.description}),(0,B.jsxs)(E,{cols:3,children:[(0,B.jsx)(I,{href:`/iframe.html?id=demo-profile--accounts-page`,icon:g,title:`Mine aktører`,children:(0,B.jsx)(`p`,{children:`Mine aktører, favoritter og grupper.`})}),(0,B.jsx)(I,{href:`/iframe.html?id=demo-profile--notifications`,icon:o,title:`Mine varslinger`,children:(0,B.jsx)(`p`,{children:`Mine varslingsadresser og varslinger per aktør.`})}),(0,B.jsx)(I,{href:`/iframe.html?id=demo-profile--profile-page`,icon:m,title:`Innstillinger`,children:(0,B.jsx)(`p`,{children:`Kontaktinformasjon og andre innstillinger.`})})]}),(0,B.jsx)(d,{items:n})]})},H.__docgenInfo={description:``,methods:[],displayName:`CompanyDashboard`},U.__docgenInfo={description:``,methods:[],displayName:`PersonDashboard`},W.__docgenInfo={description:``,methods:[],displayName:`UserDashboard`},G=[`CompanyDashboard`,`PersonDashboard`,`UserDashboard`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount
  } = useAdmin({
    defaultAccountId: 'diaspora'
  });
  const {
    items
  } = useSettings({});
  const filteredItems = items?.filter(item => item.groupId === 'companyInfo');
  return <PageBase color="company">
      <DashboardHeader icon={currentAccount?.icon as DashboardHeaderProps['icon']} title={currentAccount?.name || 'Company'} description={currentAccount?.description} />

      <Grid cols={3}>
        <DashboardCard href="/iframe.html?id=demo-admin--users-page" icon={HeartIcon as DashboardCardProps['icon']} title="Brukere">
          <p>Hvem har tilgang til virksomheten?</p>
        </DashboardCard>
        <DashboardCard href="/iframe.html?id=demo-admin--access-page" icon={BellIcon as DashboardCardProps['icon']} title="Tilganger">
          <p>Hvilke tilganger har virksomheten?</p>
        </DashboardCard>
        <DashboardCard href="/iframe.html?id=demo-admin--settings-page" icon={CogIcon as DashboardCardProps['icon']} title="Innstillinger">
          <p>Varslinger og andre innstillinger.</p>
        </DashboardCard>
      </Grid>

      <SettingsList items={filteredItems} />
    </PageBase>;
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount
  } = useAdmin({
    defaultAccountId: 'freyr'
  });
  const {
    items
  } = useSettings({});
  const filteredItems = items?.filter(item => item.groupId === 'contact');
  return <PageBase color="person">
      <DashboardHeader icon={currentAccount?.icon as DashboardHeaderProps['icon']} title={currentAccount?.name || 'Company'} description={currentAccount?.description} />

      <Grid cols={3}>
        <DashboardCard href="/iframe.html?id=demo-admin--users-page" icon={HeartIcon as DashboardCardProps['icon']} title="Brukere">
          <p>Hvem har tilgang til virksomheten?</p>
        </DashboardCard>
        <DashboardCard href="/iframe.html?id=demo-admin--access-page" icon={BellIcon as DashboardCardProps['icon']} title="Tilganger">
          <p>Hvilke tilganger har virksomheten?</p>
        </DashboardCard>
        <DashboardCard href="/iframe.html?id=demo-admin--settings-page" icon={CogIcon as DashboardCardProps['icon']} title="Innstillinger">
          <p>Varslinger og andre innstillinger.</p>
        </DashboardCard>
      </Grid>

      <SettingsList items={filteredItems} />
    </PageBase>;
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`() => {
  const {
    defaultAccount
  } = useAccounts({});
  const {
    items
  } = useSettings({});
  const filteredItems = items?.filter(item => item.groupId === 'contact');
  return <PageBase color="person">
      <DashboardHeader icon={defaultAccount?.icon as DashboardHeaderProps['icon']} title={defaultAccount?.name} description={defaultAccount?.description as DashboardHeaderProps['description']} />
      <Grid cols={3}>
        <DashboardCard href="/iframe.html?id=demo-profile--accounts-page" icon={HeartIcon as DashboardCardProps['icon']} title="Mine aktører">
          <p>Mine aktører, favoritter og grupper.</p>
        </DashboardCard>
        <DashboardCard href="/iframe.html?id=demo-profile--notifications" icon={BellIcon as DashboardCardProps['icon']} title="Mine varslinger">
          <p>Mine varslingsadresser og varslinger per aktør.</p>
        </DashboardCard>
        <DashboardCard href="/iframe.html?id=demo-profile--profile-page" icon={CogIcon as DashboardCardProps['icon']} title="Innstillinger">
          <p>Kontaktinformasjon og andre innstillinger.</p>
        </DashboardCard>
      </Grid>
      <SettingsList items={filteredItems} />
    </PageBase>;
}`,...W.parameters?.docs?.source}}}})))()}export{K as i,z as n,U as r,H as t};