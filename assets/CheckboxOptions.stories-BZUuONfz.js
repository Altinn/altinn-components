var m=Object.defineProperty;var l=(n,r)=>m(n,"name",{value:r,configurable:!0});import{a8 as i}from"./iframe-DVBLGhVg.js";import{C as u}from"./Checkbox-BQTq4MCh.js";import{O as c}from"./OptionsBase-OHNuWCoV.js";import"./preload-helper-Cc2_yIPf.js";import"./Field-DyMYvhMQ.js";import"./Input-B8Ap1BuG.js";import"./Label-87-EbtfX.js";const s=l(({options:n=[],...r})=>i.jsx(c,{...r,children:n.map((t,o)=>i.jsx(u,{...t},o))}),"CheckboxOptions");s.__docgenInfo={description:"",methods:[],displayName:"CheckboxOptions",props:{children:{required:!1,tsType:{name:"ReactNode"},description:""},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:""},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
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
} & DsCheckboxProps`,elements:[{name:"signature",type:"object",raw:`{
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
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}],required:!1}}]}},{name:"DsCheckboxProps"}]}],raw:"CheckboxProps[]"},description:"",defaultValue:{value:"[]",computed:!1}}}};const b={title:"Forms/CheckboxOptions",component:s,tags:["autodocs"],parameters:{},args:{options:[{name:"checkbox-1",value:"1",label:"Option 1"},{name:"checkbox-2",value:"2",label:"Option 2"}]}},e={args:{}},a={args:{inline:!0}},k=["Default","Inline"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true
  }
}`,...a.parameters?.docs?.source}}};export{e as Default,a as Inline,k as __namedExportsOrder,b as default};
