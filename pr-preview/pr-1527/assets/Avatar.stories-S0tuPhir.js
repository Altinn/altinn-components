var k=Object.defineProperty;var a=(g,v)=>k(g,"name",{value:v,configurable:!0});import{a8 as o}from"./iframe-DVBLGhVg.js";import{S as h}from"./size-dYc9b3N-.js";import{A as S}from"./Avatar-DGPTz-EL.js";import{F as b}from"./Flex-CfIMh9Fh.js";const z={title:"Components/Avatar",component:S,tags:["stable"],parameters:{layout:"centered"},args:{name:"Jane Doe",type:"person",size:"md",style:{fontSize:"2.25rem",width:"2.25rem",height:"2.25rem"}},argTypes:{size:{control:{type:"select"},options:Object.keys(h)},type:{control:{type:"select"},options:["person","company","custom"]}}},i={args:{type:"person",name:"Jane Doe"}},p={args:{type:"company",name:"Boligeksperten"}},m={args:{type:"company",name:"Juletreeksperten",variant:"outline"}},l={args:{type:"company",name:"Boligeksperten",isDeleted:!0}},c={args:{type:"company",name:"Boligeksperten",isParent:!1}},u={args:{type:"company",name:"Boligeksperten",isParent:!1,isDeleted:!0}},d={args:{type:"company",imageUrl:"https://avatars.githubusercontent.com/u/1536293?s=200&v=4",size:"xl"}},y={args:{loading:!0}},e=a(({type:g="person",name:v="Alfa",imageUrl:T})=>o.jsx(b,{spacing:2,align:"end",children:Object.keys(h).map(f=>o.jsx(S,{type:g,name:v,size:f,imageUrl:T},f))}),"Sizes"),r=a(()=>o.jsx(e,{name:"Person",type:"person"}),"People"),s=a(()=>o.jsx(e,{name:"Regnskap AS",type:"system"}),"SystemUsers"),t=a(()=>o.jsx(e,{name:"Company",type:"company"}),"Companies"),n=a(()=>o.jsx(e,{type:"company",name:"Skatteetaten",imageUrl:"https://avatars.githubusercontent.com/u/1536293?s=200&v=4"}),"Logos");e.__docgenInfo={description:"",methods:[],displayName:"Sizes",props:{id:{required:!1,tsType:{name:"string"},description:"Optional Id"},name:{required:!1,tsType:{name:"string"},description:"The name to display in the avatar.",defaultValue:{value:"'Alfa'",computed:!1}},type:{required:!1,tsType:{name:"union",raw:"'company' | 'person' | 'system' | 'custom'",elements:[{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'system'"},{name:"literal",value:"'custom'"}]},description:"The type of avatar.",defaultValue:{value:"'person'",computed:!1}},isParent:{required:!1,tsType:{name:"boolean"},description:"Company is a parent."},isDeleted:{required:!1,tsType:{name:"boolean"},description:"Company is a deleted."},shape:{required:!1,tsType:{name:"union",raw:"'dark' | 'light'",elements:[{name:"literal",value:"'dark'"},{name:"literal",value:"'light'"}]},description:"Avatar shape."},color:{required:!1,tsType:{name:"union",raw:"'dark' | 'light'",elements:[{name:"literal",value:"'dark'"},{name:"literal",value:"'light'"}]},description:"Avatar color."},variant:{required:!1,tsType:{name:"union",raw:"'solid' | 'outline'",elements:[{name:"literal",value:"'solid'"},{name:"literal",value:"'outline'"}]},description:"The type of avatar."},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"The size of the avatar."},className:{required:!1,tsType:{name:"string"},description:"Additional class names to apply to the avatar."},imageUrl:{required:!1,tsType:{name:"string"},description:"URL of the image to display in the avatar."},imageUrlAlt:{required:!1,tsType:{name:"string"},description:"Alt text for the image."},outline:{required:!1,tsType:{name:"boolean"},description:"Whether to display an outline around the avatar."},customLabel:{required:!1,tsType:{name:"string"},description:"Custom label to display inside the avatar."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Custom styles."},loading:{required:!1,tsType:{name:"boolean"},description:"Whether the avatar is loading."},colorKey:{required:!1,tsType:{name:"string"},description:"A string key to generate the avatar's color, as an alternative to the name prop."}}};r.__docgenInfo={description:"",methods:[],displayName:"People"};s.__docgenInfo={description:"",methods:[],displayName:"SystemUsers"};t.__docgenInfo={description:"",methods:[],displayName:"Companies"};n.__docgenInfo={description:"",methods:[],displayName:"Logos"};const x=["Person","Company","CompanyOutline","DeletedCompany","Subunit","DeletedSubunit","Logo","Loading","Sizes","People","SystemUsers","Companies","Logos"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'person',
    name: 'Jane Doe'
  }
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'company',
    name: 'Boligeksperten'
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'company',
    name: 'Juletreeksperten',
    variant: 'outline'
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'company',
    name: 'Boligeksperten',
    isDeleted: true
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'company',
    name: 'Boligeksperten',
    isParent: false
  }
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'company',
    name: 'Boligeksperten',
    isParent: false,
    isDeleted: true
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'company',
    imageUrl: 'https://avatars.githubusercontent.com/u/1536293?s=200&v=4',
    size: 'xl'
  }
}`,...d.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...y.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`({
  type = 'person',
  name = 'Alfa',
  imageUrl
}: AvatarProps) => {
  return <Flex spacing={2} align="end">
      {Object.keys(SizeEnum).map(size => {
      return <Avatar type={type as AvatarType} name={name} size={size as AvatarSize} imageUrl={imageUrl} key={size} />;
    })}
    </Flex>;
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
  return <Sizes name="Person" type="person" />;
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  return <Sizes name="Regnskap AS" type="system" />;
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`() => {
  return <Sizes name="Company" type="company" />;
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
  return <Sizes type="company" name="Skatteetaten" imageUrl="https://avatars.githubusercontent.com/u/1536293?s=200&v=4" />;
}`,...n.parameters?.docs?.source}}};const U=Object.freeze(Object.defineProperty({__proto__:null,Companies:t,Company:p,CompanyOutline:m,DeletedCompany:l,DeletedSubunit:u,Loading:y,Logo:d,Logos:n,People:r,Person:i,Sizes:e,Subunit:c,SystemUsers:s,__namedExportsOrder:x,default:z},Symbol.toStringTag,{value:"Module"}));export{U as A,p as C,d as L,i as P};
