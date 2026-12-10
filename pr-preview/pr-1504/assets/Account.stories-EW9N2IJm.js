var p=Object.defineProperty;var r=(t,a)=>p(t,"name",{value:a,configurable:!0});import{a7 as e}from"./iframe-CkqiMQsv.js";import{G as u}from"./GlobalAccountButton-IenBl6sO.js";import{u as s}from"./useAccountMenu-BWRS6KnI.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DvNIU9bp.js";import"./ChevronDown-do-xdBL7.js";import"./Enter-B-GUgg-G.js";import"./getAccount-B6DocGW1.js";import"./HeartFill-661mVyCj.js";import"./Heart-BapdbkTe.js";const b={title:"Account",parameters:{layout:"centered"}},n=r(()=>{const{currentAccount:t}=s({accountId:"user"});return e.jsx(u,{currentAccount:{...t,type:"person"}})},"CurrentAccount"),c=r(()=>{const{currentAccount:t}=s({accountId:"diaspora"});return e.jsx(u,{currentAccount:{...t,type:"company"}})},"CompanyAccount"),o=r(()=>e.jsx(u,{}),"Login"),f=["CurrentAccount","CompanyAccount","Login"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount
  } = useAccountMenu({
    accountId: 'user'
  });
  return <GlobalAccountButton currentAccount={{
    ...currentAccount,
    type: 'person'
  } as AccountMenuItemProps} />;
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount
  } = useAccountMenu({
    accountId: 'diaspora'
  });
  return <GlobalAccountButton currentAccount={{
    ...currentAccount,
    type: 'company'
  } as AccountMenuItemProps} />;
}`,...c.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => {
  return <GlobalAccountButton />;
}`,...o.parameters?.docs?.source}}};export{c as CompanyAccount,n as CurrentAccount,o as Login,f as __namedExportsOrder,b as default};
