var u=Object.defineProperty;var i=(d,m)=>u(d,"name",{value:m,configurable:!0});import{a8 as c,x as g}from"./iframe-DVBLGhVg.js";import{G as p}from"./GlobalAccountButton-CXMRKIKY.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DGPTz-EL.js";import"./ChevronDown-CyfTuFae.js";import"./Enter-DppLFTJr.js";const B={title:"Layout/GlobalAccountButton",component:p,tags:["autodocs"],parameters:{layout:"centered"},args:{currentAccount:{id:"1",name:"Mathias Dyngeland",description:"Født: 01.01.1990",type:"person",icon:{type:"person",name:"Mathias Dyngeland"}},minimized:!1,expanded:!1},argTypes:{minimized:{control:"boolean"},expanded:{control:"boolean"}}},n={args:{currentAccount:void 0}},e=i(()=>c.jsx(g,{languageCode:"en",children:c.jsx(p,{currentAccount:void 0,minimized:!1,expanded:!1})}),"LoginWithEnglishText"),r={args:{currentAccount:{id:"1",name:"Mathias Dyngeland",description:"Født: 01.01.1990",type:"person",icon:{type:"person",name:"Mathias Dyngeland"}}}},a={args:{currentAccount:{id:"1",name:"Diaspora Bergensis",description:"Org.nr: 987654321",type:"company",icon:{type:"company",name:"Diaspora Bergensis"}}}},o={args:{expanded:!0}},s={args:{loading:!0}},t={args:{currentAccount:{id:"1",name:"Diaspora Bergensis",description:"Org.nr: 987654321",type:"company",icon:{type:"company",name:"Diaspora Bergensis"}},minimized:!0}};e.__docgenInfo={description:"",methods:[],displayName:"LoginWithEnglishText"};const M=["Login","LoginWithEnglishText","Person","Company","Expanded","Loading","MinimizedForMobile"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    currentAccount: undefined
  }
}`,...n.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
  return <RootProvider languageCode="en">
      <GlobalAccountButton currentAccount={undefined} minimized={false} expanded={false} />
    </RootProvider>;
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    currentAccount: {
      id: '1',
      name: 'Mathias Dyngeland',
      description: 'Født: 01.01.1990',
      type: 'person',
      icon: {
        type: 'person',
        name: 'Mathias Dyngeland'
      }
    }
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    currentAccount: {
      id: '1',
      name: 'Diaspora Bergensis',
      description: 'Org.nr: 987654321',
      type: 'company',
      icon: {
        type: 'company',
        name: 'Diaspora Bergensis'
      }
    }
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    currentAccount: {
      id: '1',
      name: 'Diaspora Bergensis',
      description: 'Org.nr: 987654321',
      type: 'company',
      icon: {
        type: 'company',
        name: 'Diaspora Bergensis'
      }
    },
    minimized: true
  }
}`,...t.parameters?.docs?.source}}};export{a as Company,o as Expanded,s as Loading,n as Login,e as LoginWithEnglishText,t as MinimizedForMobile,r as Person,M as __namedExportsOrder,B as default};
