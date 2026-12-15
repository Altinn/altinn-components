var p=Object.defineProperty;var r=(n,a)=>p(n,"name",{value:a,configurable:!0});import{a8 as e}from"./iframe-DqSyBMGT.js";import{G as u}from"./GlobalAccountButton-DKEnyFyS.js";import{u as s}from"./useAccountMenu-BqLmS90A.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DTTJ-Bd5.js";import"./ChevronDown-D1-xfY59.js";import"./Enter-anYTlkkC.js";import"./getAccount-B6DocGW1.js";import"./HeartFill-BzcPcgUL.js";import"./Heart-CE8_vc2z.js";const C={title:"Account",parameters:{layout:"centered"}},o=r(()=>{const{currentAccount:n}=s({accountId:"user"});return e.jsx(u,{currentAccount:{...n,type:"person"}})},"CurrentAccount"),t=r(()=>{const{currentAccount:n}=s({accountId:"diaspora"});return e.jsx(u,{currentAccount:{...n,type:"company"}})},"CompanyAccount"),c=r(()=>e.jsx(u,{}),"Login");o.__docgenInfo={description:"",methods:[],displayName:"CurrentAccount"};t.__docgenInfo={description:"",methods:[],displayName:"CompanyAccount"};c.__docgenInfo={description:"",methods:[],displayName:"Login"};const G=["CurrentAccount","CompanyAccount","Login"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount
  } = useAccountMenu({
    accountId: 'user'
  });
  return <GlobalAccountButton currentAccount={{
    ...currentAccount,
    type: 'person'
  } as AccountMenuItemProps} />;
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount
  } = useAccountMenu({
    accountId: 'diaspora'
  });
  return <GlobalAccountButton currentAccount={{
    ...currentAccount,
    type: 'company'
  } as AccountMenuItemProps} />;
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
  return <GlobalAccountButton />;
}`,...c.parameters?.docs?.source}}};export{t as CompanyAccount,o as CurrentAccount,c as Login,G as __namedExportsOrder,C as default};
