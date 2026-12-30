import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{on as n}from"./iframe-DOKdghws.js";import{n as r,t as i}from"./GlobalAccountButton-DknUyKzB.js";import{n as a,t as o}from"./useAccountMenu-GDG6sfRa.js";var s=t({CompanyAccount:()=>d,CurrentAccount:()=>u,Login:()=>f,__namedExportsOrder:()=>p,default:()=>l}),c,l,u,d,f,p;function m(){return(m=e((()=>{r(),o(),c=n(),l={title:`Account`,parameters:{layout:`centered`}},u=()=>{let{currentAccount:e}=a({accountId:`user`});return(0,c.jsx)(i,{currentAccount:{...e,type:`person`}})},d=()=>{let{currentAccount:e}=a({accountId:`diaspora`});return(0,c.jsx)(i,{currentAccount:{...e,type:`company`}})},f=()=>(0,c.jsx)(i,{}),u.__docgenInfo={description:``,methods:[],displayName:`CurrentAccount`},d.__docgenInfo={description:``,methods:[],displayName:`CompanyAccount`},f.__docgenInfo={description:``,methods:[],displayName:`Login`},p=[`CurrentAccount`,`CompanyAccount`,`Login`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount
  } = useAccountMenu({
    accountId: 'user'
  });
  return <GlobalAccountButton currentAccount={{
    ...currentAccount,
    type: 'person'
  } as AccountMenuItemProps} />;
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount
  } = useAccountMenu({
    accountId: 'diaspora'
  });
  return <GlobalAccountButton currentAccount={{
    ...currentAccount,
    type: 'company'
  } as AccountMenuItemProps} />;
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => {
  return <GlobalAccountButton />;
}`,...f.parameters?.docs?.source}}}})))()}export{m as a,f as i,d as n,u as r,s as t};