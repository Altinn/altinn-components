import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{on as n}from"./iframe-DOKdghws.js";import{n as r,t as i}from"./AvatarGroup-UN69DGNt.js";import{n as a,t as o}from"./Flex-B_PdxzHn.js";var s=t({Companies:()=>d,CompanyAndPerson:()=>f,CustomLabel:()=>p,MaxItemsCount:()=>m,People:()=>u,__namedExportsOrder:()=>h,default:()=>l}),c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{r(),a(),c=n(),l={title:`Components/AvatarGroup`,component:i,tags:[`autodocs`,`stable`],parameters:{layout:`centered`},args:{style:{fontSize:`2em`}}},u={args:{defaultType:`person`,items:[{name:`Albert Åberg`},{name:`Birger Meling`},{name:`Celine Dion`}]}},d={args:{defaultType:`company`,items:[{name:`Albert Åberg`},{name:`Birger Meling`},{name:`Celine Dion`}]}},f={args:{items:[{type:`company`,name:`Albert Åberg`},{type:`person`,name:`Birger Meling`}]}},p=e=>{let t=Array(5e3).fill(null).map((e,t)=>({name:t+`AA`}));return(0,c.jsx)(o,{direction:`col`,align:`start`,spacing:2,children:(0,c.jsx)(i,{...e,items:t,maxItemsCountReachedLabel:`...`,defaultType:`company`,size:`sm`})})},m=e=>{let t=[{name:`A`},{name:`B`},{name:`C`},{name:`D`}];return(0,c.jsxs)(o,{direction:`col`,align:`start`,spacing:2,children:[(0,c.jsx)(i,{...e,items:t,maxItemsCount:1}),(0,c.jsx)(i,{...e,items:t,maxItemsCount:2}),(0,c.jsx)(i,{...e,items:t,maxItemsCount:3}),(0,c.jsx)(i,{...e,items:t,maxItemsCount:4})]})},p.__docgenInfo={description:``,methods:[],displayName:`CustomLabel`,props:{items:{required:!1,tsType:{name:`Array`,elements:[{name:`AvatarProps`}],raw:`AvatarProps[]`},description:`Array of avatars to display in the group, each specified by AvatarProps.`},maxItemsCount:{required:!1,tsType:{name:`number`},description:`Maximum number of avatars to show in the group. Remaining avatars are summarized in a "+X" label.`},defaultType:{required:!1,tsType:{name:`union`,raw:`'company' | 'person' | 'system' | 'custom'`,elements:[{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'system'`},{name:`literal`,value:`'custom'`}]},description:`Default avatar type to apply if not specified in individual items. This affects the styling.`},size:{required:!1,tsType:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg' | 'xl'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`},{name:`literal`,value:`'xl'`}]},description:`Size of all avatars in the group (e.g., 'sm', 'md', 'lg').`},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class for styling the avatar group container.`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Custom styles.`},maxItemsCountReachedLabel:{required:!1,tsType:{name:`string`},description:`Custom Label for items counts reached *`}}},m.__docgenInfo={description:``,methods:[],displayName:`MaxItemsCount`,props:{items:{required:!1,tsType:{name:`Array`,elements:[{name:`AvatarProps`}],raw:`AvatarProps[]`},description:`Array of avatars to display in the group, each specified by AvatarProps.`},maxItemsCount:{required:!1,tsType:{name:`number`},description:`Maximum number of avatars to show in the group. Remaining avatars are summarized in a "+X" label.`},defaultType:{required:!1,tsType:{name:`union`,raw:`'company' | 'person' | 'system' | 'custom'`,elements:[{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'system'`},{name:`literal`,value:`'custom'`}]},description:`Default avatar type to apply if not specified in individual items. This affects the styling.`},size:{required:!1,tsType:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg' | 'xl'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`},{name:`literal`,value:`'xl'`}]},description:`Size of all avatars in the group (e.g., 'sm', 'md', 'lg').`},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class for styling the avatar group container.`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Custom styles.`},maxItemsCountReachedLabel:{required:!1,tsType:{name:`string`},description:`Custom Label for items counts reached *`}}},h=[`People`,`Companies`,`CompanyAndPerson`,`CustomLabel`,`MaxItemsCount`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      type: 'company',
      name: 'Albert Åberg'
    }, {
      type: 'person',
      name: 'Birger Meling'
    }]
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args: AvatarGroupProps) => {
  const items = new Array(5000).fill(null).map((_, index) => ({
    name: index + 'AA'
  }));
  return <Flex direction="col" align="start" spacing={2}>
      <AvatarGroup {...args} items={items} maxItemsCountReachedLabel="..." defaultType="company" size="sm" />
    </Flex>;
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args: AvatarGroupProps) => {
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
}`,...m.parameters?.docs?.source}}}})))()}export{g as i,d as n,u as r,s as t};