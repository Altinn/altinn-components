import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{on as n}from"./iframe-DOKdghws.js";import{n as r,t as i}from"./AccountMenu-C17lT1A2.js";import{o as a,s as o}from"./getAccount-Cs-Xebrd.js";import{n as s,t as c}from"./accountMenu-BNsWt9fi.js";import{n as l,t as u}from"./useAccountMenu-GDG6sfRa.js";var d=t({CustomFilter:()=>b,Default:()=>m,SingleCompany:()=>_,TwoCompanies:()=>v,VirtualizedMenu:()=>y,WithFavourites:()=>h,WithGroups:()=>g,__namedExportsOrder:()=>x,default:()=>p}),f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{r(),s(),o(),u(),f=n(),p={title:`Account/AccountMenu`,component:i,tags:[`autodocs`],parameters:{},args:c},m=()=>{let{items:e,groups:t,search:n}=l({accounts:a?.map(e=>({...e,favourite:!1}))});return(0,f.jsx)(i,{search:n,groups:t,items:e})},h=()=>{let{items:e,groups:t,search:n}=l({accounts:a?.filter(e=>e.type!==`group`)});return(0,f.jsx)(i,{search:n,groups:t,items:e})},g=()=>{let{items:e,groups:t,search:n}=l({accounts:a,includeGroups:!0});return(0,f.jsx)(i,{search:n,groups:t,items:e})},_=()=>{let{items:e,groups:t,search:n}=l({accounts:a,includeGroups:!0}),r=e?.filter(e=>e.id===`user`||e.id.startsWith(`diaspora`))?.map(e=>({...e,controls:void 0})),o=r.find(e=>e.role===`company`);return(0,f.jsx)(i,{search:n,groups:{...t,[o?.groupId||`company`]:{title:`Virksomheter`}},items:r})},v=()=>{let{items:e,groups:t,search:n}=l({accounts:a,includeGroups:!0}),r=e?.filter(e=>e.id===`user`||e.id.startsWith(`diaspora`)||e.id.startsWith(`sogndal`))?.map(e=>({...e,controls:void 0})),o=r.find(e=>e.role===`company`);return(0,f.jsx)(i,{search:n,groups:{...t,[o?.groupId||`company`]:{title:`Virksomheter`}},items:r})},y=()=>{let{items:e,groups:t,search:n}=l({accounts:a});return(0,f.jsx)(f.Fragment,{children:e&&(0,f.jsx)(i,{search:n,groups:t,items:e,virtualized:!0})})},b=()=>{let{items:e,groups:t}=l({accounts:a});return(0,f.jsx)(f.Fragment,{children:(0,f.jsx)(i,{search:{name:`s`,placeholder:`cusoasd`},groups:t,filterAccount:(e,t)=>!!e?.name?.toLowerCase().includes(t),items:e,virtualized:!0})})},m.__docgenInfo={description:``,methods:[],displayName:`Default`},h.__docgenInfo={description:``,methods:[],displayName:`WithFavourites`},g.__docgenInfo={description:``,methods:[],displayName:`WithGroups`},_.__docgenInfo={description:``,methods:[],displayName:`SingleCompany`},v.__docgenInfo={description:``,methods:[],displayName:`TwoCompanies`},y.__docgenInfo={description:``,methods:[],displayName:`VirtualizedMenu`},b.__docgenInfo={description:``,methods:[],displayName:`CustomFilter`},x=[`Default`,`WithFavourites`,`WithGroups`,`SingleCompany`,`TwoCompanies`,`VirtualizedMenu`,`CustomFilter`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups,
    search
  } = useAccountMenu({
    accounts: defaultAccounts?.map(item => {
      return {
        ...item,
        favourite: false
      };
    })
  });
  return <AccountMenu search={search} groups={groups} items={items} />;
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups,
    search
  } = useAccountMenu({
    accounts: defaultAccounts?.filter(item => item.type !== 'group')
  });
  return <AccountMenu search={search} groups={groups} items={items} />;
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups,
    search
  } = useAccountMenu({
    accounts: defaultAccounts,
    includeGroups: true
  });
  return <AccountMenu search={search} groups={groups} items={items} />;
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups,
    search
  } = useAccountMenu({
    accounts: defaultAccounts,
    includeGroups: true
  });
  const filteredItems = items?.filter(item => item.id === 'user' || item.id.startsWith('diaspora'))?.map(item => {
    return {
      ...item,
      controls: undefined
    };
  });
  const firstCompany = filteredItems.find(item => item.role === 'company');
  return <AccountMenu search={search} groups={{
    ...groups,
    [firstCompany?.groupId || 'company']: {
      title: 'Virksomheter'
    }
  }} items={filteredItems} />;
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups,
    search
  } = useAccountMenu({
    accounts: defaultAccounts,
    includeGroups: true
  });
  const filteredItems = items?.filter(item => item.id === 'user' || item.id.startsWith('diaspora') || item.id.startsWith('sogndal'))?.map(item => {
    return {
      ...item,
      controls: undefined
    };
  });
  const firstCompany = filteredItems.find(item => item.role === 'company');
  return <AccountMenu search={search} groups={{
    ...groups,
    [firstCompany?.groupId || 'company']: {
      title: 'Virksomheter'
    }
  }} items={filteredItems} />;
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups,
    search
  } = useAccountMenu({
    accounts: defaultAccounts
  });
  return <>{items && <AccountMenu search={search} groups={groups} items={items} virtualized={true} />}</>;
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups
  } = useAccountMenu({
    accounts: defaultAccounts
  });
  const filterAccount = (item: AccountMenuItemProps, q: string) => {
    if (item?.name?.toLowerCase().includes(q)) {
      return true;
    }
    return false;
  };
  return <>
      <AccountMenu search={{
      name: 's',
      placeholder: 'cusoasd'
    }} groups={groups} filterAccount={filterAccount as AccountMenuProps['filterAccount']} items={items} virtualized={true} />
    </>;
}`,...b.parameters?.docs?.source}}}})))()}export{m as n,S as r,d as t};