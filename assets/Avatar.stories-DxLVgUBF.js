import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{on as n}from"./iframe-DOKdghws.js";import{n as r,t as i}from"./size-DMmVX_SA.js";import{n as a,t as o}from"./Avatar-C65M0v_G.js";import{n as s,t as c}from"./Flex-B_PdxzHn.js";var l=t({Companies:()=>C,Company:()=>p,CompanyOutline:()=>m,DeletedCompany:()=>h,DeletedSubunit:()=>_,Loading:()=>y,Logo:()=>v,Logos:()=>w,People:()=>x,Person:()=>f,Sizes:()=>b,Subunit:()=>g,SystemUsers:()=>S,__namedExportsOrder:()=>T,default:()=>d}),u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{a(),s(),r(),u=n(),d={title:`Components/Avatar`,component:o,tags:[`stable`],parameters:{layout:`centered`},args:{name:`Jane Doe`,type:`person`,size:`md`,style:{fontSize:`2.25rem`,width:`2.25rem`,height:`2.25rem`}},argTypes:{size:{control:{type:`select`},options:Object.keys(i)},type:{control:{type:`select`},options:[`person`,`company`,`custom`]}}},f={args:{type:`person`,name:`Jane Doe`}},p={args:{type:`company`,name:`Boligeksperten`}},m={args:{type:`company`,name:`Juletreeksperten`,variant:`outline`}},h={args:{type:`company`,name:`Boligeksperten`,isDeleted:!0}},g={args:{type:`company`,name:`Boligeksperten`,isParent:!1}},_={args:{type:`company`,name:`Boligeksperten`,isParent:!1,isDeleted:!0}},v={args:{type:`company`,imageUrl:`https://avatars.githubusercontent.com/u/1536293?s=200&v=4`,size:`xl`}},y={args:{loading:!0}},b=({type:e=`person`,name:t=`Alfa`,imageUrl:n})=>(0,u.jsx)(c,{spacing:2,align:`end`,children:Object.keys(i).map(r=>(0,u.jsx)(o,{type:e,name:t,size:r,imageUrl:n},r))}),x=()=>(0,u.jsx)(b,{name:`Person`,type:`person`}),S=()=>(0,u.jsx)(b,{name:`Regnskap AS`,type:`system`}),C=()=>(0,u.jsx)(b,{name:`Company`,type:`company`}),w=()=>(0,u.jsx)(b,{type:`company`,name:`Skatteetaten`,imageUrl:`https://avatars.githubusercontent.com/u/1536293?s=200&v=4`}),b.__docgenInfo={description:``,methods:[],displayName:`Sizes`,props:{id:{required:!1,tsType:{name:`string`},description:`Optional Id`},name:{required:!1,tsType:{name:`string`},description:`The name to display in the avatar.`,defaultValue:{value:`'Alfa'`,computed:!1}},type:{required:!1,tsType:{name:`union`,raw:`'company' | 'person' | 'system' | 'custom'`,elements:[{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'system'`},{name:`literal`,value:`'custom'`}]},description:`The type of avatar.`,defaultValue:{value:`'person'`,computed:!1}},isParent:{required:!1,tsType:{name:`boolean`},description:`Company is a parent.`},isDeleted:{required:!1,tsType:{name:`boolean`},description:`Company is a deleted.`},shape:{required:!1,tsType:{name:`union`,raw:`'dark' | 'light'`,elements:[{name:`literal`,value:`'dark'`},{name:`literal`,value:`'light'`}]},description:`Avatar shape.`},color:{required:!1,tsType:{name:`union`,raw:`'dark' | 'light'`,elements:[{name:`literal`,value:`'dark'`},{name:`literal`,value:`'light'`}]},description:`Avatar color.`},variant:{required:!1,tsType:{name:`union`,raw:`'solid' | 'outline'`,elements:[{name:`literal`,value:`'solid'`},{name:`literal`,value:`'outline'`}]},description:`The type of avatar.`},size:{required:!1,tsType:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg' | 'xl'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`},{name:`literal`,value:`'xl'`}]},description:`The size of the avatar.`},className:{required:!1,tsType:{name:`string`},description:`Additional class names to apply to the avatar.`},imageUrl:{required:!1,tsType:{name:`string`},description:`URL of the image to display in the avatar.`},imageUrlAlt:{required:!1,tsType:{name:`string`},description:`Alt text for the image.`},outline:{required:!1,tsType:{name:`boolean`},description:`Whether to display an outline around the avatar.`},customLabel:{required:!1,tsType:{name:`string`},description:`Custom label to display inside the avatar.`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Custom styles.`},loading:{required:!1,tsType:{name:`boolean`},description:`Whether the avatar is loading.`},colorKey:{required:!1,tsType:{name:`string`},description:`A string key to generate the avatar's color, as an alternative to the name prop.`}}},x.__docgenInfo={description:``,methods:[],displayName:`People`},S.__docgenInfo={description:``,methods:[],displayName:`SystemUsers`},C.__docgenInfo={description:``,methods:[],displayName:`Companies`},w.__docgenInfo={description:``,methods:[],displayName:`Logos`},T=[`Person`,`Company`,`CompanyOutline`,`DeletedCompany`,`Subunit`,`DeletedSubunit`,`Logo`,`Loading`,`Sizes`,`People`,`SystemUsers`,`Companies`,`Logos`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'person',
    name: 'Jane Doe'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'company',
    name: 'Boligeksperten'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'company',
    name: 'Juletreeksperten',
    variant: 'outline'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'company',
    name: 'Boligeksperten',
    isDeleted: true
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'company',
    name: 'Boligeksperten',
    isParent: false
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'company',
    name: 'Boligeksperten',
    isParent: false,
    isDeleted: true
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'company',
    imageUrl: 'https://avatars.githubusercontent.com/u/1536293?s=200&v=4',
    size: 'xl'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`({
  type = 'person',
  name = 'Alfa',
  imageUrl
}: AvatarProps) => {
  return <Flex spacing={2} align="end">
      {Object.keys(SizeEnum).map(size => {
      return <Avatar type={type as AvatarType} name={name} size={size as AvatarSize} imageUrl={imageUrl} key={size} />;
    })}
    </Flex>;
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`() => {
  return <Sizes name="Person" type="person" />;
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => {
  return <Sizes name="Regnskap AS" type="system" />;
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`() => {
  return <Sizes name="Company" type="company" />;
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`() => {
  return <Sizes type="company" name="Skatteetaten" imageUrl="https://avatars.githubusercontent.com/u/1536293?s=200&v=4" />;
}`,...w.parameters?.docs?.source}}}})))()}export{E as a,f as i,p as n,v as r,l as t};