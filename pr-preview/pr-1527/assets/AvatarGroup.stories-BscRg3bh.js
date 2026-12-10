var c=Object.defineProperty;var l=(e,a)=>c(e,"name",{value:a,configurable:!0});import{a8 as s}from"./iframe-DVBLGhVg.js";import{A as r}from"./AvatarGroup-C1PMImBK.js";import{F as p}from"./Flex-CfIMh9Fh.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DGPTz-EL.js";const A={title:"Components/AvatarGroup",component:r,tags:["autodocs","stable"],parameters:{layout:"centered"},args:{style:{fontSize:"2em"}}},m={args:{defaultType:"person",items:[{name:"Albert Åberg"},{name:"Birger Meling"},{name:"Celine Dion"}]}},i={args:{defaultType:"company",items:[{name:"Albert Åberg"},{name:"Birger Meling"},{name:"Celine Dion"}]}},o={args:{items:[{type:"company",name:"Albert Åberg"},{type:"person",name:"Birger Meling"}]}},n=l(e=>{const a=new Array(5e3).fill(null).map((d,u)=>({name:u+"AA"}));return s.jsx(p,{direction:"col",align:"start",spacing:2,children:s.jsx(r,{...e,items:a,maxItemsCountReachedLabel:"...",defaultType:"company",size:"sm"})})},"CustomLabel"),t=l(e=>{const a=[{name:"A"},{name:"B"},{name:"C"},{name:"D"}];return s.jsxs(p,{direction:"col",align:"start",spacing:2,children:[s.jsx(r,{...e,items:a,maxItemsCount:1}),s.jsx(r,{...e,items:a,maxItemsCount:2}),s.jsx(r,{...e,items:a,maxItemsCount:3}),s.jsx(r,{...e,items:a,maxItemsCount:4})]})},"MaxItemsCount");n.__docgenInfo={description:"",methods:[],displayName:"CustomLabel",props:{items:{required:!1,tsType:{name:"Array",elements:[{name:"AvatarProps"}],raw:"AvatarProps[]"},description:"Array of avatars to display in the group, each specified by AvatarProps."},maxItemsCount:{required:!1,tsType:{name:"number"},description:'Maximum number of avatars to show in the group. Remaining avatars are summarized in a "+X" label.'},defaultType:{required:!1,tsType:{name:"union",raw:"'company' | 'person' | 'system' | 'custom'",elements:[{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'system'"},{name:"literal",value:"'custom'"}]},description:"Default avatar type to apply if not specified in individual items. This affects the styling."},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"Size of all avatars in the group (e.g., 'sm', 'md', 'lg')."},className:{required:!1,tsType:{name:"string"},description:"Additional CSS class for styling the avatar group container."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Custom styles."},maxItemsCountReachedLabel:{required:!1,tsType:{name:"string"},description:"Custom Label for items counts reached *"}}};t.__docgenInfo={description:"",methods:[],displayName:"MaxItemsCount",props:{items:{required:!1,tsType:{name:"Array",elements:[{name:"AvatarProps"}],raw:"AvatarProps[]"},description:"Array of avatars to display in the group, each specified by AvatarProps."},maxItemsCount:{required:!1,tsType:{name:"number"},description:'Maximum number of avatars to show in the group. Remaining avatars are summarized in a "+X" label.'},defaultType:{required:!1,tsType:{name:"union",raw:"'company' | 'person' | 'system' | 'custom'",elements:[{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'system'"},{name:"literal",value:"'custom'"}]},description:"Default avatar type to apply if not specified in individual items. This affects the styling."},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"Size of all avatars in the group (e.g., 'sm', 'md', 'lg')."},className:{required:!1,tsType:{name:"string"},description:"Additional CSS class for styling the avatar group container."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Custom styles."},maxItemsCountReachedLabel:{required:!1,tsType:{name:"string"},description:"Custom Label for items counts reached *"}}};const b=["People","Companies","CompanyAndPerson","CustomLabel","MaxItemsCount"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    defaultType: 'person',
    items: [{
      name: 'Albert Åberg'
    }, {
      name: 'Birger Meling'
    }, {
      name: 'Celine Dion'
    }]
  }
}`,...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    defaultType: 'company',
    items: [{
      name: 'Albert Åberg'
    }, {
      name: 'Birger Meling'
    }, {
      name: 'Celine Dion'
    }]
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      type: 'company',
      name: 'Albert Åberg'
    }, {
      type: 'person',
      name: 'Birger Meling'
    }]
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: AvatarGroupProps) => {
  const items = new Array(5000).fill(null).map((_, index) => ({
    name: index + 'AA'
  }));
  return <Flex direction="col" align="start" spacing={2}>
      <AvatarGroup {...args} items={items} maxItemsCountReachedLabel="..." defaultType="company" size="sm" />
    </Flex>;
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: AvatarGroupProps) => {
  const items = [{
    name: 'A'
  }, {
    name: 'B'
  }, {
    name: 'C'
  }, {
    name: 'D'
  }];
  return <Flex direction="col" align="start" spacing={2}>
      <AvatarGroup {...args} items={items} maxItemsCount={1} />
      <AvatarGroup {...args} items={items} maxItemsCount={2} />
      <AvatarGroup {...args} items={items} maxItemsCount={3} />
      <AvatarGroup {...args} items={items} maxItemsCount={4} />
    </Flex>;
}`,...t.parameters?.docs?.source}}};export{i as Companies,o as CompanyAndPerson,n as CustomLabel,t as MaxItemsCount,m as People,b as __namedExportsOrder,A as default};
