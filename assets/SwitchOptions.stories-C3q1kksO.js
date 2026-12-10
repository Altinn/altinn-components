var u=Object.defineProperty;var s=(r,n)=>u(r,"name",{value:n,configurable:!0});import{a8 as i}from"./iframe-DVBLGhVg.js";import{O as c}from"./OptionsBase-OHNuWCoV.js";import{S as p}from"./Switch-frN7mjN7.js";import"./preload-helper-Cc2_yIPf.js";import"./Field-DyMYvhMQ.js";import"./Input-B8Ap1BuG.js";import"./Label-87-EbtfX.js";const t=s(({name:r,options:n=[],...o})=>i.jsx(c,{...o,children:n.map((l,m)=>i.jsx(p,{name:l?.name||r,...l},m))}),"SwitchOptions");t.__docgenInfo={description:"",methods:[],displayName:"SwitchOptions",props:{children:{required:!1,tsType:{name:"ReactNode"},description:""},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:""},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:""},inline:{required:!1,tsType:{name:"boolean"},description:""},options:{required:!1,tsType:{name:"Array",elements:[{name:"intersection",raw:`{
  size?: FieldSize;
  color?: FieldColor;
  reverse?: boolean;
  className?: string;
} & DsSwitchProps`,elements:[{name:"signature",type:"object",raw:`{
  size?: FieldSize;
  color?: FieldColor;
  reverse?: boolean;
  className?: string;
}`,signature:{properties:[{key:"size",value:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}],required:!1}},{key:"color",value:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}],required:!1}},{key:"reverse",value:{name:"boolean",required:!1}},{key:"className",value:{name:"string",required:!1}}]}},{name:"DsSwitchProps"}]}],raw:"SwitchProps[]"},description:"",defaultValue:{value:"[]",computed:!1}},name:{required:!1,tsType:{name:"string"},description:""}}};const q={title:"Forms/SwitchOptions",component:t,tags:["autodocs"],parameters:{},args:{name:"Switch",options:[{value:"1",label:"Switch 1"},{value:"2",label:"Switch 2"}]}},e={args:{}},a={args:{inline:!0}},x=["Default","Inline"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true
  }
}`,...a.parameters?.docs?.source}}};export{e as Default,a as Inline,x as __namedExportsOrder,q as default};
