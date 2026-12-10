var u=Object.defineProperty;var i=(r,n)=>u(r,"name",{value:n,configurable:!0});import{a8 as s}from"./iframe-DVBLGhVg.js";import{O as p}from"./OptionsBase-OHNuWCoV.js";import{R as d}from"./Radio-D9f_CLhP.js";import"./preload-helper-Cc2_yIPf.js";import"./Field-DyMYvhMQ.js";import"./Input-B8Ap1BuG.js";import"./Label-87-EbtfX.js";const t=i(({name:r,options:n=[],...o})=>s.jsx(p,{...o,children:n.map((l,m)=>s.jsx(d,{name:l?.name||r,...l},m))}),"RadioOptions");t.__docgenInfo={description:"",methods:[],displayName:"RadioOptions",props:{children:{required:!1,tsType:{name:"ReactNode"},description:""},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:""},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:""},inline:{required:!1,tsType:{name:"boolean"},description:""},name:{required:!1,tsType:{name:"string"},description:""},options:{required:!1,tsType:{name:"Array",elements:[{name:"intersection",raw:`{
  size?: FieldSize;
  color?: FieldColor;
} & DsRadioProps`,elements:[{name:"signature",type:"object",raw:`{
  size?: FieldSize;
  color?: FieldColor;
}`,signature:{properties:[{key:"size",value:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}],required:!1}},{key:"color",value:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}],required:!1}}]}},{name:"DsRadioProps"}]}],raw:"RadioProps[]"},description:"",defaultValue:{value:"[]",computed:!1}}}};const q={title:"Forms/RadioOptions",component:t,tags:["autodocs"],parameters:{},args:{name:"radio",options:[{value:"1",label:"Option 1"},{value:"2",label:"Option 2"}]}},e={args:{}},a={args:{inline:!0}},O=["Default","Inline"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true
  }
}`,...a.parameters?.docs?.source}}};export{e as Default,a as Inline,O as __namedExportsOrder,q as default};
